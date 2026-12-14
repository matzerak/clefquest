/* Clef Quest 0.1.15 – Service Worker: macht die App offline verfügbar.
   Jeder Versionsordner hat seinen eigenen Cache; alte Caches desselben Ordners werden gelöscht. */
const PREFIX = 'clefquest:' + self.registration.scope;
const CACHE = PREFIX + ':0.1.15-55aa5753';  // Inhalts-Kennung: neuer Cache, sobald sich eine Datei ändert
const SHELL = ['./', 'index.html', 'settings.md', 'news.md', 'kurzerklärt.md', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'bilder/beat-modus.jpg', 'bilder/bonusnoten.jpg', 'bilder/einzaehlen.jpg', 'bilder/levelkarte.jpg', 'bilder/spiel.jpg', 'bilder/tonnamen.jpg', 'bilder/training.jpg', 'bilder/vorschau.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Eigene Dateien: sofort aus dem Cache, im Hintergrund aktualisieren. Google Fonts: einmal laden, dann aus dem Cache.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin && url.pathname.endsWith('.md')) {
    // settings.md, news.md, kurzerklärt.md: immer zuerst frisch vom Server, sonst aus dem Cache
    e.respondWith(caches.open(CACHE).then(c => fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => c.match(req, { ignoreSearch: true }))));
  } else if (url.origin === location.origin) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req, { ignoreSearch: true });
      const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => null);
      return hit || (await net) || c.match('index.html');
    }));
  } else if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      c.put(req, res.clone());
      return res;
    }));
  }
});
