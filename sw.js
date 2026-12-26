// Network first so content is never stale; the cache is only the offline fallback. Bump V to drop old copies.
const V = 'dcc-v6';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('dcc-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  e.respondWith(fetch(q).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(V).then(c => c.put(q, copy))); }
    return r;
  }).catch(() => caches.match(q).then(hit => hit || (q.mode === 'navigate' ? caches.match(q, { ignoreSearch: true }) : null)).then(hit => hit || Response.error())));
});
