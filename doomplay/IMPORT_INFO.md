# Cloudflare Worker import: doomplay

- Fetched (UTC): 2026-12-25T19:21:46.635358+00:00
- Source: Cloudflare API v4 `GET /accounts/{account_id}/workers/scripts/doomplay`
- Fetched by: GitHub Actions runner (workflow: import-doomplay), script: scripts/fetch_cloudflare_worker.py

## Files

- `custom-worker.js` — 5517735 bytes, sha256[:12]=3d7c424d5a76
- `settings.json` — 2222 bytes, sha256[:12]=57598dc10754
- `deployments.json` — 4931 bytes, sha256[:12]=66543caca425
- `script-list-item.json` — 710 bytes, sha256[:12]=7df06d42f54d

## Notes

- `settings.json` / `deployments.json` / `script-list-item.json` fetched separately if the API returned them; secret/sensitive binding values are redacted to `***REDACTED***`.
- Absence of `metadata.json` means Cloudflare returned the script as a single compiled part (no multipart metadata part).
- WARNING: this repo is public. Review `metadata.json` for plain-text bindings before sharing/deploying.
- Re-import: run the `Import doomplay from Cloudflare` workflow manually (workflow_dispatch).
