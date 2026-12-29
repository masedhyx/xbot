(()=>{
if(window._x111Ext)return;const XT=window.XT;if(!XT)return;
const $$=i=>document.getElementById(i),en=encodeURIComponent,C={dibatalkan:true},E=m=>({error:m});
const ask=(j,t,go)=>new Promise(res=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:100001;display:flex;align-items:center;justify-content:center;padding:20px';
d.innerHTML='<div style="background:#fff;color:#111;border-radius:16px;padding:18px;max-width:340px;width:100%;font:15px/1.4 system-ui,sans-serif;box-shadow:0 8px 30px #0005"><b></b><div style="opacity:.8;margin:6px 0 14px;word-break:break-word"></div><div style="display:flex;gap:10px;justify-content:flex-end"><button data-a="0" style="padding:9px 16px;border:0;border-radius:10px;background:#e5e5ea;color:#111;font:inherit">Batal</button><button data-a="1" style="padding:9px 16px;border:0;border-radius:10px;background:#007aff;color:#fff;font:inherit">Lanjut</button></div></div>';
const c=d.firstChild;c.children[0].textContent=j;c.children[1].textContent=t;let done=0,tm;
const fin=ok=>{if(done)return;done=1;clearTimeout(tm);let v;try{if(ok&&go)v=go()}catch(e){v=Promise.reject(e)}d.remove();res({ok,v})};
d.querySelectorAll('button').forEach(b=>b.onclick=()=>fin(b.dataset.a==='1'));tm=setTimeout(()=>fin(0),120000);document.body.appendChild(d);
if(document.hidden&&typeof sysNotif==='function')try{sysNotif('XBOT',j)}catch(e){}});
const BT='padding:12px 22px;border:0;border-radius:12px;font:inherit;color:#fff;background:#3a3a3c';
const ov=h=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#000;z-index:100002;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font:16px system-ui;gap:14px;padding:20px';d.innerHTML=h;document.body.appendChild(d);return d};
const VS='width:100%;max-height:65vh;object-fit:cover;border-radius:14px';
const stop=s=>{try{s.getTracks().forEach(t=>t.stop())}catch(e){}};
const dg=s=>String(s||'').replace(/[^\d+]/g,''),wa=s=>{let n=dg(s).replace(/^\+/,'');if(n[0]==='0')n='62'+n.slice(1);return n};
const KJ={telepon:'tel',telpon:'tel',call:'tel',tel:'tel',sms:'sms',pesan:'sms',email:'mail',mail:'mail',surel:'mail',wa:'wa',whatsapp:'wa',peta:'map',maps:'map',navigasi:'map',facetime:'ft'};
XT.buka_aplikasi=async(a={})=>{const k=KJ[String(a.jenis||'').toLowerCase()],tx=String(a.teks||'');let u,lb,web=0;
if(!k)throw new Error('jenis harus salah satu: telepon, sms, email, whatsapp, peta, facetime');
if(k==='tel'||k==='ft'||k==='sms'||k==='wa'){const n=k==='wa'?wa(a.nomor):dg(a.nomor);if(n.length<3)throw new Error('Nomor tidak valid');
if(k==='tel'){u='tel:'+n;lb='menelepon '+n}else if(k==='ft'){u='facetime:'+n;lb='FaceTime ke '+n}else if(k==='sms'){u='sms:'+n+(tx?'&body='+en(tx):'');lb='SMS ke '+n}else{u='https://wa.me/'+n+(tx?'?text='+en(tx):'');lb='WhatsApp ke '+n;web=1}}
else if(k==='mail'){const m=String(a.email||'').trim();if(!/^[^\s@]+@[^\s@]+$/.test(m))throw new Error('Alamat email tidak valid');u='mailto:'+m+'?subject='+en(a.subjek||'')+'&body='+en(tx);lb='email ke '+m}
else{const q=String(a.tujuan||'').trim();if(!q)throw new Error('Isi "tujuan"');u='https://maps.apple.com/?daddr='+en(q)+'&dirflg=d';lb='Peta ke '+q;web=1}
const r=await ask('Buka aplikasi?','Akan membuka: '+lb+'. Kamu sendiri yang menekan kirim/panggil.',()=>{if(web)window.open(u,'_blank');else location.href=u});
return r.ok?{ok:true,catatan:'Aplikasi dibuka dengan isi terisi. Pengguna yang menekan kirim/panggil; bot tidak mengirim apa pun.'}:C};
XT.pintasan=async(a={})=>{const n=String(a.nama||'').trim();if(!n)throw new Error('Isi "nama" Pintasan');const u='shortcuts://run-shortcut?name='+en(n)+(a.teks?'&input=text&text='+en(a.teks):'');
const r=await ask('Jalankan Pintasan?','Pintasan iOS "'+n+'" akan dijalankan.',()=>{location.href=u});return r.ok?{ok:true,catatan:'Pintasan dijalankan; hasilnya tidak kembali ke chat.'}:C};
const fi=$$('fi');if(fi&&!/vcf/.test(fi.accept))fi.accept+=',.vcf,text/vcard,text/x-vcard';
const vc=t=>{const out=[];let c=null;for(const l of t.replace(/\r?\n[ \t]/g,'').split(/\r?\n/)){if(/^BEGIN:VCARD/i.test(l))c={};else if(/^END:VCARD/i.test(l)){if(c)out.push(c);c=null}else if(c){const m=l.match(/^([A-Za-z]+)[^:]*:(.*)$/);if(m){const k=m[1].toUpperCase(),v=m[2].trim();if(k==='FN')c.n=v;else if(k==='TEL')(c.t=c.t||[]).push(v);else if(k==='EMAIL')(c.e=c.e||[]).push(v);else if(k==='ORG')c.o=v.replace(/;/g,' ')}}}return out};
document.addEventListener('change',e=>{const t=e.target;if(!t||t.id!=='fi')return;const f=t.files&&t.files[0];if(!f||!/\.vcf$/i.test(f.name))return;e.stopPropagation();t.value='';
const r=new FileReader();r.onload=()=>{const L=vc(String(r.result));docTxt={name:f.name,text:('Daftar kontak ('+L.length+'):\n'+(L.map(c=>(c.n||'(tanpa nama)')+(c.o?' ['+c.o+']':'')+(c.t?' | Telp: '+c.t.join(', '):'')+(c.e?' | Email: '+c.e.join(', '):'')).join('\n')||'(tidak ada kontak terbaca)')).slice(0,30000)};img=null;note('📎 kontak terlampir: '+f.name+' ('+L.length+')')};r.readAsText(f)},true);
XT.kontak_pilih=async()=>{if(!fi)return E('Pemilih berkas tidak tersedia');const r=await ask('Lampirkan kontak?','Pilih file kontak (.vcf) dari Berkas. Cara: di aplikasi Kontak buka kontaknya, Bagikan, lalu Simpan ke Berkas.',()=>fi.click());
return r.ok?{ok:true,catatan:'Pemilih file dibuka. Kontak yang dipilih akan terlampir ke pesan berikutnya; bot hanya melihat kontak itu.'}:C};
const p2=n=>String(n).padStart(2,'0'),fd=(d,all)=>''+d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate())+(all?'':'T'+p2(d.getHours())+p2(d.getMinutes())+'00');
const ie=s=>String(s||'').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[,;]/g,m=>'\\'+m);
const ics=a=>{const j=String(a.judul||'').trim();if(!j)throw new Error('Judul kosong');const all=!!a.seharian,s=new Date(String(a.mulai||'').replace(' ','T'));if(isNaN(s))throw new Error('"mulai" harus berformat YYYY-MM-DDTHH:MM');
let e=a.selesai?new Date(String(a.selesai).replace(' ','T')):null;if(!e||isNaN(e)){e=new Date(s);if(all)e.setDate(e.getDate()+1);else e.setHours(e.getHours()+1)}
const R={harian:'DAILY',mingguan:'WEEKLY',bulanan:'MONTHLY',tahunan:'YEARLY'}[String(a.ulang||'').toLowerCase()],z=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//EdhyX//ID','BEGIN:VEVENT','UID:'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+'@edhyx','DTSTAMP:'+z,
all?'DTSTART;VALUE=DATE:'+fd(s,1):'DTSTART:'+fd(s),all?'DTEND;VALUE=DATE:'+fd(e,1):'DTEND:'+fd(e),'SUMMARY:'+ie(j),a.lokasi?'LOCATION:'+ie(a.lokasi):'',a.catatan?'DESCRIPTION:'+ie(a.catatan):'',R?'RRULE:FREQ='+R:'',
'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+ie(j),'TRIGGER:-PT15M','END:VALARM','END:VEVENT','END:VCALENDAR'].filter(Boolean).join('\r\n')+'\r\n'};
XT.kalender_buat=async(a={})=>{const t=ics(a),F=window.XF;if(!F||!F.q)throw new Error('Penampung berkas tidak tersedia');if(F.q.length>=5)throw new Error('Maksimal 5 berkas per jawaban');
const nama=(String(a.judul).replace(/[\\\/:*?"<>|\u0000-\u001f]+/g,'_').slice(0,40)||'acara')+'.ics';F.q.push({name:nama,blob:new Blob([t],{type:'text/calendar;charset=utf-8'}),t:Date.now()});
return{ok:true,nama,catatan:'Tombol Unduh/Bagikan sudah tampil di chat. Minta pengguna menekan Bagikan lalu memilih Kalender (atau membuka file) untuk menambahkannya.'}};
XT.papan_klip_baca=async()=>{if(!navigator.clipboard||!navigator.clipboard.readText)return E('Browser ini tidak mendukung membaca papan klip');
const r=await ask('Baca papan klip?','Bot akan membaca teks yang terakhir kamu salin. iPhone mungkin menampilkan tombol Tempel.',()=>navigator.clipboard.readText());if(!r.ok)return C;
try{const t=String(await r.v||'');return{ok:true,teks:t.slice(0,4000),dipotong:t.length>4000,catatan:t?undefined:'Papan klip kosong'}}catch(e){return E('Papan klip tidak bisa dibaca: '+(e.message||e))}};
XT.rekam=async(a={})=>{const vid=/vid/i.test(String(a.jenis||'')),max=Math.min(120,Math.max(5,+a.detik||60));
const r=await ask(vid?'Rekam video?':'Rekam suara?','Rekaman mulai setelah Lanjut. Kamu bisa menghentikannya kapan saja.',()=>navigator.mediaDevices.getUserMedia(vid?{video:{facingMode:'user'},audio:true}:{audio:true}));if(!r.ok)return C;
let s;try{s=await r.v}catch(e){return E('Izin kamera/mikrofon ditolak atau tidak tersedia: '+(e.message||e))}
if(!window.MediaRecorder){stop(s);return E('Perekaman tidak didukung browser ini')}
const d=ov((vid?'<video playsinline muted style="'+VS+'"></video>':'<div style="font-size:56px">🎙️</div>')+'<div>🔴 0 dtk</div><div style="display:flex;gap:12px"><button style="'+BT+'">Batal</button><button style="'+BT+';background:#ff3b30">Selesai</button></div>');
if(vid){const v=d.querySelector('video');v.srcObject=s;v.play().catch(()=>{})}
const mr=new MediaRecorder(s),ch=[],tl=d.children[1],bs=d.querySelectorAll('button');mr.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
return new Promise(res=>{let ok=1,n=0;const sp=()=>{try{mr.state!=='inactive'&&mr.stop()}catch(e){}},tk=setInterval(()=>{n++;tl.textContent='🔴 '+n+' dtk';if(n>=max)sp()},1000);
mr.onstop=()=>{clearInterval(tk);stop(s);d.remove();if(!ok||!ch.length)return res(C);const ty=(mr.mimeType||(vid?'video/mp4':'audio/mp4')).split(';')[0],ex=/webm/.test(ty)?'webm':/ogg/.test(ty)?'ogg':(vid?'mp4':'m4a');
try{const f=new File([new Blob(ch,{type:ty})],'rekaman-'+Date.now()+'.'+ex,{type:ty}),dt=new DataTransfer();dt.items.add(f);fi.files=dt.files;fi.dispatchEvent(new Event('change',{bubbles:true}))}catch(e){return res(E('Rekaman tidak bisa dilampirkan: '+(e.message||e)))}
res({ok:true,lama_detik:n,catatan:vid?'Video terlampir ke pesan berikutnya; bot hanya melihat satu cuplikan gambar, bukan suaranya.':'Audio terlampir ke pesan berikutnya. Aplikasi mentranskripnya otomatis dengan Gemini sebelum dikirim, jadi bot bisa mendengar dan menjawab isinya.'})};
bs[0].onclick=()=>{ok=0;sp()};bs[1].onclick=sp;mr.start()})};
const lq=async()=>{for(const u of['https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js','https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js']){try{await new Promise((o,n)=>{const e=document.createElement('script');e.src=u;e.onload=o;e.onerror=n;document.head.appendChild(e)});if(window.jsQR)return}catch(e){}}};
XT.scan_qr=async()=>{const r=await ask('Buka kamera untuk pindai?','Arahkan kamera ke QR atau barcode.',()=>navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}));if(!r.ok)return C;
let s;try{s=await r.v}catch(e){return E('Kamera tidak bisa dibuka: '+(e.message||e))}
let det=null;try{if(window.BarcodeDetector)det=new BarcodeDetector()}catch(e){}
if(!det){await lq();if(!window.jsQR){stop(s);return E('Pustaka pemindai gagal dimuat (cek internet)')}}
const d=ov('<video playsinline muted style="'+VS+'"></video><div>Mencari kode…</div><button style="'+BT+'">Tutup</button>'),v=d.querySelector('video');v.srcObject=s;try{await v.play()}catch(e){}
return new Promise(res=>{let z=0;const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true}),end=x=>{if(z)return;z=1;clearInterval(iv);clearTimeout(to);stop(s);d.remove();res(x)};
d.querySelector('button').onclick=()=>end(C);const to=setTimeout(()=>end(E('Tidak ada kode terbaca dalam 60 detik')),60000);
const iv=setInterval(async()=>{if(!v.videoWidth||z)return;const k=Math.min(1,640/v.videoWidth);cv.width=v.videoWidth*k;cv.height=v.videoHeight*k;cx.drawImage(v,0,0,cv.width,cv.height);let t='';
try{if(det){const b=await det.detect(cv);if(b[0])t=b[0].rawValue}else{const im=cx.getImageData(0,0,cv.width,cv.height),q=jsQR(im.data,im.width,im.height);if(q)t=q.data}}catch(e){}
if(t)end({ok:true,isi:t.slice(0,2000)})},300)})};
const jf=async u=>{const r=await fetch(u);if(!r.ok)throw new Error('HTTP '+r.status);return r.json()};
const geo=async q=>(await jf('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&accept-language=id&q='+en(q))).map(x=>({nama:x.name||String(x.display_name).split(',')[0],alamat:x.display_name,lat:+x.lat,lon:+x.lon}));
XT.peta_cari=async(a={})=>{const q=String(a.q||'').trim();if(!q)throw new Error('Isi "q"');const h=await geo(q);return h.length?{hasil:h,sumber:'OpenStreetMap'}:{hasil:[],catatan:'Tempat tidak ditemukan'}};
const here=()=>{try{if(typeof gps!=='undefined'&&gps&&gps.coords)return Promise.resolve({lat:gps.coords.latitude,lon:gps.coords.longitude})}catch(e){}
return new Promise((o,n)=>navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>o({lat:p.coords.latitude,lon:p.coords.longitude}),()=>n(new Error('Lokasi tidak tersedia; aktifkan Bagikan GPS atau sebut kota asal')),{timeout:8000}):n(new Error('GPS tidak didukung')))};
XT.rute=async(a={})=>{const ke=String(a.ke||'').trim();if(!ke)throw new Error('Isi "ke"');const dr=String(a.dari||'').trim();
const A=!dr||/lokasi saya|sini|posisi/i.test(dr)?await here():(await geo(dr))[0],B=(await geo(ke))[0];if(!A||!B)throw new Error('Tempat asal/tujuan tidak ditemukan');
const m=String(a.mode||'mobil').toLowerCase(),pf=/jalan|kaki|foot/.test(m)?'routed-foot':/sepeda|bike/.test(m)?'routed-bike':'routed-car';
const j=await jf('https://routing.openstreetmap.de/'+pf+'/route/v1/driving/'+A.lon+','+A.lat+';'+B.lon+','+B.lat+'?overview=false'),r=j.routes&&j.routes[0];if(!r)throw new Error('Rute tidak ditemukan');
return{ok:true,tujuan:B.alamat,jarak_km:+(r.distance/1000).toFixed(1),durasi_menit:Math.round(r.duration/60),moda:pf.replace('routed-',''),sumber:'OpenStreetMap/OSRM',catatan:'Estimasi tanpa lalu lintas. Untuk navigasi langsung pakai alat buka_aplikasi jenis peta.'}};
const via=async u=>{try{return await jf(u)}catch(e){const r=await fetch('https://r.jina.ai/'+u);if(!r.ok)throw e;const t=await r.text();return JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))}};
const CG={btc:'bitcoin',eth:'ethereum',bnb:'binancecoin',sol:'solana',xrp:'ripple',doge:'dogecoin',ada:'cardano',usdt:'tether',ton:'the-open-network'};
XT.info_luar=async(a={})=>{const j=String(a.jenis||'').toLowerCase(),q=String(a.q||'').trim();
if(j==='kripto'){const k=q.toLowerCase()||'bitcoin',id=CG[k]||k,x=(await via('https://api.coingecko.com/api/v3/simple/price?ids='+en(id)+'&vs_currencies=idr,usd&include_24hr_change=true'))[id];if(!x)throw new Error('Koin tidak ditemukan');return{koin:id,idr:x.idr,usd:x.usd,perubahan_24j_persen:x.idr_24h_change!=null?+x.idr_24h_change.toFixed(2):null,sumber:'CoinGecko'}}
if(j==='salat'){const d=(await via('https://api.aladhan.com/v1/timingsByCity?city='+en(q||'Jakarta')+'&country=Indonesia&method=20')).data,t=d.timings;return{kota:q||'Jakarta',tanggal:d.date.readable,jadwal:{Subuh:t.Fajr,Terbit:t.Sunrise,Zuhur:t.Dhuhr,Asar:t.Asr,Magrib:t.Maghrib,Isya:t.Isha},sumber:'Aladhan (metode Kemenag RI)'}}
if(j==='gempa'){const g=(await via('https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json')).Infogempa.gempa;return{tanggal:g.Tanggal,jam:g.Jam,magnitudo:g.Magnitude,kedalaman:g.Kedalaman,wilayah:g.Wilayah,potensi:g.Potensi,dirasakan:g.Dirasakan,sumber:'BMKG'}}
if(j==='saham'){let s=q.toUpperCase();if(!s)throw new Error('Isi kode saham di "q"');if(/^[A-Z]{4}$/.test(s))s+='.JK';const m=(await via('https://query1.finance.yahoo.com/v8/finance/chart/'+en(s)+'?interval=1d&range=1d')).chart.result[0].meta;return{simbol:m.symbol,harga:m.regularMarketPrice,tutup_sebelumnya:m.chartPreviousClose,mata_uang:m.currency,sumber:'Yahoo Finance'}}
if(j==='emas'||j==='resi'){if(j==='resi'&&!q)throw new Error('Isi nomor resi di "q"');const r=await XT.run('search',{q:j==='emas'?'harga emas Antam hari ini per gram':'lacak resi '+q});return{hasil:r&&r.hasil,catatan:'Dari pencarian web, bukan sumber resmi; sampaikan keterbatasan ini ke pengguna'+(j==='resi'?' dan sarankan cek di situs/aplikasi kurirnya':'')}}
throw new Error('jenis harus: kripto, saham, emas, salat, gempa, resi')};
XT.sensor=async(a={})=>{if(a.hanya_online)return{online:navigator.onLine};
const r=await ask('Baca sensor gerak?','Aplikasi membaca arah kompas dan kemiringan HP sebentar. iPhone akan meminta izin.',()=>Promise.all([window.DeviceOrientationEvent,window.DeviceMotionEvent].filter(x=>x&&x.requestPermission).map(x=>x.requestPermission())));if(!r.ok)return C;
try{if((await r.v).some(x=>x!=='granted'))return E('Izin sensor ditolak')}catch(e){return E('Izin sensor gagal: '+(e.message||e))}
return new Promise(res=>{let o=null,m=null;const fo=e=>{o=e},fm=e=>{m=e},n=x=>x==null?null:+(+x).toFixed(1);addEventListener('deviceorientation',fo);addEventListener('devicemotion',fm);
setTimeout(()=>{removeEventListener('deviceorientation',fo);removeEventListener('devicemotion',fm);const g=m&&m.accelerationIncludingGravity;
res(o||m?{ok:true,online:navigator.onLine,arah_kompas_derajat:o&&n(o.webkitCompassHeading!=null?o.webkitCompassHeading:o.alpha),kemiringan_depan_belakang:o&&n(o.beta),kemiringan_kiri_kanan:o&&n(o.gamma),percepatan:g?{x:n(g.x),y:n(g.y),z:n(g.z)}:null}:{error:'Sensor tidak mengirim data',online:navigator.onLine})},1500)})};
const KW=/telepon|telpon|sms|whatsapp|\bwa\b|email|surel|facetime|maps|peta|rute|navigasi|kontak|vcf|kalender|agenda|jadwal|acara|\.ics|tempel|clipboard|papan klip|rekam|qr|barcode|pindai|scan|sensor|kompas|online|offline|kripto|bitcoin|saham|emas|salat|sholat|gempa|resi|pintasan|shortcut/i;
const SYS='\n\n[Alat akses luar] Untuk permintaan ini panggil alat dengan satu baris <tool>{"name":...,"args":{...}}</tool> tanpa teks lain. Semua alat yang menyentuh HP meminta persetujuan Lanjut/Batal sendiri; jangan menyatakan sudah terkirim/terhubung sebelum hasil alat ada.\n- buka_aplikasi {"jenis":"telepon|sms|email|whatsapp|facetime|peta","nomor":"","teks":"","email":"","subjek":"","tujuan":""} : membuka aplikasi lain dengan isi terisi; pengguna sendiri yang menekan kirim/panggil\n- pintasan {"nama":"nama Pintasan iOS","teks":""} : jalankan Pintasan iOS\n- kontak_pilih {} : pengguna melampirkan kontak (file .vcf)\n- kalender_buat {"judul":"","mulai":"YYYY-MM-DDTHH:MM","selesai":"","lokasi":"","catatan":"","seharian":false,"ulang":"harian|mingguan|bulanan|tahunan"} : buat file .ics untuk Kalender\n- papan_klip_baca {} : baca teks yang disalin pengguna\n- rekam {"jenis":"audio|video","detik":60} : rekam lalu lampirkan (audio ditranskrip otomatis, jadi bot bisa menjawab isinya)\n- scan_qr {} : pindai QR/barcode dengan kamera\n- peta_cari {"q":"tempat"} dan rute {"dari":"kosong=lokasi saya","ke":"","mode":"mobil|jalan|sepeda"}\n- info_luar {"jenis":"kripto|saham|emas|salat|gempa|resi","q":"btc | BBCA | kota | nomor resi"}\n- sensor {} : arah kompas dan kemiringan; {"hanya_online":true} untuk status koneksi';
const pg=window.galeriSysFor;window.galeriSysFor=function(b){let s='';try{s=pg?pg.call(this,b)||'':''}catch(e){}
try{const ms=Array.isArray(b&&b.messages)?b.messages:[];let u='';for(let i=ms.length-1;i>=0;i--)if(ms[i]&&ms[i].role==='user'){const c=ms[i].content;u=typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):'';break}if(KW.test(u))s+=SYS}catch(e){}return s};
window._x111Ext={vc,ics};
})();