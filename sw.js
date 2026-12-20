// App ADA: guarda só o "invólucro" (esta página e os ícones). Os dados vêm sempre do servidor da ADA.
const V = 'ada-app-v10', BASE = ['/', '/bo', '/manifest.webmanifest', '/ada-192.png', '/ada-512.png', '/offline.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;   // nunca interfere com o Backoffice nem com a Área
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).catch(() => caches.match(u.pathname.startsWith('/bo') ? '/bo' : '/').then(r => r || caches.match('/offline.html')))); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
