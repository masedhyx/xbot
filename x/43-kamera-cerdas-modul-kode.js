(()=>{
'use strict';
try{
if(window.__XCAM)return;
const LS={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const FEAT=[
{id:'live',key:'xcam_live',name:'Lihat dan jelaskan (live)',menu:'Kamera · Lihat & jelaskan',desc:'Kamera mengirim satu bingkai ke AI hanya saat adegan berubah dan sudah stabil (dibandingkan di perangkat), lalu menjelaskannya dengan suara. Hemat kuota.'},
{id:'tr',key:'xcam_tr',name:'Terjemahan kamera ber-overlay',menu:'Kamera · Terjemahan',desc:'Membaca teks pada menu atau papan (OCR), lalu menggambar terjemahannya tepat di atas teks asli. Pemuatan pertama mesin OCR butuh internet.'},
{id:'guide',key:'xcam_guide',name:'Panduan langkah demi langkah',menu:'Kamera · Panduan langkah',desc:'AI membuat langkah kerja (pasang router, rakit perabot, memasak), lalu menilai progresmu lewat kamera dan memberi tahu bila ada yang keliru.'},
{id:'prod',key:'xcam_prod',name:'Pemindai barcode produk',menu:'Kamera · Pindai produk',desc:'Pindai barcode: info bahan dan gizi, penyaringan halal dari daftar bahan, perbandingan harga, dan tautan toko. Data dari Open Food Facts.'}
];
const F=id=>FEAT.find(f=>f.id===id);
const on=id=>LS.g(F(id).key)==='1';
const setOn=(id,v)=>LS.s(F(id).key,v?'1':'0');
const $=s=>document.querySelector(s);
const h=(tag,p,...kids)=>{const e=document.createElement(tag);if(p)for(const k in p){const v=p[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k.slice(0,2)==='on')e[k]=v;else e.setAttribute(k,v===true?'':v)}for(const c of kids.flat()){if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(String(c)))}return e};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const C=()=>{try{if(typeof cfg!=='undefined'&&cfg)return cfg}catch(e){}try{return JSON.parse(LS.g('xbot'))||{}}catch(e){return{}}};
const SRV=()=>{try{return String(C().url||SERVER_URL).replace(/\/$/,'')}catch(e){return ''}};
const parseJSON=(t,o,c)=>{t=String(t||'').replace(/```[a-z]*\n?/gi,'');const a=t.indexOf(o),b=t.lastIndexOf(c);if(a<0||b<=a)return null;try{return JSON.parse(t.slice(a,b+1))}catch(e){return null}};
const plain=t=>String(t||'').replace(/[*`#_>~|]/g,'').replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/\s+/g,' ').trim();
const select=(opts,val,key,cb)=>{const s=h('select',{class:'xc-sel'});opts.forEach(o=>s.append(h('option',{value:o[0],text:o[1]})));let v=key?LS.g(key):null;if(v==null||!opts.some(o=>String(o[0])===String(v)))v=val;s.value=String(v);s.onchange=()=>{if(key)LS.s(key,s.value);if(cb)cb(s.value)};return s};
const every=(ms,fn)=>{let stop=false,t=0;const run=async()=>{if(stop)return;try{await fn()}catch(e){}if(!stop)t=setTimeout(run,ms)};t=setTimeout(run,ms);return()=>{stop=true;clearTimeout(t)}};
async function ask(o){
const c=C(),ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),o.timeout||45000);
const onAb=()=>ctl.abort();if(o.signal){if(o.signal.aborted)ctl.abort();else o.signal.addEventListener('abort',onAb,{once:true})}
try{
const r=await fetch(SRV()+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},signal:ctl.signal,
body:JSON.stringify({messages:[{role:'user',content:o.user}],image:o.image||null,image_gen:false,system:o.system,now:new Date().toISOString(),tz:Intl.DateTimeFormat().resolvedOptions().timeZone,model:c.model,imgModel:c.img,mode:o.mode||'off',keys:c.keys})});
if(!r.ok)throw new Error('Server membalas '+r.status);
const txt=await r.text();let fin=null;
for(const l of txt.split('\n')){if(!l.trim())continue;try{const j=JSON.parse(l);if(!j.s)fin=j}catch(e){}}
if(!fin)throw new Error('Respons kosong dari server');
if(fin.error)throw new Error(String(fin.error));
return String(fin.text||'').trim();
}catch(e){if(e&&e.name==='AbortError'){if(o.signal&&o.signal.aborted)throw e;throw new Error('Waktu habis, coba lagi.')}throw e}
finally{clearTimeout(to);if(o.signal)o.signal.removeEventListener('abort',onAb)}
}
const TTS={on:LS.g('xcam_tts')!=='0',
say(t){if(!TTS.on||!window.speechSynthesis)return;t=plain(t);if(!t)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';const v=speechSynthesis.getVoices().find(x=>/^id[-_]/i.test(x.lang));if(v)u.voice=v;u.rate=1.05;speechSynthesis.speak(u)}catch(e){}},
stop(){try{speechSynthesis.cancel()}catch(e){}},
busy(){try{return speechSynthesis.speaking}catch(e){return false}}};
const st=document.createElement('style');
st.textContent=`
#xcm{position:fixed;inset:0;z-index:2147483200;background:#000;color:#fff;display:flex;flex-direction:column;font:15px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif}
#xcm[hidden]{display:none}
#xcm *{box-sizing:border-box}
#xcm .xc-top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 8px;background:#111}
#xcm .xc-top b{flex:1;font-size:16px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#xcm button{font:inherit;font-size:15px;color:#fff;background:#2c2c2e;border:0;border-radius:12px;padding:10px 14px;min-height:44px;cursor:pointer}
#xcm button.pri{background:#0a84ff}#xcm button.on{background:#30d158;color:#000}#xcm button:disabled{opacity:.45}
#xcm .xc-stage{position:relative;flex:1;min-height:110px;background:#000;overflow:hidden}
#xcm video,#xcm canvas.xc-ov{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#xcm.contain video,#xcm.contain canvas.xc-ov{object-fit:contain}
#xcm canvas.xc-ov{display:none;background:#000}#xcm canvas.xc-ov.show{display:block}
#xcm .xc-scan{position:absolute;left:10%;right:10%;top:28%;height:30%;border:2px solid #30d158;border-radius:14px;box-shadow:0 0 0 9999px rgba(0,0,0,.35);pointer-events:none}
#xcm .xc-bot{background:#111;padding:10px 12px calc(env(safe-area-inset-bottom,0px) + 12px);max-height:52vh;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
#xcm .xc-row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}#xcm .xc-row>*{flex:1 1 auto}
#xcm .xc-st{font-size:13px;color:#9a9aa1;margin-bottom:6px}
#xcm .xc-out{font-size:19px;line-height:1.35;color:#fff;min-height:52px;white-space:pre-wrap}
#xcm .xc-note{font-size:12.5px;color:#8e8e93;line-height:1.35}
#xcm .xc-hist{font-size:13px;color:#a0a0a8;margin-top:8px}#xcm .xc-hist div{padding:4px 0;border-top:1px solid #222}
#xcm .xc-sel,#xcm input.xc-in{font:inherit;font-size:16px;color:#fff;background:#1c1c1e;border:1px solid #333;border-radius:12px;padding:10px;min-height:44px;width:100%}
#xcm .xc-link{display:inline-block;color:#6ab0ff;background:#2c2c2e;border-radius:12px;padding:11px 14px;text-decoration:none;font-size:14px;text-align:center}
#xcm ol.xc-steps{margin:6px 0 10px;padding-left:22px;font-size:14px;color:#a0a0a8}#xcm ol.xc-steps li{padding:3px 0}#xcm ol.xc-steps li.cur{color:#fff;font-weight:600}#xcm ol.xc-steps li.done{color:#30d158}
#xcm .xc-card{background:#1c1c1e;border-radius:14px;padding:12px;margin:8px 0}
#xcm .xc-badge{display:inline-block;border-radius:10px;padding:5px 10px;font-size:13px;font-weight:600;margin:2px 4px 2px 0}
#xcm .b-red{background:#5a1d1d;color:#ff9b9b}#xcm .b-amb{background:#5a4a14;color:#ffd979}#xcm .b-grn{background:#14452a;color:#7df0a8}#xcm .b-gry{background:#2c2c2e;color:#cfcfd4}
#xcm details{margin:6px 0}#xcm summary{cursor:pointer;color:#cfcfd4;padding:6px 0}
#xcm table{width:100%;border-collapse:collapse;font-size:13px}#xcm td,#xcm th{padding:5px 6px;border-top:1px solid #2a2a2c;text-align:left}#xcm td.hi{color:#ff9b9b}#xcm td.best{color:#7df0a8;font-weight:600}
#xcm .xc-prod{display:flex;gap:10px;align-items:flex-start}#xcm .xc-prod img{width:64px;height:64px;object-fit:contain;background:#fff;border-radius:10px}
.xcs-card{margin:18px 0 8px;padding:14px 16px;border-radius:16px;background:#161618;border:1px solid #2b2b2e}
.xcs-card h4{margin:0 0 4px;font-size:15px;color:#fff}.xcs-card>p{margin:0 0 10px;font-size:12.5px;color:#8e8e93;line-height:1.35}
.xcs-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:10px 0;border-top:1px solid #26262a}
.xcs-row div{min-width:0}.xcs-row b{display:block;font-size:14.5px;color:#fff;font-weight:600}.xcs-row span{display:block;font-size:12px;color:#8e8e93;margin-top:3px;line-height:1.35}
.xcs-t{position:relative;width:58px;height:32px;border-radius:16px;background:#2c2c2e;border:0;padding:0;flex:none;transition:background .25s}
.xcs-t::after{content:"";position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.xcs-t.on{background:#30d158}.xcs-t.on::after{transform:translateX(26px)}`;
document.head.appendChild(st);
const R={el:null,V:null,OV:null,bot:null,stage:null,title:null,mode:null,cleanup:null,stream:null,facing:'environment',scan:null};
const sc=document.createElement('canvas');sc.width=32;sc.height=24;const sx=sc.getContext('2d',{willReadFrequently:true});
function sig(){const V=R.V;if(!V||!V.videoWidth)return null;try{sx.drawImage(V,0,0,32,24);const d=sx.getImageData(0,0,32,24).data,a=new Float32Array(768);let m=0;for(let i=0,j=0;i<d.length;i+=4,j++){const v=(d[i]*77+d[i+1]*150+d[i+2]*29)>>8;a[j]=v;m+=v}m/=768;for(let j=0;j<768;j++)a[j]-=m;return a}catch(e){return null}}
const diff=(a,b)=>{if(!a||!b)return 255;let s=0;for(let i=0;i<a.length;i++)s+=Math.abs(a[i]-b[i]);return s/a.length};
function grabCanvas(max){const V=R.V;if(!V||!V.videoWidth)return null;const k=Math.min(1,max/Math.max(V.videoWidth,V.videoHeight)),c=document.createElement('canvas');c.width=Math.round(V.videoWidth*k);c.height=Math.round(V.videoHeight*k);c.getContext('2d',{willReadFrequently:true}).drawImage(V,0,0,c.width,c.height);return c}
const grab=(max,q)=>{const c=grabCanvas(max||1024);return c?c.toDataURL('image/jpeg',q||.72):null};
async function camStart(facing){
camStop();
try{if(typeof eyeOn!=='undefined'&&eyeOn&&typeof eyeStop==='function')eyeStop()}catch(e){}
const md=navigator.mediaDevices;if(!md||!md.getUserMedia)throw new Error('Kamera tidak didukung browser ini.');
let s;try{s=await md.getUserMedia({video:{facingMode:{ideal:facing},width:{ideal:1280},height:{ideal:720}},audio:false})}
catch(e){throw new Error(e&&e.name==='NotAllowedError'?'Izin kamera ditolak. Aktifkan izin kamera untuk situs ini di pengaturan browser.':'Kamera gagal dibuka: '+((e&&(e.message||e.name))||'tidak diketahui'))}
R.stream=s;R.facing=facing;R.V.srcObject=s;try{await R.V.play()}catch(e){}
}
function camStop(){try{if(R.stream)R.stream.getTracks().forEach(t=>t.stop())}catch(e){}R.stream=null;if(R.V)R.V.srcObject=null}
function build(){
if(R.el)return;
const V=h('video',{playsinline:true,muted:true,autoplay:true});V.muted=true;
const OV=h('canvas',{class:'xc-ov'});
const stage=h('div',{class:'xc-stage'},V,OV);
const title=h('b',{text:'Kamera cerdas'});
const bx=h('button',{text:'✕ Tutup','aria-label':'Tutup kamera',onclick:()=>closeCam()});
const bf=h('button',{text:'⟲','aria-label':'Balik kamera depan/belakang',onclick:async()=>{try{await camStart(R.facing==='environment'?'user':'environment')}catch(e){alert(e.message)}}});
const top=h('div',{class:'xc-top'},bx,title,bf);
const bot=h('div',{class:'xc-bot'});
const el=h('div',{id:'xcm',role:'dialog','aria-modal':'true','aria-label':'Kamera cerdas',hidden:true},top,stage,bot);
document.body.appendChild(el);
Object.assign(R,{el,V,OV,stage,title,bot});
}
async function closeCam(){
if(R.cleanup){try{R.cleanup()}catch(e){}R.cleanup=null}
R.mode=null;TTS.stop();camStop();
if(R.el){R.el.hidden=true;R.bot.replaceChildren();R.OV.classList.remove('show');const sc2=R.stage.querySelector('.xc-scan');if(sc2)sc2.remove()}
}
async function openCam(mode){
if(!on(mode))return;
build();if(R.mode)await closeCam();
const pm=$('#pm');if(pm)pm.hidden=true;
R.mode=mode;R.el.hidden=false;R.el.classList.toggle('contain',mode==='tr');R.title.textContent=F(mode).name;R.bot.replaceChildren();
let err='';
try{await camStart('environment')}catch(e){err=e.message}
if(err){R.bot.append(h('div',{class:'xc-out',text:'⚠ '+err}));if(mode!=='prod'&&mode!=='guide')return}
try{MODES[mode](err)}catch(e){R.bot.append(h('div',{class:'xc-out',text:'⚠ '+(e.message||e)}))}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&R.el&&!R.el.hidden)closeCam()});
document.addEventListener('visibilitychange',async()=>{try{if(!document.hidden&&R.mode&&R.stream&&R.stream.getTracks().every(t=>t.readyState==='ended'))await camStart(R.facing)}catch(e){}});
const MODES={};
const LIVE_SYS='Kamu adalah mata bagi pengguna yang melihat lewat kamera ponsel. Jelaskan apa yang terlihat SEKARANG dalam 1-2 kalimat pendek berbahasa Indonesia yang mudah diucapkan. Utamakan hal penting: bahaya (tangga, kendaraan, api, lubang, lantai basah), orang, teks atau tanda yang terbaca, dan posisi relatif (kiri, kanan, depan, dekat, jauh). Jika mirip dengan penjelasan sebelumnya, sebutkan hanya yang berubah. Jangan menebak identitas orang dari wajah. Jangan memakai markdown atau emoji.';
MODES.live=()=>{
const st=h('div',{class:'xc-st',text:'Menunggu kamera siap…'});
const out=h('div',{class:'xc-out','aria-live':'polite',text:'Arahkan kamera. Penjelasan muncul dan dibacakan saat pemandangan berubah.'});
const hist=h('div',{class:'xc-hist'});
const note=h('div',{class:'xc-note'});
const bSay=h('button',{class:'pri',text:'Jelaskan sekarang'});
const bVoice=h('button',{});
const selI=select([[5,'Jeda 5 detik'],[10,'Jeda 10 detik'],[20,'Jeda 20 detik'],[40,'Jeda 40 detik']],10,'xcam_live_i');
const selS=select([[6,'Sangat peka'],[12,'Peka sedang'],[22,'Hanya perubahan besar']],12,'xcam_live_s');
const paintV=()=>{bVoice.textContent=TTS.on?'🔊 Suara: nyala':'🔇 Suara: mati';bVoice.className=TTS.on?'on':''};paintV();
bVoice.onclick=()=>{TTS.on=!TTS.on;LS.s('xcam_tts',TTS.on?'1':'0');if(!TTS.on)TTS.stop();paintV()};
R.bot.append(st,out,h('div',{class:'xc-row'},bSay,bVoice),h('div',{class:'xc-row'},selI,selS),note,hist);
let last=null,prev=null,stable=0,lastSend=0,busy=false,errUntil=0,sent=0,hs=[],ctl=null,dead=false;
const upd=()=>{note.textContent='Bingkai hanya dikirim ke AI bila adegan berubah dan stabil (dibandingkan di perangkat). Terkirim: '+sent+' bingkai.'};upd();
async function send(force){
if(busy||dead)return;const s=sig(),img=grab(896,.7);if(!s||!img)return;
busy=true;last=s;lastSend=Date.now();st.textContent='Menganalisis…';ctl=new AbortController();
try{
const t=await ask({system:LIVE_SYS,user:'Penjelasan sebelumnya: '+(hs.slice(-2).join(' | ')||'(belum ada)')+'\nJelaskan apa yang terlihat sekarang.',image:img,signal:ctl.signal,timeout:40000});
if(dead)return;sent++;upd();
const clean=plain(t);if(clean){hs.push(clean);if(hs.length>20)hs.shift();out.textContent=clean;hist.prepend(h('div',{text:new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit',second:'2-digit'})+' · '+clean}));while(hist.children.length>6)hist.lastChild.remove();TTS.say(clean)}
st.textContent='Menunggu perubahan…';
}catch(e){if(dead||(e&&e.name==='AbortError'))return;st.textContent='⚠ '+(e.message||e)+' (mencoba lagi nanti)';errUntil=Date.now()+15000}
finally{busy=false}
}
bSay.onclick=()=>{TTS.stop();send(true)};
const stop=every(500,()=>{
if(document.hidden||dead)return;
const s=sig();if(!s){return}
const dp=diff(prev,s);prev=s;stable=dp<4?stable+1:0;
if(busy||Date.now()<errUntil)return;
if(TTS.on&&TTS.busy()){st.textContent='Membacakan…';return}
const due=Date.now()-lastSend>=(+selI.value)*1000,changed=diff(last,s)>=(+selS.value);
if(!busy&&!/Menganalisis/.test(st.textContent))st.textContent=changed?'Adegan berubah, menunggu stabil…':'Menunggu perubahan…';
if(due&&changed&&stable>=2)send(false);
});
R.cleanup=()=>{dead=true;stop();if(ctl)ctl.abort()};
};
const TJS=['https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js','https://cdnjs.cloudflare.com/ajax/libs/tesseract.js/5.1.1/tesseract.min.js'];
const LANGP={ind:['https://cdn.jsdelivr.net/npm/@tesseract.js-data/ind/4.0.0_best_int','https://tessdata.projectnaptha.com/4.0.0']};
let TP=null,WK=null,WKL='',IDLE=0;
const loadScript=urls=>(async()=>{for(const u of urls){try{await new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no(new Error('x'))};document.head.appendChild(s)});return true}catch(e){}}return false})();
const loadTess=()=>window.Tesseract?Promise.resolve():(TP||(TP=loadScript(TJS).then(ok=>{TP=null;if(!ok||!window.Tesseract)throw new Error('Mesin OCR tidak bisa dimuat. Pemuatan pertama butuh internet.')})));
async function getWorker(lang,prog){
await loadTess();clearTimeout(IDLE);
if(WK&&WKL===lang)return WK;
if(WK){try{await WK.terminate()}catch(e){}WK=null}
let err=null;
for(const lp of (LANGP[lang]||[null])){
try{const o={logger:m=>{if(prog&&m)prog(m)}};if(lp)o.langPath=lp;const w=await Tesseract.createWorker(lang,1,o);try{await w.setParameters({tessedit_pageseg_mode:'11',preserve_interword_spaces:'1'})}catch(e){}WK=w;WKL=lang;return w}catch(e){err=e}
}
throw new Error('Data bahasa OCR tidak bisa dimuat ('+String((err&&err.message)||err).slice(0,80)+'). Pemuatan pertama butuh internet.');
}
const idleWorker=()=>{clearTimeout(IDLE);IDLE=setTimeout(async()=>{if(WK){try{await WK.terminate()}catch(e){}WK=null}},120000)};
const TC=new Map();
async function translateLines(arr,tgt){
const need=[...new Set(arr.filter(s=>!TC.has(tgt+'|'+s)))];
if(need.length){
const t=await ask({system:'Kamu penerjemah profesional. Terjemahkan setiap elemen array JSON ke bahasa '+tgt+'. Teks berasal dari OCR sehingga mungkin ada salah baca kecil; perbaiki secara wajar. Pertahankan angka, harga, satuan, dan nama merek. Bila elemen bukan teks bermakna, kembalikan apa adanya. Balas HANYA array JSON berisi string, jumlah elemen sama dan urutan sama, tanpa teks lain.',user:JSON.stringify(need),timeout:40000});
const res=parseJSON(t,'[',']');
if(!Array.isArray(res)||res.length!==need.length)throw new Error('Format terjemahan dari AI tidak sesuai. Coba terjemahkan lagi.');
need.forEach((s,i)=>TC.set(tgt+'|'+s,String(res[i]==null?s:res[i])));
}
return arr.map(s=>TC.get(tgt+'|'+s));
}
function ringColor(g,x,y,w,hh){
try{const d=g.getImageData(x,y,w,hh).data;let r=0,gg=0,b=0,n=0;const e=2;
for(let j=0;j<hh;j++)for(let i=0;i<w;i++){if(j>=e&&j<hh-e&&i>=e&&i<w-e)continue;const p=(j*w+i)*4;r+=d[p];gg+=d[p+1];b+=d[p+2];n++}
if(!n)return[255,255,255];return[Math.round(r/n),Math.round(gg/n),Math.round(b/n)]}catch(e){return[255,255,255]}
}
function wrapText(x,t,w){
const words=/\s/.test(t)?t.split(/\s+/):Array.from(t),sep=/\s/.test(t)?' ':'',lines=[];let cur='';
for(const wd of words){const tryL=cur?cur+sep+wd:wd;if(x.measureText(tryL).width<=w||!cur)cur=tryL;else{lines.push(cur);cur=wd}}
if(cur)lines.push(cur);
return lines.flatMap(l=>{if(x.measureText(l).width<=w)return[l];const out=[];let c='';for(const ch of Array.from(l)){if(x.measureText(c+ch).width>w&&c){out.push(c);c=ch}else c+=ch}if(c)out.push(c);return out});
}
function paintTr(fc,items){
const OV=R.OV,w=fc.width,H=fc.height;OV.width=w;OV.height=H;const x=OV.getContext('2d');x.drawImage(fc,0,0);
const g=fc.getContext('2d',{willReadFrequently:true});
for(const it of items){
if(!it.tr||it.tr.trim().toLowerCase()===it.src.trim().toLowerCase())continue;
const b=it.bbox,bx=Math.max(0,Math.floor(b.x0)-2),by=Math.max(0,Math.floor(b.y0)-2),bw=Math.min(w-bx,Math.ceil(b.x1-b.x0)+4),bh=Math.min(H-by,Math.ceil(b.y1-b.y0)+4);
if(bw<8||bh<8)continue;
const col=ringColor(g,bx,by,bw,bh),lum=(col[0]*299+col[1]*587+col[2]*114)/1000,fg=lum>150?'#111':'#fff';
let size=Math.min(bh*0.92,80),lines=[];
for(;size>=9;size-=1){x.font='600 '+size+'px system-ui,-apple-system,"Segoe UI",sans-serif';lines=wrapText(x,it.tr,bw-4);if(lines.length*size*1.12<=bh*1.3)break}
const lh=size*1.12,rh=Math.max(bh,Math.min(lines.length*lh+4,H-by));
x.fillStyle='rgb('+col[0]+','+col[1]+','+col[2]+')';x.fillRect(bx,by,bw,rh);
x.fillStyle=fg;x.textBaseline='top';
const off=Math.max(0,(rh-lines.length*lh)/2);
lines.forEach((l,i)=>x.fillText(l,bx+2,by+off+i*lh+(lh-size)/2,bw-4));
}
}
MODES.tr=()=>{
const st=h('div',{class:'xc-st',text:'Arahkan ke teks, lalu ketuk "Terjemahkan".'});
const selSrc=select([['eng','Teks asli: Inggris'],['ind','Teks asli: Indonesia'],['chi_sim','Teks asli: Mandarin'],['jpn','Teks asli: Jepang'],['kor','Teks asli: Korea'],['ara','Teks asli: Arab'],['tha','Teks asli: Thai']],'eng','xcam_tr_src');
const selTgt=select([['Indonesia','Ke: Indonesia'],['Inggris','Ke: Inggris'],['Jawa','Ke: Jawa'],['Sunda','Ke: Sunda'],['Mandarin','Ke: Mandarin'],['Jepang','Ke: Jepang'],['Korea','Ke: Korea'],['Arab','Ke: Arab']],'Indonesia','xcam_tr_tgt');
const bGo=h('button',{class:'pri',text:'Terjemahkan'}),bBack=h('button',{text:'Lanjut kamera',disabled:true});
const auto=h('input',{type:'checkbox',id:'xc-auto'});const lab=h('label',{for:'xc-auto',text:' Otomatis saat kamera diam',style:'font-size:14px'});
const list=h('div',{class:'xc-hist'});
R.bot.append(st,h('div',{class:'xc-row'},selSrc,selTgt),h('div',{class:'xc-row'},bGo,bBack),h('div',{class:'xc-row'},h('div',{},auto,lab)),h('div',{class:'xc-note',text:'Bahasa selain Inggris/Indonesia mengunduh data OCR cukup besar saat pertama dipakai. Terjemahan digambar di atas foto yang dibekukan; bergerak atau ketuk "Lanjut kamera" untuk kembali.'}),list);
let frozen=false,busy=false,fSig=null,mov=0,stable=0,prev=null,lastRun=0,dead=false;
const setSt=t=>{st.textContent=t};
const unfreeze=()=>{frozen=false;R.OV.classList.remove('show');bBack.disabled=true;mov=0};
async function run(){
if(busy||dead)return;busy=true;bGo.disabled=true;
try{
const fc=grabCanvas(1280);if(!fc)throw new Error('Kamera belum siap.');const sg=sig();
setSt('Menyiapkan mesin OCR…');
const wk=await getWorker(selSrc.value,m=>{if(m.status==='recognizing text')setSt('Membaca teks… '+Math.round((m.progress||0)*100)+'%');else if(/load|initiali/.test(m.status||''))setSt('Memuat data OCR… (pertama kali butuh internet)')});
const res=await wk.recognize(fc),data=(res&&res.data)||{};
let items=(data.lines&&data.lines.length?data.lines:(data.words||[])).filter(l=>l&&l.text&&l.bbox&&(l.confidence==null||l.confidence>=50)&&/\p{L}/u.test(l.text)).map(l=>({src:l.text.replace(/\s+/g,' ').trim(),bbox:l.bbox})).filter(l=>l.src.length>=2).slice(0,40);
if(!items.length){setSt('Tidak ada teks terbaca. Dekatkan kamera, pastikan fokus dan cahaya cukup.');return}
setSt('Menerjemahkan '+items.length+' baris…');
const tr=await translateLines(items.map(i=>i.src),selTgt.value);
items.forEach((it,i)=>{it.tr=tr[i]||it.src});
if(dead)return;
paintTr(fc,items);R.OV.classList.add('show');frozen=true;fSig=sg;mov=0;bBack.disabled=false;
list.replaceChildren(...items.filter(i=>i.tr&&i.tr.toLowerCase()!==i.src.toLowerCase()).map(i=>h('div',{text:i.src+'  →  '+i.tr})));
setSt('Selesai: '+items.length+' baris. Bergerak atau ketuk "Lanjut kamera" untuk kembali.');
}catch(e){setSt('⚠ '+(e.message||e))}
finally{busy=false;bGo.disabled=false;lastRun=Date.now();idleWorker()}
}
bGo.onclick=()=>{if(frozen)unfreeze();run()};bBack.onclick=()=>{unfreeze();setSt('Arahkan ke teks, lalu ketuk "Terjemahkan".')};
const stop=every(500,()=>{
if(document.hidden||dead)return;const s=sig();if(!s)return;
stable=diff(prev,s)<4?stable+1:0;prev=s;
if(frozen){mov=diff(fSig,s)>16?mov+1:0;if(mov>=4){unfreeze();setSt('Arahkan ke teks, lalu ketuk "Terjemahkan".')}return}
if(auto.checked&&!busy&&stable>=3&&Date.now()-lastRun>5000)run();
});
R.cleanup=()=>{dead=true;stop();clearTimeout(IDLE);if(WK){try{WK.terminate()}catch(e){}WK=null}};
};
MODES.guide=()=>{
let G=null;try{G=JSON.parse(LS.g('xcam_guide_state'))}catch(e){}
if(!G||!Array.isArray(G.steps)||!G.steps.length)G=null;
const view=h('div');R.bot.append(view);
let dead=false,ctl=null,stopLoop=null;
const save=()=>LS.s('xcam_guide_state',G?JSON.stringify(G):'');
function setup(msg){
if(stopLoop){stopLoop();stopLoop=null}
const inp=h('input',{class:'xc-in',type:'text',placeholder:'Contoh: pasang router WiFi, rakit lemari, masak nasi goreng','aria-label':'Tujuan'});
const bMake=h('button',{class:'pri',text:'Buat panduan'});
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const bMic=SR?h('button',{text:'🎤','aria-label':'Ucapkan tujuan',onclick:()=>{try{const r=new SR();r.lang='id-ID';r.interimResults=false;r.onresult=e=>{inp.value=e.results[0][0].transcript};r.onend=r.onerror=()=>bMic.classList.remove('on');bMic.classList.add('on');r.start()}catch(e){}}}):null;
const st=h('div',{class:'xc-st',text:msg||'Apa yang ingin kamu kerjakan?'});
const chips=['Pasang router WiFi','Rakit rak buku','Masak nasi goreng','Ganti ban sepeda'].map(t=>h('button',{text:t,onclick:()=>{inp.value=t}}));
view.replaceChildren(st,h('div',{class:'xc-row'},inp,bMic),h('div',{class:'xc-row'},...chips),h('div',{class:'xc-row'},bMake),h('div',{class:'xc-note',text:'AI membuat langkah, lalu kamera memeriksa progresmu. Ini panduan umum: ikuti juga petunjuk resmi dan utamakan keselamatan (listrik, gas, api, alat tajam).'}));
bMake.onclick=async()=>{
const goal=inp.value.trim();if(!goal)return;bMake.disabled=true;st.textContent='Menyusun langkah…';ctl=new AbortController();
try{
const t=await ask({system:'Kamu pemandu praktik yang jelas dan hati-hati. Buat panduan langkah kerja berbahasa Indonesia untuk tujuan pengguna, maksimal 12 langkah, urut, singkat, dan bisa diperiksa lewat foto. Jika ada risiko keselamatan (listrik, gas, api, bahan kimia, alat tajam), awali "detail" langkah itu dengan "Hati-hati:". Balas HANYA array JSON: [{"judul":"...","detail":"...","tanda":"ciri visual yang menandakan langkah ini selesai"}]',user:'Tujuan: '+goal,signal:ctl.signal,timeout:45000});
const a=parseJSON(t,'[',']');
if(!Array.isArray(a)||!a.length)throw new Error('AI tidak mengembalikan langkah yang bisa dibaca. Coba ulangi atau ubah kalimat tujuan.');
G={goal,idx:0,steps:a.slice(0,12).map(s=>({judul:String(s.judul||'Langkah'),detail:String(s.detail||''),tanda:String(s.tanda||'')})),done:[]};save();if(!dead)run()
}catch(e){if(dead||(e&&e.name==='AbortError'))return;st.textContent='⚠ '+(e.message||e);bMake.disabled=false}
};
}
function run(){
const st=h('div',{class:'xc-st',text:'Langkah '+(G.idx+1)+' dari '+G.steps.length+' · '+G.goal});
const ol=h('ol',{class:'xc-steps'});
const card=h('div',{class:'xc-card'}),fb=h('div',{class:'xc-out','aria-live':'polite',style:'font-size:17px;min-height:44px'});
const bChk=h('button',{class:'pri',text:'Cek langkah ini'}),bPrev=h('button',{text:'◀ Sebelumnya'}),bNext=h('button',{text:'Berikutnya ▶'}),bReset=h('button',{text:'Ulang'});
const bV=h('button',{});const paintV=()=>{bV.textContent=TTS.on?'🔊':'🔇';bV.className=TTS.on?'on':'';bV.setAttribute('aria-label','Suara')};paintV();bV.onclick=()=>{TTS.on=!TTS.on;LS.s('xcam_tts',TTS.on?'1':'0');if(!TTS.on)TTS.stop();paintV()};
const auto=h('input',{type:'checkbox',id:'xc-gauto',checked:true});
view.replaceChildren(st,ol,card,fb,h('div',{class:'xc-row'},bChk,bV),h('div',{class:'xc-row'},bPrev,bNext,bReset),h('div',{class:'xc-row'},h('div',{},auto,h('label',{for:'xc-gauto',text:' Periksa otomatis saat kamera diam',style:'font-size:14px'}))));
const paint=()=>{
st.textContent='Langkah '+(G.idx+1)+' dari '+G.steps.length+' · '+G.goal;
ol.replaceChildren(...G.steps.map((s,i)=>h('li',{class:i===G.idx?'cur':(G.done.includes(i)?'done':''),text:(G.done.includes(i)?'✓ ':'')+s.judul})));
const s=G.steps[G.idx];card.replaceChildren(h('b',{text:s.judul}),h('div',{text:s.detail,style:'margin-top:4px'}),s.tanda?h('div',{class:'xc-note',text:'Tanda selesai: '+s.tanda,style:'margin-top:4px'}):null);
bPrev.disabled=G.idx===0;bNext.disabled=G.idx>=G.steps.length-1;save();
};
const speakStep=()=>{const s=G.steps[G.idx];TTS.say('Langkah '+(G.idx+1)+'. '+s.judul+'. '+s.detail)};
const go=i=>{G.idx=Math.max(0,Math.min(G.steps.length-1,i));fb.textContent='';last=null;paint();speakStep()};
bPrev.onclick=()=>go(G.idx-1);bNext.onclick=()=>go(G.idx+1);
bReset.onclick=()=>{G=null;save();TTS.stop();setup()};
let busy=false,last=null,prev=null,stable=0,lastChk=0;
async function check(){
if(busy||dead)return;const s=sig(),img=grab(896,.7);if(!s||!img){fb.textContent='Kamera belum siap.';return}
busy=true;last=s;lastChk=Date.now();bChk.disabled=true;fb.textContent='Memeriksa…';ctl=new AbortController();
const cur=G.steps[G.idx];
try{
const t=await ask({system:'Kamu pemandu praktik yang melihat lewat kamera. Tujuan: '+G.goal+'\nDaftar langkah: '+JSON.stringify(G.steps.map((s,i)=>(i+1)+'. '+s.judul))+'\nLangkah aktif: '+(G.idx+1)+'. '+cur.judul+' - '+cur.detail+' (tanda selesai: '+cur.tanda+')\nLihat gambar lalu nilai progres langkah aktif. Balas HANYA JSON: {"status":"belum_mulai"|"sedang"|"salah"|"selesai"|"tidak_jelas","pesan":"1-2 kalimat bahasa Indonesia yang mudah diucapkan"}. Gunakan "salah" bila ada kekeliruan yang terlihat (mis. terbalik, salah posisi, belum terpasang) dan jelaskan cara memperbaikinya. Gunakan "selesai" hanya bila tanda selesai benar-benar terlihat. Gunakan "tidak_jelas" bila gambar buram atau tidak relevan. Jangan mengarang hal yang tidak terlihat.',user:'Nilai gambar ini untuk langkah aktif.',image:img,signal:ctl.signal,timeout:40000});
if(dead)return;
const j=parseJSON(t,'{','}')||{status:'sedang',pesan:plain(t)};
const msg=plain(j.pesan||'');
if(j.status==='selesai'){
if(!G.done.includes(G.idx))G.done.push(G.idx);
if(G.idx<G.steps.length-1){fb.textContent='✓ '+(msg||'Langkah selesai.');paint();TTS.say((msg||'Langkah selesai.')+' Lanjut ke langkah berikutnya.');await sleep(1800);if(!dead)go(G.idx+1)}
else{fb.textContent='🎉 Semua langkah selesai. '+msg;paint();TTS.say('Semua langkah selesai. '+msg)}
}else{fb.textContent=(j.status==='salah'?'⚠ ':'')+(msg||'Belum terlihat jelas.');TTS.say(msg)}
}catch(e){if(dead||(e&&e.name==='AbortError'))return;fb.textContent='⚠ '+(e.message||e)}
finally{busy=false;bChk.disabled=false}
}
bChk.onclick=()=>{TTS.stop();check()};
paint();speakStep();
stopLoop=every(500,()=>{
if(document.hidden||dead)return;const s=sig();if(!s)return;
stable=diff(prev,s)<4?stable+1:0;prev=s;
if(!auto.checked||busy||(TTS.on&&TTS.busy()))return;
if(stable>=3&&Date.now()-lastChk>10000&&diff(last,s)>=8)check();
});
}
R.cleanup=()=>{dead=true;if(stopLoop)stopLoop();if(ctl)ctl.abort()};
if(G)run();else setup();
};
const ZX=['https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js','https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js'];
let ZP=null,ZR=null;
const loadZX=()=>window.ZXing?Promise.resolve():(ZP||(ZP=loadScript(ZX).then(ok=>{ZP=null;if(!ok||!window.ZXing)throw new Error('Pemindai cadangan tidak bisa dimuat (butuh internet).')})));
function zxDecode(cv){
try{if(!ZR){const hints=new Map(),BF=ZXing.BarcodeFormat;hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS,[BF.EAN_13,BF.EAN_8,BF.UPC_A,BF.UPC_E,BF.CODE_128,BF.CODE_39]);hints.set(ZXing.DecodeHintType.TRY_HARDER,true);ZR=new ZXing.MultiFormatReader();ZR.setHints(hints)}
const w=cv.width,hh=cv.height,d=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,hh).data,lum=new Uint8ClampedArray(w*hh);
for(let i=0,j=0;j<lum.length;i+=4,j++)lum[j]=(d[i]*306+d[i+1]*601+d[i+2]*117)>>10;
const bmp=new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(new ZXing.RGBLuminanceSource(lum,w,hh)));
return ZR.decode(bmp).getText()||''}catch(e){return ''}
}
const ALG={milk:'susu',eggs:'telur',gluten:'gluten',soybeans:'kedelai',peanuts:'kacang tanah',nuts:'kacang pohon',fish:'ikan',crustaceans:'krustasea',molluscs:'moluska','sesame-seeds':'wijen',celery:'seledri',mustard:'sawi/mustard',lupin:'lupin','sulphur-dioxide-and-sulphites':'sulfit'};
const HARAM=[[/\b(babi|pork|swine|porcine|lard|bacon|ham|pig\s+fat|lemak\s+babi)\b/i,'turunan babi'],[/\b(wine|anggur\s+(?:merah|putih)|beer|bir|rum|whisk(?:e)?y|vodka|brandy|liqueur|sake|mirin|cognac|champagne|tuak|arak)\b/i,'minuman beralkohol']];
const SYUB=[[/\b(gelatin|gelatine|gelatina)\b/i,'gelatin (sumber hewan?)'],[/\b(alkohol|alcohol|etanol|ethanol)\b/i,'alkohol/etanol'],[/\b(rennet|renin|pepsin|lipase|enzim|enzyme|enzymes)\b/i,'enzim (sumber?)'],[/\b(karmin|carmine|cochineal|kochenil)\b/i,'pewarna karmin (serangga)'],[/\b(shellac|syelak)\b/i,'shellac (E904)'],[/\b(l-?cysteine|l-?sistein)\b/i,'L-sistein (E920)'],[/\b(mono-?\s*(?:dan|and|&)\s*di-?\s*gliserida|mono-?\s*and\s*diglycerides?|monogliserida|digliserida|monoglycerides?|diglycerides?)\b/i,'mono-/digliserida (E471)'],[/\b(natural\s+flavou?rs?|perisa\s+alami|nature[\s-]identical)\b/i,'perisa (sumber & pelarut?)'],[/\b(lemak\s+hewani?|animal\s+fat|tallow|lemak\s+sapi|beef\s+fat)\b/i,'lemak hewani (sumber & penyembelihan?)']];
const SYU_E=new Set([120,422,441,470,471,472,473,474,475,476,477,479,481,482,483,491,492,493,494,495,542,570,572,631,635,904,920,1518]);
const negated=(t,i,len)=>/(tanpa|bebas|tidak\s+(?:ada|mengandung)|non[-\s]?|free\s+of|free\s+from|no|without|0\s?%)\s*[:\-]?\s*$/i.test(t.slice(Math.max(0,i-22),i))||/^\s*[-\s]?(free|bebas)\b/i.test(t.slice(i+len,i+len+9));
function screenHalal(ing,addTags,labels){
const text=String(ing||''),hits={haram:[],syub:[]},lab=(labels||[]).some(l=>/halal/i.test(l));
const scan=(list,out)=>{for(const[re,name]of list){const g=new RegExp(re.source,'gi');let m;while((m=g.exec(text))){if(!negated(text,m.index,m[0].length)){if(!out.includes(name))out.push(name);break}}}};
scan(HARAM,hits.haram);scan(SYUB,hits.syub);
const es=new Set();let m;const re=/\bE[\s-]?(\d{3,4})[a-z]?\b/gi;while((m=re.exec(text)))es.add(+m[1]);
(addTags||[]).forEach(t=>{const x=/e(\d{3,4})/i.exec(t);if(x)es.add(+x[1])});
[...es].sort((a,b)=>a-b).forEach(n=>{if(SYU_E.has(n)){const s='E'+n+' (bisa nabati/hewani)';if(!hits.syub.includes(s))hits.syub.push(s)}});
let level,label;
if(hits.haram.length){level='haram';label='Ada bahan non-halal terdeteksi'}
else if(lab){level='label';label='Berlabel halal (menurut data produk)'}
else if(hits.syub.length){level='syubhat';label='Ada bahan yang perlu dicek sumbernya'}
else if(text.trim()){level='bersih';label='Tidak ada bahan bermasalah di daftar bahan'}
else{level='nodata';label='Daftar bahan tidak tersedia'}
return{level,label,haram:hits.haram,syub:hits.syub,labeled:lab};
}
function parseQty(q){
q=String(q||'').toLowerCase().replace(',','.');
let m=/(\d+)\s*[x×]\s*(\d+(?:\.\d+)?)\s*(kg|g|gr|l|ml|cl)\b/.exec(q),mult=1,n,u;
if(m){mult=+m[1];n=+m[2];u=m[3]}else{m=/(\d+(?:\.\d+)?)\s*(kg|g|gr|l|ml|cl)\b/.exec(q);if(!m)return null;n=+m[1];u=m[2]}
const f={kg:1000,g:1,gr:1,l:1000,ml:1,cl:10}[u];return{amt:n*f*mult,unit:/l$/.test(u)?'ml':'g'};
}
const fmt=n=>n==null||isNaN(n)?'–':String(Math.round(n*10)/10).replace('.',',');
const rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
async function getJ(url,ms){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||10000);try{const r=await fetch(url,{signal:c.signal});if(!r.ok)throw new Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(t)}}
const OFF_FIELDS='code,product_name,product_name_id,generic_name,brands,quantity,ingredients_text,ingredients_text_id,allergens_tags,additives_tags,labels_tags,nutriscore_grade,nova_group,nutriments,image_front_small_url,categories';
async function lookup(code){
const hosts=['world.openfoodfacts.org','world.openbeautyfacts.org','world.openproductsfacts.org'];let lastErr=null;
for(const hst of hosts){
try{const j=await getJ('https://'+hst+'/api/v2/product/'+encodeURIComponent(code)+'.json?fields='+OFF_FIELDS);if(j&&j.status===1&&j.product)return{p:j.product,src:hst}}catch(e){lastErr=e}
}
if(lastErr&&!navigator.onLine)throw new Error('Tidak ada koneksi internet.');
return null;
}
const PL_KEY='xcam_prod_list';
const loadPL=()=>{try{const a=JSON.parse(LS.g(PL_KEY));return Array.isArray(a)?a:[]}catch(e){return[]}};
const savePL=a=>LS.s(PL_KEY,JSON.stringify(a.slice(-8)));
MODES.prod=(camErr)=>{
const stage=R.stage;stage.append(h('div',{class:'xc-scan'}));
const st=h('div',{class:'xc-st',text:camErr?'Kamera tidak aktif. Kamu tetap bisa memasukkan kode manual.':'Arahkan barcode ke dalam kotak hijau.'});
const inp=h('input',{class:'xc-in',type:'text',inputmode:'numeric',placeholder:'Atau ketik kode barcode','aria-label':'Kode barcode'});
const bFind=h('button',{class:'pri',text:'Cari'}),bPhoto=h('button',{text:'📷 Baca kemasan (foto)'}),bTorch=h('button',{text:'💡',hidden:true,'aria-label':'Senter'});
const res=h('div'),cmp=h('div');
R.bot.append(st,h('div',{class:'xc-row'},inp,bFind),h('div',{class:'xc-row'},bPhoto,bTorch),res,cmp);
let dead=false,busy=false,ctl=null,lastCode='',lastAt=0,cand='',candN=0,det=null,detTried=false,torch=false;
const sig0=()=>ctl&&ctl.abort();
try{const tr=R.stream&&R.stream.getVideoTracks()[0],cp=tr&&tr.getCapabilities&&tr.getCapabilities();if(cp&&cp.torch){bTorch.hidden=false;bTorch.onclick=async()=>{torch=!torch;try{await tr.applyConstraints({advanced:[{torch}]});bTorch.className=torch?'on':''}catch(e){}}}}catch(e){}
const badge=(cls,t)=>h('span',{class:'xc-badge '+cls,text:t});
function renderCmp(){
const L=loadPL();if(!L.length){cmp.replaceChildren();return}
const per=x=>x.price&&x.qty?x.price/x.qty*100:null,pv=L.map(per).filter(v=>v!=null),best=pv.length>1?Math.min(...pv):null,sg=L.map(x=>x.sugar).filter(v=>v!=null),bs=sg.length>1?Math.min(...sg):null;
const tb=h('table',{},h('tr',{},...['Produk','Harga','/100 g|ml','Gula','Garam','Nutri','Halal'].map(t=>h('th',{text:t}))),
...L.map(x=>h('tr',{},h('td',{text:x.name}),h('td',{text:x.price?rp(x.price):'–'}),h('td',{class:per(x)!=null&&per(x)===best?'best':'',text:per(x)!=null?rp(per(x)):'–'}),h('td',{class:x.sugar!=null&&x.sugar===bs?'best':(x.sugar>22.5?'hi':''),text:x.sugar!=null?fmt(x.sugar)+' g':'–'}),h('td',{class:x.salt>1.5?'hi':'',text:x.salt!=null?fmt(x.salt)+' g':'–'}),h('td',{text:x.nutri?x.nutri.toUpperCase():'–'}),h('td',{text:x.halal||'–'}))));
cmp.replaceChildren(h('div',{class:'xc-card'},h('b',{text:'Perbandingan produk'}),h('div',{class:'xc-note',text:'Hijau = termurah per 100 g/ml atau gula terendah. Merah = tinggi (acuan makanan padat per 100 g). Isi harga yang kamu lihat di toko pada kartu produk agar bisa dibandingkan.'}),tb,h('div',{class:'xc-row'},h('button',{text:'Hapus perbandingan',onclick:()=>{savePL([]);renderCmp()}}))));
}
const HL={haram:['b-red','⛔ '],syubhat:['b-amb','⚠ '],label:['b-grn','✓ '],bersih:['b-gry','• '],nodata:['b-gry','? ']};
function card(code,hit){
const p=hit.p,name=p.product_name_id||p.product_name||p.generic_name||('Produk '+code),brand=p.brands||'',qtyS=p.quantity||'',q=parseQty(qtyS);
const ing=p.ingredients_text_id||p.ingredients_text||'',hl=screenHalal(ing,p.additives_tags,p.labels_tags),n=p.nutriments||{};
const salt=n.salt_100g!=null?+n.salt_100g:(n.sodium_100g!=null?+n.sodium_100g*2.5:null);
const nut={kcal:n['energy-kcal_100g'],fat:n.fat_100g,sat:n['saturated-fat_100g'],carb:n.carbohydrates_100g,sugar:n.sugars_100g,fiber:n.fiber_100g,prot:n.proteins_100g,salt};
const al=(p.allergens_tags||[]).map(a=>{const k=String(a).replace(/^[a-z]{2}:/,'');return ALG[k]||k});
const adds=(p.additives_tags||[]).map(a=>String(a).replace(/^[a-z]{2}:/,'').toUpperCase());
const img=/^https:\/\//.test(p.image_front_small_url||'')?h('img',{src:p.image_front_small_url,alt:name,loading:'lazy'}):null;
const hb=HL[hl.level];
const priceIn=h('input',{class:'xc-in',type:'number',inputmode:'decimal',min:'0',placeholder:'Harga yang kamu lihat (Rp)','aria-label':'Harga'});
const unitOut=h('div',{class:'xc-note'});
priceIn.oninput=()=>{const v=+priceIn.value;unitOut.textContent=v>0&&q?'≈ '+rp(v/q.amt*100)+' per 100 '+q.unit:(v>0?'Ukuran kemasan tidak terbaca, perbandingan per 100 g/ml tidak tersedia.':'')};
const aiOut=h('div',{class:'xc-out',style:'font-size:15px;white-space:pre-wrap'}),webOut=h('div',{class:'xc-out',style:'font-size:15px;white-space:pre-wrap'});
const bAI=h('button',{text:'Jelaskan bahan (AI)'}),bWeb=h('button',{text:'Cari kisaran harga (web)'}),bSave=h('button',{class:'pri',text:'Simpan untuk dibandingkan'});
bAI.onclick=async()=>{bAI.disabled=true;aiOut.textContent='Menganalisis…';try{aiOut.textContent=await ask({system:'Kamu ahli gizi pangan yang menjelaskan untuk orang awam dalam bahasa Indonesia, singkat dan jujur. Jelaskan: bahan utama, bahan tambahan yang perlu diperhatikan (pemanis, pengawet, pewarna, penguat rasa), potensi alergen, dan catatan gizi (gula, garam, lemak jenuh). Jangan menyatakan produk halal atau haram, jangan memberi saran medis, dan jangan mengarang bahan yang tidak ada di data. Maksimal 8 baris.',user:'Produk: '+name+' '+brand+' '+qtyS+'\nBahan: '+(ing||'(tidak tersedia)')+'\nGizi per 100 g: '+JSON.stringify(nut),timeout:40000})}catch(e){aiOut.textContent='⚠ '+(e.message||e)}bAI.disabled=false};
bWeb.onclick=async()=>{bWeb.disabled=true;webOut.textContent='Mencari…';try{webOut.textContent=(await ask({system:'Kamu asisten belanja. Cari kisaran harga produk di Indonesia (toko online dan minimarket) dan sebutkan sumbernya. Jika tidak menemukan data harga yang meyakinkan, katakan terus terang; jangan mengarang angka. Jawab ringkas dalam bahasa Indonesia.',user:'Cari kisaran harga di Indonesia: '+name+' '+brand+' '+qtyS+' (barcode '+code+')',mode:'on',timeout:60000}))+'\n\n(Perkiraan dari pencarian web; harga berubah-ubah. Periksa harga asli di toko.)'}catch(e){webOut.textContent='⚠ '+(e.message||e)}bWeb.disabled=false};
bSave.onclick=()=>{const v=+priceIn.value,L=loadPL().filter(x=>x.code!==code);L.push({code,name:(brand?brand+' ':'')+name,qty:q?q.amt:0,price:v>0?v:0,sugar:nut.sugar!=null?+nut.sugar:null,salt:salt!=null?+salt:null,nutri:p.nutriscore_grade||'',halal:hl.level==='label'?'berlabel':hl.level==='haram'?'ada haram':hl.level==='syubhat'?'cek':hl.level==='bersih'?'bahan aman*':'?'});savePL(L);renderCmp();bSave.textContent='Tersimpan ✓'};
const q2=encodeURIComponent((brand+' '+name).trim());
const link=(t,u)=>h('a',{class:'xc-link',href:u,target:'_blank',rel:'noopener noreferrer',text:t});
const nrow=(l,v,u,hi)=>h('tr',{},h('td',{text:l}),h('td',{class:hi?'hi':'',text:v==null?'–':fmt(+v)+' '+u}));
const nt=h('table',{},nrow('Energi',nut.kcal,'kkal'),nrow('Lemak',nut.fat,'g',nut.fat>17.5),nrow('Lemak jenuh',nut.sat,'g',nut.sat>5),nrow('Karbohidrat',nut.carb,'g'),nrow('Gula',nut.sugar,'g',nut.sugar>22.5),nrow('Serat',nut.fiber,'g'),nrow('Protein',nut.prot,'g'),nrow('Garam',nut.salt,'g',nut.salt>1.5));
res.replaceChildren(h('div',{class:'xc-card'},
h('div',{class:'xc-prod'},img,h('div',{},h('b',{text:name}),h('div',{class:'xc-note',text:[brand,qtyS,'kode '+code].filter(Boolean).join(' · ')}))),
h('div',{style:'margin-top:8px'},badge(hb[0],hb[1]+hl.label),p.nutriscore_grade?badge('b-gry','Nutri-Score '+String(p.nutriscore_grade).toUpperCase()):null,p.nova_group?badge('b-gry','NOVA '+p.nova_group):null),
hl.haram.length?h('div',{class:'xc-note',text:'Terdeteksi: '+hl.haram.join(', ')}):null,
hl.syub.length?h('div',{class:'xc-note',text:'Perlu dicek sumber/sertifikasi: '+hl.syub.join(', ')}):null,
h('div',{class:'xc-note',style:'margin-top:4px',text:'Ini penyaringan otomatis dari daftar bahan, BUKAN sertifikasi halal. Daftar bahan bisa tidak lengkap atau usang. Pastikan lewat logo halal resmi pada kemasan dan cek BPJPH.'}),
h('details',{},h('summary',{text:'Komposisi'}),h('div',{class:'xc-note',text:ing||'Tidak ada data komposisi untuk produk ini.'})),
h('details',{},h('summary',{text:'Nilai gizi per 100 g'}),nt,h('div',{class:'xc-note',text:'Merah = tinggi menurut acuan lampu lalu lintas FSA untuk makanan padat.'})),
(al.length||adds.length)?h('details',{},h('summary',{text:'Alergen & bahan tambahan'}),al.length?h('div',{class:'xc-note',text:'Alergen: '+al.join(', ')}):null,adds.length?h('div',{class:'xc-note',text:'Bahan tambahan: '+adds.join(', ')}):null):null,
h('div',{class:'xc-row'},bAI),aiOut,
h('div',{style:'margin-top:8px'},priceIn),unitOut,
h('div',{class:'xc-row'},bWeb),webOut,
h('div',{class:'xc-row'},link('Tokopedia','https://www.tokopedia.com/search?q='+q2),link('Shopee','https://shopee.co.id/search?keyword='+q2),link('Google Belanja','https://www.google.com/search?tbm=shop&q='+q2),link('Cek BPJPH','https://cekbpjph.halal.go.id/')),
h('div',{class:'xc-row'},bSave),
h('div',{class:'xc-note',text:'Sumber data: '+hit.src+' (Open Food Facts, dikelola komunitas; cakupan produk Indonesia belum lengkap).'})));
res.scrollIntoView&&res.scrollIntoView({block:'nearest'});
}
async function find(code){
code=String(code||'').replace(/\D/g,'');
if(!code){st.textContent='Masukkan kode barcode berupa angka.';return}
if(code.length<8||code.length>14){st.textContent='Kode '+code+' bukan barcode produk (8-14 angka).';return}
if(busy)return;busy=true;st.textContent='Mencari produk '+code+'…';res.replaceChildren();
try{
const hit=await lookup(code);if(dead)return;
if(!hit){st.textContent='Produk '+code+' belum ada di basis data. Coba "Baca kemasan (foto)" agar AI membaca label.';res.replaceChildren(h('div',{class:'xc-card'},h('b',{text:'Tidak ditemukan'}),h('div',{class:'xc-note',text:'Kode '+code+' tidak ada di Open Food Facts/Beauty/Products Facts. Kamu bisa foto kemasan untuk dibaca AI, atau cari manual:'}),h('div',{class:'xc-row'},h('a',{class:'xc-link',href:'https://www.google.com/search?q='+encodeURIComponent(code),target:'_blank',rel:'noopener noreferrer',text:'Cari kode di Google'}))));return}
st.textContent='Produk ditemukan.';card(code,hit);if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}
}catch(e){st.textContent='⚠ '+(e.message||e)}
finally{busy=false}
}
bFind.onclick=()=>find(inp.value);inp.onkeydown=e=>{if(e.key==='Enter')find(inp.value)};
bPhoto.onclick=async()=>{
const img=grab(1280,.8);if(!img){st.textContent='Kamera belum siap.';return}
bPhoto.disabled=true;st.textContent='AI membaca kemasan…';ctl=new AbortController();
try{const t=await ask({system:'Kamu pembaca label kemasan produk. Dari foto, tulis dalam bahasa Indonesia: nama produk & merek, komposisi/bahan yang terbaca, ada tidaknya logo halal (sebut apakah terlihat logo halal resmi BPJPH/MUI dan apakah nomor sertifikatnya terbaca), info nilai gizi yang terbaca, dan peringatan alergen. Hanya laporkan yang benar-benar terbaca; tulis "tidak terbaca" untuk sisanya. Jangan menyimpulkan halal/haram.',user:'Baca label pada foto kemasan ini.',image:img,signal:ctl.signal,timeout:50000});
res.replaceChildren(h('div',{class:'xc-card'},h('b',{text:'Hasil baca kemasan'}),h('div',{class:'xc-out',style:'font-size:15px;white-space:pre-wrap',text:t}),h('div',{class:'xc-note',text:'Dibaca AI dari foto, bisa keliru. Cocokkan dengan kemasan asli.'})));st.textContent='Selesai membaca kemasan.'}
catch(e){if(!dead)st.textContent='⚠ '+(e.message||e)}
finally{bPhoto.disabled=false}
};
renderCmp();
const cv=document.createElement('canvas');
const stop=every(300,async()=>{
if(dead||document.hidden||busy||!R.V||!R.V.videoWidth)return;
if(!detTried){detTried=true;try{if(window.BarcodeDetector){const fm=await BarcodeDetector.getSupportedFormats();const w=['ean_13','ean_8','upc_a','upc_e','code_128','code_39'].filter(x=>fm.includes(x));if(w.length)det=new BarcodeDetector({formats:w})}}catch(e){det=null}
if(!det){try{await loadZX()}catch(e){st.textContent='⚠ '+e.message+' Gunakan input manual.'}}}
const V=R.V,k=Math.min(1,720/V.videoWidth);cv.width=Math.round(V.videoWidth*k);cv.height=Math.round(V.videoHeight*k);cv.getContext('2d',{willReadFrequently:true}).drawImage(V,0,0,cv.width,cv.height);
let t='';
try{if(det){const b=await det.detect(cv);if(b&&b[0])t=b[0].rawValue}else if(window.ZXing)t=zxDecode(cv)}catch(e){}
if(!t||!/^\d{8,14}$/.test(t))return;
if(t===cand)candN++;else{cand=t;candN=1}
if(candN>=2&&!(t===lastCode&&Date.now()-lastAt<8000)){lastCode=t;lastAt=Date.now();inp.value=t;find(t)}
});
R.cleanup=()=>{dead=true;stop();sig0();try{if(torch&&R.stream)R.stream.getVideoTracks()[0].applyConstraints({advanced:[{torch:false}]})}catch(e){}};
};
function syncMenu(){
const pm=$('#pm');if(!pm)return;
const anchor=$('#m_am')||$('#m_t')||null;
FEAT.forEach(f=>{
const id='m_xc_'+f.id;let b=document.getElementById(id);
if(on(f.id)){
if(!b){b=document.createElement('button');b.id=id;b.type='button';const sp=document.createElement('span');sp.textContent=f.menu;b.appendChild(sp);b.onclick=()=>openCam(f.id);if(anchor&&anchor.parentNode===pm)pm.insertBefore(b,anchor);else pm.appendChild(b)}
}else if(b)b.remove();
});
}
let W=null;
function card(){
if(W)return W;
W=h('div',{class:'xcs-card',id:'xcsw'},h('h4',{text:'Kamera cerdas'}),h('p',{text:'Semua mati secara bawaan. Kamera hanya menyala saat layar kamera dibuka dari menu (+) dan mati saat ditutup. Gambar dikirim ke server AI hanya saat dianalisis.'}));
FEAT.forEach(f=>{
const b=h('button',{type:'button',class:'xcs-t'+(on(f.id)?' on':''),'aria-label':f.name,'aria-pressed':on(f.id)?'true':'false'});
b.onclick=()=>{const v=!on(f.id);setOn(f.id,v);b.classList.toggle('on',v);b.setAttribute('aria-pressed',v?'true':'false');if(!v&&R.mode===f.id)closeCam();syncMenu()};
W.append(h('div',{class:'xcs-row'},h('div',{},h('b',{text:f.name}),h('span',{text:f.desc})),b));
});
return W;
}
const pasang=()=>{const sm=document.getElementById('sm');if(!sm||sm.hidden)return;const w=card();sm.appendChild(w);setTimeout(()=>{try{if(!sm.hidden&&!sm.contains(w))sm.appendChild(w)}catch(e){}},900)};
const smEl=document.getElementById('sm');
if(smEl)new MutationObserver(pasang).observe(smEl,{attributes:true,attributeFilter:['hidden']});
syncMenu();
window.addEventListener('pagehide',()=>{camStop()});
window.__XCAM={on,setOn,open:openCam,close:closeCam,syncMenu,screenHalal,parseQty,diff,parseJSON,paintTr,wrapText};
}catch(e){try{console.warn('Kamera cerdas tidak aktif:',e)}catch(_){}}
})();