// The Noonwire service worker (ADR-014): read the last editions offline.
// - On install it caches the list from /offline-pages.json (app shell + last 7 editions in both languages).
// - Pages: network first, so a new edition shows at once; the cached copy is used when offline.
// - Images, icons and fonts: cache first.
// - When the list changes (a new edition was built), the cache is refreshed in the background.
const CACHE = 'noonwire-v1';
const LIST = '/offline-pages.json';

async function refresh() {
  const res = await fetch(LIST, { cache: 'no-store' });
  if (!res.ok) return;
  const { version, urls } = await res.json();
  const cache = await caches.open(CACHE);
  const seen = await cache.match('/__version');
  if (seen && (await seen.text()) === version) return;
  // One by one, so one missing page does not stop the rest.
  await Promise.all(urls.map((u) => cache.add(u).catch(() => undefined)));
  await cache.put('/__version', new Response(version));
}

self.addEventListener('install', (event) => {
  event.waitUntil(refresh().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

let lastRefresh = 0;

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !isFont) return;

  if (req.mode === 'navigate') {
    // At most once an hour, check whether a newer edition was published.
    if (Date.now() - lastRefresh > 60 * 60 * 1000) {
      lastRefresh = Date.now();
      event.waitUntil(refresh().catch(() => undefined));
    }
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(async () => (await caches.match(req, { ignoreSearch: true })) ?? caches.match('/offline')),
    );
    return;
  }

  if (isFont || /\.(?:png|jpe?g|svg|webp|woff2?)$/.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ??
          fetch(req).then((res) => {
            if (res.ok || res.type === 'opaque') {
              const copy = res.clone();
              caches.open(CACHE).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
  }
});
