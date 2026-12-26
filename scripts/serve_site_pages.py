#!/usr/bin/env python3
"""Serve the imported doomplay page snapshot for local Chromium runs.

  /            -> doomplay/site-pages/index.html
  /anything    -> doomplay/assets/anything   (falls back to index.html)

Used by the layout audit workflow so a stylesheet change can be reviewed before
it is deployed to Cloudflare.
"""
import http.server
import os
import pathlib
import socketserver
import sys

REPO = pathlib.Path(__file__).resolve().parent.parent
ROOT = REPO / "doomplay" / "assets"
PAGE = REPO / "doomplay" / "site-pages" / "index.html"
PORT = int(os.environ.get("PORT", "8080"))


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if self.path in ("/", "/index.html"):
            body = PAGE.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        return super().do_GET()

    def log_message(self, fmt, *args):
        sys.stderr.write("%s - %s\n" % (self.address_string(), fmt % args))


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    with Server(("0.0.0.0", PORT), Handler) as httpd:
        print(f"serving {PAGE} + {ROOT} on http://0.0.0.0:{PORT}/", flush=True)
        httpd.serve_forever()
