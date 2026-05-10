const CACHE_NAME = 'persia-v1';
const assets = [
  './',
  './index.html',
  './manifest.json',
  './splash.png',
  './icon.png',
  'https://tailwindcss.com',
  'https://googleapis.com'
];

// Instalación: Guarda los archivos en el caché interno del celular
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Cache abierto y archivos guardados');
      return cache.addAll(assets);
    })
  );
});

// Activación: Limpia versiones viejas si actualizás el juego
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
});

// Estrategia: Primero intenta cargar desde el Caché, si no hay internet
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});