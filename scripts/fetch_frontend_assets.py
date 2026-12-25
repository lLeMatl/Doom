#!/usr/bin/env python3
"""Fetch the complete public frontend (static assets) of the doomplay site.

The Cloudflare Worker script endpoint returns only the server bundle
(custom-worker.js). The browser-facing static files (Next.js _next/static
JS/CSS chunks, images, fonts, icons) are served from Cloudflare Workers
Assets (ASSETS binding, has_assets=true) and are NOT part of that script.

This crawler therefore fetches them from the public site itself:
 1. Seeds asset paths found inside the already-imported server bundle
    (Turbopack chunk names like chunks/xxxx.js -> /_next/static/chunks/xxxx.js).
 2. Crawls same-origin HTML pages (BFS, limited) collecting
    script/link/img/a/source references.
 3. Recursively parses fetched JS/CSS/JSON text for more asset references.
Saved:
 - OUT_DIR (default doomplay/assets) mirrors the URL tree, e.g.
   assets/_next/static/chunks/ab-cd.js  (the deployable Workers Assets dir)
 - PAGES_DIR (default doomplay/site-pages) HTML snapshots of crawled pages
 - MANIFEST (default doomplay/ASSETS_MANIFEST.json) url->file, size, sha256
Asset file *contents* are never printed to log/summary.
Stdlib only. Media streams (.m3u8/.ts/.mp4/...) are skipped: they are content, not frontend code.
"""
import os, re, sys, json, hashlib, datetime, collections, pathlib
import urllib.request, urllib.error, urllib.parse
from html.parser import HTMLParser

SITE = (os.environ.get("SITE_URL") or "https://doomplay.altiora-ir.workers.dev/").rstrip("/") + "/"
HOST = urllib.parse.urlsplit(SITE).netloc
BUNDLE_PATH = pathlib_path = os.environ.get("BUNDLE_PATH", "doomplay/custom-worker.js")
OUT_DIR = os.environ.get("OUT_DIR", "doomplay/assets")
PAGES_DIR = os.environ.get("PAGES_DIR", "doomplay/site-pages")
MANIFEST_PATH = os.environ.get("MANIFEST_PATH", "doomplay/ASSETS_MANIFEST.json")
SUMMARY_PATH = os.environ.get("SUMMARY_FILE", "/tmp/summary.txt")
MAX_PAGES = int(os.environ.get("MAX_PAGES", "60"))
MAX_ASSETS = int(os.environ.get("MAX_ASSETS", "1000"))
MAX_FILE_BYTES = int(os.environ.get("MAX_FILE_BYTES", str(30 * 1024 * 1024)))
MAX_TOTAL_BYTES = int(os.environ.get("MAX_TOTAL_BYTES", str(150 * 1024 * 1024)))
UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")

ASSET_EXTS = {".js", ".mjs", ".css", ".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp",
              ".ico", ".avif", ".woff", ".woff2", ".ttf", ".otf", ".eot", ".json", ".txt",
              ".xml", ".webmanifest", ".map", ".wasm"}
SKIP_EXTS = {".m3u8", ".ts", ".mp4", ".mov", ".mp3", ".wav", ".mkv", ".webm", ".avi"}

lines = []
def log(s=""):
    s = str(s); print(s, flush=True); lines.append(s)

def fetch(url):
    req = urllib.request.Request(url, headers={
        "User-Agent": UA, "Accept": "*/*", "Accept-Encoding": "identity",
        "Referer": SITE})
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            return r.status, (r.headers.get("Content-Type") or ""), r.read()
    except urllib.error.HTTPError as e:
        try: body = e.read()
        except Exception: body = b""
        return e.code, ((e.headers.get("Content-Type") if e.headers else "") or ""), body
    except Exception as e:
        log(f"fetch error {urllib.parse.urlsplit(url).path}: {type(e).__name__}: {e}")
        return 0, "", b""

def ext_of(path):
    base = path.rsplit("/", 1)[-1]
    return ("." + base.rsplit(".", 1)[-1].lower()) if "." in base else ""

def is_missing_asset(path, ct, body):
    e = ext_of(path)
    if "text/html" in ct and e in ASSET_EXTS and e not in (".txt", ".xml", ".json", ".svg"):
        return True
    if e in (".js", ".mjs", ".css") and body.lstrip()[:1] == b"<":
        return True
    return False

def safe_parts(url_path):
    parts = []
    for p in urllib.parse.unquote(url_path).split("/"):
        if p in ("", "."):
            continue
        p = re.sub(r'[^A-Za-z0-9._\-]', "_", p)
        if p == "..":
            p = "_"
        parts.append(p)
    return parts

class RefParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.refs = []  # (kind, ref) kind=page|asset
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and a.get("href"):
            self.refs.append(("page", a["href"]))
        elif tag in ("script", "link", "img", "source", "track") :
            for k in ("src", "href", "poster"):
                if a.get(k):
                    kind = "asset"
                    self.refs.append((kind, a[k]))
        # srcset
        if a.get("srcset"):
            for cand in a["srcset"].split(","):
                u = cand.strip().split(" ")[0]
                if u:
                    self.refs.append(("asset", u))

def parse_html_refs(html_text):
    p = RefParser()
    try: p.feed(html_text)
    except Exception: pass
    return p.refs

def normalize_url(ref, base_url):
    if not ref or ref.startswith(("data:", "mailto:", "tel:", "javascript:", "#")):
        return None
    try:
        u = urllib.parse.urljoin(base_url, ref)
    except Exception:
        return None
    sp = urllib.parse.urlsplit(u)
    if sp.scheme not in ("http", "https") or sp.netloc != HOST:
        return None
    path = sp.path or "/"
    return path  # path only (query dropped for assets/pages dedup)

def extract_bundle_asset_paths(text):
    out = set()
    for m in re.finditer(r'/_next/static/[A-Za-z0-9._\-/]+', text):
        out.add(m.group(0).rstrip(".,;:)'\""))
    for m in re.finditer(r'chunks/[A-Za-z0-9._\-/]+\.(?:js|mjs|css)', text):
        out.add("/_next/static/" + m.group(0))
    for m in re.finditer(r'static/(?:chunks|media|css)/[A-Za-z0-9._\-/]+', text):
        out.add("/_next/" + m.group(0))
    return out

def extract_text_refs(text):
    out = set()
    pats = [
        r'url\(\s*[\'"]?([^)\'\"\s]+)',
        r'[\'"](/[^ \'"<>\\]+)[\'"]',
        r'[\'"]([^ \'"<>\\]*_next/static/[^ \'"<>\\]+)[\'"]',
        r'[\'"](chunks/[A-Za-z0-9._\-/]+\.(?:js|mjs|css))[\'"]',
        r'https?://' + re.escape(HOST) + r'(/[^ \'"<>\\]+)',
        r'[\'"](static/(?:chunks|media|css)/[^ \'"<>\\]+)[\'"]',
        r'(static/(?:chunks|media|css)/[A-Za-z0-9._\-/]+\.[A-Za-z0-9]+)',
        r'[\'"]([A-Za-z0-9_][A-Za-z0-9._\-]*\.(?:js|mjs|wasm))[\'"]',
    ]
    for pat in pats:
        for m in re.finditer(pat, text):
            r = m.group(1).rstrip(".,;")
            if r.startswith("chunks/"):
                r = "/_next/static/" + r
            elif r.startswith("static/"):
                r = "/_next/" + r
            elif "_next/static/" in r and not r.startswith("/"):
                r = "/" + r[r.index("_next/static/"):]
            out.add(r)
    return out

def classify(path):
    """return 'asset' | 'page' | 'skip'"""
    if path.startswith("/api/") or path.startswith("/_next/data/"):
        # _next/data is JSON page data (dynamic), not static frontend asset; skip
        if path.startswith("/api/"):
            return "skip"
    e = ext_of(path)
    if e in SKIP_EXTS:
        return "skip"
    if e in ASSET_EXTS:
        return "asset"
    if e in ("", ".html", ".htm") :
        return "page"
    return "skip"

