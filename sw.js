// Internetsiz ishlash: hamma fayllar birinchi ochilishda saqlanadi.
const V = 'savobla-8e2b59596e';
const FILES = ["./", "./_expo/static/js/web/index-c34820d2fc1fcb31f0242f49e46c0617.js", "./favicon.png", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./index.html", "./manifest.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
