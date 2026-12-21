const CACHE_NAME = 'shinpro-scorecard-v18';
const ASSETS = [
  './',
  './index.html',
  './icon-192.png',
  './icon-512.png',
  './shinpro-profile.jpg',
  './shinpro-card.jpg',
  './poster-curriculum.jpg',
  './poster-all.jpg',
  './poster-intro.jpg',
  './poster-pro.jpg',
  './poster-coach.jpg',
  './poster-referee.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.pathname.endsWith('manifest.webmanifest')) {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }
  event.respondWith(
    fetch(event.request).then((resp) => {
      const copy = resp.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      return resp;
    }).catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
  );
});
