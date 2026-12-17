// Internetsiz ishlash: hamma fayllar birinchi ochilishda saqlanadi.
const V = 'savobla-e01de702ac';
const FILES = ["./", "./_expo/static/js/web/index-69921b61195d35cc26c4f075ff7866f5.js", "./favicon.png", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./index.html", "./manifest.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
