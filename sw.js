// Minimal service worker: it exists so Chrome offers the real install prompt.
// It never caches a response, so a new version of the app shows up on the next open.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
    event.respondWith(fetch(event.request));
});
