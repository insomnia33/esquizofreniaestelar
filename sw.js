/* Service Worker — Esquizofrenia Estelar (Multiverso OS v3.0) */
var CACHE_NAME = 'ee-multiverso-v3.2';
var PRECACHE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './multiverse-os.css',
  './cosmos.js',
  './scripts.js',
  './multiverse-os.js',
  './catalog.json',
  './theme.json',
  './favicon.svg',
  './manifest.webmanifest'
];

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(PRECACHE_ASSETS);
    }).catch(function() {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE_NAME; }).map(function(k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function(event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never cache studio editing sessions aggressively
  if (url.pathname.indexOf('studio.') !== -1) return;

  // Cache-first for static local images
  if (/\.(webp|png|jpe?g|svg|gif)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then(function(cached) {
        if (cached) return cached;
        return fetch(req).then(function(res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function(cache) { cache.put(req, copy); });
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-first with offline cache fallback for HTML, CSS, JS, JSON and Markdown
  event.respondWith(
    fetch(req).then(function(res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function(cache) { cache.put(req, copy); });
      }
      return res;
    }).catch(function() {
      return caches.match(req).then(function(cached) {
        return cached || caches.match('./index.html');
      });
    })
  );
});
