/* Offline-Speicher der Sportheim-Zettel-App.
   Beim ersten Öffnen mit Internet wird die App auf dem Gerät abgelegt.
   Danach startet sie immer aus diesem Speicher (auch ohne Internet) und holt sich
   im Hintergrund eine neuere Version, sobald Internet da ist. Die neue Version gilt ab dem nächsten Start.
   Wichtig: Bei neuen oder umbenannten Dateien die Liste FILES anpassen und VERSION hochzählen. */
const VERSION = "zettel-v3";
const FILES = [
  "./", "index.html", "fonts.css", "manifest.json", "logo.png", "icon-192.png", "icon-512.png",
  "fonts/barlow-condensed-latin-600-normal.woff2", "fonts/barlow-condensed-latin-700-normal.woff2",
  "fonts/source-sans-3-latin-400-normal.woff2", "fonts/source-sans-3-latin-600-normal.woff2",
  "fonts/source-sans-3-latin-700-normal.woff2"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cached = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req)
      .then(res => { if (res.ok) cache.put(req, res.clone()); return res; })
      .catch(() => cached);
    e.waitUntil(fresh.catch(() => {}));
    return cached || fresh;
  }));
});
