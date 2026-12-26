const CACHE_NAME = 'quiz-alex-v1';
const ASSETS = [
  './',
  './index.html',
  './domande-alex.json',
  './domande-alex.js',
  './manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
