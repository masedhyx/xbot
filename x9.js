/* Cache offline untuk Xbot. Simpan file ini SEFOLDER dengan x9.html.
   Bot dibuka dari simpanan (cepat), lalu versi baru dicek diam-diam
   dan dipakai pada pembukaan berikutnya. Permintaan ke AI tidak disimpan. */
'use strict';
var SIMPANAN='xbot-halaman';

function halaman(alamat){
  var u=new URL(alamat);
  return u.origin===self.location.origin && /\/(x9(\.html)?|index\.html)?$/.test(u.pathname) ? u.origin+u.pathname : '';
}

/* ambil dari server; kalau file tidak berubah, server cukup menjawab "masih sama" */
function perbarui(kunci){
  return fetch(kunci,{cache:'no-cache'}).then(function(r){
    if(!r.ok||r.redirected)return r;
    var salinan=r.clone();
    /* hanya simpan kalau isinya benar-benar bot, bukan halaman error atau login Wi-Fi */
    return r.clone().text().then(function(t){
      if(t.indexOf('xbot_errlog')<0)return r;
      return caches.open(SIMPANAN).then(function(c){return c.put(kunci,salinan)}).then(function(){return r},function(){return r});
    });
  });
}

self.addEventListener('install',function(){self.skipWaiting()});

self.addEventListener('activate',function(e){
  e.waitUntil(self.clients.claim().then(function(){
    return self.clients.matchAll({type:'window'});
  }).then(function(daftar){
    return Promise.all(daftar.map(function(k){var a=halaman(k.url);return a?perbarui(a).catch(function(){}):null}));
  }));
});

self.addEventListener('fetch',function(e){
  if(e.request.mode!=='navigate')return;
  var kunci=halaman(e.request.url);if(!kunci)return;
  var baru=perbarui(kunci);
  e.waitUntil(baru.catch(function(){}));
  e.respondWith(caches.open(SIMPANAN).then(function(c){return c.match(kunci)}).then(function(lama){
    return lama||baru.then(function(r){return r.redirected?fetch(e.request):r});
  }));
});
