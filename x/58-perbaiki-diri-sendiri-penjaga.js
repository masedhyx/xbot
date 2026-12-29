(()=>{try{
const KS='xbot_pds',KL='xbot_pds_log',KB='xbot_pds_boot';
const PROT=/piper|model|offline|llm|voice|suara|own|xbot|wllama|gguf|onnx|pyodide/i;
const DBS=['xbot_ltm','xbot_rag','xbot_ws','xbot_semidx','xbot_rekam'];
const on=()=>{try{return localStorage.getItem(KS)!=='0'}catch(e){return true}};
const setOn=v=>{try{localStorage.setItem(KS,v?'1':'0')}catch(e){}};
const now=()=>Date.now();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const redact=s=>String(s==null?'':s).replace(/(key|token|secret|authorization|bearer|apikey|api_key)(["'=:\s]+)[^\s"'&,;]+/gi,'$1$2***').replace(/[A-Za-z0-9_\-]{28,}/g,'***').slice(0,220);
const host=u=>{try{const s=typeof u==='string'?u:((u&&u.url)||String(u));return new URL(s,location.href).host}catch(e){return '?'}};
const pth=u=>{try{const x=new URL(typeof u==='string'?u:String(u),location.href);return x.pathname.split('/').slice(-2).join('/')}catch(e){return ''}};
let tm=null,tmEl=null;
const toastOld=t=>{try{if(typeof window.toast==='function'){window.toast(t);return}}catch(e){}
try{if(!tmEl){tmEl=document.createElement('div');tmEl.id='pds-toast';document.body.appendChild(tmEl)}tmEl.textContent=t;tmEl.style.opacity='1';clearTimeout(tm);tm=setTimeout(()=>{tmEl.style.opacity='0'},3600)}catch(e){}};
const PS={scan:0,scanUntil:0,manual:0,fix:0,fixUntil:0,note:null};
let shown='';
const pillOK=()=>{try{return !!document.getElementById('xst')&&typeof window.__xstUpd==='function'&&localStorage.getItem('xbot_island')!=='0'}catch(e){return false}};
const pillUpd=()=>{try{window.__xstUpd&&window.__xstUpd()}catch(e){}};
const kindOf=t=>/gagal|ditolak|dibatalkan|masalah|error|dimatikan|bermasalah|penuh|butuh/i.test(t)?'warn':/lolos|diterapkan|disalin|dihapus|selesai|normal|menyala|dinyalakan|berhasil|sehat/i.test(t)?'ok':'info';
const say=(t,kind)=>{
t=String(t||'');
if(!pillOK()){toastOld(t);return}
kind=kind||kindOf(t);
const ms=Math.max(3500,Math.min(7000,2800+t.length*45));
PS.note={t:t.slice(0,90),i:kind==='warn'?'warn':kind==='ok'?'check':'note',until:now()+ms};
pillUpd();setTimeout(pillUpd,ms+90);
};
window.__pdsSay=say;
const pill={
scan(on,manual){
if(on){PS.scan++;if(manual)PS.manual=1}
else{PS.scan=Math.max(0,PS.scan-1);PS.scanUntil=now()+1500;setTimeout(()=>{if(!PS.scan)PS.manual=0;pillUpd()},1560)}
pillUpd();
},
fix(on){
if(on)PS.fix++;
else{PS.fix=Math.max(0,PS.fix-1);PS.fixUntil=now()+2500;setTimeout(pillUpd,2560)}
pillUpd();
}
};
window.__pdsPill=pill;
const prevX=window.__xstExtra;
window.__xstExtra=function(){
try{
const t=now();
if(PS.note&&t<PS.note.until){shown='';return {t:PS.note.t,i:PS.note.i}}
if(PS.fix>0||t<PS.fixUntil){shown='gear';return {t:'sedang perbaiki diri sendiri',i:'think'}}
if(PS.scan>0||t<PS.scanUntil){
let ok=!!PS.manual;
if(!ok){const pv=prevX?prevX():null;ok=!pv&&!document.querySelector('#ms .stt')&&!document.querySelector('#xvoice.on')&&!document.getElementById('vcu')}
if(ok){shown='scan';return {t:'sedang scan system sendiri',i:'think'}}
}
}catch(e){}
shown='';
return prevX?prevX():null;
};
const IC1='<svg class="pds-ic pds-',IC2='" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
const SVGS={
scan:IC1+'scan'+IC2+'<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path class="pds-ln" d="M7.5 12h9"/></svg>',
gear:IC1+'gear'+IC2+'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>'
};
let thinkSaved='';
function syncIcon(){
try{
const xi=document.querySelector('#xst .xst-i');if(!xi)return;
const has=xi.querySelector('svg.pds-ic');
if(shown&&xi.dataset.k==='think'){
if(!has){if(!thinkSaved)thinkSaved=xi.innerHTML;xi.innerHTML=SVGS[shown]}
else if(!has.classList.contains('pds-'+shown))xi.innerHTML=SVGS[shown];
}else if(has&&xi.dataset.k==='think'&&thinkSaved&&thinkSaved.indexOf('pds-ic')<0)xi.innerHTML=thinkSaved;
}catch(e){}
}
try{
const u0=window.__xstUpd;
if(typeof u0==='function')window.__xstUpd=function(){const r=u0.apply(this,arguments);syncIcon();try{requestAnimationFrame(syncIcon)}catch(e){}return r};
const xi0=document.querySelector('#xst .xst-i');
if(xi0)new MutationObserver(syncIcon).observe(xi0,{childList:true});
}catch(e){}
const rsleep=async ms=>{pill.fix(true);try{await sleep(ms)}finally{pill.fix(false)}};
let LOG=[];
try{LOG=JSON.parse(localStorage.getItem(KL)||'[]');if(!Array.isArray(LOG))LOG=[]}catch(e){LOG=[]}
let saveT=0;
const save=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(KL,JSON.stringify(LOG.slice(-60)))}catch(e){try{LOG=LOG.slice(-10);localStorage.setItem(KL,JSON.stringify(LOG))}catch(_){}}},800)};
const feat=s=>{s=String(s||'');
if(/speech|suara|tts|utter|voice|audio/i.test(s))return 'Suara';
if(/indexeddb|idb|objectstore|transaction|quota/i.test(s))return 'Penyimpanan';
if(/camera|kamera|getusermedia|mediadevices|microphone|mikrofon/i.test(s))return 'Kamera/Mikrofon';
if(/pyodide|python|worker/i.test(s))return 'Python';
if(/fetch|network|failed to load|load failed|cors|xhr|websocket/i.test(s))return 'Jaringan';
return 'Aplikasi'};
let B=[];try{B=JSON.parse(localStorage.getItem(KB)||'[]')}catch(e){}
if(!Array.isArray(B))B=[];
B=B.filter(x=>x&&now()-x.t<90000);
const badBoots=B.filter(x=>!x.ok&&x.e>0).length;
const bootEntry={t:now(),ok:0,e:0};
B.push(bootEntry);
const sb=()=>{try{localStorage.setItem(KB,JSON.stringify(B.slice(-8)))}catch(e){}};
sb();
const bootErr=()=>{bootEntry.e++;if(!bootEntry.ok)sb()};
setTimeout(()=>{bootEntry.ok=1;sb()},10000);
let ES=[],lastStorm=0;
const storm=()=>{const t=now();ES.push(t);ES=ES.filter(x=>t-x<10000);if(ES.length>15&&t-lastStorm>120000){lastStorm=t;say('Banyak error beruntun. Buka Pengaturan → Perbaiki diri sendiri.')}};
function add(k,f,m){
if(!on())return;
m=redact(m);
const l=LOG[LOG.length-1];
if(l&&l.f===f&&l.m===m&&now()-l.t<60000){l.c=(l.c||1)+1;l.t=now()}
else{LOG.push({t:now(),k,f,m,c:1});if(LOG.length>60)LOG.shift()}
if(k==='err'){bootErr();storm()}
save();
}
addEventListener('error',e=>{try{
if(!on())return;
const t=e.target;
if(t&&t!==window&&t.tagName){
if(t.tagName==='SCRIPT'&&t.src)add('err','Pustaka','Gagal memuat skrip: '+host(t.src)+'/'+pth(t.src));
else if(t.tagName==='LINK'&&t.rel==='stylesheet'&&t.href)add('err','Pustaka','Gagal memuat gaya: '+host(t.href)+'/'+pth(t.href));
return;
}
const m=String(e.message||'');
if(/ResizeObserver/i.test(m))return;
const w=(e.filename?String(e.filename).split('/').pop().split('?')[0]:'')+(e.lineno?':'+e.lineno:'');
add('err',feat(m+' '+(e.filename||'')),m+(w?' ('+w+')':''));
}catch(_){}},true);
addEventListener('unhandledrejection',e=>{try{
if(!on())return;
const r=e.reason;
if(r&&r.name==='AbortError')return;
const m=(r&&r.message)||String(r);
add('err',feat(m+' '+((r&&r.stack)||'')),'Janji gagal: '+m);
}catch(_){}});
const FH={};
const failH=(h,m)=>{const o=FH[h]||(FH[h]={n:0});o.n++;o.t=now();o.m=redact(m);add('net','Jaringan',h+': '+m);
if(o.n>=3&&now()-(o.toast||0)>600000){o.toast=now();say('Layanan '+h+' bermasalah (gagal 3x berturut-turut)')}};
const okH=h=>{const o=FH[h];if(o&&o.n)o.n=0};
const F0=window.fetch;
if(typeof F0==='function')window.fetch=function(u,o){
const self=this,args=arguments;
const p=F0.apply(self,args);
let h='?';
try{if(!on())return p;h=host(u)}catch(e){return p}
return p.then(r=>{
try{if(r&&(r.status>=500||r.status===429))failH(h,'HTTP '+r.status);else okH(h)}catch(e){}
return r;
},err=>{
let retry=false;
try{
if(err&&err.name==='AbortError')throw err;
if(typeof navigator.onLine==='boolean'&&!navigator.onLine)throw err;
failH(h,String((err&&err.message)||err));
const m=String((o&&o.method)||(u&&typeof u==='object'&&u.method)||'GET').toUpperCase();
retry=(m==='GET'||m==='HEAD')&&!(o&&o.body)&&(typeof u==='string'||u instanceof URL)&&!(o&&o.signal&&o.signal.aborted);
}catch(x){throw err}
if(!retry)throw err;
return sleep(1200).then(()=>F0.apply(self,args)).then(r=>{try{okH(h);add('fix','Jaringan',h+': berhasil setelah dicoba ulang')}catch(e){}return r});
});
};
const row=(id,n,s,m)=>({id,n,s,m});
let persistTried=0;
const chkNet=async()=>navigator.onLine===false?row('net','Internet','warn','Offline. Mode offline tetap bisa dipakai.'):row('net','Internet','ok','Online');
async function chkStorage(){
try{const k='xbot_pds_t';localStorage.setItem(k,'1');if(localStorage.getItem(k)!=='1')throw 0;localStorage.removeItem(k)}
catch(e){
try{LOG=LOG.slice(-5);localStorage.removeItem(KL)}catch(_){}
try{localStorage.setItem('xbot_pds_t','1');localStorage.removeItem('xbot_pds_t');return row('stor','Penyimpanan HP','warn','Sempat penuh. Catatan error dikosongkan. Hapus chat lama jika berulang.')}
catch(_){return row('stor','Penyimpanan HP','bad','Penyimpanan browser penuh atau terblokir. Hapus chat atau berkas lama.')}
}
try{
if(navigator.storage&&navigator.storage.estimate){
if(!persistTried&&navigator.storage.persist&&navigator.storage.persisted){persistTried=1;try{if(!(await navigator.storage.persisted()))await navigator.storage.persist()}catch(_){}}
const e=await navigator.storage.estimate();
if(e&&e.quota){const p=e.usage/e.quota*100,t=p.toFixed(p<10?1:0)+'%';
if(p>=90)return row('stor','Penyimpanan HP','bad','Terpakai '+t+'. Hampir penuh, hapus data yang tidak perlu.');
if(p>=75)return row('stor','Penyimpanan HP','warn','Terpakai '+t+'. Mulai penuh.');
return row('stor','Penyimpanan HP','ok','Normal (terpakai '+t+')');
}
}
}catch(e){}
return row('stor','Penyimpanan HP','ok','Normal');
}
const openOnly=name=>new Promise((res,rej)=>{
let r;try{r=indexedDB.open(name)}catch(e){return rej(e)}
r.onupgradeneeded=()=>{try{r.transaction.abort()}catch(e){}rej(new Error('belum dibuat'))};
r.onsuccess=()=>{try{r.result.close()}catch(e){}res()};
r.onerror=()=>rej(r.error||new Error('gagal dibuka'));
r.onblocked=()=>rej(new Error('terblokir'));
setTimeout(()=>rej(new Error('timeout')),5000);
});
const testIDB=()=>new Promise((res,rej)=>{
let r;try{r=indexedDB.open('xbot_pds_test',1)}catch(e){return rej(e)}
r.onupgradeneeded=()=>{try{r.result.createObjectStore('a')}catch(e){}};
r.onerror=()=>rej(r.error||new Error('gagal'));
r.onsuccess=()=>{try{const d=r.result,tx=d.transaction('a','readwrite');tx.objectStore('a').put(1,'k');
tx.oncomplete=()=>{try{d.close();indexedDB.deleteDatabase('xbot_pds_test')}catch(e){}res()};
tx.onerror=()=>{try{d.close()}catch(e){}rej(tx.error||new Error('gagal tulis'))}}catch(e){rej(e)}};
setTimeout(()=>rej(new Error('timeout')),6000);
});
async function chkDB(){
if(!window.indexedDB)return row('db','Database memori','bad','IndexedDB tidak tersedia. Memori dan pustaka tidak bisa jalan.');
let okT=false,errT='';
for(let i=0;i<3&&!okT;i++){try{await testIDB();okT=true;if(i>0)add('fix','Penyimpanan','Database pulih setelah dicoba ulang ('+(i+1)+'x)')}catch(e){errT=String((e&&e.message)||e);await rsleep(1200*(i+1))}}
if(!okT)return row('db','Database memori','bad','Tes baca/tulis gagal: '+redact(errT)+'. Jangan hapus data; coba tutup lalu buka lagi aplikasinya.');
let ex=null;try{if(indexedDB.databases)ex=(await indexedDB.databases()).map(d=>d.name)}catch(e){}
const list=ex?DBS.filter(n=>ex.indexOf(n)>=0):[];
const bad=[];
for(const n of list){
let good=false,er='';
for(let i=0;i<3&&!good;i++){try{await openOnly(n);good=true;if(i>0)add('fix','Penyimpanan',n+' pulih setelah dicoba ulang ('+(i+1)+'x)')}catch(e){er=String((e&&e.message)||e);if(er==='belum dibuat'){good=true;break}await rsleep(1200*(i+1))}}
if(!good)bad.push(n+' ('+redact(er)+')');
}
if(bad.length)return row('db','Database memori','bad','Tidak bisa dibuka: '+bad.join(', ')+'. Data tidak dihapus. Tutup lalu buka lagi aplikasinya.');
return row('db','Database memori','ok','Normal'+(ex?(' ('+list.length+' database terbuka)'):''));
}
let swTried=0;
async function chkSW(){
if(!('serviceWorker' in navigator))return row('sw','Aplikasi offline','na','Tidak didukung di sini');
if(!(location.protocol==='https:'||location.hostname==='localhost'))return row('sw','Aplikasi offline','na','Hanya aktif lewat https');
let reg=null;try{reg=await navigator.serviceWorker.getRegistration()}catch(e){}
if(!reg){
if(swTried)return row('sw','Aplikasi offline','warn','Belum terdaftar (sudah dicoba sekali di sesi ini)');
swTried=1;
pill.fix(true);
try{reg=await navigator.serviceWorker.register('sw.js');add('fix','Aplikasi','Service worker didaftarkan ulang')}
catch(e){return row('sw','Aplikasi offline','warn','Belum terdaftar dan gagal didaftarkan: '+redact((e&&e.message)||e))}
finally{pill.fix(false)}
}
try{reg.update()}catch(e){}
return reg.active?row('sw','Aplikasi offline','ok','Aktif'):row('sw','Aplikasi offline','warn','Sedang disiapkan');
}
async function chkVoice(){
const s=window.speechSynthesis;
if(!s)return row('voice','Suara perangkat','na','Tidak didukung');
let v=[];try{v=s.getVoices()}catch(e){}
if(!v.length){
await new Promise(r=>{let d=0;const f=()=>{if(d)return;d=1;r()};try{s.addEventListener('voiceschanged',f,{once:true})}catch(e){}setTimeout(f,1500)});
try{v=s.getVoices()}catch(e){}
}
if(!v.length)return row('voice','Suara perangkat','warn','Daftar suara kosong. Suara Gemini/Piper tetap bisa dipakai.');
const id=v.filter(x=>/^id/i.test(x.lang||'')).length;
return row('voice','Suara perangkat','ok',v.length+' suara ('+id+' Indonesia)');
}
async function chkMedia(){
if(!(navigator.mediaDevices&&navigator.mediaDevices.enumerateDevices))return row('media','Mikrofon & kamera','na','Tidak didukung (butuh https)');
let ds=[];try{ds=await navigator.mediaDevices.enumerateDevices()}catch(e){}
const mic=ds.filter(d=>d.kind==='audioinput').length,cam=ds.filter(d=>d.kind==='videoinput').length;
const den=[];
for(const n of ['microphone','camera']){try{const p=await navigator.permissions.query({name:n});if(p.state==='denied')den.push(n==='microphone'?'mikrofon':'kamera')}catch(e){}}
if(den.length)return row('media','Mikrofon & kamera','warn','Izin '+den.join(' & ')+' ditolak. Izinkan lewat pengaturan browser/HP.');
return row('media','Mikrofon & kamera','ok','Mikrofon '+mic+', kamera '+cam);
}
async function chkSvc(){
const hs=Object.keys(FH).filter(h=>FH[h].n>0);
const bad=hs.filter(h=>FH[h].n>=3),warn=hs.filter(h=>FH[h].n<3);
if(bad.length)return row('svc','Layanan luar','bad',bad.map(h=>h+' ('+FH[h].n+'x gagal)').join(', ')+'. Cek koneksi atau API key-nya.');
if(warn.length)return row('svc','Layanan luar','warn',warn.join(', ')+' sempat gagal.');
return row('svc','Layanan luar','ok',Object.keys(FH).length?'Normal':'Belum ada data');
}
async function chkErr(){
const t=now(),r=LOG.filter(x=>x.k==='err'&&t-x.t<600000);
if(!r.length)return row('err','Error terbaru','ok','Tidak ada dalam 10 menit terakhir');
const g={};let tot=0;r.forEach(x=>{const c=x.c||1;g[x.f]=(g[x.f]||0)+c;tot+=c});
const s=Object.keys(g).map(k=>k+' ×'+g[k]).join(', ');
return row('err','Error terbaru',tot>=20?'bad':'warn',tot+' error: '+s);
}
let RES=[],LAST=0,busy=0,lastBadToast=0;
async function runAll(manual){
if(busy||(!manual&&!on()))return;
busy=1;pill.scan(true,manual);render(true);
const out=[];
for(const f of [chkNet,chkStorage,chkDB,chkSW,chkVoice,chkMedia,chkSvc,chkErr]){
try{out.push(await f())}catch(e){out.push(row('x','Pemeriksaan','warn','Gagal dicek: '+redact((e&&e.message)||e)))}
}
RES=out;LAST=now();busy=0;pill.scan(false);render(false);
const bad=out.filter(r=>r.s==='bad');
if(bad.length&&(manual||now()-lastBadToast>900000)){lastBadToast=now();say('Ada masalah: '+bad.map(r=>r.n).join(', ')+'. Lihat Pengaturan → Perbaiki diri sendiri.')}
else if(manual)say(out.some(r=>r.s==='warn')?'Selesai dicek. Ada beberapa peringatan.':'Selesai dicek. Semua normal.');
}
const hhmm=t=>{const d=new Date(t),p=n=>(n<10?'0':'')+n;return p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds())};
function report(){
const L=['PERBAIKI DIRI SENDIRI - laporan','Waktu: '+new Date().toISOString(),'Halaman: '+location.origin+location.pathname,'Browser: '+navigator.userAgent,'','STATUS:'];
RES.forEach(r=>L.push('- '+r.n+': '+r.s+' - '+r.m));
if(!RES.length)L.push('(belum dicek)');
L.push('','CATATAN (terbaru di bawah):');
LOG.slice(-40).forEach(x=>L.push('['+hhmm(x.t)+'] '+x.k+' | '+x.f+' | '+x.m+(x.c>1?' (x'+x.c+')':'')));
if(!LOG.length)L.push('(kosong)');
return L.join('\n');
}
async function copyText(t){
try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(t);return true}}catch(e){}
try{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0;top:0;left:0';document.body.appendChild(a);a.focus();a.select();const ok=document.execCommand('copy');a.remove();return ok}catch(e){return false}
}
async function fixCache(){
if(navigator.onLine===false){say('Butuh internet untuk memperbaiki cache. Sambungkan dulu.');return}
pill.fix(true);
let n=0;
try{const rs=await navigator.serviceWorker.getRegistrations();for(const r of rs){await r.unregister();n++}}catch(e){}
try{const ks=await caches.keys();for(const k of ks){if(PROT.test(k))continue;await caches.delete(k);n++}}catch(e){}
add('fix','Aplikasi','Cache aplikasi dibersihkan ('+n+' item), memuat ulang');
try{localStorage.setItem(KL,JSON.stringify(LOG.slice(-60)));localStorage.removeItem(KB)}catch(e){}
setTimeout(()=>location.reload(),400);
}
function rescue(){
if(!on()||document.getElementById('pds-rescue')||!document.body)return;
const d=document.createElement('div');d.id='pds-rescue';
d.innerHTML='<b>Aplikasi tampaknya gagal dimuat beberapa kali</b><span>Perbaiki cache aplikasi? Chat, memori, dan pengaturanmu tidak dihapus. Suara Piper dan model offline juga aman.</span><button type="button" id="pds-r1">Perbaiki</button><button type="button" class="g" id="pds-r2">Nanti</button>';
document.body.appendChild(d);
d.querySelector('#pds-r1').onclick=()=>{d.remove();fixCache()};
d.querySelector('#pds-r2').onclick=()=>{d.remove();try{localStorage.removeItem(KB)}catch(e){}};
}
if(badBoots>=2)setTimeout(rescue,1500);
function render(chk){
const l=document.getElementById('pds-list');if(!l)return;
const info=document.getElementById('pds-info');
if(chk&&!RES.length){l.innerHTML='<div class="pr"><div class="pd chk"></div><div><div class="pn">Memeriksa...</div></div></div>'}
else if(!RES.length){l.innerHTML='<div class="pr"><div class="pd"></div><div><div class="pn">Belum dicek</div><div class="pm">Ketuk Cek sekarang.</div></div></div>'}
else l.innerHTML=RES.map(r=>'<div class="pr"><div class="pd '+(chk?'chk':(r.s==='na'?'':r.s))+'"></div><div><div class="pn">'+esc(r.n)+'</div><div class="pm">'+esc(r.m)+'</div></div></div>').join('');
if(info){const b=RES.filter(r=>r.s==='bad').length,w=RES.filter(r=>r.s==='warn').length;
info.textContent=LAST?('Terakhir dicek '+hhmm(LAST)+' · '+(b?b+' masalah':'')+(b&&w?', ':'')+(w?w+' peringatan':'')+(!b&&!w?'semua normal':'')+' · '+LOG.length+' catatan'):'';}
}
function pasang(){
const sm=document.getElementById('sm');
if(!sm||sm.hidden||sm.querySelector('#pds-wrap'))return;
const d=document.createElement('div');d.id='pds-wrap';
const v=on();
d.innerHTML='<div class="pds-h"><div class="pds-tx"><b>Perbaiki diri sendiri</b><span>Mendeteksi error dan fitur yang macet, mengecek kesehatan sistem tiap 5 menit tanpa memakai API, mencoba ulang koneksi yang putus, dan memperbaiki yang aman. Data kamu tidak pernah dihapus otomatis.</span></div><button id="pds-btn" type="button" aria-label="Perbaiki diri sendiri" aria-pressed="'+(v?'true':'false')+'" class="'+(v?'on':'')+'"></button></div><div id="pds-list"></div><div id="pds-info"></div><div id="pds-act"><button type="button" id="pds-a1">Cek sekarang</button><button type="button" id="pds-a2">Perbaiki cache</button><button type="button" id="pds-a3">Salin catatan</button><button type="button" id="pds-a4">Hapus catatan</button></div>';
const ref=sm.querySelector('#bsmart-wrap');
if(ref)sm.insertBefore(d,ref);else sm.appendChild(d);
const b=d.querySelector('#pds-btn');
b.onclick=()=>{const x=!on();setOn(x);b.classList.toggle('on',x);b.setAttribute('aria-pressed',x?'true':'false');if(x)runAll(false)};
d.querySelector('#pds-a1').onclick=()=>runAll(true);
d.querySelector('#pds-a2').onclick=()=>{if(confirm('Perbaiki cache aplikasi?\n\nChat, memori, pengaturan, suara Piper, dan model offline tidak dihapus. Aplikasi akan dimuat ulang dan butuh internet.'))fixCache()};
d.querySelector('#pds-a3').onclick=async()=>{say(await copyText(report())?'Catatan disalin. Tempel ke Claude untuk dianalisis.':'Gagal menyalin catatan')};
d.querySelector('#pds-a4').onclick=()=>{LOG=[];try{localStorage.removeItem(KL)}catch(e){}render(false);say('Catatan dihapus')};
render(false);
}
const sm=document.getElementById('sm');
if(sm){new MutationObserver(pasang).observe(sm,{attributes:true,attributeFilter:['hidden'],childList:true})}
setTimeout(pasang,900);
setTimeout(()=>runAll(false),6000);
(function loop(){setTimeout(()=>{try{if(!document.hidden)runAll(false)}catch(e){}loop()},300000)})();
addEventListener('online',()=>{add('net','Jaringan','Kembali online');setTimeout(()=>runAll(false),1500)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&now()-LAST>180000)setTimeout(()=>runAll(false),1200)});
window.PerbaikiDiri={status:()=>RES.map(r=>({nama:r.n,status:r.s,pesan:r.m})),catatan:()=>LOG.slice(),cek:()=>runAll(true),perbaikiCache:fixCache,laporan:report};
}catch(e){try{console.warn('Perbaiki diri sendiri tidak aktif:',e)}catch(_){}}})();