# Cloudflare Worker import: doomplay

- Fetched (UTC): 2026-12-26T19:17:06.256392+00:00
- Source: Cloudflare API v4 `GET /accounts/{account_id}/workers/scripts/doomplay`
- Fetched by: GitHub Actions runner (workflow: import-doomplay), script: scripts/fetch_cloudflare_worker.py

## Files

- `custom-worker.js` — 5767059 bytes, sha256[:12]=11c7ec53afcf
- `settings.json` — 2222 bytes, sha256[:12]=57598dc10754
- `deployments.json` — 4932 bytes, sha256[:12]=887aee5f64f7
- `script-list-item.json` — 710 bytes, sha256[:12]=1f4df9679595

## Notes

- `settings.json` / `deployments.json` / `script-list-item.json` fetched separately if the API returned them; secret/sensitive binding values are redacted to `***REDACTED***`.
- Absence of `metadata.json` means Cloudflare returned the script as a single compiled part (no multipart metadata part).
- WARNING: this repo is public. Review `metadata.json` for plain-text bindings before sharing/deploying.
- Re-import: run the `Import doomplay from Cloudflare` workflow manually (workflow_dispatch).
