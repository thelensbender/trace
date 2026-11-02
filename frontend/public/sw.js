const CACHE = "trace-v1";

// Runs once when the helper script is first installed:
// save the offline page so it's ready for later.
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.add("/offline.html")));
  self.skipWaiting();
});

// Runs when the helper script takes over: delete old saved copies.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

// Runs on every request the app makes.
self.addEventListener("fetch", (event) => {
  const req = event.request;

  // Only handle plain page and file requests.
  if (req.method !== "GET") return;

  // Ignore anything not from Trace's own site. This leaves your
  // backend (vehicle data, health check, Socket.io) completely alone.
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Opening a page: try the internet first.
  // If there is no internet, show the saved offline page.
  if (req.mode === "navigate") {
    event.respondWith(fetch(req).catch(() => caches.match("/offline.html")));
    return;
  }

  // App files (scripts and styles): use the saved copy if we have one,
  // otherwise download it and save a copy for next time.
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.match(req).then(
        (saved) =>
          saved ||
          fetch(req).then((res) => {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
            return res;
          })
      )
    );
  }
});