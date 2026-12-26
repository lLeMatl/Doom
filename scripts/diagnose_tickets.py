#!/usr/bin/env python3
"""Diagnose 'new tickets say invalid' on the LIVE doomplay worker.

Read-mostly + two synthetic self-tests (insert test orders with in-memory-only
codes, POST /api/room join, then delete the synthetic rows).

NEVER prints: ticket codes (real or synthetic), buyer ids, tokens, account/db ids.
Prints only classes/lengths/booleans/statuses/types. Summary -> /tmp/summary.txt
Env: CLOUDFLARE_ID (account), CLOUDFLARE_API_TOKENS (token)
"""
import json, os, re, secrets, sys, time, urllib.request, urllib.error
from datetime import datetime, timezone

OUT = []
def log(s=""):
    print(s, flush=True); OUT.append(str(s))

ACCOUNT = (os.environ.get("CLOUDFLARE_ID") or "").strip()
TOKEN = (os.environ.get("CLOUDFLARE_API_TOKENS") or os.environ.get("CLOUDFLARE_API_TOKEN") or "").strip()
SITE = "https://doomplay.altiora-ir.workers.dev"
API = "https://api.cloudflare.com/client/v4"

def db_id_from_settings():
    try:
        s = json.load(open("doomplay/settings.json", encoding="utf-8"))
        stack = [s]
        while stack:
            o = stack.pop()
            if isinstance(o, dict):
                if o.get("name") == "DB" and o.get("database_id"):
                    return o["database_id"]
                stack.extend(o.values())
            elif isinstance(o, list):
                stack.extend(o)
    except Exception as e:
        log(f"settings parse failed: {type(e).__name__}")
    return ""

DB_ID = db_id_from_settings()

def cf(method, path, body=None):
    req = urllib.request.Request(API + path, method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode("utf-8", "replace"))

def d1(sql, params=None):
    body = {"sql": sql}
    if params is not None: body["params"] = params
    resp = cf("POST", f"/accounts/{ACCOUNT}/d1/database/{DB_ID}/query", body)
    if not resp.get("success"):
        raise RuntimeError(f"D1 error: {json.dumps(resp.get('errors'))[:300]}")
    res = resp["result"][0]
    return res.get("results") or []