def main():
    import pathlib
    log(f"Frontend crawl site={SITE} at {datetime.datetime.now(datetime.timezone.utc).isoformat()}")
    asset_urls = []          # ordered unique paths
    asset_seen = set()
    def add_asset(path):
        if not path or path in asset_seen:
            return
        if classify(path) != "asset":
            return
        asset_seen.add(path); asset_urls.append(path)
    # 1) seeds from bundle
    bundle_seeds = 0
    try:
        txt = pathlib.Path(BUNDLE_PATH).read_text(errors="ignore")
        for pth in extract_bundle_asset_paths(txt):
            before = len(asset_urls); add_asset(pth); bundle_seeds += len(asset_urls) - before
        log(f"bundle seeds: {bundle_seeds} unique asset paths")
    except Exception as e:
        log(f"bundle seed read failed: {e}")
    for pth in ("/favicon.ico", "/robots.txt", "/manifest.json", "/site.webmanifest", "/apple-touch-icon.png"):
        add_asset(pth)

    pages_saved = []
    page_seen = set()
    page_queue = collections.deque()
    page_queue.append(("/", 0)); page_seen.add("/")
    assets_saved = []
    total_bytes = 0
    failed = 0

    def save_asset(path, body, ct):
        nonlocal total_bytes
        parts = safe_parts(path)
        if not parts:
            return None
        dest = pathlib.Path(OUT_DIR).joinpath(*parts)
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(body)
        total_bytes += len(body)
        entry = {"url": path, "path": "/" + "/".join(parts), "size": len(body),
                 "sha256": hashlib.sha256(body).hexdigest()[:16], "content_type": ct.split(";")[0].strip()}
        assets_saved.append(entry)
        return entry

    def process_asset_queue(limit):
        nonlocal failed
        idx = 0
        # assets list grows while iterating (recursive discovery)
        processed = getattr(process_asset_queue, "_done", set())
        while idx < len(asset_urls) and len(assets_saved) < MAX_ASSETS:
            path = asset_urls[idx]; idx += 1
            if path in processed:
                continue
            processed.add(path)
            if total_bytes > MAX_TOTAL_BYTES:
                log(f"stop: total bytes limit {MAX_TOTAL_BYTES}")
                break
            url = urllib.parse.urljoin(SITE, path)
            st, ct, body = fetch(url)
            if st != 200 or not body or is_missing_asset(path, ct, body):
                failed += 1
                continue
            if len(body) > MAX_FILE_BYTES:
                log(f"skip large {path} bytes={len(body)}")
                continue
            ent = save_asset(path, body, ct)
            if ent:
                # recurse into text assets
                if ext_of(path) in (".js", ".mjs", ".css", ".json", ".txt", ".xml", ".svg", ".map"):
                    try:
                        txt2 = body.decode("utf-8", errors="ignore")
                        for r in extract_text_refs(txt2):
                            np = normalize_url(r, url)
                            if np:
                                c = classify(np)
                                if c == "asset":
                                    add_asset(np)
                                elif c == "page" and np not in page_seen and len(page_seen) < MAX_PAGES:
                                    # only plausible page strings: no file-ish segments, not root-only noise
                                    if "/api/" not in np and len(np) > 1:
                                        page_seen.add(np); page_queue.append((np, 1))
                    except Exception:
                        pass
        process_asset_queue._done = processed

    # 2) crawl pages + assets interleaved (pages discover more assets)
    while page_queue and len(pages_saved) < MAX_PAGES:
        path, depth = page_queue.popleft()
        url = urllib.parse.urljoin(SITE, path)
        st, ct, body = fetch(url)
        if st != 200 or "text/html" not in ct:
            failed += 1
            continue
        # save snapshot
        parts = safe_parts(path)
        if not parts:
            dest = pathlib.Path(PAGES_DIR) / "index.html"
        elif ext_of(path) in (".html", ".htm"):
            dest = pathlib.Path(PAGES_DIR).joinpath(*parts)
        else:
            dest = pathlib.Path(PAGES_DIR).joinpath(*parts) / "index.html"
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(body)
        pages_saved.append({"url": path, "path": str(dest), "size": len(body),
                            "sha256": hashlib.sha256(body).hexdigest()[:16]})
        total_bytes += len(body)
        if depth < 3:
            html = body.decode("utf-8", errors="ignore")
            for kind, ref in parse_html_refs(html):
                np = normalize_url(ref, url)
                if not np:
                    continue
                if kind == "asset" or classify(np) == "asset":
                    add_asset(np)
                elif classify(np) == "page" and np not in page_seen:
                    page_seen.add(np); page_queue.append((np, depth + 1))
        process_asset_queue(MAX_ASSETS)
        log(f"page {path} status={st} bytes={len(body)} | assets so far={len(assets_saved)} pages={len(pages_saved)}")

    process_asset_queue(MAX_ASSETS)

    by_ext = collections.Counter(ext_of(a["path"]) or "(none)" for a in assets_saved)
    log(f"DONE assets={len(assets_saved)} pages={len(pages_saved)} failed_skipped={failed} asset_bytes={sum(a['size'] for a in assets_saved)} total_bytes_incl_pages={total_bytes}")
    log(f"by_ext: {dict(sorted(by_ext.items()))}")
    for a in assets_saved[:30]:
        log(f" ASSET {a['path']} {a['size']}")
    if len(assets_saved) > 30:
        log(f" ASSET ... and {len(assets_saved)-30} more (see manifest)")

    manifest = {
        "site": SITE, "fetched_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "asset_count": len(assets_saved), "page_count": len(pages_saved),
        "asset_bytes": sum(a["size"] for a in assets_saved),
        "by_extension": dict(sorted(by_ext.items())),
        "assets": assets_saved, "pages": pages_saved,
    }
    mp = pathlib.Path(MANIFEST_PATH)
    mp.parent.mkdir(parents=True, exist_ok=True)
    mp.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    log(f"WROTE manifest {MANIFEST_PATH}")
    return 0 if assets_saved else 1

if __name__ == "__main__":
    code = 1
    try:
        code = main()
    except Exception as e:
        log(f"FATAL {type(e).__name__}: {e}")
        code = 1
    finally:
        try:
            pathlib.Path(SUMMARY_PATH).parent.mkdir(parents=True, exist_ok=True)
            pathlib.Path(SUMMARY_PATH).write_text("\n".join(lines) + "\n", encoding="utf-8")
        except Exception:
            pass
    sys.exit(code)
