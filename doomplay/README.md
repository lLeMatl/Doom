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

## What is NOT here

- **Original TypeScript source**: Cloudflare only stores the compiled bundle.
  The bundle ends with `//# sourceMappingURL=custom-worker.js.map`, but the
  sourcemap / `.ts` files are not stored on Cloudflare and cannot be fetched.
  `custom-worker.js` above is therefore the complete code Cloudflare has.
- **Static assets** (`has_assets: true`, `ASSETS` binding): worker assets are
  stored separately from the script and are not part of the script multipart
  response, so they are not included here.

## Re-import

Actions → **Import doomplay from Cloudflare** → Run workflow.
It re-fetches and commits any changes to `doomplay/` on the selected branch.

> ⚠️ This repository is public. `settings.json` contains plain-text config
> values (URLs, bot username, admin IDs). Review before sharing/deploying.
