#!/usr/bin/env python3
"""Fetch a Cloudflare Worker script (multipart) via Cloudflare API v4.

Env: CLOUDFLARE_ID (account id), CLOUDFLARE_API_TOKENS (bearer token, plural name used in this repo),
     CF_SCRIPT_NAME (default doomplay), OUT_DIR (default doomplay), SUMMARY_FILE (default /tmp/summary.txt)
Writes every multipart part preserving filename, metadata.json pretty-printed, IMPORT_INFO.md.
Code contents are never printed to log/summary - only names, sizes, sha256 prefixes.
"""
import os, re, sys, json, hashlib, pathlib, datetime
import urllib.request, urllib.error

account = (os.environ.get("CLOUDFLARE_ID") or "").strip()
token = (os.environ.get("CLOUDFLARE_API_TOKENS") or os.environ.get("CLOUDFLARE_API_TOKEN") or "").strip()
script_name = os.environ.get("CF_SCRIPT_NAME", "doomplay")
outdir = pathlib.Path(os.environ.get("OUT_DIR", "doomplay"))
summary_path = pathlib.Path(os.environ.get("SUMMARY_FILE", "/tmp/summary.txt"))
lines = []
files = []  # (rel, size, sha12)

def log(s=""):
    s = str(s)
    print(s, flush=True)
    lines.append(s)

