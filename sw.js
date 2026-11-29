// Versioned application shell; product data remains in Firestore.
const CACHE = "rateboard-v2.5.1";
const CDN_CACHE = "rateboard-static-cdn-v1";
const APP_FILES = [
  "./", "./index.html", "./tailwind.css", "./app.js", "./firebase-config.js",
  "./data/synonyms.js", "./voice.js", "./smart-search.js", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png"
];
const scope = self.registration.scope;
const shell = new Set(APP_FILES.map(path => new URL(path, scope).href));
const home = new URL("./index.html", scope).href;
const tutorialAssets = new Set(["./tutorial.js","./tutorial-steps.js","./tutorial.css"].map(path => new URL(path, scope).href));
const isFirebaseModule = url => url.origin === "https://www.gstatic.com" &&
  url.pathname.startsWith("/firebasejs/10.12.2/");
const isFont = url => ["fonts.googleapis.com", "fonts.gstatic.com"].includes(url.hostname);

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(APP_FILES.map(path => new Request(new URL(path, scope), {cache:"reload"})))));
  // Existing tabs keep their version until closed.
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => /^rateboard-v/.test(key) && key !== CACHE)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
async function cacheFirst(request, cacheName, key = request) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(key);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) {
    try { await cache.put(key, response.clone()); } catch (_) {}
  }
  return response;
}
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (request.mode === "navigate" && url.origin === self.location.origin &&
      (url.pathname === new URL(scope).pathname || url.pathname === new URL(home).pathname)) {
    event.respondWith(cacheFirst(request, CACHE, home));
    return;
  }
  // Tutorial assets are never precached; cache only after an explicit request.
  if (tutorialAssets.has(url.href) || shell.has(url.href)) {
    event.respondWith(cacheFirst(request, CACHE));
    return;
  }
  if (isFirebaseModule(url)) {
    event.respondWith(cacheFirst(request, CDN_CACHE));
    return;
  }
  // Preserve font stale-while-revalidate; no auth/API responses cached.
  if (isFont(url)) {
    const refresh = caches.open(CDN_CACHE).then(async cache => {
      const response = await fetch(request);
      if (response.ok || response.type === "opaque") {
        try { await cache.put(request, response.clone()); } catch (_) {}
      }
      return response;
    });
    event.waitUntil(refresh.catch(() => {}));
    event.respondWith(caches.open(CDN_CACHE).then(async cache =>
      await cache.match(request) || refresh));
  }
});
