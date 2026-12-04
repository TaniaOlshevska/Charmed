const CACHE_NAME = "charmed-cache-v1";

const IMAGES = [
    "images/pastries1.webp",
    "images/pastries2.webp",
    "images/pastries3.webp"
];

// Встановлення Service Worker
self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(IMAGES);
        })
    );

    self.skipWaiting();
});

// Перехоплення запитів
self.addEventListener("fetch", event => {

    const request = event.request;

    if (request.destination === "image") {

        event.respondWith(
            caches.match(request).then(cachedImage => {

                if (cachedImage) {
                    return cachedImage;
                }

                return fetch(request).then(response => {

                    if (response.ok) {

                        const responseCopy = response.clone();

                        caches.open(CACHE_NAME).then(cache => {
                            cache.put(request, responseCopy);
                        });

                    }

                    return response;

                });

            })
        );

    }

});

// Оновлення кешу
self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(keys => {

            return Promise.all(
                keys
                    .filter(key => key.startsWith("charmed-cache-") &&
                                   key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            );

        })
    );

    self.clients.claim();
});