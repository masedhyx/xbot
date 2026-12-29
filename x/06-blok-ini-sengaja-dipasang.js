(function(){
const KEY='edhyx_local_llm', LIB='https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.79/+esm';
const MODEL_BIG='Qwen2.5-0.5B-Instruct-q4f16_1-MLC';
const MODELS_LOW=['Qwen2.5-0.5B-Instruct-q0f16-MLC','SmolLM2-360M-Instruct-q0f16-MLC','SmolLM2-135M-Instruct-q0f16-MLC'];
const LSK={m:'edhyx_local_model',n:'edhyx_local_nomodel'};
const lget=k=>{try{return localStorage.getItem(k)}catch(e){return null}}, lset=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const LIMERR=/maxComputeWorkgroupStorageSize|workgroup|exceeds limit|Cannot initialize runtime|requested=/i;
const gpuLimit=async()=>{try{const a=await navigator.gpu.requestAdapter();return a&&a.limits?a.limits.maxComputeWorkgroupStorageSize:0}catch(e){return 0}};
const CDNH=/^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|unpkg\.com)\//;
const WARM=[LIB,
'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.js',
'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.wasm'];
let engine=null, loading=null, btn=null, st=null, st2=null, busy=false, libTxt='';
const isOn=()=>{try{return localStorage.getItem(KEY)==='1'}catch(e){return false}};
const paint=(t)=>{
if(!btn)return;const on=isOn();
btn.classList.toggle('on',on);btn.setAttribute('aria-pressed',on?'true':'false');
const noM=!navigator.gpu||lget(LSK.n)==='1';
if(st)st.textContent=t||(on?(engine?'Aktif · model siap':(noM?'Aktif · alat saja (AI lokal belum bisa jalan di perangkat ini)':'Aktif · model dimuat saat dipakai')):'Mati · nyalakan untuk memakai AI di HP tanpa internet');
if(st2)st2.textContent=on&&libTxt?libTxt:'';
};
const swMsg=(msg,onProg,ms)=>new Promise(res=>{
let done=false;const fin=v=>{if(!done){done=true;res(v)}};
try{
if(!('serviceWorker' in navigator))return fin(null);
setTimeout(()=>fin(null),ms||180000);
navigator.serviceWorker.ready.then(reg=>{
const sw=navigator.serviceWorker.controller||reg.active;if(!sw)return fin(null);
const ch=new MessageChannel();
ch.port1.onmessage=ev=>{const d=ev.data||{};if(d.end)fin(d);else if(onProg)onProg(d)};
sw.postMessage(msg,[ch.port2]);
}).catch(()=>fin(null));
}catch(e){fin(null)}
});
const refreshLibs=async()=>{
const d=await swMsg({type:'status',urls:WARM},null,5000);
libTxt=d&&typeof d.cached==='number'?'Pustaka alat tersimpan: '+d.cached+'/'+d.total+(d.cached<d.total?' (sisanya tersimpan otomatis saat online)':''):'Pustaka alat: menunggu pembaruan aplikasi (tutup lalu buka lagi)';
paint();
};
const warmExtra=()=>{try{
const u=performance.getEntriesByType('resource').map(e=>e.name).filter(n=>CDNH.test(n)&&WARM.indexOf(n)<0);
if(u.length)swMsg({type:'warm',urls:Array.from(new Set(u))},null,60000).then(refreshLibs);
}catch(e){}};
const getEngine=()=>{
if(engine) return Promise.resolve(engine);
if(!navigator.gpu||lget(LSK.n)==='1') return Promise.reject(new Error('NOMODEL'));
if(!loading) loading=(async()=>{
const w=await import(LIB);
const have=new Set(((w.prebuiltAppConfig&&w.prebuiltAppConfig.model_list)||[]).map(m=>m.model_id));
const ada=id=>!have.size||have.has(id);
const lim=await gpuLimit();
let list=(lim>=32768||!lim?[MODEL_BIG]:[]).concat(MODELS_LOW).filter(ada);
const saved=lget(LSK.m);
if(saved&&list.indexOf(saved)>0)list=[saved].concat(list.filter(x=>x!==saved));
let last=null;
for(const id of list){
try{
const e=await w.CreateMLCEngine(id,{initProgressCallback:r=>paint('Mengunduh model '+Math.round((r.progress||0)*100)+'%')});
engine=e;lset(LSK.m,id);paint();warmExtra();return e;
}catch(err){last=err;if(!LIMERR.test(String((err&&err.message)||err)))throw err}
}
lset(LSK.n,'1');
throw new Error('NOMODEL: '+((last&&last.message)||'tidak ada model yang cocok'));
})().catch(err=>{loading=null;throw err});
return loading;
};
const txt=c=>typeof c==='string'?c:Array.isArray(c)?c.filter(p=>p&&p.type==='text').map(p=>p.text).join('\n'):'';
const fail=err=>{
try{localStorage.setItem(KEY,'0')}catch(e){}
busy=false;paint('Gagal dimulai');
let m=(err&&err.message)||String(err);
if(!navigator.onLine)m+='. Sambungkan internet sekali untuk mengunduh model, lalu coba lagi.';
alert('Mode offline tidak bisa dimulai: '+m);
};
const turnOn=async()=>{
busy=true;try{localStorage.setItem(KEY,'1')}catch(e){}
lset(LSK.n,'0');
paint('Memeriksa perangkat…');
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
paint('Menyimpan pustaka alat…');
await swMsg({type:'warm',urls:WARM},d=>paint('Menyimpan pustaka alat '+d.done+'/'+d.total+'…'));
await refreshLibs();
paint('Memuat model…');
try{await getEngine();busy=false;paint();warmExtra()}
catch(err){if(/NOMODEL/.test(String((err&&err.message)||err))){busy=false;paint()}else fail(err)}
};
const turnOff=()=>{
try{localStorage.setItem(KEY,'0')}catch(e){}
if(engine){try{engine.unload()}catch(e){}engine=null}
loading=null;busy=false;paint();
};
const onClick=()=>{if(busy&&isOn())return;if(isOn())turnOff();else turnOn()};
function pasang(){
const sm=document.getElementById('sm');
if(!sm||sm.hidden||sm.querySelector('#offline-wrap'))return;
const d=document.createElement('div');d.id='offline-wrap';
d.innerHTML='<div class="of-tx"><b>Mode offline (AI di HP)</b><span id="offline-st"></span><span id="offline-st2"></span></div><button id="offline-btn" type="button" aria-label="Mode offline"></button>';
const top=sm.querySelector('#x');
if(top&&top.parentNode===sm)top.insertAdjacentElement('afterend',d);else sm.insertBefore(d,sm.firstChild);
btn=d.querySelector('#offline-btn');st=d.querySelector('#offline-st');st2=d.querySelector('#offline-st2');
btn.onclick=onClick;paint();
if(isOn())refreshLibs();
}
const sm0=document.getElementById('sm');
if(sm0)new MutationObserver(pasang).observe(sm0,{attributes:true,attributeFilter:['hidden'],childList:true});
setTimeout(pasang,1000);
document.addEventListener('visibilitychange',function(){if(document.hidden&&engine){try{engine.unload()}catch(e){}engine=null;loading=null;paint()}});
const nowTxt=()=>{try{return new Intl.DateTimeFormat('id-ID',{dateStyle:'full',timeStyle:'short'}).format(new Date())}catch(e){return new Date().toString()}};
const TOOLS_OFF=()=>'\n\n[ALAT OFFLINE]\nSekarang: '+nowTxt()+'. Kamu berjalan di HP tanpa internet. Alat yang bisa dipakai:\n'
+'- calc {"expr":"15*100000+25000"} : hitung angka\n'
+'- time {"zona":"tokyo"} : jam dan tanggal sekarang di kota\n'
+'- tanggal {"op":"selisih","dari":"2026-12-01","ke":"2027-01-01"} : selisih/tambah/info/umur tanggal\n'
+'- satuan {"nilai":5,"dari":"km","ke":"mil"} : ubah satuan\n'
+'- code {"lang":"js","code":"console.log(2**10)"} : jalankan JavaScript\n'
+'- file {"nama":"catatan.md","isi":"..."} : buat berkas unduhan\n'
+'- remind {"pesan":"minum obat","menit":30} : buat pengingat\n'
+'Jika butuh alat, balas HANYA satu baris: <tool>{"name":"calc","args":{"expr":"2+2"}}</tool>\n'
+'Setelah hasil alat datang, jawab singkat dalam bahasa Indonesia. Kamu tidak bisa mencari web atau berita terbaru karena offline; katakan terus terang jika diminta.';
const quick=u=>{
u=String(u||'').trim();if(!u||u.length>160||u.indexOf('[HASIL ALAT')===0)return null;
if(/jam berapa|pukul berapa|waktu sekarang|sekarang jam|jam sekarang|hari apa|tanggal berapa|tanggal hari ini|what time/i.test(u)){
const m=u.match(/\b(?:di|in)\s+([a-z][a-z ]{2,18}?)(?:\s*(?:sekarang|ya|\?|$)|$)/i);
return {name:'time',args:{zona:m?m[1].trim().toLowerCase():'jakarta'}};
}
if(/\d{4}-\d{1,2}-\d{1,2}|\d{1,2}\/\d{1,2}\/\d{2,4}/.test(u))return null;
let e=u.replace(/(\d)\s*[x×]\s*(?=[\d(])/gi,'$1*').replace(/÷/g,'/').replace(/(\d{1,3})(\.\d{3})+(?!\d)/g,s=>s.replace(/\./g,'')).replace(/(\d),(\d)/g,'$1.$2');
const hit=e.match(/[\d(][\d\s.()+\-*/^]*[\d)]/g);
if(!hit)return null;
const ex=hit.sort((a,b)=>b.length-a.length)[0].trim();
if(!/[+\-*/^]/.test(ex)||(ex.match(/\d+(?:\.\d+)?/g)||[]).length<2)return null;
if(/\b0\d{3,}/.test(ex)||/\d{3,}-\d{3,}/.test(ex))return null;
const bare=/^[\d\s.,()+\-*/^x×÷=?]+$/i.test(u);
if(!bare&&!/hitung|berapa|hasil|kalkulasi|=|\?/i.test(u))return null;
return {name:'calc',args:{expr:ex}};
};
const noModel=u=>{
const m=String(u||'').match(/^\[HASIL ALAT ([a-z_]+)\]:\s*(\{[\s\S]*?\})\s*(?:\n|$)/);
if(m){
let j=null;try{j=JSON.parse(m[2])}catch(e){}
if(!j)return 'Hasil alat '+m[1]+': '+m[2];
if(j.error)return 'Alat '+m[1]+' gagal: '+j.error;
if(m[1]==='calc'){const v=j.dibulatkan!=null?j.dibulatkan:j.hasil;let f=String(v);try{f=new Intl.NumberFormat('id-ID',{maximumFractionDigits:6}).format(v)}catch(e){}return j.ekspresi+' = '+f}
if(m[1]==='time')return 'Sekarang di '+(j.zona||'sana')+': '+j.waktu;
return JSON.stringify(j);
}
return 'Mode offline sedang aktif tanpa model AI, karena perangkat ini belum bisa menjalankan model lokal. Yang bisa dijawab sekarang: hitungan (contoh: "berapa 15*100000+25000") dan jam atau tanggal (contoh: "jam berapa di Tokyo"). Matikan saklar Mode offline di Pengaturan untuk kembali memakai AI online.';
};
const prev=window.fetch;
window.fetch=async function(input,init){
init=init||{};
const url=typeof input==='string'?input:(input&&input.url)||'';
if(!isOn()||!/\/chat$/.test(url.split('?')[0])||typeof init.body!=='string') return prev(input,init);
let body; try{body=JSON.parse(init.body)}catch(e){return prev(input,init)}
if(!body||body.image||body.image_gen) return prev(input,init);
if(/^Cari informasi terbaru di web/.test(String(body.system||''))) return prev(input,init);
const out=t=>new Response(JSON.stringify(t)+'\n',{status:200,headers:{'Content-Type':'application/x-ndjson'}});
try{
const ms=Array.isArray(body.messages)?body.messages:[];
const last=ms.length?ms[ms.length-1]:null;
if(last&&last.role==='user'){
const q=quick(txt(last.content));
if(q)return out({text:'<tool>'+JSON.stringify(q)+'</tool>'});
}
let e=null;
try{e=await getEngine()}catch(er){if(!/NOMODEL/.test(String((er&&er.message)||er)))throw er}
if(!e)return out({text:noModel(last&&last.role==='user'?txt(last.content):'')});
const base=String(body.system||'').split(/\n\n\[ALAT TERSEDIA\]/)[0].slice(0,700)||'Kamu EdhyX, asisten yang ramah.';
const msgs=[{role:'system',content:base+TOOLS_OFF()}].concat(ms.slice(-6).map(m=>{
const t=txt(m.content);return {role:m.role==='assistant'?'assistant':'user',content:t.slice(0,t.indexOf('[HASIL ALAT')===0?1200:800)};
}));
const r=await e.chat.completions.create({messages:msgs,temperature:0.3,max_tokens:400});
return out({text:(r.choices&&r.choices[0]&&r.choices[0].message.content)||''});
}catch(err){
return out({error:'Mode offline gagal: '+(err&&err.message||err)});
}
};
})();