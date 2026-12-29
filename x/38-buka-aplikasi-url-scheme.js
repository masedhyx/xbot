(()=>{try{
if(window._xUrls)return;window._xUrls=1;
const XT=window.XT;if(!XT)return;
const KEY='xbot_urls';
const on=()=>{try{return localStorage.getItem(KEY)!=='0'}catch(e){return true}};
const setOn=v=>{try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}};
const IOS=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const ANDROID=/Android/i.test(navigator.userAgent);
const enc=encodeURIComponent;
const clip=(s,n)=>String(s==null?'':s).slice(0,n||1500);
const digits=n=>{let d=String(n==null?'':n).replace(/[^\d+]/g,'');const plus=d[0]==='+';d=d.replace(/\D/g,'');if(!d)throw new Error('Nomor kosong atau tidak valid');if(!plus){if(d.startsWith('0'))d='62'+d.slice(1);else if(d.startsWith('8'))d='62'+d}return d};
const telNum=n=>'+'+digits(n);
const need=(v,nm)=>{if(v==null||String(v).trim()==='')throw new Error('Argumen "'+nm+'" wajib diisi');return String(v).trim()};
const OKSCHEME=/^(https?|mailto|tel|sms|geo|whatsapp|tg|spotify|youtube|vnd\.youtube|shortcuts|maps|comgooglemaps|instagram|fb|twitter|snssdk1233|intent):/i;
const SETELAN={wifi:'android.settings.WIFI_SETTINGS',bluetooth:'android.settings.BLUETOOTH_SETTINGS',layar:'android.settings.DISPLAY_SETTINGS',suara:'android.settings.SOUND_SETTINGS',baterai:'android.settings.BATTERY_SAVER_SETTINGS',lokasi:'android.settings.LOCATION_SOURCE_SETTINGS',data:'android.settings.DATA_ROAMING_SETTINGS',nfc:'android.settings.NFC_SETTINGS',aplikasi:'android.settings.APPLICATION_SETTINGS',notifikasi:'android.settings.APP_NOTIFICATION_SETTINGS',jaringan:'android.settings.WIRELESS_SETTINGS',pesawat:'android.settings.AIRPLANE_MODE_SETTINGS',penyimpanan:'android.settings.INTERNAL_STORAGE_SETTINGS',tanggal:'android.settings.DATE_SETTINGS',bahasa:'android.settings.LOCALE_SETTINGS',aksesibilitas:'android.settings.ACCESSIBILITY_SETTINGS',umum:'android.settings.SETTINGS'};
const CARI={
youtube:{nama:'YouTube',url:q=>'https://www.youtube.com/results?search_query='+enc(q)},
ytmusic:{nama:'YouTube Music',url:q=>'https://music.youtube.com/search?q='+enc(q)},
spotify:{nama:'Spotify',url:q=>'https://open.spotify.com/search/'+enc(q)},
peta:{nama:'Google Maps',url:q=>'https://www.google.com/maps/search/?api=1&query='+enc(q)},
google:{nama:'Google',url:q=>'https://www.google.com/search?q='+enc(q)},
tokopedia:{nama:'Tokopedia',url:q=>'https://www.tokopedia.com/search?q='+enc(q)},
shopee:{nama:'Shopee',url:q=>'https://shopee.co.id/search?keyword='+enc(q)},
tiktok:{nama:'TikTok',url:q=>'https://www.tiktok.com/search?q='+enc(q)},
instagram:{nama:'Instagram',url:q=>'https://www.instagram.com/explore/search/keyword/?q='+enc(q)},
wikipedia:{nama:'Wikipedia',url:q=>'https://id.wikipedia.org/w/index.php?search='+enc(q)}
};
function rencana(a){
const j=String(a.jenis||'').toLowerCase().trim();
if(j==='wa'||j==='whatsapp'){
const n=a.nomor?digits(a.nomor):'';const t=clip(a.teks);
if(!n&&!t)throw new Error('Isi minimal "nomor" atau "teks"');
return{judul:'Buka WhatsApp',rincian:[n?'Ke: +'+n:'Pilih kontak sendiri',t?'Pesan: '+t:'Tanpa pesan'],url:'https://wa.me/'+n+(t?'?text='+enc(t):''),web:1,catatan:'Anda yang menekan Kirim di WhatsApp.'};
}
if(j==='sms'){
const n=telNum(need(a.nomor,'nomor')),t=clip(a.teks);
const url='sms:'+n+(t?(IOS?'&body=':'?body=')+enc(t):'');
return{judul:'Siapkan SMS',rincian:['Ke: '+n,t?'Pesan: '+t:'Tanpa pesan'],url,catatan:'Anda yang menekan Kirim di aplikasi pesan.'};
}
if(j==='telp'||j==='telepon'||j==='tel'){
const n=telNum(need(a.nomor,'nomor'));
return{judul:'Siapkan panggilan',rincian:['Ke: '+n],url:'tel:'+n,catatan:'Anda yang menekan tombol Panggil.'};
}
if(j==='email'||j==='mailto'){
const ke=need(a.ke,'ke');if(!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(ke))throw new Error('Alamat email tidak valid');
const q=[];if(a.subjek)q.push('subject='+enc(clip(a.subjek,200)));if(a.isi)q.push('body='+enc(clip(a.isi,3000)));
return{judul:'Siapkan email',rincian:['Ke: '+ke,a.subjek?'Subjek: '+clip(a.subjek,200):'Tanpa subjek',a.isi?'Isi: '+clip(a.isi,400):'Tanpa isi'],url:'mailto:'+ke+(q.length?'?'+q.join('&'):''),catatan:'Anda yang menekan Kirim di aplikasi email.'};
}
if(j==='telegram'||j==='tg'){
const u=String(a.user||'').replace(/^@/,'').trim(),t=clip(a.teks);
if(!u&&!t)throw new Error('Isi minimal "user" atau "teks"');
if(u&&!/^[A-Za-z0-9_]{3,40}$/.test(u))throw new Error('Nama pengguna Telegram tidak valid');
const url=u?'https://t.me/'+u+(t?'?text='+enc(t):''):'https://t.me/share/url?url='+enc(' ')+'&text='+enc(t);
return{judul:'Buka Telegram',rincian:[u?'Ke: @'+u:'Pilih kontak sendiri',t?'Pesan: '+t:'Tanpa pesan'],url,web:1,catatan:'Anda yang menekan Kirim di Telegram.'};
}
if(j==='navigasi'||j==='rute'){
const d=need(a.tujuan,'tujuan');const m={jalan:'driving',mobil:'driving',motor:'two-wheeler',jalan_kaki:'walking',sepeda:'bicycling',transit:'transit'}[String(a.mode||'jalan').toLowerCase()]||'driving';
return{judul:'Buka navigasi',rincian:['Tujuan: '+clip(d,200),'Mode: '+m],url:'https://www.google.com/maps/dir/?api=1&destination='+enc(clip(d,200))+'&travelmode='+m,web:1};
}
if(j==='youtube'&&a.id){
const id=String(a.id).trim();if(!/^[A-Za-z0-9_-]{11}$/.test(id))throw new Error('ID video YouTube harus 11 karakter');
return{judul:'Buka video YouTube',rincian:['ID video: '+id],url:'https://www.youtube.com/watch?v='+id,web:1};
}
if(j==='cari'||CARI[j]){
const s=CARI[j==='cari'?String(a.di||'').toLowerCase():j];
if(!s)throw new Error('Tujuan pencarian tidak dikenal. Pilihan "di": '+Object.keys(CARI).join(', '));
const q=clip(need(a.q,'q'),300);
return{judul:'Cari di '+s.nama,rincian:['Kata kunci: '+q],url:s.url(q),web:1};
}
if(j==='shortcut'||j==='pintasan'){
if(!IOS)throw new Error('Pintasan (Shortcuts) hanya ada di iPhone/iPad. Di Android pakai jenis "setelan" atau aplikasi Tasker/MacroDroid.');
const n=clip(need(a.nama,'nama'),100),i=a.input!=null?clip(a.input,1000):'';
return{judul:'Jalankan Pintasan iPhone',rincian:['Nama pintasan: '+n,i?'Masukan: '+i:'Tanpa masukan'],url:'shortcuts://run-shortcut?name='+enc(n)+(i?'&input=text&text='+enc(i):''),catatan:'Pintasan harus sudah Anda buat di aplikasi Pintasan dengan nama yang sama.'};
}
if(j==='setelan'||j==='pengaturan'){
const h=String(a.halaman||'umum').toLowerCase().replace(/[\s-]/g,'_');const act=SETELAN[h];
if(!ANDROID)throw new Error('Membuka halaman setelan hanya didukung di Android Chrome. Di iPhone pakai jenis "shortcut" dengan Pintasan buatan Anda.');
if(!act)throw new Error('Halaman tidak dikenal. Pilihan: '+Object.keys(SETELAN).join(', '));
return{judul:'Buka setelan: '+h,rincian:['Halaman setelan sistem Android'],url:'intent:#Intent;action='+act+';end',catatan:'Anda yang mengubah sakelar. Aplikasi web tidak bisa mengubahnya sendiri.'};
}
if(j==='url'||j==='app'){
const u=need(a.url,'url');
if(/[\u0000-\u001f\s]/.test(u.replace(/%20/g,'')))throw new Error('URL tidak boleh berisi spasi atau karakter kontrol; pakai %20');
if(!OKSCHEME.test(u))throw new Error('Skema URL tidak diizinkan. Yang boleh: https, mailto, tel, sms, geo, whatsapp, tg, spotify, youtube, shortcuts, instagram, intent.');
if(/^intent:/i.test(u)&&!ANDROID)throw new Error('intent: hanya untuk Android');
if(/^intent:/i.test(u)&&/S\.browser_fallback_url=(?!https?%3A)/i.test(u))throw new Error('Fallback intent tidak diizinkan');
return{judul:'Buka tautan',rincian:[clip(u,300)],url:u,web:/^https?:/i.test(u)};
}
throw new Error('Jenis tidak dikenal. Pilihan: wa, sms, telp, email, telegram, navigasi, youtube, ytmusic, spotify, peta, google, tokopedia, shopee, tiktok, instagram, wikipedia, cari, shortcut, setelan, url');
}
function buka(url,web){
if(web){const w=window.open(url,'_blank','noopener');if(w||w===null)return}
const a=document.createElement('a');a.href=url;a.target='_self';a.rel='noopener';a.style.display='none';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);
}
const pesan=m=>{try{if(typeof toast==='function'){toast(m);return}}catch(e){}try{const t=document.createElement('div');t.textContent=m;t.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#1c1c1e;color:#fff;padding:10px 18px;border-radius:20px;font:14px system-ui;z-index:100001;max-width:86vw';document.body.appendChild(t);setTimeout(()=>t.remove(),3500)}catch(e){}};
const tanya=r=>new Promise(res=>{
const d=document.createElement('div');
d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:100000;display:flex;align-items:center;justify-content:center;padding:20px';
const box=document.createElement('div');
box.style.cssText='background:#1c1c1e;color:#fff;border:1px solid #333;border-radius:18px;padding:18px;max-width:360px;width:100%;font:15px/1.45 system-ui,sans-serif;box-shadow:0 10px 36px #000a;max-height:80vh;overflow:auto';
const h=document.createElement('div');h.style.cssText='font-weight:600;font-size:16px;margin-bottom:8px';h.textContent=r.judul+'?';
const ul=document.createElement('div');ul.style.cssText='opacity:.9;margin-bottom:10px;word-break:break-word;white-space:pre-wrap';ul.textContent=r.rincian.join('\n');
box.append(h,ul);
if(r.catatan){const c=document.createElement('div');c.style.cssText='opacity:.6;font-size:12.5px;margin-bottom:12px';c.textContent=r.catatan;box.appendChild(c)}
const row=document.createElement('div');row.style.cssText='display:flex;gap:10px;margin-top:6px';
const bt=(t,p)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.style.cssText='flex:1;padding:12px;border-radius:12px;border:0;font:600 15px system-ui;'+(p?'background:#0a84ff;color:#fff':'background:#3a3a3c;color:#fff');return b};
const bn=bt('Batal',0),by=bt('Buka',1);row.append(bn,by);box.appendChild(row);d.appendChild(box);
let done=false,tm=0;
const fin=v=>{if(done)return;done=true;clearTimeout(tm);d.remove();res(v)};
bn.onclick=()=>fin(false);
by.onclick=()=>{
if(done)return;
let still=true;const vis=()=>{if(document.hidden)still=false};document.addEventListener('visibilitychange',vis);
try{buka(r.url,r.web)}catch(e){pesan('Gagal membuka: '+(e&&e.message||e))}
setTimeout(()=>{document.removeEventListener('visibilitychange',vis);if(still&&!/^https?:/i.test(r.url))pesan('Aplikasi tidak terbuka. Mungkin belum terpasang atau tidak didukung di HP ini.')},2200);
fin(true);
};
d.addEventListener('click',e=>{if(e.target===d)fin(false)});
tm=setTimeout(()=>fin(false),120000);
document.body.appendChild(d);
try{if(document.hidden&&typeof sysNotif==='function')sysNotif('XBOT',r.judul)}catch(e){}
});
XT.buka_app=async(a={})=>{
if(!on())throw new Error('Fitur "Buka Aplikasi (URL Scheme)" sedang dimatikan. Minta pengguna menyalakannya di Pengaturan (⚙️), bagian "Buka Aplikasi".');
const r=rencana(a);
const ok=await tanya(r);
if(!ok)return{dibatalkan:true,catatan:'Pengguna membatalkan. Jangan coba lagi tanpa diminta.'};
return{ok:true,dibuka:r.judul,catatan:'Aplikasi tujuan dibuka. '+(r.catatan||'')+' Kamu tidak bisa memastikan pesan terkirim; tanyakan ke pengguna jika perlu.'};
};
const MK='[Buka aplikasi]';
const KW=/\b(wa|whatsapp|sms|telp|telepon|nelpon|menelpon|hubungi|kirim(kan)? pesan|chat ke|email|surel|telegram|buka(kan)?|nyalakan|navigasi|rute|peta|maps|spotify|youtube|ytmusic|yt music|tiktok|instagram|shortcut|pintasan|setelan|pengaturan|wifi|bluetooth|kecerahan|tokopedia|shopee|cari(kan)? di|panggil|call)\b/i;
const HINT=MK+' Kalau pengguna minta membuka aplikasi, mengirim pesan, menelepon, mencari di aplikasi lain, navigasi, atau membuka setelan HP, JANGAN hanya menjawab teks. Panggil satu baris <tool>{"name":"buka_app","args":{...}}</tool> tanpa teks lain. Aplikasi akan meminta persetujuan pengguna, dan pengguna sendiri yang menekan Kirim/Panggil; kamu tidak bisa mengirim otomatis dan tidak bisa mengetahui apakah pesan terkirim. Jangan memanggil alat ini atas inisiatif sendiri. Untuk memutar lagu DI DALAM aplikasi pakai alat musik, bukan alat ini; alat ini hanya untuk membuka aplikasi lain.\n'
+'Argumen "jenis":\n'
+'- wa {"nomor":"0812xxxx","teks":".."} : buka WhatsApp dengan pesan terisi (nomor boleh dikosongkan)\n'
+'- sms {"nomor":"..","teks":".."} | telp {"nomor":".."} | email {"ke":"a@b.com","subjek":"..","isi":".."} | telegram {"user":"nama","teks":".."}\n'
+'- navigasi {"tujuan":"..","mode":"jalan|motor|jalan_kaki|sepeda|transit"} | peta {"q":"kopi dekat sini"}\n'
+'- youtube {"q":".."} atau {"id":"11 karakter"} | ytmusic {"q":".."} | spotify {"q":".."} | tiktok, instagram, tokopedia, shopee, google, wikipedia {"q":".."}\n'
+'- shortcut {"nama":"Mode Fokus","input":".."} : jalankan Pintasan iPhone buatan pengguna (hanya iPhone)\n'
+'- setelan {"halaman":"wifi|bluetooth|layar|suara|baterai|lokasi|data|nfc|notifikasi|pesawat|umum"} : buka halaman setelan (hanya Android; pengguna yang mengubah sakelarnya)\n'
+'- url {"url":"https://.."} : tautan atau skema lain yang diizinkan\n'
+'Contoh: <tool>{"name":"buka_app","args":{"jenis":"wa","nomor":"081234567890","teks":"Halo, besok jadi ya?"}}</tool>\n'
+'Setelah alat berhasil, jawab singkat dan ingatkan pengguna menekan Kirim sendiri bila perlu.';
const prevG=window.galeriSysFor;
window.galeriSysFor=function(b){
let s='';
try{s=typeof prevG==='function'?(prevG.apply(this,arguments)||''):''}catch(e){s=''}
try{
if(on()&&b&&!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]')&&!String(s).includes(MK)){
const ms=Array.isArray(b.messages)?b.messages:[];let u='';
for(let i=ms.length-1;i>=0;i--)if(ms[i]&&ms[i].role==='user'){const c=ms[i].content;u=typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):'';break}
if(KW.test(u))s=String(s)+'\n\n'+HINT;
}
}catch(e){}
return s;
};
const st=document.createElement('style');
st.textContent='#xurl-wrap{margin:18px 0 8px;padding:14px 16px;border-radius:16px;background:#161618;border:1px solid #2b2b2e}#xurl-wrap>b{display:block;font-size:15px;color:#fff;font-weight:600}#xurl-wrap>span{display:block;font-size:12.5px;color:#8e8e93;margin:2px 0 8px;line-height:1.35}.xurl-r{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:10px 0;border-top:1px solid #2b2b2e}.xurl-r b{display:block;font-size:14px;color:#fff;font-weight:500}.xurl-r span{display:block;font-size:12px;color:#8e8e93;margin-top:2px;line-height:1.35}.xurl-s{flex:none;width:46px;height:28px;border-radius:14px;border:0;background:#3a3a3c;position:relative;cursor:pointer;padding:0}.xurl-s::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .18s}.xurl-s.on{background:#30d158}.xurl-s.on::after{transform:translateX(18px)}';
document.head.appendChild(st);
const pasang=()=>{
const sm=document.getElementById('sm');
if(!sm||sm.hidden||sm.querySelector('#xurl-wrap'))return;
const w=document.createElement('div');w.id='xurl-wrap';
const t=document.createElement('b');t.textContent='Buka Aplikasi (URL Scheme)';
const s=document.createElement('span');s.textContent='Bot bisa menyiapkan WhatsApp, SMS, telepon, email, peta, YouTube, Spotify, Pintasan iPhone, dan halaman setelan Android. Setiap aksi minta persetujuan dulu, dan Anda sendiri yang menekan Kirim atau Panggil.';
w.append(t,s);
const r=document.createElement('div');r.className='xurl-r';
const d=document.createElement('div');const b=document.createElement('b');b.textContent='Aktifkan alat buka_app';const sp=document.createElement('span');sp.textContent='Mati: bot tidak diberi tahu alat ini.';d.append(b,sp);
const btn=document.createElement('button');btn.type='button';btn.className='xurl-s'+(on()?' on':'');btn.setAttribute('aria-label','Buka Aplikasi (URL Scheme)');btn.setAttribute('aria-pressed',on()?'true':'false');
btn.onclick=()=>{const v=!on();setOn(v);btn.classList.toggle('on',v);btn.setAttribute('aria-pressed',v?'true':'false')};
r.append(d,btn);w.appendChild(r);sm.appendChild(w);
};
const smEl=document.getElementById('sm');
if(smEl)new MutationObserver(pasang).observe(smEl,{attributes:true,attributeFilter:['hidden']});
setTimeout(pasang,800);
window.__URLS={on,setOn,rencana,tools:['buka_app']};
}catch(e){try{console.warn('Buka Aplikasi (URL Scheme) tidak aktif:',e)}catch(_){}}
})();