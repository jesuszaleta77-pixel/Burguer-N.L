self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('burger-cache').then(cache => {
      return cache.addAll([
        '/',
        '/index.html'
      ]);
    })
  );
});