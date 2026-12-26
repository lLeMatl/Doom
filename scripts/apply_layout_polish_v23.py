#!/usr/bin/env python3
"""Append the v23 layout polish block to the landing stylesheet and version it.

- appends `-- <block> --` overrides (they win over earlier equal-specificity rules)
- renames the stylesheet to *-v23.css and repoints every reference
  (worker build manifest, page snapshot, asset manifest)
- bumps the service-worker cache name so returning visitors fetch fresh assets
"""
import hashlib
import json
import pathlib
import re
import sys

REPO = pathlib.Path(__file__).resolve().parent.parent
CHUNKS = REPO / "doomplay" / "assets" / "_next" / "static" / "chunks"
OLD_CSS = CHUNKS / "1gcuxgtvs5-ao-v22.css"
NEW_CSS = CHUNKS / "1gcuxgtvs5-ao-v23.css"

BLOCK = """
/* ==================== doomplay layout polish v23 (dp-layout-v23) ====================
   Appended after the compiled stylesheet: same specificity, later source order,
   so it only refines spacing/alignment of the public landing page. */

:root{--dp-radius:18px}

/* ---- room cards: one rhythm, price pinned to the bottom ---- */
.plan{display:flex;flex-direction:column;justify-content:center;min-height:150px;padding:20px 24px;border-radius:var(--dp-radius)}
.plan strong{line-height:1.55}
.plan .feature{margin:6px 0 10px;flex-wrap:wrap;row-gap:6px}
.plan .netbadge{margin-bottom:12px;align-self:flex-start}
.plan .cost{margin-top:auto;line-height:1.4}
.plan .ticketArt{opacity:.92;pointer-events:none}
@media (max-width:1150px){.plan{padding:18px 20px;min-height:144px}}

/* ---- hero + rooms: centered composition up to tablet width instead of the
   right-aligned 380px block that used to sit on top of the artwork ---- */
@media (min-width:731px) and (max-width:1024px){
  .poster{height:clamp(420px,64vw,560px);background-position:50% 18%}
  .hero{justify-content:center;align-items:flex-start;height:auto;min-height:0;padding-top:clamp(200px,34vw,320px);padding-bottom:0}
  .details{width:100%;max-width:600px;text-align:center}
  .movie{align-items:center;width:auto;margin:0 auto 20px}
  .meta,.cta{justify-content:center}
  .details p{margin:16px auto 22px;max-width:94%}
  .rooms{max-width:600px;margin-inline:auto;padding-top:34px}
  .title{margin-bottom:16px}
  .plans{grid-template-columns:1fr;gap:14px}
}

/* ---- phones: a touch tighter, cards keep their own width ---- */
@media (max-width:730px){
  .rooms{max-width:560px;padding-top:30px}
  .plans{gap:12px}
  .title button{flex:none}
}

/* ---- sample frames: symmetrical 2x2 gallery above phone width ---- */
@media (min-width:731px){
  section.wrap > div[style*="auto-fit"]{grid-template-columns:repeat(2,minmax(0,1fr))!important;max-width:920px}
}

/* ---- long copy: comfortable line length and section rhythm ---- */
@media (min-width:731px){
  section.wrap h2,section.wrap p{max-width:660px!important}
}
section.wrap + section.wrap{margin-top:6px}
footer{margin-top:44px!important}
"""


