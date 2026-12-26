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
| `assets/` | 34 files, 5,632,675 bytes, mirroring the URL tree (`_next/static/chunks/`: 16 JS + 2 CSS incl. lazy chunks `02eye…`, `24xs…`, `3e_7…`; `_next/static/media/`: 3 Vazirmatn woff2 + `index.…js` + `ort.min.…mjs`; `/frames/*.jpg`, `/hero-doom.jpg`, `/sw.js`, `/robots.txt`, `/subtitles/Avengers.Doomsday.2026.fa.{srt,vtt}`) |
| `site-pages/index.html` | Snapshot of the only page route (`/`; `#home`/`#rooms` anchors) |
| `ASSETS_MANIFEST.json` | Per-file URL, size, sha256 prefix, content-type |

Verified after import: every `_next/static/…` reference inside the saved
HTML/JS/CSS resolves to a saved file (0 missing).

**Update modal — removed in v6:** the entry modal (and its playback blocker)
was deleted on purpose: the player streams two HEVC MP4 parts hosted on the GitHub Release
`movie-hevc-v1` (x265 fast CRF19 from the user MKV, AAC copied; parts
1,142,237,955 + 1,104,780,763 bytes) sequentially — part1 ends, part2
starts automatically with the shifted subtitle (994+631 cues). Full playback for free viewers lives on the GitHub Pages site (`../docs/`, mirrored at repo-root `index.html` because the Pages source on GitHub is `main:/` — https://llematl.github.io/Doom/) — same sequential HEVC player (parts straight from the Release) with a pre-play notice to turn VPN off; the Cloudflare free-watch CTA redirects there (with `?start=` resume), the 15-minute preview also redirects there (`?preview=1`, since v12) while multi-person paid room playback remains in the Cloudflare player and single-person ticket rooms redirect to the same Pages player (since v14). The Pages player mirrors the Cloudflare player UI (same controls + Audio Lab with EQ/presets/meters, WebAudio when the release assets are CORS-readable) and has no preview/tickets explanatory paragraph. No modal script, loader, or SW injection remains;
entry chunk renamed `-u5` -> `-u6.js` (v6) -> `-u7.js` and SW bumped
to v7 to bust returning-visitor caches.
**Deployed live:** merged to `main` (PR #12) and deployed to the Cloudflare
Worker `doomplay` on 2026-12-26 via `../scripts/deploy_doomplay.py`
(wrangler dry-run gated; versions `850064a2…`, `24b8e838…`, v3 `ed160585…`,
v4 minimal modal `24c46be6…`, v5 MKV player `0fffd6e4…`, v6 modal-removed
`74003b82…`, then ticket fix `17fe6e60…`, then HEVC two-part player `72e3b167…`, then GitHub Pages full player + CF redirect `cf89ad05…`, then favicon/CORS-probe fixes (Chromium debug #43), then v9 CTA placement fix (preview link below the CTA row, centered; texts unchanged), then v10 preview-15min cap + sound guard + Pages preview mode/bottom-bar fix, then v11 audio-lab reset/persistence improvements, then v12 preview (15-min) also plays in the GitHub Pages player, then v13 sample gallery replaced with the 4 MarvelVerse sample photos (comparison image removed, exactly 4 frames shown), then v14 Polaris/MarvelVerse sample card + VPN badges on ticket cards + single-room playback on GitHub Pages + 2-minute ticket auto-approval with admin notification, then v15 startup VPN banner removed + Chromium-polished sticky header + Telegram channel-membership gate (@lPolarisHQl) before start/buy, then v16 gold/deep-green palette + v17 responsive header (burger menu <=1100px, fitted 320px bar, proper dropdown panel) user-specified hero crop (736x600 bottom frame, optimized JPEG), then v18 more cloak-green components (green secondary accents and green player controls, gold kept for primary CTAs) and v19 header layout (burger at right corner, brand centered, ورود با بلیت at left corner, support moved into hamburger menu), then v20 obsessive header polish (unified 44/42/40px control heights+radii, nowrap ورود با بلیت, compact 340px step, block brand svg) and softer muted sample/affiliate card gradients, then v21 deterministic burger box-sizing and v22 <=730px free-space brand centering with tighter 380/340px steps current).
Live verification passed: `/doomplay-update-modal.js` returns 404, entry chunk
contains no loader, `sw.js` is v8 with no modal injection, homepage 200,
player chunk contains the HEVC part1 (movie-hevc-v1) source + part1 VTT track,
live part1 VTT 200, HEVC part1 Range 206 + ffprobe codec=hevc 1920x1080;
post-deploy settings still show 17 bindings incl. all 5 `secret_text` names.
Ticket fix (2026-12-26): promo reissue and /history no longer resend expired
(`expires` passed) ticket codes; an expired MV promo ticket now triggers a
fresh ticket instead of resending the dead code. Live D1 diagnosis (issues
#27-#29) confirmed join validation itself was correct (synthetic fresh
`test`/`approved`/MV codes join HTTP 200; 99/113 approved tickets had
passed their 24h-after-first-entry expiry).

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
