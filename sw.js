// bingo 27: funciona sin conexión. Sube la versión al cambiar archivos.
const V = 'bingo27-v4';
const SHELL = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './vendor/supabase.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Página: primero red (para ver cambios), si no hay conexión, caché.
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { caches.open(V).then(c => c.put('./index.html', res.clone())); return res; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Resto (iconos, fuentes de Google): caché primero.
  if (u.origin === location.origin || u.host.includes('fonts.g')) {
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
      if (res.ok || res.type === 'opaque') caches.open(V).then(c => c.put(r, res.clone()));
      return res;
    })));
  }
});
