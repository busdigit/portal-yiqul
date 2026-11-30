/**
 * SERVICE WORKER: NETWORK-FIRST SHELL WITH OFFLINE FALLBACK
 * Portal Yiqul - Unified Digital Ecosystem Launcher
 */

const CACHE_NAME = 'yiqul-portal-v17';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './bundle.css',
  './bundle.js',
  './assets/icons/icon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './src/styles/style.css',
  './src/styles/landing.css',
  './src/app.js',
  './src/data/defaultApps.js',
  './src/services/storage.js',
  './src/services/sanitizer.js',
  './src/services/security.js',
  './src/services/analytics.js',
  './src/services/animation.js',
  './src/services/spmbService.js',
  './src/services/uploader.js',
  './src/services/cloudSync.js',
  './src/services/firebaseService.js',
  './src/components/Header.js',
  './src/components/SearchRibbon.js',
  './src/components/AppCard.js',
  './src/components/BentoGrid.js',
  './src/components/ModalViewer.js',
  './src/components/AdminPanel.js',
  './src/components/BannerSlider.js',
  './src/components/SpmbModal.js',
  './src/components/JadwalModal.js',
  './src/components/FileUploader.js',
  './src/components/LandingHero.js',
  './src/components/LandingFeatures.js',
  './src/components/PwaInstallPrompt.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Pre-caching static assets shell v14...');
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (!event.request.url.startsWith('http')) return;

  // Gunakan Network-First untuk HTML, JS, dan CSS agar update fitur selalu langsung tampil,
  // dengan fallback instan ke Cache apabila perangkat sedang offline.
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request).then((cachedResponse) => {
          return cachedResponse || caches.match('./index.html');
        });
      })
  );
});
