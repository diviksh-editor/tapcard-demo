/* Retired: the owner app is no longer installable. This worker clears its caches and unregisters itself. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil((async () => {
  try { const keys = await caches.keys(); await Promise.all(keys.map(k => caches.delete(k))); } catch (e) {}
  try { await self.registration.unregister(); } catch (e) {}
})()));
