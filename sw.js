/* Cadence — service worker : l'appli s'ouvre même sans connexion.
   - La page est d'abord demandée au réseau (pour avoir la dernière version), sinon prise dans le cache.
   - Les sons et les icônes viennent du cache dès qu'ils ont été chargés une fois.
   - Polices et bibliothèque MP3 : cache, mis à jour en arrière-plan. */
const VERSION = 'cadence-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon.png', './sounds/index.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'cadence-sons').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Page de l'appli : réseau d'abord, cache si hors ligne
  if (req.mode === 'navigate' || (url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname))) {
    e.respondWith(fetch(req.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put('./index.html', c)); } return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }

  // Sons des instruments : cache d'abord (ils ne changent jamais), gardés d'une version à l'autre
  if (url.origin === location.origin && url.pathname.includes('/sounds/') && url.pathname.endsWith('.mp3')) {
    e.respondWith(caches.open('cadence-sons').then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }

  // Le reste (icônes, index des sons, polices, bibliothèque MP3) : cache, puis mise à jour en arrière-plan
  const cacheable = url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(url.host);
  if (!cacheable) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  })));
});
