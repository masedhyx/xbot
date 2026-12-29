// EdhyX Service Worker — Offline Core v3 + Push v1
// - Halaman utama + aset lokal tetap tersedia tanpa internet.
// - Pustaka CDN (JSZip, xlsx, pdf.js, sql.js, WebLLM, dll) disimpan agar alat tetap jalan saat offline.
// - Notifikasi tetap seperti sebelumnya.
// - [BARU] Push dari server (Worker edhyx-push) + angka lencana di ikon. Lihat blok di paling bawah.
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
  const data = event.notification.data || {};
  event.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (list.length) {
      const c = list[0];
      try { c.postMessage({ type: 'notif-click', data }); } catch (_) {}   // [BARU] beri tahu halaman (mis. sambungkan panggilan)
      return c.focus();
    }
    const u = new URL(data.url || 'x111.html', self.registration.scope);
    if (data.kind) u.searchParams.set('n', data.kind);                      // [BARU] halaman yang baru dibuka bisa membaca ?n=call
    return self.clients.openWindow(u.href);
  })());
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

// ===================== [BARU] PUSH + LENCANA (hapus dari sini ke bawah untuk membatalkan) =====================
// Muatan push (JSON) dari Worker edhyx-push, semua kolom opsional:
// {title, body, url, kind, tag, badge, icon}
// iOS mewajibkan setiap push menampilkan notifikasi, jadi showNotification SELALU dipanggil.
self.addEventListener('push', event => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; }
  catch (_) { try { d = { body: event.data.text() }; } catch (__) { d = {}; } }
  const opts = {
    body: String(d.body || '').slice(0, 300),
    tag: d.tag || ('edhyx-' + Date.now()),
    data: { url: d.url || 'x111.html', kind: d.kind || '' }
  };
  if (d.icon) opts.icon = d.icon;
  event.waitUntil((async () => {
    await self.registration.showNotification(d.title || 'EdhyX', opts);
    try {
      // angka lencana: pakai nilai dari server kalau ada, kalau tidak hitung notifikasi yang masih tampil
      const n = Number.isFinite(d.badge) ? d.badge : (await self.registration.getNotifications()).length;
      if (n > 0 && self.navigator && self.navigator.setAppBadge) await self.navigator.setAppBadge(n);
      else if (self.navigator && self.navigator.clearAppBadge) await self.navigator.clearAppBadge();
    } catch (_) {}
  })());
});

// Halaman bisa mengirim {type:'badge', n:0} untuk menghapus/mengatur lencana (opsional; kode halaman lama sudah menghapusnya sendiri saat dibuka).
self.addEventListener('message', event => {
  const d = event.data || {};
  if (d.type !== 'badge') return;
  event.waitUntil((async () => {
    try {
      const n = Number(d.n) || 0;
      if (n > 0 && self.navigator && self.navigator.setAppBadge) await self.navigator.setAppBadge(n);
      else if (self.navigator && self.navigator.clearAppBadge) await self.navigator.clearAppBadge();
    } catch (_) {}
  })());
});
