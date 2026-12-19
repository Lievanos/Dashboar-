// Sube el número de versión cuando quieras forzar la actualización de la caché.
const V = 'panel-v3';
const ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  // Cada archivo se guarda por separado: si uno falta, el service worker igual se instala.
  e.waitUntil(caches.open(V).then(c => Promise.all(ARCHIVOS.map(a => c.add(a).catch(() => {})))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x))))
  );
  self.clients.claim();
});

// Responde desde la caché (funciona sin internet) y actualiza en segundo plano.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(guardado => {
      const red = fetch(e.request)
        .then(res => {
          if (res.ok) {
            const copia = res.clone();
            caches.open(V).then(c => c.put(e.request, copia));
          }
          return res;
        })
        .catch(() => guardado);
      return guardado || red;
    })
  );
});
