#!/usr/bin/env python3
"""Deploy doomplay (Worker script + Workers Assets from this repo) to Cloudflare.

Safety design:
- Fetches the *live* worker settings at deploy time and builds wrangler.toml
  from them (plain_text vars, D1 binding, compat date/flags), so existing
  bindings are preserved. secret_text bindings are NOT declared in config
  (wrangler does not delete existing secrets on deploy) and their values
  are never available here anyway.
- Runs `wrangler deploy --dry-run` first; only deploys if dry-run passes.
- Wrangler output is sanitized (every plain-text var value + the API token
  replaced with ***) and only whitelisted lines reach log/summary, because
  wrangler prints binding values in its output.
- After deploy, verifies the live site actually serves the update modal.
Env: CLOUDFLARE_ID (account id), CLOUDFLARE_API_TOKENS (API token, plural
secret name in this repo), SUMMARY_FILE.
"""
import os, re, sys, json, shutil, hashlib, datetime, subprocess, tempfile, pathlib
import urllib.request, urllib.error, urllib.parse

ACCOUNT = (os.environ.get("CLOUDFLARE_ID") or "").strip()
TOKEN = (os.environ.get("CLOUDFLARE_API_TOKENS") or os.environ.get("CLOUDFLARE_API_TOKEN") or "").strip()
WORKER = os.environ.get("CF_WORKER_NAME", "doomplay")
REPO = pathlib.Path.cwd()
SUMMARY_PATH = pathlib.Path(os.environ.get("SUMMARY_FILE", "/tmp/summary.txt"))
UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")
lines = []
sensitive = []

def log(s=""):
    s = str(s); print(s, flush=True); lines.append(s)

def api_get(path):
    url = "https://api.cloudflare.com/client/v4" + path
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {TOKEN}"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status, json.loads(r.read().decode("utf-8", errors="ignore"))
    except urllib.error.HTTPError as e:
        try: body = e.read().decode("utf-8", errors="ignore")
        except Exception: body = ""
        try: return e.code, json.loads(body)
        except Exception: return e.code, {"raw": body[:300]}
    except Exception as e:
        log(f"api error: {type(e).__name__}: {e}")
        return 0, {}

def sanitize(text):
    text = re.sub(r"\x1b\[[0-9;]*m", "", text or "")
    vals = sorted(set(sensitive + [TOKEN, ACCOUNT]), key=len, reverse=True)
    for v in vals:
        if v and len(v) >= 3:
            text = text.replace(v, "***")
    return text

def safe_lines(text):
    out = []
    for line in sanitize(text).splitlines():
        s = line.strip()
        if not s:
            continue
        if s.startswith("Total Upload") or s.startswith("Your worker has access") or s.startswith("Current Version ID"):
            out.append(s[:250])
        elif s.startswith("env."):
            out.append("binding " + s.split()[0])
        elif "workers.dev" in s and "https://" in s:
            m = re.search(r"https://[^\s\"']*workers\.dev[^\s\"']*", sanitize(line))
            if m: out.append("URL " + m.group(0))
        elif s.startswith(("Deployed ", "Uploaded ")):
            out.append(s[:250])
        elif re.search(r"\b(error|Error|ERROR|failed|Failed)\b", s):
            out.append("ERR: " + s[:300])
    return out

def run_wrangler(args, cwd):
    if shutil.which("wrangler"):
        cmd = ["wrangler"] + args
    else:
        cmd = ["npx", "--yes", "wrangler@4"] + args
    env = dict(os.environ)
    env["CLOUDFLARE_API_TOKEN"] = TOKEN
    env["CLOUDFLARE_ACCOUNT_ID"] = ACCOUNT
    env["CI"] = "true"
    try:
        p = subprocess.run(cmd, cwd=str(cwd), env=env, capture_output=True, text=True, timeout=900)
        return p.returncode, (p.stdout or "") + (p.stderr or "")
    except Exception as e:
        return 1, f"wrangler run exception: {type(e).__name__}: {e}"

