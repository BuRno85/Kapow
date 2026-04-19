// Simple service worker to enable PWA installation
self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', (e) => {
  // Required fetch handler for PWA installability
  e.respondWith(fetch(e.request).catch(() => {
    // Basic offline support fallback could be added here
  }));
});