def main():
    log("=== diagnose tickets (live D1 + synthetic join) ===")
    if not ACCOUNT or not TOKEN or not DB_ID:
        log(f"missing env/settings: account={'y' if ACCOUNT else 'N'} token={'y' if TOKEN else 'N'} db_from_settings={'y' if DB_ID else 'N'}")
        return 1
    # --- live worker settings: DB binding points at same database? (boolean only)
    try:
        st = cf("GET", "/accounts/%s/workers/scripts/doomplay/settings" % ACCOUNT)
        binds = (((st.get("result") or {}).get("bindings")) or [])
        db_binds = [b for b in binds if b.get("name") == "DB"]
        live_db = (db_binds[0].get("database_id") if db_binds else "")
        log(f"live bindings={len(binds)} DB binding present={bool(db_binds)} db_matches_settings={live_db == DB_ID}")
    except Exception as e:
        log(f"live settings fetch failed: {type(e).__name__} {str(e)[:160]}")

    # --- schema (names/types/defaults only)
    try:
        cols = d1("PRAGMA table_info(orders)")
        log("orders columns: " + ", ".join(f"{c.get('name')}:{c.get('type')}(nn={c.get('notnull')},dflt={'Y' if c.get('dflt_value') is not None else '-'})" for c in cols))
    except Exception as e:
        log(f"schema failed: {str(e)[:200]}")

    # --- aggregates by status (no codes)
    try:
        rows = d1("SELECT status, COUNT(*) AS n FROM orders GROUP BY status ORDER BY n DESC")
        log("orders by status: " + ", ".join(f"{r.get('status')}={r.get('n')}" for r in rows))
        rows = d1("""SELECT
            SUM(CASE WHEN code IS NULL OR code='' THEN 1 ELSE 0 END) AS no_code,
            SUM(CASE WHEN code LIKE 'MV%' THEN 1 ELSE 0 END) AS mv_like,
            COUNT(*) AS total,
            GROUP_CONCAT(length(code)) AS lens_sample
            FROM (SELECT code FROM orders WHERE status IN ('approved','test') ORDER BY id DESC LIMIT 50)""")
        if rows:
            r = rows[0]
            lens = sorted(set((r.get("lens_sample") or "").split(",")))
            log(f"last50 approved/test: total={r.get('total')} no_code={r.get('no_code')} mv={r.get('mv_like')} code_lengths={lens}")
        rows = d1("SELECT typeof(expires) AS t, COUNT(*) AS n FROM orders WHERE status IN ('approved','test') GROUP BY t")
        log("expires typeof (approved/test): " + ", ".join(f"{r.get('t')}={r.get('n')}" for r in rows))
    except Exception as e:
        log(f"aggregates failed: {str(e)[:200]}")

    # --- latest approved tickets with real timestamps + member state (never print code)
    now_ms = int(time.time() * 1000)
    def iso(ms):
        try: return datetime.fromtimestamp(ms/1000, timezone.utc).strftime("%Y-%m-%d %H:%M")
        except Exception: return "?"
    try:
        rows = d1("""SELECT status,
          SUM(CASE WHEN expires IS NULL THEN 1 ELSE 0 END) AS never_used,
          SUM(CASE WHEN expires IS NOT NULL AND expires > ? THEN 1 ELSE 0 END) AS active_window,
          SUM(CASE WHEN expires IS NOT NULL AND expires <= ? THEN 1 ELSE 0 END) AS expired
          FROM orders WHERE status IN ('approved','test')""", [now_ms, now_ms])
        if rows:
            r = rows[0]
            log(f"approved/test expiry buckets: never_used(expires null)={r.get('never_used')} active_window={r.get('active_window')} expired={r.get('expired')}")
        latest = d1("""SELECT o.id, o.status, o.size,
             CASE WHEN o.code LIKE 'MV%' THEN 'MV' WHEN o.code IS NULL OR o.code='' THEN 'NONE' ELSE 'HEX' END AS cclass,
             length(o.code) AS clen, o.expires, o.changed,
             (SELECT COUNT(*) FROM members m WHERE m.room = o.id) AS nmem,
             (SELECT COUNT(*) FROM members m WHERE m.room = o.id AND m.host = 1) AS nhost
             FROM orders o WHERE o.status IN ('approved','test') ORDER BY o.id DESC LIMIT 15""")
        log("latest approved/test (no codes):")
        for r in latest:
            ex = r.get("expires")
            log(f" id={r.get('id')} st={r.get('status')} size={r.get('size')} class={r.get('cclass')} len={r.get('clen')} members={r.get('nmem')} hosts={r.get('nhost')} changed={iso(r.get('changed') or 0)} expires={iso(ex) if ex else 'NULL'}")
        # host takeover / second-device behaviour needs a live join (synthetic below)
    except Exception as e:
        log(f"latest approved analysis failed: {str(e)[:250]}")

    # --- synthetic join tests (codes in memory only, cleaned up after)
    def synth_join(label, status, make_code, send_code=None):
        code = make_code()
        oid = None
        try:
            ins = d1("INSERT INTO orders (buyer, size, amount, status, code) VALUES ('0', 1, 0, ?, ?) RETURNING id", [status, code])
            oid = ins[0]["id"] if ins else None
            payload = json.dumps({"action": "join", "name": "diag", "code": send_code(code) if send_code else code}).encode()
            req = urllib.request.Request(SITE + "/api/room", data=payload, method="POST",
                headers={"Content-Type": "application/json", "Accept": "application/json",
                         "Origin": SITE, "Referer": SITE + "/",
                         "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"})
            try:
                with urllib.request.urlopen(req, timeout=30) as r:
                    body = r.read().decode("utf-8", "replace")[:300]
                    log(f"synthetic[{label}] join HTTP={r.status} body={body!r}")
            except urllib.error.HTTPError as he:
                body = he.read().decode("utf-8", "replace")[:300]
                log(f"synthetic[{label}] join HTTP={he.code} body={body!r}")
        except Exception as e:
            log(f"synthetic[{label}] failed: {type(e).__name__} {str(e)[:200]}")
        finally:
            if oid is not None:
                try:
                    d1("DELETE FROM members WHERE room = ?", [oid])
                    d1("DELETE FROM orders WHERE id = ? AND buyer = '0'", [oid])
                    log(f"synthetic[{label}] cleanup done")
                except Exception as e:
                    log(f"synthetic[{label}] cleanup failed: {str(e)[:160]}")

    synth_join("test-hex20", "test", lambda: secrets.token_hex(10).upper())
    synth_join("approved-MV-lower-input", "approved", lambda: "MV" + secrets.token_hex(9).upper(), send_code=lambda c: c.lower())
    synth_join("approved-hex20", "approved", lambda: secrets.token_hex(10).upper())
    synth_join("badcode", "approved", lambda: secrets.token_hex(10).upper(), send_code=lambda c: "DEADBEEFDEADBEEFDEAD")

    log("=== done ===")
    return 0

if __name__ == "__main__":
    try:
        rc = main()
    except Exception as e:
        log(f"FATAL {type(e).__name__}: {e}")
        rc = 1
    try:
        open("/tmp/summary.txt", "w", encoding="utf-8").write("\n".join(OUT)[:12000])
    except Exception:
        pass
    sys.exit(rc)
