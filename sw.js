// Internetsiz ishlash: hamma fayllar birinchi ochilishda saqlanadi.
const V = 'savobla-b2adffa3af';
const FILES = ["./", "./_expo/static/js/web/index-40f7a47df34128c568d2a71f85c52c9b.js", "./favicon.png", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./index.html", "./manifest.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
