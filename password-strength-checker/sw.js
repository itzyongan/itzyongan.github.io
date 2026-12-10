// Keep this URL available for browsers updating from the offline release.
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('password-strength-checker-shell-'))
      .map(name => caches.delete(name)));
    await self.registration.unregister();
  })());
});