def fetch_live(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*", "Accept-Encoding": "identity"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        try: body = e.read()
        except Exception: body = b""
        return e.code, body
    except Exception as e:
        return 0, str(e).encode()

def main():
    if not ACCOUNT or not TOKEN:
        log("ERROR missing CLOUDFLARE_ID or CLOUDFLARE_API_TOKENS")
        return 1
    sensitive.extend([TOKEN, ACCOUNT])
    log(f"Deploying worker '{WORKER}' at {datetime.datetime.now(datetime.timezone.utc).isoformat()}")

    # ---- live settings (bindings preserved) ----
    st, settings = api_get(f"/accounts/{ACCOUNT}/workers/scripts/{WORKER}/settings")
    result = settings.get("result") or {}
    bindings = result.get("bindings") or []
    log(f"live settings status={st} bindings={len(bindings)} compat={result.get('compatibility_date')} flags={result.get('compatibility_flags')}")
    if st != 200 or not bindings:
        log(f"ERROR cannot read live settings: {sanitize(json.dumps(settings.get('errors')))}")
        return 1

    st2, deps = api_get(f"/accounts/{ACCOUNT}/workers/scripts/{WORKER}/deployments")
    try:
        d0 = ((deps.get("result") or {}).get("deployments") or [{}])[0]
        log(f"previous deployment id={d0.get('id')} versions={[v.get('version_id') for v in (d0.get('versions') or [])]}")
    except Exception:
        log("previous deployment: unknown")

    vars_ = {}
    d1s, kvs, r2s = [], [], []
    assets_binding = "ASSETS"
    skipped_secrets = []
    for b in bindings:
        if not isinstance(b, dict):
            continue
        name, typ = b.get("name"), b.get("type")
        if typ == "plain_text" and name:
            vars_[name] = b.get("text", "")
            sensitive.append(str(b.get("text", "")))
        elif typ == "secret_text":
            skipped_secrets.append(name)  # not declared in wrangler config; deploy must preserve
        elif typ == "d1":
            dbid = b.get("database_id") or b.get("id")
            dbname = b.get("database_name") or "doomplay"
            st3, dbobj = api_get(f"/accounts/{ACCOUNT}/d1/database/{dbid}") if dbid else (0, {})
            fetched_name = ((dbobj.get("result") or {}).get("name") if isinstance(dbobj, dict) else None)
            if fetched_name:
                dbname = fetched_name
            log(f"d1 binding {name} id={dbid} name={dbname} (name lookup status={st3})")
            d1s.append((name, dbname, dbid))
        elif typ == "kv_namespace":
            kvs.append((name, b.get("id") or b.get("namespace_id")))
        elif typ == "r2_bucket":
            r2s.append((name, b.get("bucket_name") or name))
        elif typ == "assets":
            assets_binding = name or "ASSETS"
        else:
            log(f"skipped binding {name} type={typ} (not in generated config)")
    log(f"vars preserved (names only): {sorted(vars_.keys())}")
    log(f"secret_text bindings not declared (preserved by Cloudflare): {skipped_secrets}")
    _trig = result.get("triggers") if isinstance(result.get("triggers"), dict) else {}
    crons = [str(c).strip() for c in (_trig.get("crons") or result.get("cron_triggers") or []) if str(c).strip()]
    if not crons:
        crons = ["* * * * *"]
    log(f"cron triggers (expressions only): {crons}")

    # ---- build deploy dir in /tmp (generated toml with var values never enters repo) ----
    deploy = pathlib.Path(tempfile.mkdtemp(prefix="doomplay-deploy-"))
    log(f"deploy dir: {deploy}")
    src = (REPO / "doomplay" / "custom-worker.js").read_text(errors="ignore")
    src = src.replace("//# sourceMappingURL=custom-worker.js.map", "// (sourcemap comment removed for redeploy)")
    (deploy / "custom-worker.js").write_text(src, encoding="utf-8")
    shutil.copytree(REPO / "doomplay" / "assets", deploy / "assets")
    n_assets = sum(1 for f in (deploy / "assets").rglob("*") if f.is_file())
    log(f"assets files copied: {n_assets}")
    _gate_needles = ['getChatMember', '@lPolarisHQl', '__chan:', 'return d2?.result;']
    _gate_missing = [_n for _n in _gate_needles if _n not in src]
    log(f"telegram channel gate preflight missing: {_gate_missing}")
    if _gate_missing:
        log("FAILED: Telegram channel gate missing, NOT deploying")
        return 1
    _hero_path = REPO / "doomplay" / "assets" / "hero-doom-v17.jpg"
    _hb = _hero_path.read_bytes() if _hero_path.exists() else b""
    _hdims = None
    _hi = 2
    while 0 <= _hi < len(_hb) - 9:
        if _hb[_hi] != 0xFF:
            _hi += 1
            continue
        _hm = _hb[_hi + 1]
        if _hm in (0xC0, 0xC1, 0xC2):
            _hdims = ((_hb[_hi + 7] << 8) | _hb[_hi + 8], (_hb[_hi + 5] << 8) | _hb[_hi + 6])
            break
        if _hm == 0xDA:
            break
        if _hm == 0xD8 or _hm == 0x01 or 0xD0 <= _hm <= 0xD7:
            _hi += 2
            continue
        _hi += 2 + ((_hb[_hi + 2] << 8) | _hb[_hi + 3])
    log(f"hero v16 preflight dims={_hdims} bytes={len(_hb)}")
    if _hdims != (736, 600) or not (100000 < len(_hb) < 190000):
        log("FAILED: hero v16 image preflight, NOT deploying")
        return 1

    compat_date = result.get("compatibility_date") or "2025-05-05"
    compat_flags = result.get("compatibility_flags") or []
    toml = []
    toml.append(f'name = {json.dumps(WORKER)}')
    toml.append('main = "custom-worker.js"')
    toml.append(f'compatibility_date = {json.dumps(compat_date)}')
    if compat_flags:
        toml.append(f'compatibility_flags = {json.dumps(compat_flags)}')
    toml.append("workers_dev = true")
    toml += ["", "[triggers]", f"crons = {json.dumps(crons)}"]
    toml.append("")
    toml.append("[vars]")
    for k in sorted(vars_):
        toml.append(f"{k} = {json.dumps(str(vars_[k]), ensure_ascii=False)}")
    toml.append("")
    toml.append("[assets]")
    toml.append('directory = "assets"')
    toml.append(f"binding = {json.dumps(assets_binding)}")
    for bname, dbname, dbid in d1s:
        toml += ["", "[[d1_databases]]", f"binding = {json.dumps(bname)}",
                 f"database_name = {json.dumps(str(dbname))}", f"database_id = {json.dumps(str(dbid))}"]
    for bname, kid in kvs:
        toml += ["", "[[kv_namespaces]]", f"binding = {json.dumps(bname)}", f"id = {json.dumps(str(kid))}"]
    for bname, bucket in r2s:
        toml += ["", "[[r2_buckets]]", f"binding = {json.dumps(bname)}", f"bucket_name = {json.dumps(str(bucket))}"]
    (deploy / "wrangler.toml").write_text("\n".join(toml) + "\n", encoding="utf-8")
    log("wrangler.toml generated (values not printed)")

    # ---- dry run ----
    rc, out = run_wrangler(["deploy", "--dry-run", "--outdir", "dryrun-out"], deploy)
    log(f"dry-run rc={rc}")
    for l in safe_lines(out)[:40]:
        log("dry: " + l)
    if rc != 0:
        log("FAILED: dry-run failed, NOT deploying")
        return 1

    # ---- real deploy ----
    rc, out = run_wrangler(["deploy"], deploy)
    log(f"deploy rc={rc}")
    for l in safe_lines(out)[:60]:
        log("deploy: " + l)
    clean = sanitize(out)
    mver = re.search(r"Current Version ID:\s*([0-9a-f\-]{36})", clean)
    murl = re.search(r"https://[^\s\"']*workers\.dev[^\s\"']*", clean)
    if mver: log(f"new version id={mver.group(1)}")
    if murl: log(f"deployed url={murl.group(0)}")
    if rc != 0:
        log("FAILED: wrangler deploy failed")
        return 1

    # ---- post-deploy settings: confirm secrets/bindings still present ----
    st4, settings2 = api_get(f"/accounts/{ACCOUNT}/workers/scripts/{WORKER}/settings")
    b2 = ((settings2.get("result") or {}).get("bindings") or [])
    sec2 = [b.get("name") for b in b2 if isinstance(b, dict) and b.get("type") == "secret_text"]
    log(f"post-deploy settings status={st4} bindings={len(b2)} secret_text(names)={sec2}")

    # ---- verify live site ----
    base = str(vars_.get("SITE_URL") or "https://doomplay.altiora-ir.workers.dev/")
    if not base.endswith("/"):
        base += "/"
    checks = []
    def check(label, url, needle):
        ok = False
        for attempt in range(1, 4):
            stx, body = fetch_live(url)
            ok = (stx == 200 and needle in body)
            log(f"verify {label} attempt={attempt}: status={stx} bytes={len(body)} contains={needle[:40]!r} -> {'PASS' if ok else 'FAIL'}")
            if ok:
                break
            import time as _time; _time.sleep(5)  # asset propagation can lag a few seconds
        checks.append(ok)
        return ok
    def check_absent(label, url, needle=None, want_status=404):
        ok = False
        for attempt in range(1, 4):
            stx, body = fetch_live(url)
            ok = (stx == want_status and (needle is None or needle not in body))
            log(f"verify {label} attempt={attempt}: status={stx} bytes={len(body)} -> {'PASS' if ok else 'FAIL'}")
            if ok:
                break
            import time as _time; _time.sleep(5)  # asset propagation can lag a few seconds
        checks.append(ok)
        return ok
    check_absent("modal file removed (404)", urllib.parse.urljoin(base, "doomplay-update-modal.js"))
    check("sw cache v23", urllib.parse.urljoin(base, "sw.js"), b"doomplay-public-shell-v23")
    check_absent("sw has no modal injection", urllib.parse.urljoin(base, "sw.js"), b"doomplay-update-modal", want_status=200)
    check_absent("chunk loader removed", urllib.parse.urljoin(base, "_next/static/chunks/1kh4iistgevf_-u14.js"), b"doomplay-update-modal", want_status=200)
    check("homepage", base, b"1kh4iistgevf_")
    check("pages redirect in landing chunk", urllib.parse.urljoin(base, "_next/static/chunks/3-589jlx6ph24-u19.js"),
          b"llematl.github.io/Doom/")
    check("cta preview placement in landing chunk", urllib.parse.urljoin(base, "_next/static/chunks/3-589jlx6ph24-u19.js"),
          b'flexBasis:"100%"')
    check("preview redirect to Pages player in landing chunk", urllib.parse.urljoin(base, "_next/static/chunks/3-589jlx6ph24-u19.js"),
          b"?preview=1")
    check("single-room join redirects to Pages player in landing chunk", urllib.parse.urljoin(base, "_next/static/chunks/3-589jlx6ph24-u19.js"),
          b"szr?.size")
    check("landing chunk Polaris sample card text", urllib.parse.urljoin(base, "_next/static/chunks/3-589jlx6ph24-u19.js"),
          "تیم پولاریس با همکاری".encode("utf-8"))
    check("landing chunk no-VPN badge text", urllib.parse.urljoin(base, "_next/static/chunks/3-589jlx6ph24-u19.js"),
          "بدون فیلترشکن".encode("utf-8"))
    check("landing chunk with-VPN badge text", urllib.parse.urljoin(base, "_next/static/chunks/3-589jlx6ph24-u19.js"),
          "با فیلترشکن".encode("utf-8"))
    check("homepage SSR Polaris card text", base, "تیم پولاریس با همکاری".encode("utf-8"))
    check("landing CSS sticky header (v23)", urllib.parse.urljoin(base, "_next/static/chunks/1gcuxgtvs5-ao-v23.css"), b"position:sticky")
    check("hero v17 image served", urllib.parse.urljoin(base, "hero-doom-v17.jpg"), b"\xff\xd8\xff")
    check("landing CSS v23 green/gold palette", urllib.parse.urljoin(base, "_next/static/chunks/1gcuxgtvs5-ao-v23.css"), b"--green:#3cb179")
    check("landing CSS brand link (v23)", urllib.parse.urljoin(base, "_next/static/chunks/1gcuxgtvs5-ao-v23.css"), b".brand-link")
    check("landing CSS layout polish block (v23)", urllib.parse.urljoin(base, "_next/static/chunks/1gcuxgtvs5-ao-v23.css"), b"dp-layout-v23")
    check("homepage links the v23 stylesheet", base, b"1gcuxgtvs5-ao-v23.css")
    check_absent("startup VPN banner text gone from landing chunk", urllib.parse.urljoin(base, "_next/static/chunks/3-589jlx6ph24-u19.js"),
          "برای اتصال به سرویس، فیلترشکن را روشن کنید.".encode("utf-8"), want_status=200)
    check_absent("startup VPN banner text gone from homepage SSR", base,
          "برای اتصال به سرویس، فیلترشکن را روشن کنید.".encode("utf-8"), want_status=200)
    check("player chunk single-room redirect to Pages", urllib.parse.urljoin(base, "_next/static/chunks/3dpdgfvfmo3-1-u14.js"),
          b"1==d.size")
    check_absent("landing chunk has no comparison image", urllib.parse.urljoin(base, "_next/static/chunks/3-589jlx6ph24-u19.js"),
          b"quality-compare", want_status=200)
    for _fi in (1, 2, 3, 4):
        _local = REPO / "doomplay" / "assets" / "frames" / f"frame-{_fi}.jpg"
        _want = hashlib.sha256(_local.read_bytes()).hexdigest() if _local.exists() else ""
        _stx, _body = fetch_live(urllib.parse.urljoin(base, f"frames/frame-{_fi}.jpg"))
        _got = hashlib.sha256(_body).hexdigest() if _body else ""
        _ok = (_stx == 200 and bool(_want) and _got == _want)
        log(f"verify sample frame {_fi} is new MarvelVerse photo: status={_stx} bytes={len(_body)} sha256match={bool(_want) and _got == _want} -> {'PASS' if _ok else 'FAIL'}")
        checks.append(_ok)
    check_absent("comparison image removed (404)", urllib.parse.urljoin(base, "frames/quality-compare.jpg"))
    check("player chunk hevc part1 source", urllib.parse.urljoin(base, "_next/static/chunks/3dpdgfvfmo3-1-u14.js"),
          b"movie-hevc-v1")
    check("player chunk subtitle track", urllib.parse.urljoin(base, "_next/static/chunks/3dpdgfvfmo3-1-u14.js"),
          b"/subtitles/Avengers.Doomsday.2026.fa.hevc-part1.vtt")
    check("preview 15min duration cap in player chunk", urllib.parse.urljoin(base, "_next/static/chunks/3dpdgfvfmo3-1-u14.js"),
          b"Z(!i?900:")
    check("preview end at 900 in player chunk", urllib.parse.urljoin(base, "_next/static/chunks/3dpdgfvfmo3-1-u14.js"),
          b"!i&&b>=900")
    check("cross-origin audio guard in player chunk", urllib.parse.urljoin(base, "_next/static/chunks/3dpdgfvfmo3-1-u14.js"),
          b"new URL(cs).origin")
    check("audio lab reset defaults in player chunk", urllib.parse.urljoin(base, "_next/static/chunks/3dpdgfvfmo3-1-u14.js"),
          b"(Z=aw(null)),_=!1")
    check("hevc part1 subtitle vtt", urllib.parse.urljoin(base, "subtitles/Avengers.Doomsday.2026.fa.hevc-part1.vtt"),
          b"WEBVTT")
    # HEVC part1 probe: Range support (206) + ffprobe the release URL directly
    # (faststart moov at front; ffmpeg range-seeks the moov). Headless Chrome on
    # Linux cannot decode HEVC, so codec probing replaces the old MKV playback test.
    try:
        part1_url = ("https://github.com/lLeMatl/Doom/releases/download/movie-hevc-v1/"
                     "Avengers.Doomsday.2026.HEVC.part1.mp4")
        req = urllib.request.Request(part1_url, headers={"Range": "bytes=0-1023", "User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=120) as r:
            r.read()
            hstatus = r.status
        if not shutil.which("ffprobe"):
            subprocess.run("sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg", shell=True, capture_output=True, text=True, timeout=900)
        pp = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_name,width,height",
                             "-of", "json", part1_url], capture_output=True, text=True, timeout=300)
        pj = json.loads(pp.stdout or "{}")
        vstream = next((s for s in (pj.get("streams") or []) if s.get("codec_name")), {})
        hevc_ok = (hstatus == 206 and vstream.get("codec_name") == "hevc" and vstream.get("width") == 1920)
        log(f"verify hevc part1 range+ffprobe: {'PASS' if hevc_ok else 'FAIL'} status={hstatus} codec={vstream.get('codec_name')} {vstream.get('width')}x{vstream.get('height')}")
        checks.append(hevc_ok)
    except Exception as e:
        log(f"verify hevc part1 range+ffprobe: FAIL exception {type(e).__name__}")
        checks.append(False)
    if all(checks):
        log("RESULT: deploy OK and live verification PASS")
        return 0
    log("RESULT: deploy done but live verification FAILED (see above)")
    return 1

if __name__ == "__main__":
    code = 1
    try:
        code = main()
    except Exception as e:
        try: log(f"FATAL {type(e).__name__}: {sanitize(str(e))[:300]}")
        except Exception: print(f"FATAL {type(e).__name__}")
        code = 1
    finally:
        try:
            SUMMARY_PATH.parent.mkdir(parents=True, exist_ok=True)
            SUMMARY_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")
        except Exception:
            pass
    sys.exit(code)
