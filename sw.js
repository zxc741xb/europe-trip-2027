// 有網路抓最新版並快取，沒網路時用快取
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open('trip27').then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request)));
});
