/*!
 * ResaleNet Mobile — Service Worker (v2.0.0)
 * Offline-first static cache. No external hosts: every precached URL is relative to this app.
 * Bump CACHE_VERSION when any precached file changes; old caches are removed on activate.
 */
'use strict';

var CACHE_VERSION = '2.0.0';
var CACHE_NAME = 'resalenet-mobile-v' + CACHE_VERSION;
var CACHE_PREFIX = 'resalenet-mobile-';

/* Every local asset the app needs. Keep in sync with the package files (tests/test_app_v2.js checks this list). */
var PRECACHE = [
  './',
  './index.html',
  './css/app.css',
  './js/fees.js',
  './js/app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/splash-1170x2532.png',
  './icons/splash-750x1334.png',
  './icons/shot-390x844.png',
  './icons/shot-360x800.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        /* Remove every older resalenet-mobile-* cache so a version switch leaves only the current one. */
        if (key !== CACHE_NAME && key.indexOf(CACHE_PREFIX) === 0) {
          return caches.delete(key);
        }
        return Promise.resolve(false);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

/* Cache-first for same-origin GET requests. Falls back to the network only on a cache miss,
   and to the cached shell when the network is unavailable. */
self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url;
  try {
    url = new URL(req.url);
  } catch (err) {
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, copy);
          });
        }
        return res;
      }).catch(function () {
        if (req.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      });
    })
  );
});

self.addEventListener('message', function (event) {
  var data = event.data;
  if (data === 'SKIP_WAITING' || (data && data.type === 'SKIP_WAITING')) {
    self.skipWaiting();
    return;
  }
  if (data && data.type === 'GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: CACHE_VERSION, cache: CACHE_NAME });
  }
});
