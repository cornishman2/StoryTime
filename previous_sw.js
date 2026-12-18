// Story Fairy service worker: keeps the app working with no signal.
const CACHE = 'storytime-cache-v4-253';
const FILES = ['./', './index.html', './story-1.js?v=4.253', './story-2.js?v=4.253', './story-3.js?v=4.253', './story-4.js?v=4.253', './story-5.js?v=4.253', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './privacy.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => fetch(f, {cache:'reload'}).then(r => { if (!r.ok) throw new Error(f); return c.put(f, r); })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  if (e.request.mode === 'navigate') {
    // Newest page when there's signal, the saved copy when there isn't.
    e.respondWith(fetch(e.request.url, {cache:'reload'}).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('./index.html', c)); return r; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
