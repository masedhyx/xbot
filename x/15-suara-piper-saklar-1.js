(function(){
'use strict';
const ss=window.speechSynthesis;
if(!ss||window.XPIPER)return;
const ORT='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/';
const PH='https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize';
const HF='https://huggingface.co/rhasspy/piper-voices/resolve/main/id/id_ID/news_tts/medium/id_ID-news_tts-medium';
const FEM_B=1.2,FEM_A=1.06;
function xpFem(x,sr,beta){
const n=x.length;
if(!(beta>1.001)||n<sr*0.05)return x;
const Lmin=Math.floor(sr/340),Lmax=Math.ceil(sr/65);
const hop=Math.round(sr*0.01),win=Math.round(sr*0.046);
const nf=Math.floor(n/hop)+1;
const per=new Float32Array(nf);
const cor=new Float32Array(nf);
const r=new Float32Array(Lmax+2);
for(let fi=0;fi<nf;fi++){
const c=fi*hop,a=Math.max(0,c-(win>>1)),b=Math.min(n,c+(win>>1));
if(b-a<Lmax*2)continue;
let e=0;for(let i=a;i<b;i++)e+=x[i]*x[i];
if(e/(b-a)<2.5e-7)continue;
let mx=0;
for(let l=Lmin;l<=Lmax;l++){
let s=0,e1=0;
for(let i=a;i<b-l;i++){s+=x[i]*x[i+l];e1+=x[i+l]*x[i+l]}
const v=s/Math.sqrt(e*e1+1e-12);r[l]=v;if(v>mx)mx=v;
}
if(mx<0.55)continue;
let bl=0;
for(let l=Lmin+1;l<Lmax;l++){if(r[l]>=r[l-1]&&r[l]>=r[l+1]&&r[l]>=0.88*mx){bl=l;break}}
if(!bl)continue;
const y0=r[bl-1],y1=r[bl],y2=r[bl+1],d=y0-2*y1+y2;
per[fi]=bl+(d!==0?0.5*(y0-y2)/d:0);cor[fi]=mx;
}
const p2=new Float32Array(nf);
for(let i=0;i<nf;i++){
if(!per[i])continue;
const w=[];for(let k=-2;k<=2;k++){const j=i+k;if(j>=0&&j<nf&&per[j])w.push(per[j])}
if(w.length<3)continue;
w.sort((u,v)=>u-v);p2[i]=w[w.length>>1];
}
const T=(t)=>{
const f=t/hop,i=Math.floor(f);if(i<0||i>=nf-1)return p2[Math.max(0,Math.min(nf-1,i))]||0;
const u=p2[i],v=p2[i+1];if(!u||!v)return u||v||0;const q=f-i;return u*(1-q)+v*q;
};
const mk=[];
let i=0;
while(i<nf){
if(!p2[i]){i++;continue}
let j=i;while(j<nf&&p2[j])j++;
const s0=i*hop,s1=Math.min(n-1,(j-1)*hop+hop);
let mxv=0,mnv=0;for(let k=s0;k<=s1;k++){if(x[k]>mxv)mxv=x[k];if(x[k]<mnv)mnv=x[k]}
const sg=mxv>=-mnv?1:-1;
const first=[];let pk=s0,bv=-1e9;const T0=T(s0)||p2[i];
for(let k=s0;k<Math.min(n,s0+Math.round(T0));k++){const v=sg*x[k];if(v>bv){bv=v;pk=k}}
let m=pk;
while(m<=s1){
const Tm=T(m)||T0;
mk.push({p:m,t:Tm,v:1});
const lo=Math.round(m+0.72*Tm),hi=Math.round(m+1.28*Tm);
if(lo>=n)break;
let bp=-1,bb=-1e9;
for(let k=lo;k<=Math.min(hi,n-1);k++){const v=sg*x[k];if(v>bb){bb=v;bp=k}}
if(bp<0)break;m=bp;
}
i=j;
}
const all=[];
let cur=0;
const pushUn=(from,to)=>{for(let p=from;p<to;p+=hop)all.push({p:p,t:hop,v:0})};
for(const q of mk){
if(q.p-q.t*0.9>cur+hop)pushUn(cur+Math.round(hop/2),Math.round(q.p-q.t*0.9));
all.push(q);cur=q.p;
}
if(!mk.length)pushUn(Math.round(hop/2),n);else if(cur<n-hop)pushUn(cur+Math.round(mk[mk.length-1].t),n);
all.sort((u,v)=>u.p-v.p);
const out=new Float32Array(n+Lmax*3);
let ts=all.length?all[0].p:0,jj=0;
const M=all.length;
let guard=0;
while(ts<n&&M&&guard++<n){
while(jj+1<M&&Math.abs(all[jj+1].p-ts)<=Math.abs(all[jj].p-ts))jj++;
const q=all[jj],L=Math.round(q.t),g=q.v?1.17/beta:1;
for(let k=-L;k<=L;k++){
const si=q.p+k,di=Math.round(ts)+k;
if(si<0||si>=n||di<0||di>=out.length)continue;
out[di]+=x[si]*(0.5+0.5*Math.cos(Math.PI*k/L))*g;
}
ts+=q.v?q.t/beta:q.t;
}
const y=out.subarray(0,n);
const head=all.length?Math.max(0,all[0].p-Math.round(all[0].t)):0;
for(let k=0;k<head&&k<n;k++)y[k]=x[k];
return new Float32Array(y);
}
const CACHE='xpiper-v1',OWN='https://xpiper.local/own';
const K={a:'xpiper_id_on',b:'xpiper_own_on',n:'xpiper_own_name'};
const lget=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lset=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const isOn=k=>lget(K[k])==='1';
const prev={speak:ss.speak.bind(ss),cancel:ss.cancel.bind(ss)};
const prevSpeaking=()=>{try{
const d=Object.getOwnPropertyDescriptor(ss,'speaking')||Object.getOwnPropertyDescriptor(Object.getPrototypeOf(ss),'speaking');
return !!(d&&d.get&&d.get.call(ss));
}catch(e){return false}};
let toastT=0;
const toast=m=>{try{
let d=document.getElementById('xpp-toast');
if(!d){d=document.createElement('div');d.id='xpp-toast';d.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);max-width:88vw;background:#222;color:#fff;font:13px/1.4 system-ui,sans-serif;padding:9px 14px;border-radius:10px;z-index:99999;box-shadow:0 2px 12px #0006;pointer-events:none';document.body.appendChild(d)}
d.textContent=m;d.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>d.style.display='none',6000);
}catch(e){}};
const ST={a:'',b:'',cls:{a:'',b:''}};
const setSt=(k,t,c)=>{ST[k]=t;ST.cls[k]=c||'';const e=document.getElementById('xpp-st-'+k);if(e){e.textContent=t;e.className='xpp-st '+(c||'')}};
const scripts={};
const loadScript=src=>scripts[src]||(scripts[src]=new Promise((res,rej)=>{
const s=document.createElement('script');s.src=src;s.async=true;
s.onload=()=>res();s.onerror=()=>{delete scripts[src];rej(new Error('gagal memuat '+src.split('/').pop()+' (cek internet)'))};
document.head.appendChild(s);
}));
let ortReady=null;
const getOrt=()=>ortReady||(ortReady=loadScript(ORT+'ort.min.js').then(()=>{
const o=window.ort;if(!o)throw new Error('onnxruntime tidak termuat');
o.env.wasm.wasmPaths=ORT;o.env.wasm.numThreads=1;o.env.wasm.proxy=false;return o;
}).catch(e=>{ortReady=null;throw e}));
const cacheOpen=()=>('caches' in window)?caches.open(CACHE):Promise.reject(new Error('no cache'));
async function cacheGet(url){try{const c=await cacheOpen();const r=await c.match(url);return r||null}catch(e){return null}}
async function cachePut(url,resp){try{const c=await cacheOpen();await c.put(url,resp)}catch(e){}}
async function cacheDel(url){try{const c=await cacheOpen();await c.delete(url)}catch(e){}}
async function fetchProgress(url,onp){
const r=await fetch(url);
if(!r.ok)throw new Error('unduh gagal (HTTP '+r.status+')');
const tot=+r.headers.get('content-length')||0;
if(!r.body||!r.body.getReader){const b=await r.arrayBuffer();onp(b.byteLength,tot||b.byteLength);return b}
const rd=r.body.getReader(),parts=[];let got=0;
for(;;){const x=await rd.read();if(x.done)break;parts.push(x.value);got+=x.value.length;onp(got,tot)}
const out=new Uint8Array(got);let o=0;for(const p of parts){out.set(p,o);o+=p.length}
return out.buffer;
}
const eng={a:null,b:null},loading={a:null,b:null};
const mb=n=>(n/1048576).toFixed(0)+' MB';
async function loadEngine(k){
if(eng[k])return eng[k];
if(loading[k])return loading[k];
loading[k]=(async()=>{
try{
const ort=await getOrt();
const urlM=k==='a'?HF+'.onnx':OWN+'.onnx',urlC=k==='a'?HF+'.onnx.json':OWN+'.json';
let mBuf=null,cfg=null;
const cm=await cacheGet(urlM),cc=await cacheGet(urlC);
if(cm&&cc){mBuf=await cm.arrayBuffer();cfg=await cc.json()}
else{
if(k==='b')throw new Error('model suaramu belum diunggah');
setSt(k,'Mengunduh konfigurasi suara…','');
const jb=await fetchProgress(urlC,()=>{});
cfg=JSON.parse(new TextDecoder().decode(jb));
setSt(k,'Mengunduh model suara 0%…','');
mBuf=await fetchProgress(urlM,(g,t)=>setSt(k,'Mengunduh model suara '+(t?Math.round(g/t*100)+'%':mb(g))+'…',''));
await cachePut(urlM,new Response(mBuf.slice(0)));
await cachePut(urlC,new Response(jb));
}
setSt(k,'Menyiapkan mesin suara…','');
const sess=await ort.InferenceSession.create(mBuf,{executionProviders:['wasm']});
eng[k]={sess,cfg,ort};
setSt(k,'Siap dipakai ('+mb(mBuf.byteLength)+', tersimpan di browser)','ok');
return eng[k];
}catch(e){
setSt(k,'Gagal: '+(e&&e.message||e),'bad');
throw e;
}finally{loading[k]=null}
})();
return loading[k];
}
let phMod=null,phSink=[],phLoading=null;
async function getPh(fresh){
if(phMod&&!fresh)return phMod;
if(phLoading&&!fresh)return phLoading;
phLoading=(async()=>{
await loadScript(PH+'.js');
if(typeof window.createPiperPhonemize!=='function')throw new Error('fonemisasi tidak termuat');
const m=await window.createPiperPhonemize({
print:l=>{try{const j=JSON.parse(l);if(j&&j.phoneme_ids)phSink.push(j.phoneme_ids)}catch(e){}},
printErr:()=>{},
locateFile:u=>u.endsWith('.wasm')?PH+'.wasm':u.endsWith('.data')?PH+'.data':u
});
phMod=m;return m;
})();
try{return await phLoading}catch(e){phLoading=null;throw e}
}
async function phonemize(text,voice){
for(let t=0;t<2;t++){
const m=await getPh(t===1);
phSink=[];
try{m.callMain(['-l',voice||'id','--input',JSON.stringify([{text}]),'--espeak_data','/espeak-ng-data'])}catch(e){}
if(phSink.length)return phSink.slice();
}
return [];
}
const wavBlob=(f32,rate)=>{
let mx=0.01;for(let i=0;i<f32.length;i++){const a=Math.abs(f32[i]);if(a>mx)mx=a}
const g=Math.min(1,0.95/mx)*32767,n=f32.length,buf=new ArrayBuffer(44+n*2),v=new DataView(buf);
const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-32768,Math.min(32767,Math.round(f32[i]*g))),true);
return new Blob([buf],{type:'audio/wav'});
};
let lock=Promise.resolve();
const serial=fn=>{const p=lock.then(fn,fn);lock=p.catch(()=>{});return p};
async function inferIds(E,ids,speed){
const o=E.ort,inf=(E.cfg&&E.cfg.inference)||{};
const ls=(inf.length_scale!=null?inf.length_scale:1)/(speed||1);
const feeds={
input:new o.Tensor('int64',BigInt64Array.from(ids,x=>BigInt(x)),[1,ids.length]),
input_lengths:new o.Tensor('int64',BigInt64Array.from([BigInt(ids.length)]),[1]),
scales:new o.Tensor('float32',Float32Array.from([inf.noise_scale!=null?inf.noise_scale:0.667,ls,inf.noise_w!=null?inf.noise_w:0.8]),[3])
};
if(E.sess.inputNames.indexOf('sid')>=0)feeds.sid=new o.Tensor('int64',BigInt64Array.from([BigInt(0)]),[1]);
const out=await E.sess.run(feeds);
return out[E.sess.outputNames[0]].data;
}
async function synth(k,text,speed){
const E=await loadEngine(k);
const rate=(E.cfg.audio&&E.cfg.audio.sample_rate)||22050;
const voice=(E.cfg.espeak&&E.cfg.espeak.voice)||'id';
return serial(async()=>{
const segs=await phonemize(text,voice);
if(!segs.length)throw new Error('teks tidak bisa difonemisasi');
const pcms=[];let tot=0;
const fa=k==='a'?FEM_A:1;
for(const ids of segs){const d=await inferIds(E,ids,(speed||1)/fa);pcms.push(d);tot+=d.length}
const gap=Math.round(rate*0.12),all=new Float32Array(tot+gap*(pcms.length-1));
let o=0;pcms.forEach((d,i)=>{all.set(d,o);o+=d.length+(i<pcms.length-1?gap:0)});
const out=k==='a'?xpFem(all,rate,FEM_B):all;
return URL.createObjectURL(wavBlob(out,Math.round(rate*fa)));
});
}
const clean=t=>String(t||'').replace(/\[(?:MODE SUARA AKTIF|PANGGILAN SUARA)\][^\n]*/g,' ').replace(/https?:\/\/\S+/g,' ')
.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu,' ').replace(/[*`#_~>|]/g,'').replace(/\s+/g,' ').trim();
const split=t=>{
const parts=t.match(/[^.!?;\n]+[.!?;]*/g)||[t],out=[];let b='';
const push=s=>{if(s.length<=260){out.push(s);return}let c='';for(const w of s.split(/(?<=,)\s+|\s+/)){if((c+' '+w).length>240&&c){out.push(c);c=w}else c=c?c+' '+w:w}if(c)out.push(c)};
for(const p of parts){const s=p.trim();if(!s)continue;if(b&&(b+' '+s).length>170){push(b);b=s}else b=b?b+' '+s:s}
if(b)push(b);return out.length?out:[t];
};
const A=new Audio();A.preload='auto';A.setAttribute('playsinline','');
const SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
let unlocked=false,playDone=null;
const unlock=()=>{if(unlocked||playDone)return;unlocked=true;try{A.src=SIL;const p=A.play();if(p&&p.then)p.then(()=>{if(!playDone)A.pause()}).catch(()=>{unlocked=false})}catch(e){unlocked=false}};
['touchend','pointerdown','click','keydown'].forEach(ev=>addEventListener(ev,unlock,true));
const stopPlay=()=>{const f=playDone;playDone=null;A.onended=A.onerror=null;try{A.pause()}catch(e){}if(f)f('cancel')};
const playUrl=url=>new Promise(res=>{
playDone=r=>{playDone=null;A.onended=A.onerror=null;res(r)};
A.onended=()=>playDone&&playDone('ok');
A.onerror=()=>playDone&&playDone('fail');
try{A.src=url;const p=A.play();if(p&&p.catch)p.catch(()=>playDone&&playDone('fail'))}catch(e){playDone&&playDone('fail')}
});
const fire=(u,t,ci)=>setTimeout(()=>{try{const e=new Event(t);if(ci!=null)Object.defineProperty(e,'charIndex',{value:ci});u.dispatchEvent(e)}catch(_){}},0);
let Q=[],running=false,fallbackUntil=0;
const mine=()=>Q.length>0;
async function runJob(j){
const chunks=split(j.text),urls=new Array(chunks.length),scale=j.u.text?j.u.text.length/Math.max(1,j.text.length):1;
const get=i=>i<chunks.length?(urls[i]||(urls[i]=synth(j.k,chunks[i],j.u.rate||1))):null;
const pf=get(0);if(pf)pf.catch(()=>{});
let off=0;
for(let i=0;i<chunks.length;i++){
if(j.dead)return 'dead';
let url;try{url=await get(i)}catch(e){if(j.dead)return 'dead';throw e}
if(j.dead)return 'dead';
const nx=get(i+1);if(nx)nx.catch(()=>{});
if(i===0)fire(j.u,'start');
fire(j.u,'boundary',Math.round(off*scale));
const r=await playUrl(url);
try{URL.revokeObjectURL(url)}catch(e){}
if(j.dead||r==='cancel')return 'dead';
if(r!=='ok')throw new Error('audio tidak bisa diputar');
off+=chunks[i].length+1;
}
fire(j.u,'end');return 'ok';
}
async function pump(){
if(running)return;running=true;
try{
while(Q.length){
const j=Q[0];
try{
if(j.u.volume===0){Q.shift();continue}
const r=await runJob(j);
if(Q[0]===j)Q.shift();
if(r==='ok'){window.XPIPER.lastError=''}
}catch(e){
window.XPIPER.lastError=String(e&&e.message||e);
try{console.warn('[Piper TTS]',window.XPIPER.lastError)}catch(_){}
if(Q[0]===j)Q.shift();
fallbackUntil=Date.now()+30000;
toast('Suara Piper gagal ('+window.XPIPER.lastError+'). Dipakai suara cadangan.');
try{prev.speak(j.u)}catch(_){fire(j.u,'error')}
}
}
}finally{running=false}
}
const have={a:true,b:!!lget(K.n)};
const pick=()=>{
if(Date.now()<fallbackUntil)return null;
if(isOn('b')&&have.b)return 'b';
if(isOn('a'))return 'a';
return null;
};
ss.speak=function(u){
try{
const k=pick(),text=clean(u&&u.text).slice(0,4000);
if(!k||!u||!text||u.volume===0)return prev.speak(u);
prev.cancel();
const j={u,text,k,dead:false};Q.push(j);pump();
}catch(e){try{prev.speak(u)}catch(_){}}
};
ss.cancel=function(){
const old=Q;Q=[];
old.forEach(j=>{j.dead=true});
stopPlay();
old.forEach(j=>fire(j.u,'error'));
prev.cancel();
};
try{Object.defineProperty(ss,'speaking',{configurable:true,get:()=>mine()||prevSpeaking()})}catch(e){}
window.XPIPER={lastError:'',
test:k=>{
const u=new SpeechSynthesisUtterance('Halo, ini tes suara. Aku sedang membalas chatmu lewat suara.');
ss.cancel();fallbackUntil=0;
const j={u,text:clean(u.text),k,dead:false};Q.push(j);pump();
}};
function ui(){
return '<div id="xpp"><h3>Suara balasan (Piper, jalan di browser)</h3>'
+'<div class="xpp-row"><div class="xpp-tx"><b>1 · Suara Indonesia natural</b><span>Mesin TTS ringan di browser, tanpa API dan tanpa biaya per pemakaian. Model sekitar puluhan MB diunduh sekali, setelah itu bisa offline. Suaranya suara orang lain (diubah jadi nada wanita), bukan suaramu.</span><span id="xpp-st-a" class="xpp-st"></span></div><button type="button" id="xpp-sw-a" class="xpp-sw" role="switch" aria-label="Suara Indonesia natural"></button></div>'
+'<div class="xpp-act"><button type="button" id="xpp-t-a">▶ Tes suara 1</button></div>'
+'<div class="xpp-row"><div class="xpp-tx"><b>2 · Suaramu sendiri</b><span>Pakai file model hasil latihan suaramu (.onnx + .onnx.json) dari Google Colab. Dibaca offline, tanpa API. Prioritas lebih tinggi daripada saklar 1.</span><span id="xpp-st-b" class="xpp-st"></span></div><button type="button" id="xpp-sw-b" class="xpp-sw" role="switch" aria-label="Suaramu sendiri"></button></div>'
+'<div class="xpp-act"><button type="button" id="xpp-up">📂 Pilih file .onnx + .onnx.json</button><button type="button" id="xpp-t-b">▶ Tes suara 2</button><button type="button" id="xpp-del">🗑 Hapus</button><input type="file" id="xpp-file" multiple accept=".onnx,.json,application/json,application/octet-stream"></div></div>';
}
const paint=()=>{
['a','b'].forEach(k=>{const b=document.getElementById('xpp-sw-'+k);if(b){b.classList.toggle('on',isOn(k));b.setAttribute('aria-checked',isOn(k)?'true':'false')}
const e=document.getElementById('xpp-st-'+k);if(e){e.textContent=ST[k];e.className='xpp-st '+ST.cls[k]}});
const del=document.getElementById('xpp-del');if(del)del.disabled=!have.b;
const tb=document.getElementById('xpp-t-b');if(tb)tb.disabled=!have.b;
};
const initStatus=async()=>{
if(!ST.a){const c=await cacheGet(HF+'.onnx');setSt('a',c?'Model sudah tersimpan di browser':'Belum diunduh (diunduh saat saklar dinyalakan)','')}
if(!ST.b){const n=lget(K.n);setSt('b',n&&have.b?'Model: '+n+' (tersimpan)':'Belum ada model. Pilih file .onnx dan .onnx.json suaramu.','')}
paint();
};
function wire(root){
const sw=k=>{
const b=root.querySelector('#xpp-sw-'+k);
b.onclick=async()=>{
const on=!isOn(k);
if(k==='b'&&on&&!have.b){toast('Pilih dulu file model suaramu (.onnx dan .onnx.json).');return}
lset(K[k],on?'1':'0');paint();
if(on){
try{await loadEngine(k);toast(k==='a'?'Suara Indonesia AKTIF':'Suaramu AKTIF')}
catch(e){lset(K[k],'0');paint();toast('Gagal: '+(e&&e.message||e))}
}else{toast(k==='a'?'Suara Indonesia mati':'Suaramu mati');if(!pick()&&mine())ss.cancel()}
};
};
sw('a');sw('b');
root.querySelector('#xpp-t-a').onclick=async()=>{try{await loadEngine('a');window.XPIPER.test('a')}catch(e){toast('Gagal: '+(e&&e.message||e))}};
root.querySelector('#xpp-t-b').onclick=async()=>{if(!have.b)return;try{await loadEngine('b');window.XPIPER.test('b')}catch(e){toast('Gagal: '+(e&&e.message||e))}};
const fi=root.querySelector('#xpp-file');
root.querySelector('#xpp-up').onclick=()=>fi.click();
fi.onchange=async()=>{
const fs=[...fi.files];fi.value='';if(!fs.length)return;
const jf=fs.find(f=>/\.json$/i.test(f.name)),of=fs.find(f=>/\.onnx$/i.test(f.name));
if(!of||!jf){toast('Pilih DUA file sekaligus: model .onnx dan konfigurasi .onnx.json');return}
try{
setSt('b','Memeriksa file…','');paint();
const cfg=JSON.parse(await jf.text());
if(!cfg||!cfg.audio||!cfg.audio.sample_rate)throw new Error('file .json bukan konfigurasi Piper');
await cachePut(OWN+'.onnx',new Response(of));
await cachePut(OWN+'.json',new Response(JSON.stringify(cfg)));
if(!(await cacheGet(OWN+'.onnx')))throw new Error('browser tidak bisa menyimpan model (penyimpanan penuh?)');
lset(K.n,of.name);have.b=true;eng.b=null;
await loadEngine('b');
lset(K.b,'1');paint();toast('Suaramu terpasang dan AKTIF');
}catch(e){setSt('b','Gagal: '+(e&&e.message||e),'bad');paint();toast('Gagal: '+(e&&e.message||e))}
};
root.querySelector('#xpp-del').onclick=async()=>{
await cacheDel(OWN+'.onnx');await cacheDel(OWN+'.json');
lset(K.n,'');lset(K.b,'0');have.b=false;eng.b=null;setSt('b','Model dihapus.','');paint();toast('Model suaramu dihapus');
};
initStatus();
}
function inject(sm){
try{
if(!sm||sm.hidden||sm.querySelector('#xpp')||!sm.querySelector('#sv'))return;
const h=[...sm.querySelectorAll('h3')].find(x=>/Suara telepon/i.test(x.textContent));
const html=ui();
if(h)h.insertAdjacentHTML('beforebegin',html);else sm.querySelector('#sv').insertAdjacentHTML('beforebegin',html);
wire(sm.querySelector('#xpp'));
}catch(e){}
}
const watch=()=>{const sm=document.getElementById('sm');if(!sm)return false;new MutationObserver(()=>inject(sm)).observe(sm,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});inject(sm);return true};
if(!watch())document.addEventListener('DOMContentLoaded',watch);
setTimeout(async()=>{
try{
const k=pick();if(!k)return;
if(await cacheGet(k==='a'?HF+'.onnx':OWN+'.onnx'))loadEngine(k).catch(()=>{});
}catch(e){}
},2500);
})();