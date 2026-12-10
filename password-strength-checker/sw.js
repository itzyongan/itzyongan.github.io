const PREFIX = 'password-strength-checker-shell-';
const CACHE = PREFIX + 'v7';
const scope = self.registration.scope;
const files = ['index.html', 'offline.js?v=1', 'manifest.json?v=2', 'favicon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const assets = new Set(files.map(file => new URL(file, scope).href));
const index = new URL('index.html', scope).href;

function precache(cache) {
  // addAll commits the complete batch or leaves the cache untouched.
  return cache.addAll([...assets].map(url => new Request(url, {
    cache: 'reload', redirect: 'error', credentials: 'same-origin'
  })));
}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(precache));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(PREFIX) && name !== CACHE)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const path = url.origin + url.pathname;
  const home = request.mode === 'navigate' && (path === scope || path === index);
  const key = home ? index : url.href;
  if (!assets.has(key)) return;

  event.respondWith((async () => {
    try {
      const cached = await caches.match(key, { cacheName: CACHE });
      if (cached) return cached;
    } catch { /* Storage may be unavailable. Try the network. */ }
    try {
      return await fetch(request);
    } catch {
      return new Response('Offline copy unavailable. Reconnect and reopen this app.', {
        status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type !== 'check-offline' || !event.ports[0]) return;
  event.waitUntil((async () => {
    let ready = false;
    try {
      const cache = await caches.open(CACHE);
      const keys = new Set((await cache.keys()).map(request => request.url));
      ready = [...assets].every(url => keys.has(url));
      if (!ready && event.data.online) {
        await precache(cache);
        ready = true;
      }
    } catch { /* A failed repair can be retried on reconnect. */ }
    event.ports[0].postMessage(ready);
  })());
});
