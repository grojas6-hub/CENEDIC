const CACHE_NAME = "todoapp-v6"; // Cambiamos la versión para actualizar el navegador

const archivos = [
    "./",
    "./cero.html",
    "./estilos.css",  // <--- Agregamos el archivo aquí
    "./script.js",
    "./manifest.json",
    "./icono.png",
    "./icon-512.png"
];
// ... El resto de tu código del service worker queda exactamente igual

self.addEventListener("install", function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(function(cache) {
            return cache.addAll(archivos);
        })
        .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", function(event) {
    event.waitUntil(
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames.map(function(cache) {
                    if (cache !== CACHE_NAME) {
                        console.log("Eliminando caché antiguo:", cache);
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
});

self.addEventListener("fetch", function(event) {
    event.respondWith(
        caches.match(event.request)
        .then(function(response) {
            return response || fetch(event.request);
        })
    );
});