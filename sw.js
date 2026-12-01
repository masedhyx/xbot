// EdhyX Service Worker — Offline Core (tanpa Cloudflare Worker/API tambahan)
// Mempertahankan notifikasi dan fallback halaman, serta menambahkan cache aset lokal.
const SHELL_CACHE = 'edhyx-shell-v2';
const ASSET_CACHE = 'edhyx-assets-v1';
const LEGACY_SHELL_CACHE = 'edhyx-shell-v1';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    // Simpan halaman utama bila jaringan tersedia. Kegagalan tidak membatalkan instalasi.
    try {
      const response = await fetch(new Request(self.registration.scope, { cache: 'reload' }));
      if (response.ok) {
        const cache = await caches.open(SHELL_CACHE);
        await cache.put(self.registration.scope, response.clone());
      }
    } catch (_) {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // Jangan hapus cache shell lama agar salinan offline sebelumnya tetap bisa dipakai.
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('edhyx-assets-') && key !== ASSET_CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

// Pertahankan perilaku klik notifikasi versi sebelumnya.
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list =>
      list.length ? list[0].focus() : self.clients.openWindow('./')
    )
  );
});

function isLocalAsset(request, url) {
  if (request.method !== 'GET' || url.origin !== self.location.origin) return false;
  // Hanya file statis lokal. Endpoint API, JSON, model, dan request lintas-domain tidak disentuh.
  return /\.(?:js|css|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|otf)$/i.test(url.pathname);
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(SHELL_CACHE);
          await cache.put(request, response.clone());
          // Simpan juga alamat dasar aplikasi sebagai fallback.
          if (url.pathname === new URL(self.registration.scope).pathname) {
            await cache.put(self.registration.scope, response.clone());
          }
        }
        return response;
      } catch (_) {
        const cache = await caches.open(SHELL_CACHE);
        return (await cache.match(request)) ||
          (await cache.match(self.registration.scope)) ||
          (await cache.match('./x11151_offline.html')) ||
          Response.error();
      }
    })());
    return;
  }

  if (!isLocalAsset(request, url)) return;

  event.respondWith((async () => {
    const cache = await caches.open(ASSET_CACHE);
    const cached = await cache.match(request);

    // Cache-first agar aset lokal yang pernah dibuka tetap tersedia tanpa internet.
    if (cached) {
      event.waitUntil((async () => {
        try {
          const fresh = await fetch(request);
          if (fresh && fresh.ok && fresh.type === 'basic') {
            await cache.put(request, fresh.clone());
          }
        } catch (_) {}
      })());
      return cached;
    }

    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === 'basic') {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      return Response.error();
    }
  })());
});
