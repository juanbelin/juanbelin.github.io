/*
 * Kill-switch for the service worker left behind by the old Jekyll Chirpy blog.
 * Browsers re-download the service worker script from this same URL; this
 * version takes over immediately, deletes every cache the old one created,
 * unregisters itself and reloads open tabs so they get the live site.
 */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) => client.navigate(client.url));
  })());
});
