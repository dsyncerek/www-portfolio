var BASE_CACHE_NAME = 'dsyncerek-cache-30';
var RUNTIME_CACHE_NAME = 'runtime-cache-1';

var CACHES = [BASE_CACHE_NAME, RUNTIME_CACHE_NAME];

var urlsToCache = [
    '/',
    '/assets/styles/bundle.css',
    '/assets/scripts/bundle.js'
];

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(BASE_CACHE_NAME).then(function (cache) {
            return cache.addAll(urlsToCache.map(function (urlToCache) {
                var url = new URL(urlToCache, location.href);
                return url.href += (url.search ? '&' : '?') + 'cache-bust=' + Date.now();
            }));
        })
    );
});

self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (cacheNames) {
            return Promise.all(
                cacheNames.filter(function (cacheName) {
                    return !CACHES.includes(cacheName);
                }).map(function (cacheName) {
                    return caches.delete(cacheName);
                })
            );
        })
    );
});


self.addEventListener('fetch', function (event) {
    event.respondWith(
        caches.match(event.request, {ignoreSearch: true}).then(function (response) {
            if (response) {
                return response;
            }

            var fetchRequest = event.request.clone();

            return fetch(fetchRequest).then(
                function (response) {
                    if (!response) {
                        return response;
                    }

                    var responseToCache = response.clone();

                    caches.open(RUNTIME_CACHE_NAME).then(function (cache) {
                        cache.put(event.request, responseToCache);
                    });

                    return response;
                }
            );
        })
    );
});