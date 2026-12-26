# doomplay — imported from Cloudflare Workers

Imported **all code returned by the Cloudflare API** for Worker script `doomplay`
into GitHub via a GitHub Actions runner (2026-12-25), because this sandbox
cannot reach `api.cloudflare.com` directly.

Fetch script: `../scripts/fetch_cloudflare_worker.py`  
Workflow: `../.github/workflows/import-doomplay.yml` (manual `workflow_dispatch` only)

## Files

| File | What it is |
|---|---|
| `custom-worker.js` | The worker script itself (5,517,735 bytes, sha256 `3d7c424d5a76…`). A compiled/bundled JS file — its tail shows it was built from `custom-worker.ts` (+ `src/receipts.ts`, `src/ticket.ts`, OpenNext/Next.js runtime). |
| `settings.json` | `GET …/workers/scripts/doomplay/settings` — compatibility + bindings. Secret-text values are never returned by Cloudflare; the one sensitive `plain_text` value (`AI_AUTH_SCHEME`) was redacted to `***REDACTED***` by the importer. |
| `deployments.json` | `GET …/workers/scripts/doomplay/deployments` |
| `script-list-item.json` | This script's entry from `GET …/workers/scripts` |
| `IMPORT_INFO.md` | Runner-generated import record (sizes/hashes) |
| `README.md` | This file (written after import) |

## Worker facts (from the imported metadata)

- Handlers: `fetch`, `scheduled` (the scheduled handler runs a receipts task)
- `compatibility_date: 2025-05-05`, flag: `nodejs_compat`, usage: `standard`
- `has_assets: true`, `has_modules: true`, last deployed from `wrangler`
- Created 2026-12-21, modified 2026-12-24 (see `script-list-item.json`)
- Bindings in `settings.json`: `DB` (D1), `ASSETS`, plus plain-text vars
  (`SITE_URL`, `MEDIA_BASE_URL`, `AI_BASE_URL`, `AI_MODEL`, `TG_USERNAME`, …)
  and secret-text vars (names only in `settings.json`): `DRIVE_ID`,
  `GOOGLE_API_KEY`, `HF_TOKEN`, `TG_SECRET`, `TG_TOKEN`

## Frontend assets (Workers Assets) — imported

The browser-facing static files are served by Cloudflare from Workers Assets
(`has_assets: true`, `ASSETS` binding) — they are **not** in the worker script,
so they were fetched separately by crawling the public site
(`../scripts/fetch_frontend_assets.py` via the `Import doomplay frontend assets`
workflow; runner runs 51837117058, 51837227831, 51837333749):

| Path | What |
|---|---|
| `assets/` | 31 files, 3,922,383 bytes, mirroring the URL tree (`_next/static/chunks/`: 16 JS + 2 CSS incl. lazy chunks `02eye…`, `24xs…`, `3e_7…`; `_next/static/media/`: 3 Vazirmatn woff2 + `index.…js` + `ort.min.…mjs`; `/frames/*.jpg`, `/hero-doom.jpg`, `/sw.js`, `/robots.txt`, `/subtitles/Avengers.Doomsday.2026.fa.{srt,vtt}`) |
| `site-pages/index.html` | Snapshot of the only page route (`/`; `#home`/`#rooms` anchors) |
| `ASSETS_MANIFEST.json` | Per-file URL, size, sha256 prefix, content-type |

Verified after import: every `_next/static/…` reference inside the saved
HTML/JS/CSS resolves to a saved file (0 missing).

**Update modal (added manually):** `assets/doomplay-update-modal.js` opens on
every visit — «دووم پلی آپدیت شد … برای دیدن بهترین کیفیت دووم پلی رو آپدیت کنید» — links to <https://llematl.github.io/1080p-Telesync-LMHD-SoftSub/>,
and stops online playback while open (closing it re-enables playback). The player chunk now plays the user-provided MKV (AV1/AAC from uupload; Chrome-class browsers decode MKV natively, Safari/Firefox do not) with the MKV's embedded subtitle extracted to `/subtitles/Avengers.Doomsday.2026.fa.vtt` (1625 cues, exact sync) as the auto-showing track.
Loaded by a `<script defer>` in `site-pages/index.html` and by a tiny loader
appended to the always-loaded entry chunk `_next/static/chunks/1kh4iistgevf_-u5.js`
(SW cache bumped to v5, which also injects the modal script into HTML navigations; modal design is minimal: plain dark card, no badge/icon/animation). ⚠️ Re-running the frontend crawler against the live
site before this modal is deployed there will overwrite that loader chunk —
re-apply it after any re-import.
**Deployed live:** merged to `main` (PR #12) and deployed to the Cloudflare
Worker `doomplay` on 2026-12-26 via `../scripts/deploy_doomplay.py`
(wrangler dry-run gated; versions `850064a2…`, `24b8e838…`, v3 `ed160585…`, v4 minimal modal `24c46be6…`, then v5 (MKV player source + embedded auto subtitle + restore-on-close) `0fffd6e4…` current (entry chunk renamed `-u4` -> `-u5.js` to bust returning-visitor caches; SW v5)).
Live verification passed: `/doomplay-update-modal.js` 200 with the update
link + title, entry chunk contains the loader, `sw.js` is v5, homepage 200, player chunk contains the MKV source + VTT track, live VTT 200, headless-Chrome MKV playback OK (duration 8483.14);
post-deploy settings still show 17 bindings incl. all 5 `secret_text` names.

Runtime downloads that are **not** site assets (fetched by the browser from
CDNs by design, hence not included): ONNX Runtime WASM from jsDelivr
(`env.wasm.wasmPaths` in `assets/_next/static/media/index.…js`), DeepFilterNet
WASM/model from `cdn.mezon.ai`, UVR ONNX model from Hugging Face, media streams.

## What is NOT here

- **Original TypeScript source**: Cloudflare only stores the compiled bundle.
  The bundle ends with `//# sourceMappingURL=custom-worker.js.map`, but the
  sourcemap / `.ts` files are not stored on Cloudflare and cannot be fetched.
  `custom-worker.js` above is therefore the complete code Cloudflare has.
- **Static assets**: now included — see “Frontend assets” above. The server
  bundle alone does not contain them; they were crawled from the live site.

## Re-import

Actions → **Import doomplay from Cloudflare** → Run workflow.
It re-fetches and commits any changes to `doomplay/` on the selected branch.
For the frontend, run **Import doomplay frontend assets** the same way.

> ⚠️ This repository is public. `settings.json` contains plain-text config
> values (URLs, bot username, admin IDs). Review before sharing/deploying.
