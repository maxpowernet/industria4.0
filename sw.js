/*
 * Service Worker — guarda todos os arquivos do site para abrir instantaneamente
 * e funcionar 100% offline (depois da primeira visita por http/https).
 *
 * Estratégia "stale-while-revalidate": responde na hora com o que está no cache
 * e atualiza o cache em segundo plano; a nova versão aparece na visita seguinte.
 * Se mudar a LISTA de arquivos, aumente CACHE_VERSION.
 */
const CACHE_VERSION = 'revolucoes-v1';

const ASSETS = [
  './',
  'index.html',
  'styles.css',
  'data.js',
  'scenes.js',
  'app.js',
  'favicon.svg',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_VERSION).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