def api_get(url, accept=None):
    headers = {"Authorization": f"Bearer {token}"}
    if accept:
        headers["Accept"] = accept
    req = urllib.request.Request(url, headers=headers, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            return r.status, (r.headers.get("Content-Type") or ""), r.read()
    except urllib.error.HTTPError as e:
        try:
            body = e.read()
        except Exception:
            body = b""
        return e.code, (e.headers.get("Content-Type") if e.headers else "") or "", body
    except Exception as e:
        log(f"request error for {url.split('/accounts/')[0]}...: {e}")
        return 0, "", b""

def write_part(dest_rel, data: bytes):
    rel = (dest_rel or "script.js").strip().lstrip("/")
    parts = [p for p in pathlib.PurePosixPath(rel).parts if p not in ("..", ".", "")]
    safe_rel = "/".join(parts) if parts else "script.js"
    dest = outdir / safe_rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(data)
    sha = hashlib.sha256(data).hexdigest()[:12]
    files.append((safe_rel, len(data), sha))
    log(f"WROTE {safe_rel} bytes={len(data)} sha256={sha}")

def log_metadata(obj):
    try:
        if isinstance(obj, dict):
            for k in ("main_module", "compatibility_date", "compatibility_flags", "assets", "rules"):
                if k in obj:
                    v = obj[k]
                    if k == "assets":
                        log(f"metadata assets: {json.dumps(v)[:500]}")
                    elif k == "rules":
                        log(f"metadata rules count: {len(v) if isinstance(v, list) else 'n/a'}")
                    else:
                        log(f"metadata {k}: {v}")
            b = obj.get("bindings")
            if isinstance(b, list):
                log(f"metadata bindings count: {len(b)}")
                for bind in b:
                    if isinstance(bind, dict):
                        log(f" BINDING name={bind.get('name')} type={bind.get('type')}")
    except Exception as e:
        log(f"metadata log err: {e}")

def parse_multipart(body: bytes, fullctype: str) -> bool:
    m = re.search(r'boundary=(?:"([^"]+)"|([^;]+))', fullctype or "")
    if not m:
        return False
    boundary = (m.group(1) or m.group(2)).strip().encode()
    delim = b"--" + boundary
    found = False
    for chunk in body.split(delim):
        if not chunk or chunk.startswith(b"--"):
            continue
        if chunk.startswith(b"\r\n"):
            chunk = chunk[2:]
        elif chunk.startswith(b"\n"):
            chunk = chunk[1:]
        idx = chunk.find(b"\r\n\r\n")
        sep_len = 4
        if idx == -1:
            idx = chunk.find(b"\n\n")
            sep_len = 2
        if idx == -1:
            continue
        header_bytes = chunk[:idx]
        data = chunk[idx + sep_len:]
        if data.endswith(b"\r\n"):
            data = data[:-2]
        elif data.endswith(b"\n"):
            data = data[:-1]
        headers = header_bytes.decode("utf-8", errors="ignore")
        name_m = re.search(r'name="([^"]+)"', headers)
        file_m = re.search(r'filename="([^"]+)"', headers)
        name = name_m.group(1) if name_m else ""
        filename = file_m.group(1) if file_m else ""
        if not name and not filename:
            continue
        found = True
        if name == "metadata" or filename == "metadata.json":
            try:
                obj = json.loads(data.decode("utf-8"))
                log_metadata(obj)
                write_part("metadata.json", (json.dumps(obj, indent=2, ensure_ascii=False) + "\n").encode())
            except Exception:
                write_part("metadata.json", data)
        else:
            dest_name = filename or name or "script.js"
            if dest_name in ("script", "file"):
                dest_name += ".js"
            write_part(dest_name, data)
    return found

def main():
    if not account or not token:
        log("ERROR missing CLOUDFLARE_ID or CLOUDFLARE_API_TOKENS")
        return 2
    outdir.mkdir(parents=True, exist_ok=True)
    log(f"Fetching worker script: {script_name} at {datetime.datetime.now(datetime.timezone.utc).isoformat()}")
    url = f"https://api.cloudflare.com/client/v4/accounts/{account}/workers/scripts/{script_name}"
    status, fullctype, body = api_get(url, accept="multipart/form-data")
    log(f"GET script status={status} content-type={fullctype} bytes={len(body)}")
    ok = False
    if status == 200 and body:
        ok = parse_multipart(body, fullctype)
        if not ok:
            # maybe JSON or plain JS despite accept
            try:
                obj = json.loads(body.decode("utf-8", errors="ignore"))
                log(f"non-multipart JSON success={obj.get('success')} errors={obj.get('errors')}")
                res = obj.get("result")
                log(f"result type={type(res).__name__} keys={list(res.keys()) if isinstance(res, dict) else 'n/a'}")
            except Exception:
                # plain JS ?
                if len(body) > 100 and b"{" not in body[:20]:
                    write_part("worker.js", body)
                    ok = True
                else:
                    log(f"non-multipart body first bytes preview (codes only len={len(body)})")
    if not ok:
        log("Multipart parse produced no files, trying /content fallback...")
        status2, ct2, body2 = api_get(url + "/content", accept="application/javascript")
        log(f"GET content status={status2} content-type={ct2} bytes={len(body2)}")
        try:
            obj2 = json.loads(body2.decode("utf-8", errors="ignore"))
            log(f"content JSON success={obj2.get('success')} errors={obj2.get('errors')}")
        except Exception:
            if len(body2) > 50:
                write_part("worker.js", body2)
                ok = True
    if not ok or not files:
        log("FAILED: no script files extracted")
        return 1
    # --- Extra metadata endpoints (settings / list item / deployments), redacted ---
    def redact(obj):
        count = [0]
        def rec(o):
            if isinstance(o, dict):
                is_secret = str(o.get("type", "")).lower() in ("secret_text", "secret")
                bname = str(o.get("name", ""))
                sensitive = bool(re.search(r'(TOKEN|SECRET|PASSWORD|PASSWD|API_?KEY|PRIVATE|AUTH)', bname.upper()))
                out = {}
                for k, v in o.items():
                    if k == "text" and (is_secret or sensitive) and isinstance(v, str) and v:
                        out[k] = "***REDACTED***"
                        count[0] += 1
                    else:
                        out[k] = rec(v)
                return out
            if isinstance(o, list):
                return [rec(x) for x in o]
            return o
        return rec(obj), count[0]

    def fetch_json_file(url, dest, label):
        st, ct, bd = api_get(url)
        log(f"EXTRA {label} status={st} bytes={len(bd)}")
        if st != 200 or not bd:
            return
        try:
            obj = json.loads(bd.decode("utf-8", errors="ignore"))
        except Exception:
            return
        if isinstance(obj, dict) and obj.get("success") is False:
            log(f"EXTRA {label} errors={obj.get('errors')}")
            return
        red, n = redact(obj)
        if n:
            log(f"EXTRA {label} redacted {n} sensitive text value(s)")
        write_part(dest, (json.dumps(red, indent=2, ensure_ascii=False) + "\n").encode())

    base = f"https://api.cloudflare.com/client/v4/accounts/{account}/workers/scripts"
    fetch_json_file(f"{base}/{script_name}/settings", "settings.json", "settings")
    fetch_json_file(f"{base}/{script_name}/deployments", "deployments.json", "deployments")
    # list item for this script
    st, ct, bd = api_get(base)
    log(f"EXTRA script-list status={st} bytes={len(bd)}")
    if st == 200 and bd:
        try:
            obj = json.loads(bd.decode("utf-8", errors="ignore"))
            items = obj.get("result") or []
            mine = [x for x in items if isinstance(x, dict) and x.get("id") == script_name]
            if mine:
                red, n = redact({"result": mine})
                write_part("script-list-item.json", (json.dumps(red, indent=2, ensure_ascii=False) + "\n").encode())
                log(f"EXTRA script-list-item fields={sorted(mine[0].keys())}")
            else:
                log("EXTRA script-list-item not found in list")
        except Exception as e:
            log(f"EXTRA script-list parse err: {e}")

    # IMPORT_INFO.md (not counted in files list above at generation time on purpose; appended after)
    info_lines = [
        f"# Cloudflare Worker import: {script_name}",
        "",
        f"- Fetched (UTC): {datetime.datetime.now(datetime.timezone.utc).isoformat()}",
        f"- Source: Cloudflare API v4 `GET /accounts/{{account_id}}/workers/scripts/{script_name}`",
        f"- Fetched by: GitHub Actions runner (workflow: import-doomplay), script: scripts/fetch_cloudflare_worker.py",
        "",
        "## Files",
        "",
    ]
    for rel, size, sha in files:
        info_lines.append(f"- `{rel}` — {size} bytes, sha256[:12]={sha}")
    info_lines += [
        "",
        "## Notes",
        "",
        "- `settings.json` / `deployments.json` / `script-list-item.json` fetched separately if the API returned them; secret/sensitive binding values are redacted to `***REDACTED***`.",
        "- Absence of `metadata.json` means Cloudflare returned the script as a single compiled part (no multipart metadata part).",
        "- WARNING: this repo is public. Review `metadata.json` for plain-text bindings before sharing/deploying.",
        "- Re-import: run the `Import doomplay from Cloudflare` workflow manually (workflow_dispatch).",
    ]
    (outdir / "IMPORT_INFO.md").write_text("\n".join(info_lines) + "\n", encoding="utf-8")
    log(f"WROTE IMPORT_INFO.md")
    log(f"DONE files={len(files)+1} total_bytes={sum(s for _,s,_ in files)}")
    return 0

if __name__ == "__main__":
    code = 1
    try:
        code = main()
    except Exception as e:
        log(f"FATAL {type(e).__name__}: {e}")
        code = 1
    finally:
        try:
            summary_path.parent.mkdir(parents=True, exist_ok=True)
            summary_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
        except Exception:
            pass
    sys.exit(code)
