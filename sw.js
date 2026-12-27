/* Réseau d'abord pour l'app (une mise à jour arrive dès l'ouverture suivante), copie locale sans réseau. Bibliothèques et police : copie locale d'abord. */
const V = 'captures-2', KEEP = /\/(lib|fonts)\/|icon-/;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(['./', 'app.js', 'local.js', 'icons.js', 'manifest.webmanifest', 'fonts/instrument-sans.woff2', 'icon-180.png']))) });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('captures-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const net = () => fetch(e.request, KEEP.test(u.pathname) ? {} : { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(V).then(x => x.put(e.request, c))) } return r }), old = () => caches.open(V).then(c => c.match(e.request, { ignoreSearch: true }));
  e.respondWith(KEEP.test(u.pathname) ? old().then(r => r || net()) : net().catch(() => old().then(r => r || Response.error())));
});