def main():
    css = OLD_CSS.read_text(encoding="utf-8")
    if "dp-layout-v23" in css:
        print("v23 block already present; nothing to do")
        return 0
    NEW_CSS.write_text(css.rstrip("\n") + "\n" + BLOCK, encoding="utf-8")
    OLD_CSS.unlink()
    print(f"wrote {NEW_CSS.name} ({NEW_CSS.stat().st_size} bytes)")

    old_name, new_name = OLD_CSS.name, NEW_CSS.name

    # worker build manifest (two references: client router module maps)
    worker = REPO / "doomplay" / "custom-worker.js"
    src = worker.read_text(encoding="utf-8")
    n = src.count(old_name)
    if n == 0:
        sys.exit("ERROR: no stylesheet reference in custom-worker.js")
    worker.write_text(src.replace(old_name, new_name), encoding="utf-8")
    print(f"custom-worker.js: repointed {n} reference(s)")

    # page snapshot kept in the repo for reference
    page = REPO / "doomplay" / "site-pages" / "index.html"
    html = page.read_text(encoding="utf-8")
    m = html.count(old_name)
    if m:
        page.write_text(html.replace(old_name, new_name), encoding="utf-8")
        print(f"site-pages/index.html: repointed {m} reference(s)")

    # service worker cache name (forces a fresh shell for returning visitors)
    sw = REPO / "doomplay" / "assets" / "sw.js"
    swsrc = sw.read_text(encoding="utf-8")
    swsrc2 = re.sub(r'doomplay-public-shell-v\d+', "doomplay-public-shell-v23", swsrc)
    if swsrc2 == swsrc:
        sys.exit("ERROR: service worker cache name not bumped")
    sw.write_text(swsrc2, encoding="utf-8")
    print("sw.js: cache name -> doomplay-public-shell-v23")

    # asset manifest
    manifest_path = REPO / "doomplay" / "ASSETS_MANIFEST.json"
    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    body = NEW_CSS.read_bytes()
    digest = hashlib.sha256(body).hexdigest()[:16]
    updated = 0

    def walk(node):
        nonlocal updated
        if isinstance(node, dict):
            for k, v in node.items():
                if isinstance(v, str) and old_name in v:
                    node[k] = v.replace(old_name, new_name)
                    updated += 1
                elif k in ("bytes", "size", "length") and isinstance(v, int) and updated and False:
                    pass
                else:
                    walk(v)
        elif isinstance(node, list):
            for it in node:
                walk(it)

    walk(data)
    manifest_path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"ASSETS_MANIFEST.json: repointed {updated} reference(s); new sha256 prefix {digest}")

    # deploy verification markers
    dep = REPO / "scripts" / "deploy_doomplay.py"
    dsrc = dep.read_text(encoding="utf-8")
    pair = [
        ('check("sw cache v22", urllib.parse.urljoin(base, "sw.js"), b"doomplay-public-shell-v22")',
         'check("sw cache v23", urllib.parse.urljoin(base, "sw.js"), b"doomplay-public-shell-v23")'),
        ('check("landing CSS sticky header (v22)", urllib.parse.urljoin(base, "_next/static/chunks/1gcuxgtvs5-ao-v22.css"), b"position:sticky")',
         'check("landing CSS sticky header (v23)", urllib.parse.urljoin(base, "_next/static/chunks/1gcuxgtvs5-ao-v23.css"), b"position:sticky")'),
        ('check("landing CSS v22 green/gold palette", urllib.parse.urljoin(base, "_next/static/chunks/1gcuxgtvs5-ao-v22.css"), b"--green:#3cb179")',
         'check("landing CSS v23 green/gold palette", urllib.parse.urljoin(base, "_next/static/chunks/1gcuxgtvs5-ao-v23.css"), b"--green:#3cb179")'),
        ('check("landing CSS brand link (v22)", urllib.parse.urljoin(base, "_next/static/chunks/1gcuxgtvs5-ao-v22.css"), b".brand-link")',
         'check("landing CSS brand link (v23)", urllib.parse.urljoin(base, "_next/static/chunks/1gcuxgtvs5-ao-v23.css"), b".brand-link")\n'
         '    check("landing CSS layout polish block (v23)", urllib.parse.urljoin(base, "_next/static/chunks/1gcuxgtvs5-ao-v23.css"), b"dp-layout-v23")\n'
         '    check("homepage links the v23 stylesheet", base, b"1gcuxgtvs5-ao-v23.css")'),
    ]
    for old, new in pair:
        if old not in dsrc:
            sys.exit(f"ERROR: deploy check not found: {old[:70]}")
        dsrc = dsrc.replace(old, new)
    dep.write_text(dsrc, encoding="utf-8")
    print("deploy_doomplay.py: verification updated for v23")
    return 0


if __name__ == "__main__":
    sys.exit(main())
