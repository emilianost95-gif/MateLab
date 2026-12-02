/**
 * Service worker de MateLab.
 *
 * Estrategia: cache-first para lo propio de la app (que cambia sólo con
 * cada deploy) y stale-while-revalidate para las tipografías de Google,
 * de modo que la app abra sin conexión aunque la primera visita haya
 * traído las fuentes de la red.
 *
 * Al subir una versión nueva hay que cambiar VERSION: eso invalida el
 * caché viejo y lo borra en el activate.
 */

const VERSION = 'matelab-v2';
const CACHE_APP = `${VERSION}-app`;
const CACHE_FUENTES = `${VERSION}-fuentes`;

const ARCHIVOS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/tokens.css',
  './css/base.css',
  './css/components.css',
  './css/app.css',
  './js/main.js',
  './js/router.js',
  './js/store.js',
  './js/lib/dom.js',
  './js/lib/mathfmt.js',
  './js/lib/plot.js',
  './js/content/modulos.js',
  './js/labs/exponencial.js',
  './js/labs/circulo.js',
  './js/labs/espejo.js',
  './js/ejercitador/generadores.js',
  './js/ejercitador/evaluador.js',
  './js/ejercitador/vista.js',
  './js/views/inicio.js',
  './js/views/modulo.js',
  './js/views/practica.js',
  './js/views/progreso.js',
  './js/views/chuletario.js',
  './assets/favicon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_APP)
      .then(c => c.addAll(ARCHIVOS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then(claves => Promise.all(
        claves.filter(k => !k.startsWith(VERSION)).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const esFuente = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';

  if (esFuente) {
    e.respondWith(revalidando(req, CACHE_FUENTES));
    return;
  }

  if (url.origin !== location.origin) return;

  e.respondWith(
    caches.match(req).then(cacheado => {
      if (cacheado) return cacheado;
      return fetch(req)
        .then(res => {
          if (res.ok) {
            const copia = res.clone();
            caches.open(CACHE_APP).then(c => c.put(req, copia));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});

/** Devuelve lo cacheado al toque y actualiza en segundo plano. */
function revalidando(req, cacheName) {
  return caches.open(cacheName).then(cache =>
    cache.match(req).then(cacheado => {
      const red = fetch(req).then(res => {
        if (res.ok) cache.put(req, res.clone());
        return res;
      }).catch(() => cacheado);
      return cacheado || red;
    })
  );
}
