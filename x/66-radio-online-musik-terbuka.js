(()=>{try{
if(window._xRadio)return;window._xRadio=1;
const XT=window.XT;if(!XT)return;
const KEY='xbot_radio',MAXQ=15;
const on=()=>{try{return localStorage.getItem(KEY)!=='0'}catch(e){return true}};
const setOn=v=>{try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}};
const musikOn=()=>{try{return localStorage.getItem('xbot_musik')!=='0'}catch(e){return true}};
const aktif=()=>on()&&musikOn();
const enc=encodeURIComponent;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
const orig=typeof XT.musik==='function'?XT.musik:null;
const R={q:[],i:-1,mode:'',au:null,playing:false,paused:false,tok:0,fails:0,unl:0,wd:0,busy:'',busyKind:'radio',flash:null,flashT:0,shuf:false,rep:0,base:'',msSet:0};
const V={t:'',k:'',p:null,col:''};
const AUD=document.createElement('audio');
const can=t=>{try{return !!AUD.canPlayType(t)}catch(e){return true}};
const canHls=can('application/vnd.apple.mpegurl');
const RADIO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="ant" d="M8 8.5L17.5 3"/><rect x="3" y="8.5" width="18" height="12" rx="2.6"/><g class="kn"><circle cx="16.3" cy="14.5" r="2.6"/><path d="M16.3 14.5v-1.6"/></g><path class="sp s1" d="M6.5 12.5h4.2"/><path class="sp s2" d="M6.5 16.5h4.2"/></svg>';
const EQ='<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect class="b b1" x="3" y="4" width="3.4" height="16" rx="1.5"/><rect class="b b2" x="8.4" y="4" width="3.4" height="16" rx="1.5"/><rect class="b b3" x="13.8" y="4" width="3.4" height="16" rx="1.5"/><rect class="b b4" x="19.2" y="4" width="3" height="16" rx="1.5"/></svg>';
const BOT='<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#fff"/><g><rect class="e" x="5.5" y="6.1" width="2.6" height="5.2" rx="1.3" fill="#000"/><rect class="e" x="11.9" y="6.1" width="2.6" height="5.2" rx="1.3" fill="#000"/></g></svg>';
const cx=document.createElement('canvas').getContext('2d');try{cx.font='600 12.5px -apple-system,system-ui,sans-serif'}catch(e){}
const tw=s=>{try{return cx.measureText(s).width}catch(e){return String(s).length*7}};
const isDark=c=>{try{const m=/^#([0-9a-f]{6})$/i.exec(c);if(!m)return false;const n=parseInt(m[1],16);return(0.299*(n>>16)+0.587*((n>>8)&255)+0.114*(n&255))<90}catch(e){return false}};
let lpT=0,lpFired=false,tapT=0,tapTm=0;
function pill(){
if(V.p&&document.body.contains(V.p))return V.p;
const p=document.createElement('div');p.id='xrd';p.hidden=true;p.setAttribute('role','button');
p.innerHTML='<span class="xrd-bot" aria-hidden="true">'+BOT+'</span><div class="xrd-t"></div><div class="xrd-i" aria-hidden="true"></div>';
p.addEventListener('pointerdown',()=>{lpFired=false;clearTimeout(lpT);lpT=setTimeout(()=>{lpFired=true;stopOwn()},650)});
['pointerup','pointercancel','pointerleave'].forEach(ev=>p.addEventListener(ev,()=>clearTimeout(lpT)));
p.addEventListener('click',()=>{
if(lpFired){lpFired=false;return}
const n=Date.now();
if(tapT&&n-tapT<320){clearTimeout(tapTm);tapT=0;lanjut();return}
tapT=n;clearTimeout(tapTm);tapTm=setTimeout(()=>{tapT=0;toggle()},330)});
document.body.appendChild(p);V.p=p;V.col='';return p;
}
function setIc(k){if(k===V.k)return;V.k=k;V.p.querySelector('.xrd-i').dataset.k=k;V.p.querySelector('.xrd-i').innerHTML=k==='radio'?RADIO:EQ}
function setT(t){
if(t===V.t)return;V.t=t;const box=V.p.querySelector('.xrd-t');box.textContent='';const w=document.createElement('span');
if(tw(t)<=78){w.className='xrd-jl st';const x=document.createElement('span');x.textContent=t;w.appendChild(x)}
else{w.className='xrd-jl';w.style.animationDuration=Math.max(6,t.length*.28).toFixed(1)+'s';for(let n=0;n<2;n++){const x=document.createElement('span');x.textContent=t;if(n)x.setAttribute('aria-hidden','true');w.appendChild(x)}}
box.appendChild(w);
}
function warna(){
const col=window.__botColor||'#ffffff';if(col===V.col)return;V.col=col;
try{V.p.querySelector('circle').setAttribute('fill',col);const ey=isDark(col)?'#fff':'#000';V.p.querySelectorAll('.e').forEach(e=>e.setAttribute('fill',ey))}catch(e){}
}
function tampil(){
const fl=(R.flash&&Date.now()<R.flash.until)?R.flash.t:'';
const it=R.q[R.i];
if(!R.mode&&!R.busy&&!fl){if(V.p)V.p.hidden=true;return}
const p=pill();
let t,k;
if(fl){t=fl;k=it?it.kind:R.busyKind}
else if(R.busy){t=R.busy;k=R.busyKind}
else{t=(it?it.title:'')+(R.paused?' · dijeda':'');k=it?it.kind:'radio'}
p.hidden=false;
p.classList.toggle('play',!!(R.busy||(R.mode&&R.playing&&!R.paused)));
setIc(k==='radio'?'radio':'musik');setT(t);warna();
p.setAttribute('aria-label',(k==='radio'?'Radio: ':'Musik: ')+t+'. Ketuk untuk jeda atau lanjut, ketuk dua kali untuk berikutnya, tahan untuk menutup');
}
function kabar(t,ms){R.flash={t:String(t).slice(0,80),until:Date.now()+ms};clearTimeout(R.flashT);R.flashT=setTimeout(tampil,ms+40);tampil()}
function au(){
if(R.au)return R.au;
const a=new Audio();a.preload='auto';a.setAttribute('playsinline','');a.dataset.on='0';
a.addEventListener('playing',()=>{if(a.dataset.on!=='1'||!R.mode)return;clearTimeout(R.wd);R.playing=true;R.paused=false;R.fails=0;tampil();ms()});
a.addEventListener('pause',()=>{if(a.dataset.on!=='1'||!R.mode||a.ended)return;R.playing=false;R.paused=true;tampil()});
a.addEventListener('ended',()=>{if(a.dataset.on!=='1'||!R.mode)return;R.playing=false;if(R.mode==='radio'){gagal('putus');return}const k=nextIdx();if(k<0){R.paused=true;tampil();return}if(k===R.i){try{a.currentTime=0;a.play()}catch(e){}}else mulai(k)});
a.addEventListener('error',()=>{if(a.dataset.on!=='1'||!R.mode)return;gagal('error')});
R.au=a;return a;
}
function bukaKunci(){try{
const a=au();if(R.unl||a.dataset.on==='1')return;R.unl=1;a.src=SIL;const pr=a.play();
if(pr&&pr.then)pr.then(()=>{if(a.dataset.on!=='1')a.pause()}).catch(()=>{R.unl=0});
}catch(e){R.unl=0}}
function nextIdx(){const n=R.q.length;if(!n)return -1;if(R.rep===2)return R.i;if(R.shuf&&n>1){let k;do{k=Math.floor(Math.random()*n)}while(k===R.i);return k}if(R.i+1<n)return R.i+1;return R.rep===1?0:-1}
function mulai(k){
if(k<0||k>=R.q.length)return;
const it=R.q[k];R.i=k;R.playing=false;R.paused=false;const my=++R.tok;
const a=au();a.dataset.on='1';a.src=it.src;tampil();
clearTimeout(R.wd);R.wd=setTimeout(()=>{if(R.tok===my&&R.mode&&!R.playing&&!R.paused)gagal('lama')},it.kind==='radio'?16000:14000);
try{const pr=a.play();if(pr&&pr.catch)pr.catch(err=>{
if(R.tok!==my)return;
if(err&&err.name==='NotAllowedError'){clearTimeout(R.wd);R.paused=true;R.playing=false;kabar('ketuk pil untuk memutar',3500)}
else if(err&&err.name==='AbortError'){}
else gagal('play')})}catch(e){gagal('play')}
if(it.kind==='radio'&&it.uuid&&R.base){try{fetch(R.base+'/json/url/'+enc(it.uuid),{mode:'no-cors'}).catch(()=>{})}catch(e){}}
}
function gagal(){
if(!R.mode)return;clearTimeout(R.wd);R.fails++;const n=R.q.length;
if(n<2){if(R.fails<=2){mulai(R.i);return}akhir('tidak bisa diputar');return}
if(R.fails>=Math.min(n,5)){akhir('semua sumber gagal diputar');return}
const k=(R.i+1)%n;mulai(k);kabar('dilewati, pindah ke yang lain',1800);
}
function akhir(m){stopOwn();kabar(m,3200)}
function stopOwn(){
R.tok++;clearTimeout(R.wd);const a=R.au;
if(a){try{a.dataset.on='0';a.pause();a.removeAttribute('src');a.load()}catch(e){}}
R.q=[];R.i=-1;R.mode='';R.playing=false;R.paused=false;R.fails=0;R.busy='';
try{if(R.msSet&&'mediaSession' in navigator){R.msSet=0;navigator.mediaSession.metadata=null;['play','pause','nexttrack','previoustrack'].forEach(x=>{try{navigator.mediaSession.setActionHandler(x,null)}catch(e){}})}}catch(e){}
tampil();
}
function toggle(){
if(!R.mode)return;const a=au();
if(R.paused||!R.playing){if(R.mode==='radio'&&R.paused){mulai(R.i)}else{try{const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{})}catch(e){}}}
else{try{a.pause()}catch(e){}}
}
function lanjut(){
if(!R.mode)return 'Belum ada yang diputar.';const n=R.q.length;
if(R.mode==='radio'){if(n<2){kabar('hanya satu stasiun',2000);return 'Hanya ada satu stasiun di daftar. Minta nama stasiun atau genre lain.'}mulai((R.i+1)%n);return 'Stasiun berikutnya.'}
const k=nextIdx();if(k<0){kabar('sudah lagu terakhir',2000);return 'Sudah lagu terakhir.'}mulai(k);return 'Lagu berikutnya.';
}
function sebelum(){
if(!R.mode)return 'Belum ada yang diputar.';const n=R.q.length;
if(n<2){return 'Hanya ada satu item.'}mulai((R.i-1+n)%n);return R.mode==='radio'?'Stasiun sebelumnya.':'Lagu sebelumnya.';
}
function ms(){try{
if(!('mediaSession' in navigator)||typeof MediaMetadata==='undefined')return;const t=R.q[R.i];if(!t)return;
navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.kind==='radio'?'Radio online':'Openverse',album:'EdhyX'});R.msSet=1;
const h=(n,f)=>{try{navigator.mediaSession.setActionHandler(n,f)}catch(e){}};
h('play',()=>{if(R.mode&&(R.paused||!R.playing))toggle()});h('pause',()=>{if(R.mode&&R.playing)toggle()});
h('nexttrack',()=>{if(R.mode)lanjut()});h('previoustrack',()=>{if(R.mode)sebelum()});
}catch(e){}}
async function stopOld(){if(orig){try{await orig.call(XT,{aksi:'berhenti'})}catch(e){}}}
const NEG={indonesia:'ID',indo:'ID',jepang:'JP',japan:'JP',korea:'KR',inggris:'GB',britania:'GB',uk:'GB',amerika:'US',usa:'US',malaysia:'MY',singapura:'SG',thailand:'TH',filipina:'PH',india:'IN',arab:'SA',saudi:'SA',mesir:'EG',turki:'TR',prancis:'FR',perancis:'FR',jerman:'DE',belanda:'NL',italia:'IT',spanyol:'ES',brasil:'BR',australia:'AU',rusia:'RU',cina:'CN',china:'CN',vietnam:'VN',kanada:'CA',meksiko:'MX',portugal:'PT',pakistan:'PK'};
const GEN={berita:'news',news:'news',olahraga:'sports',bola:'sports',religi:'religious',islami:'islamic',islam:'islamic',quran:'quran',alquran:'quran',kajian:'islamic',ceramah:'islamic',kristen:'christian',gospel:'gospel',klasik:'classical',santai:'chillout',relax:'chillout',chill:'chillout',lounge:'lounge',jazz:'jazz',pop:'pop',rock:'rock',metal:'metal',dangdut:'dangdut',campursari:'campursari',keroncong:'keroncong',koplo:'dangdut',reggae:'reggae',hiphop:'hip-hop',rap:'hip-hop',edm:'electronic',elektronik:'electronic',dance:'dance',country:'country',blues:'blues',anak:'kids',oldies:'oldies',lawas:'oldies',nostalgia:'oldies',jawa:'javanese',sunda:'sundanese',talk:'talk',komedi:'comedy',indie:'indie',kpop:'k-pop',jpop:'j-pop',anime:'anime',lofi:'lofi',ambient:'ambient',tidur:'sleep',belajar:'study',fokus:'focus'};
const STOP=new Set(['radio','stasiun','siaran','fm','am','yang','dong','ya','tolong','saya','aku','dari','di','ke','untuk','buat','online','live','streaming','dengan','nya','aja','saja','coba','lagi','lah','kah','lagu','musik','genre','negara','channel']);
const RBH=['de1','de2','fi1','at1','nl1'];
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
function firstOk(fs){return new Promise((res,rej)=>{let n=fs.length,done=false;if(!n){rej(new Error('kosong'));return}fs.forEach(f=>{f().then(v=>{if(!done){done=true;res(v)}},e=>{if(--n===0&&!done)rej(e)})})})}
async function rbGet(path){
const hs=mix(RBH).map(h=>'https://'+h+'.api.radio-browser.info');let err;
for(const g of[hs.slice(0,2),hs.slice(2)]){
const cs=[];
try{return await firstOk(g.map(b=>()=>{const c=new AbortController();cs.push(c);const t=setTimeout(()=>c.abort(),7000);return fetch(b+path,{signal:c.signal}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(j=>{R.base=b;return j}).finally(()=>clearTimeout(t))}))}
catch(e){err=e}finally{cs.forEach(c=>{try{c.abort()}catch(x){}})}
}
throw err||new Error('Radio Browser tidak bisa dijangkau');
}
function urai(q){
const w=String(q||'').toLowerCase().replace(/[^a-z0-9\u00c0-\u024f+\- ]+/g,' ').split(/\s+/).filter(Boolean);
let cc='',tag='';const nm=[];
for(const x of w){if(STOP.has(x))continue;if(!cc&&NEG[x]){cc=NEG[x];continue}if(!tag&&GEN[x]){tag=GEN[x];continue}nm.push(x)}
return{cc:cc,tag:tag,name:nm.join(' ')};
}
const okStasiun=s=>s&&s.name&&s.url_resolved&&/^https:\/\//i.test(s.url_resolved)&&s.lastcheckok!==0&&(!s.hls||canHls)&&!(/ogg|vorbis|opus/i.test(s.codec||'')&&!can('audio/ogg'));
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
const rcache=new Map();
async function cariRadio(q,n){
const key=String(q||'').toLowerCase().trim()+'|'+n;const h=rcache.get(key);if(h&&Date.now()-h.t<600000)return h.v;
const p=urai(q),C=p.cc||'ID',plans=[];
if(p.name&&p.tag)plans.push({name:p.name,tag:p.tag,countrycode:C});
if(p.name){plans.push({name:p.name,countrycode:C});if(!p.cc)plans.push({name:p.name})}
if(p.tag){plans.push({tag:p.tag,countrycode:C});if(!p.cc)plans.push({tag:p.tag})}
if(!p.name&&!p.tag)plans.push({countrycode:C});
if(p.name&&!p.tag)plans.push({tag:p.name,countrycode:C});
const out=[],seen=new Set();let tries=0,lastErr=null;
for(const pl of plans){
if(out.length>=3||tries>=3)break;tries++;
const o=Object.assign({hidebroken:'true',order:'clickcount',reverse:'true',limit:'30',is_https:'true'},pl);
const path='/json/stations/search?'+Object.keys(o).map(k=>k+'='+enc(o[k])).join('&');
let L;try{L=await rbGet(path)}catch(e){lastErr=e;continue}
(Array.isArray(L)?L:[]).filter(okStasiun).forEach(s=>{const k=norm(s.name);if(k&&!seen.has(k)&&out.length<n){seen.add(k);out.push({kind:'radio',title:String(s.name).replace(/\s+/g,' ').trim().slice(0,60),src:s.url_resolved,uuid:s.stationuuid||'',sub:s.countrycode||''})}});
}
if(!out.length&&lastErr)throw lastErr;
rcache.set(key,{t:Date.now(),v:out});return out;
}
async function radio(a,viaTool){
if(!aktif())throw new Error('Fitur Radio & Musik Terbuka sedang dimatikan di Pengaturan.');
const q=String(a.q||a.nama||a.stasiun||a.genre||'').trim();
const n=Math.max(1,Math.min(MAXQ,parseInt(a.jumlah,10)||10));
bukaKunci();R.busy='mencari radio…';R.busyKind='radio';tampil();
let L;
try{L=await cariRadio(q,n)}catch(e){R.busy='';tampil();kabar('radio tidak bisa dijangkau',3200);throw new Error('Radio Browser tidak bisa dijangkau sekarang. Cek koneksi internet lalu coba lagi.')}
R.busy='';
if(!L.length){tampil();kabar('radio tidak ditemukan',3200);throw new Error('Stasiun radio https tidak ditemukan untuk "'+q+'". Coba nama stasiun lain, genre (jazz, dangdut, berita) atau negara.')}
await stopOld();
R.q=L;R.mode='radio';R.fails=0;R.shuf=false;R.rep=0;mulai(0);
if(viaTool)window.__musikSembunyi=Date.now();
return{ok:true,memutar:L[0].title,antrean:L.map(x=>x.title),catatan:'Radio diputar di pil di atas layar (tanpa kartu). Aksi musik "lanjut" atau "sebelumnya" pindah stasiun, "berhenti" mematikan. Teks jawabanmu tidak ditampilkan, cukup satu kalimat sangat singkat.'};
}
let ovLast=0,ovBlock=0;const ovCache=new Map();
async function J(u,ms){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||8000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok){const e=new Error('HTTP '+r.status);e.status=r.status;throw e}return await r.json()}finally{clearTimeout(t)}}
async function ovFetch(q){
const key=q.toLowerCase(),h=ovCache.get(key);if(h&&Date.now()-h.t<600000)return h.v;
if(Date.now()<ovBlock)throw new Error('Openverse sedang membatasi permintaan; coba lagi sebentar lagi.');
const at=Math.max(Date.now(),ovLast+1150);ovLast=at;const w=at-Date.now();if(w>0)await sleep(w);
let j;
try{j=await J('https://api.openverse.org/v1/audio/?q='+enc(q.slice(0,100))+'&page_size=20&mature=false',9000)}
catch(e){if(e&&(e.status===429||e.status===401||e.status===403)){ovBlock=Date.now()+60000;throw new Error('Openverse sedang membatasi permintaan; coba lagi sebentar lagi.')}throw e}
const v=(j&&j.results)||[];ovCache.set(key,{t:Date.now(),v:v});return v;
}
const MT={mp3:'audio/mpeg',ogg:'audio/ogg',oga:'audio/ogg',opus:'audio/ogg; codecs=opus',wav:'audio/wav',flac:'audio/flac',m4a:'audio/mp4',aac:'audio/aac',mp4:'audio/mp4'};
const extOf=(ft,u)=>{let s=String(ft||'').toLowerCase().replace(/^\./,'');if(!s){const m=/\.([a-z0-9]{2,4})(?:[?#]|$)/i.exec(String(u||''));s=m?m[1].toLowerCase():''}return s};
const playable=(ft,u)=>{const e=extOf(ft,u);return !e||!MT[e]||can(MT[e])};
function ovUrl(x){
const c=[{url:x.url,ft:x.filetype}].concat(Array.isArray(x.alt_files)?x.alt_files.map(f=>({url:f&&f.url,ft:f&&f.filetype})):[]);
const ok=c.filter(f=>f.url&&/^https:\/\//i.test(f.url)&&playable(f.ft,f.url));
return(ok.find(f=>extOf(f.ft,f.url)==='mp3')||ok[0]||{}).url||'';
}
const tokK=t=>String(t||'').toLowerCase().replace(/[^a-z0-9\u00c0-\u024f ]+/g,' ').split(/\s+/).filter(w=>w.length>=3);
const qFix=s=>String(s||'').replace(/\s+-\s+/g,' ').replace(/[^\w\s\u00c0-\u024f'-]/g,' ').replace(/\s+/g,' ').trim();
function ovPilih(v,q,strict,n){
const tk=tokK(q),out=[];
for(const x of v){
if(out.length>=n)break;if(!x||!x.title)continue;const u=ovUrl(x);if(!u)continue;
if(strict&&tk.length){const h=' '+tokK(x.title+' '+(x.creator||'')+' '+((x.tags||[]).map(t=>t&&t.name).join(' '))+' '+((x.genres||[]).join(' '))).join(' ')+' ';let m=0;tk.forEach(w=>{if(h.includes(w))m++});if(m<Math.max(1,Math.ceil(tk.length*.5)))continue}
const lic=x.license?('CC '+String(x.license).toUpperCase()+(x.license_version?' '+x.license_version:'')):'';
out.push({kind:'musik',title:String(x.title).trim().slice(0,70)+(x.creator?' - '+String(x.creator).trim().slice(0,30):''),src:u,sub:lic});
}
return out;
}
async function ovCari(a,n,strict){
const items=[],seen=new Set();let rate=null;
const add=x=>{if(!seen.has(x.src)){seen.add(x.src);items.push(x)}};
if(Array.isArray(a.lagu)&&a.lagu.length){
for(const nm of a.lagu.map(x=>String(x||'').trim()).filter(Boolean).slice(0,6)){
try{ovPilih(await ovFetch(qFix(nm)),nm,strict,1).forEach(add)}catch(e){if(/membatasi/.test(e.message)){rate=e;break}}
}
}else if(a.q){ovPilih(await ovFetch(qFix(a.q)),a.q,strict,n).forEach(add)}
if(!items.length&&rate)throw rate;
return items;
}
async function ovMain(a,viaTool,append,strict){
if(!aktif())throw new Error('Fitur Radio & Musik Terbuka sedang dimatikan di Pengaturan.');
const n=Math.max(1,Math.min(MAXQ,parseInt(a.jumlah,10)||8));
bukaKunci();R.busy='mencari musik…';R.busyKind='musik';tampil();
let items;try{items=await ovCari(a,n,strict)}finally{R.busy='';tampil()}
if(!items.length)throw new Error('Tidak ditemukan di Openverse (musik Creative Commons). Lagu populer tidak ada di sana; coba kata kunci bahasa Inggris seperti "calm piano", "jazz", "ambient".');
if(append&&R.mode==='musik'){
const ada=new Set(R.q.map(x=>x.src)),baru=items.filter(x=>!ada.has(x.src)).slice(0,Math.max(0,MAXQ*2-R.q.length));
R.q.push(...baru);tampil();return{ok:true,ditambah:baru.length,total:R.q.length,catatan:'Ditambahkan ke antrean.'};
}
await stopOld();
R.q=items.slice(0,MAXQ);R.mode='musik';R.fails=0;R.shuf=false;R.rep=0;mulai(0);
if(viaTool)window.__musikSembunyi=Date.now();
return{ok:true,memutar:R.q[0].title,antrean:R.q.map(x=>x.title),catatan:'Diputar dari Openverse (musik Creative Commons, bebas iklan'+(R.q[0].sub?', lisensi '+R.q[0].sub:'')+'). Muncul di pil di atas layar tanpa kartu. Teks jawabanmu tidak ditampilkan, cukup satu kalimat sangat singkat.'};
}
XT.musik=async function(a){
a=a||{};
if(!aktif()){if(orig)return orig.apply(this,arguments);throw new Error('Alat musik tidak tersedia')}
const ak=String(a.aksi||'putar').toLowerCase().trim(),sm=String(a.sumber||'').toLowerCase().trim();
if(ak==='radio'||/^radio/.test(sm))return radio(a,true);
const own=!!R.mode;
if(own){
if(ak==='lanjut'||ak==='next'||ak==='skip')return{ok:true,catatan:lanjut()};
if(ak==='sebelumnya'||ak==='prev')return{ok:true,catatan:sebelum()};
if(ak==='jeda'||ak==='pause'){try{au().pause()}catch(e){}return{ok:true,catatan:'Dijeda.'}}
if(ak==='lanjutkan'||ak==='resume'){if(R.paused||!R.playing)toggle();return{ok:true,catatan:'Dilanjutkan.'}}
if(ak==='berhenti'||ak==='stop'||ak==='tutup'){stopOwn();return{ok:true,catatan:'Pemutar ditutup.'}}
if(ak==='status')return{ok:true,ada:true,memutar:R.playing&&!R.paused,jenis:R.mode,judul:(R.q[R.i]&&R.q[R.i].title)||null,urutan:R.i+1,total:R.q.length,antrean:R.q.map(x=>x.title)};
if(ak==='acak'){R.shuf=a.nilai==null?!R.shuf:!!a.nilai;return{ok:true,acak:R.shuf}}
if(ak==='ulang'){const m=String(a.mode||'').toLowerCase();R.rep=m==='satu'?2:(m==='semua'?1:(m==='mati'?0:(R.rep+1)%3));return{ok:true,ulang:['mati','semua','satu'][R.rep]}}
if(ak==='buka'||ak==='buka_yt'||ak==='ytmusic'||ak==='youtube')throw new Error('Yang sedang diputar adalah '+(R.mode==='radio'?'radio online':'musik Openverse')+', tidak ada di YouTube.');
}
if(ak==='putar'||ak==='tambah'){
if(/^(openverse|cc|creative|lisensi|terbuka)/.test(sm))return ovMain(a,true,ak==='tambah',false);
if(ak==='tambah'&&own&&R.mode==='musik')return ovMain(a,true,true,true);
const args=(own&&R.mode==='radio'&&ak==='tambah')?[Object.assign({},a,{aksi:'putar'})]:arguments;
let r=null,er=null;
try{r=orig?await orig.apply(this,args):null}catch(e){er=e}
if(!er&&r&&r.ok!==false){stopOwn();return r}
if(r&&r.ok===false&&orig){try{await orig.call(XT,{aksi:'berhenti'})}catch(e){}}
try{return await ovMain(a,true,false,true)}catch(e2){}
if(er)throw er;return r;
}
if(orig)return orig.apply(this,arguments);
throw new Error('Aksi tidak dikenal.');
};
XT.radio=a=>radio(a||{},true);
const RE={
putar:/^\s*(?:tolong\s+|coba\s+)?(?:putar(?:kan)?|play|nyalakan|hidupkan|setel(?:kan)?|dengar(?:kan)?|pasang(?:kan)?|mainkan|buka(?:kan)?)\s+(?:siaran\s+)?(?:radio|stasiun)\b\s*(.*)$/i,
stop:/^\s*(?:tolong\s+)?(?:matikan|tutup|stop|hentikan|berhenti(?:kan)?|off(?:kan)?)\s+(?:siaran\s+)?radio\b/i,
next:/^\s*(?:(?:ganti|pindah|lanjut|skip|next)\w*\s+(?:ke\s+)?(?:radio|stasiun)(?:\s+(?:lain|berikut\w*|selanjut\w*|next))?|(?:radio|stasiun)\s+(?:lain|berikut\w*|selanjut\w*|next))\s*$/i,
prev:/^\s*(?:(?:kembali|balik)\s+(?:ke\s+)?(?:radio|stasiun)\s+sebelum\w*|(?:radio|stasiun)\s+sebelum\w*)\s*$/i,
jeda:/^\s*(?:tolong\s+)?(?:jeda|pause|diamkan)\s+radio\b/i,
lanjutkan:/^\s*(?:tolong\s+)?(?:lanjutkan|resume)\s+radio\b/i
};
function baca(t){
let m;
if(R.mode){
if(RE.stop.test(t))return{a:'stop'};if(RE.next.test(t))return{a:'next'};if(RE.prev.test(t))return{a:'prev'};
if(RE.jeda.test(t))return{a:'jeda'};if(RE.lanjutkan.test(t))return{a:'resume'};
}
if((m=RE.putar.exec(t)))return{a:'play',q:m[1]||''};
return null;
}
async function jalankan(c){
try{
if(c.a==='stop'){stopOwn();return}
if(c.a==='next'){lanjut();return}
if(c.a==='prev'){sebelum();return}
if(c.a==='jeda'){try{au().pause()}catch(e){}return}
if(c.a==='resume'){if(R.paused||!R.playing)toggle();return}
const q=String(c.q||'').trim();
if(/^(lain|berikut\w*|selanjut\w*|next)$/i.test(q)&&R.mode){lanjut();return}
if(!q&&R.mode==='radio'&&R.paused){toggle();return}
await radio({q:q},false);
}catch(e){if(!(R.flash&&Date.now()<R.flash.until))kabar('gagal memutar radio',3000)}
}
const KWU=/\b(radio|siaran|stasiun|lagu|musik|putar(?:kan)?|openverse|setel(?:kan)?|dengar(?:kan)?)\b/i;
function tangkap(e){
try{
if(!aktif())return;
const tx=document.getElementById('tx');if(!tx)return;
const sd=document.getElementById('sd');if(sd&&sd.dataset.b==='1')return;
const t=String(tx.value||'').trim();if(!t)return;
const c=t.length<=80?baca(t):null;
if(c){e.preventDefault();e.stopImmediatePropagation();tx.value='';tx.dispatchEvent(new Event('input',{bubbles:true}));bukaKunci();jalankan(c);return}
if(KWU.test(t))bukaKunci();
}catch(x){}
}
document.addEventListener('click',e=>{if(e.target&&e.target.closest&&e.target.closest('#sd'))tangkap(e)},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target&&e.target.id==='tx')tangkap(e)},true);
const MKR='[Radio & musik terbuka]';
const KWR=/\b(radio|stasiun|siaran|openverse|creative commons|bebas royalti|tanpa hak cipta|royalty)\b/i;
const KCR=/\b(lanjut|next|skip|lewati|berikutnya|sebelumnya|jeda|pause|stop|berhenti|hentikan|ganti|matikan|status)\b/i;
const HINT=MKR+' Kamu juga punya radio online dan musik Creative Commons lewat alat musik yang sama. Tidak ada kartu: pemutar langsung main di pil di atas layar.\n'
+'- Kalau pengguna menyebut RADIO / stasiun / siaran, WAJIB pakai <tool>{"name":"musik","args":{"aksi":"radio","q":"nama stasiun, genre, atau negara"}}</tool> (BUKAN aksi putar, BUKAN YouTube). q kosong = radio populer Indonesia. Contoh q: "prambors", "dangdut", "berita", "jazz jepang". Hanya stasiun https.\n'
+'- Musik bebas hak cipta (instrumental, ambient, jazz, klasik, lofi): {"aksi":"putar","q":"kata kunci bahasa Inggris, mis. calm piano","jumlah":8,"sumber":"openverse"}. Lagu populer TIDAK ada di Openverse. Bila lagu biasa tidak ketemu, aplikasi otomatis mencoba Openverse.\n'
+'- Kontrol (berlaku untuk radio/Openverse yang sedang main): {"aksi":"lanjut|sebelumnya|jeda|lanjutkan|berhenti|status"}.\n'
+'Setelah alat berhasil, jawab satu kalimat sangat singkat (teks jawabanmu tidak ditampilkan). Jangan menyuruh pengguna mengetuk apa pun.';
const prevG=window.galeriSysFor;
window.galeriSysFor=function(b){
let s='';try{s=typeof prevG==='function'?(prevG.apply(this,arguments)||''):''}catch(e){s=''}
try{
if(aktif()&&b&&!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]')&&!String(s).includes(MKR)){
const m_=Array.isArray(b.messages)?b.messages:[];let u='';
for(let i=m_.length-1;i>=0;i--)if(m_[i]&&m_[i].role==='user'){const c=m_[i].content;u=typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):'';break}
if(KWR.test(u)||(R.mode&&KCR.test(u)))s=String(s)+'\n\n'+HINT;
}
}catch(e){}
return s;
};
const pasang=()=>{
const sm=document.getElementById('sm');
if(!sm||sm.hidden||sm.querySelector('#xrd-wrap'))return;
const w=document.createElement('div');w.id='xrd-wrap';w.className='xmu-wrapx';
w.style.cssText='margin:18px 0 8px;padding:14px 16px;border-radius:16px;background:#161618;border:1px solid #2b2b2e';
const t=document.createElement('b');t.textContent='Radio Online & Musik Terbuka';t.style.cssText='display:block;font-size:15px;color:#fff;font-weight:600';
const s=document.createElement('span');s.textContent='Ketik "putar radio prambors", "putar radio dangdut", atau "putar radio" saja. Sumber: Radio Browser (ribuan stasiun, hanya https) dan Openverse (musik Creative Commons, dipakai juga otomatis bila lagu tidak ketemu). Tampil di pil tanpa kartu. Ketuk pil = jeda/lanjut, ketuk dua kali = berikutnya, tahan = tutup.';s.style.cssText='display:block;font-size:12.5px;color:#8e8e93;margin:2px 0 8px;line-height:1.35';
w.append(t,s);
const r=document.createElement('div');r.className='xmu-r';
const d=document.createElement('div');const b=document.createElement('b');b.textContent='Aktifkan radio & Openverse';const sp=document.createElement('span');sp.textContent='Mati: perintah "putar radio" dikirim ke bot seperti biasa dan musik berjalan seperti semula.';d.append(b,sp);
const btn=document.createElement('button');btn.type='button';btn.className='xmu-sw'+(on()?' on':'');btn.setAttribute('aria-label','Radio dan Openverse');btn.setAttribute('aria-pressed',on()?'true':'false');
btn.onclick=()=>{const v=!on();setOn(v);btn.classList.toggle('on',v);btn.setAttribute('aria-pressed',v?'true':'false');if(!v)stopOwn()};
r.append(d,btn);w.appendChild(r);
const ref=sm.querySelector('#xdi-wrap')||sm.querySelector('#xmu-wrap');
if(ref)ref.after(w);else sm.appendChild(w);
};
const smEl=document.getElementById('sm');
if(smEl)new MutationObserver(pasang).observe(smEl,{attributes:true,attributeFilter:['hidden']});
setTimeout(pasang,900);
window.__RADIO={R:R,radio:radio,openverse:ovMain,stop:stopOwn,on:on,setOn:setOn};
}catch(e){try{console.warn('Radio online tidak aktif:',e)}catch(_){}}})();