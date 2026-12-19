'use strict';

// Bu GitHub Pages projesinin dışındaki sitelere ve kur isteklerine dokunma.
const root = new URL(self.registration.scope);
const prefix = 'hesap-pwa:' + root.pathname + ':';
const cacheName = prefix + 'v1';
const page = new URL('index.html', root).href;
const assets = [
  'manifest.webmanifest', 'icons/hesap-192.png', 'icons/hesap-512.png',
  'icons/hesap-maskable.png', 'icons/apple-touch-icon.png'
].map(path => new URL(path, root).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.add(new Request(page, { cache: 'reload' }));
    // Eksik bir simge hesap makinesinin çevrimdışı açılmasını engellemesin.
    await Promise.allSettled(assets.map(url => cache.add(new Request(url, { cache: 'reload' }))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

// Önce ağı dene. Böylece yeni yayınlar sonraki açılışta görünür.
async function fetchWithFallback(request, key) {
  const cache = await caches.open(cacheName);
  const saved = await cache.match(key);
  const controller = new AbortController();
  const timer = saved && setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(request, { cache: 'no-cache', signal: controller.signal });
    clearTimeout(timer);
    if (!response.ok) return saved || response;
    if (!response.redirected && response.status === 200 && response.type === 'basic') {
      try { await cache.put(key, response.clone()); } catch { /* Depolama alanı dolu olabilir. */ }
    }
    return response;
  } catch {
    return saved || Response.error();
  } finally {
    clearTimeout(timer);
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== root.origin) return;
  url.search = '';
  if (request.mode === 'navigate' && (url.href === root.href || url.href === page)) {
    event.respondWith(fetchWithFallback(request, page));
  } else if (assets.includes(url.href)) {
    event.respondWith(fetchWithFallback(request, url.href));
  }
});
