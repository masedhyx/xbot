// EdhyX Service Worker — Offline Core v3
// - Halaman utama + aset lokal tetap tersedia tanpa internet.
// - Pustaka CDN (JSZip, xlsx, pdf.js, sql.js, WebLLM, dll) disimpan agar alat tetap jalan saat offline.
// - Notifikasi tetap seperti sebelumnya.
const SHELL_CACHE = 'edhyx-shell-v2';       // nama lama dipertahankan agar salinan offline lama tetap terpakai
const ASSET_CACHE = 'edhyx-assets-v1';
const CDN_CACHE = 'edhyx-cdn-v1';
const CDN_HOSTS = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'unpkg.com'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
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
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('edhyx-assets-') && key !== ASSET_CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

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
  return /\.(?:js|css|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|otf|wasm)$/i.test(url.pathname);
}

function isCdn(request, url) {
  return request.method === 'GET' && CDN_HOSTS.includes(url.hostname);
}

// URL berversi (@1.2.3 atau /1.2.3/) tidak berubah isinya -> cache-first. Selain itu network-first.
function isVersioned(url) {
  return /@\d+\.\d+|\/\d+\.\d+(?:\.\d+)?\//.test(url.pathname);
}

async function cdnPut(cache, request, response) {
  if (response && (response.ok || response.type === 'opaque')) {
    try { await cache.put(request, response.clone()); } catch (_) {}
  }
}

async function cdnFetch(request) {
  const url = new URL(request.url);
  const cache = await caches.open(CDN_CACHE);
  const cached = await cache.match(request, { ignoreVary: true });
  if (cached && isVersioned(url)) return cached;
  try {
    const response = await fetch(request);
    await cdnPut(cache, request, response);
    return response;
  } catch (err) {
    if (cached) return cached;
    throw err;
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    if (isCdn(request, url)) event.respondWith(cdnFetch(request));
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(SHELL_CACHE);
          await cache.put(request, response.clone());
          if (url.pathname === new URL(self.registration.scope).pathname) {
            await cache.put(self.registration.scope, response.clone());
          }
        }
        return response;
      } catch (_) {
        const cache = await caches.open(SHELL_CACHE);
        return (await cache.match(request, { ignoreSearch: true })) ||
          (await cache.match(self.registration.scope)) ||
          Response.error();
      }
    })());
    return;
  }

  if (!isLocalAsset(request, url)) return;

  event.respondWith((async () => {
    const cache = await caches.open(ASSET_CACHE);
    const cached = await cache.match(request);
    if (cached) {
      event.waitUntil((async () => {
        try {
          const fresh = await fetch(request);
          if (fresh && fresh.ok && fresh.type === 'basic') await cache.put(request, fresh.clone());
        } catch (_) {}
      })());
      return cached;
    }
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === 'basic') await cache.put(request, response.clone());
      return response;
    } catch (_) {
      return Response.error();
    }
  })());
});

// Halaman meminta pustaka CDN disimpan sekarang (saat saklar Mode Offline dinyalakan).
// {type:'warm', urls:[...]} + port -> balasan {done,total,failed:[...]} per langkah, lalu {end:true}
// {type:'status', urls:[...]} + port -> {cached,total}
self.addEventListener('message', event => {
  const d = event.data || {};
  const port = event.ports && event.ports[0];
  const say = m => { try { port && port.postMessage(m); } catch (_) {} };
  if (d.type === 'status') {
    event.waitUntil((async () => {
      const cache = await caches.open(CDN_CACHE);
      let n = 0;
      for (const u of d.urls || []) if (await cache.match(u, { ignoreVary: true })) n++;
      say({ end: true, cached: n, total: (d.urls || []).length });
    })());
  } else if (d.type === 'warm') {
    event.waitUntil((async () => {
      const urls = (d.urls || []).filter(u => { try { return CDN_HOSTS.includes(new URL(u).hostname); } catch (_) { return false; } });
      const cache = await caches.open(CDN_CACHE);
      let done = 0; const failed = [];
      for (const u of urls) {
        try {
          if (!(await cache.match(u, { ignoreVary: true }))) {
            const r = await fetch(u, { mode: 'cors' });
            if (!r.ok) throw new Error('HTTP ' + r.status);
            await cache.put(u, r);
          }
        } catch (_) { failed.push(u); }
        done++; say({ done, total: urls.length, failed: failed.length });
      }
      say({ end: true, done, total: urls.length, failed });
    })());
  }
});
