const CACHE_NAME = 'prompt-hf-v2';
const ASSETS = ['./index.html', './manifest.json', 'https://cdn.tailwindcss.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  if (e.request.url.includes('api-inference.huggingface.co')) return;
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).then(resp => {
      return caches.open(CACHE_NAME).then(cache => {
        cache.put(e.request, resp.clone());
        return resp;
      });
    }))
  );
});
