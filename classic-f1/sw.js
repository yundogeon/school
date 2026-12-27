// keeps the last good copy of the game on the device: the newest version from the network first, the kept one when there is no network
const KEEP = 'classic-f1';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(KEEP).then((c) => c.addAll(['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'])).catch(() => { })); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(new URL('./', location).pathname)) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); caches.open(KEEP).then((c) => c.put(e.request.mode === 'navigate' ? './' : e.request, k)); } return r; }).catch(() => caches.match(e.request.mode === 'navigate' ? './' : e.request)));
});
