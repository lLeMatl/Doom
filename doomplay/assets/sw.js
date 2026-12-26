const CACHE_NAME = "doomplay-public-shell-v4";
const SHELL_URL = new URL("/", self.location.origin).href;
const PUBLIC_ASSET = /^\/_next\/static\/.+\.(?:js|css|woff2)$/i;
const PUBLIC_IMAGES = new Set([
  "/hero-doom.jpg",
  "/frames/frame-1.jpg",
  "/frames/frame-2.jpg",
  "/frames/frame-3.jpg",
  "/frames/frame-4.jpg",
  "/frames/quality-compare.jpg",
]);

function isPublicAsset(url) {
  return PUBLIC_ASSET.test(url.pathname) || PUBLIC_IMAGES.has(url.pathname);
}

const MODAL_SCRIPT = '<script src="/doomplay-update-modal.js?v=4" defer></script>';
function injectModal(html, response) {
  if (!html.includes("</body>") || html.includes("doomplay-update-modal")) return null;
  const injected = html.replace("</body>", MODAL_SCRIPT + "</body>");
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  return new Response(injected, { status: response.status, statusText: response.statusText, headers });
}

async function savePublic(cache, request, response) {
  if (response.ok && response.type === "basic") {
    await cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // The route is statically rendered; cache only the public shell. A failed
    // network fetch must not prevent installing the worker during an update.
    try {
      const request = new Request(SHELL_URL, { cache: "no-store" });
      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        const html = await response.clone().text();
        await cache.put(request, injectModal(html, response) || response.clone());
        const assets = new Set();
        for (const match of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
          try {
            const asset = new URL(match[1], self.location.origin);
            if (asset.origin === self.location.origin && !asset.search && isPublicAsset(asset)) {
              assets.add(asset.href);
            }
          } catch {
            // Ignore malformed or non-URL references from HTML.
          }
        }
        await Promise.all([...assets].map(async (asset) => {
          try {
            const assetRequest = new Request(asset, { cache: "no-store" });
            await savePublic(cache, assetRequest, await fetch(assetRequest));
          } catch {
            // A failed optional asset must not prevent the shell from installing.
          }
        }));
      }
    } catch {
      // No first-visit offline guarantee; normal online load remains available.
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("doomplay-public-shell-") && key !== CACHE_NAME) {
        await caches.delete(key);
      }
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.search || url.hash) return;

  // Never cache API, invite-query, session, payment, subtitle, or HLS routes.
  const isShellNavigation = request.mode === "navigate" && url.pathname === "/";
  if (!isShellNavigation && !isPublicAsset(url)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (isShellNavigation) {
      try {
        const response = await fetch(request);
        let out = response;
        try {
          const injected = injectModal(await response.clone().text(), response);
          if (injected) out = injected;
        } catch {}
        await savePublic(cache, new Request(new URL("/", self.location.origin)), out);
        return out;
      } catch {
        return (await cache.match(SHELL_URL)) || Response.error();
      }
    }

    const cached = await cache.match(request);
    if (cached) return cached;
    return savePublic(cache, request, await fetch(request));
  })());
});
