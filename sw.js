const CACHE_NAME = 'shinpro-scorecard-v51';
const ASSETS = [
  './',
  './index.html',
  './edu.html',
  './icon-192.png?v=50',
  './icon-512.png?v=50',
  './edu-icon-192.png',
  './edu-icon-512.png',
  './manifest.webmanifest',
  './edu-manifest.webmanifest',
  './shinpro-profile.jpg',
  './poster-curriculum.jpg',
  './poster-intro.jpg',
  './poster-referee.jpg',
  './2027-schedule.jpg',
  './assets/2027-schedule.jpg',
  './assets/cover.jpg',
  './assets/edu-logo-badge.png',
  './assets/intro-poster.jpg',
  './assets/referee-poster.jpg',
  './assets/신프로아카데미_교육신청서_양식.txt',
  './assets/seonjaedo-ticket.jpg'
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
