/*
 * HomeNICU — offline-first service worker
 *
 * Strategy: app-shell cache-first.
 *   - All app files (HTML, CSS, JS, manifest, icons) are precached at install.
 *   - Same-origin GET requests are answered from the cache first, so the app
 *     keeps working with no network at all (reload, add/edit records, report,
 *     print).
 *   - Cross-origin requests are never intercepted and never cached.
 *
 * Cache versioning: when any app file changes, bump CACHE_VERSION below.
 * Old "homenicu-*" caches are removed on activate.
 */
const CACHE_VERSION = 'v1';
const CACHE_NAME = 'homenicu-shell-' + CACHE_VERSION;

const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-180.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.indexOf('homenicu-') === 0 && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch (err) {
    return;
  }

  // Same-origin only: external URLs are never intercepted, fetched, or cached.
  if (url.origin !== self.location.origin) return;

  // App navigations: always serve the cached shell (works fully offline).
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html', { ignoreSearch: true })
        .then((cached) => cached || fetch(request))
    );
    return;
  }

  // Static same-origin assets: cache-first, fill the cache on a miss.
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
