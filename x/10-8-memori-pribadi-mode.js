(()=>{
'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=m=>{let t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#1c1c1e;color:#fff;padding:10px 18px;border-radius:14px;font-size:13px;z-index:99;box-shadow:0 8px 30px #000a;opacity:0;transition:opacity .2s;pointer-events:none;max-width:80vw;text-align:center';document.body.appendChild(t)}t.textContent=m;t.style.opacity='1';clearTimeout(t._t);t._t=setTimeout(()=>t.style.opacity='0',2000)};
const MK='xbot_pmem';
let MEM=[];try{MEM=JSON.parse(localStorage.getItem(MK)||'[]')}catch(e){MEM=[]}
const saveMem=()=>{try{localStorage.setItem(MK,JSON.stringify(MEM.slice(-50)))}catch(e){}};
const memTxt=()=>{if(!MEM.length)return'';return`\n\n[Memori Pribadi Pengguna]\nKamu mengingat fakta-fakta ini tentang pengguna dari percakapan sebelumnya. Gunakan dengan natural jika relevan, jangan sebutkan bahwa kamu punya "sistem memori".\n- ${MEM.join('\n- ')}`};
const sm=$('#sm');
if(sm)new MutationObserver(()=>{
if(sm.hidden||sm.querySelector('#xmemui'))return;
const d=document.createElement('div');d.id='xmemui';
d.innerHTML=`<h3>Memori Pribadi (Chat Utama)</h3><p style="font-size:13px;color:#8a8a8a;margin:0 0 10px">Bot chat utama akan mengingat nama, preferensi, dan proyekmu. Kelola di sini.</p><div class="xm-box" id="xmem-list"></div>`;
sm.appendChild(d);
const renderMem=()=>{
const w=d.querySelector('#xmem-list');
w.innerHTML=`<h4>Fakta Tersimpan</h4>`+
(MEM.length?`<ul>${MEM.map((m,i)=>`<li>${esc(m)}<button class="del" data-i="${i}">✕</button></li>`).join('')}</ul>`:`<div style="color:#8e8e93;font-size:13px">Belum ada memori.</div>`)+
`<div class="xm-add"><input id="xmem-in" placeholder="Tambah fakta (mis: Nama saya Budi, suka kopi)"><button id="xmem-add">+</button></div>`;
w.querySelectorAll('.del').forEach(b=>b.onclick=()=>{MEM.splice(+b.dataset.i,1);saveMem();renderMem()});
w.querySelector('#xmem-add').onclick=()=>{
const v=w.querySelector('#xmem-in').value.trim();
if(v&&!MEM.includes(v)){MEM.push(v);saveMem();renderMem()}
};
};
renderMem();
}).observe(sm,{attributes:true,attributeFilter:['hidden']});
const origFetch=window.fetch;
window.fetch=async function(input,init){
const url=typeof input==='string'?input:(input&&input.url)||'';
if(!url.includes('/chat')||!init||!init.body||String(init.body).includes('image_gen":true')||String(init.body).includes('"xiw":1')) return origFetch.apply(this,arguments);
let body;
try{
body=JSON.parse(init.body);
body.system=(body.system||'')+memTxt()+`\n\n[Pencatat Memori] Jika pengguna menyebut fakta pribadi baru yang penting (nama, hobi, pekerjaan, proyek, preferensi), tambahkan di baris paling akhir jawabanmu: [simpan_memori: fakta singkat]. Hanya jika benar-benar baru.`;
init.body=JSON.stringify(body);
}catch(e){}
const res=await origFetch.apply(this,arguments);
if(!res.body) return res;
const reader=res.body.getReader();
const stream=new ReadableStream({
start(controller){
let buf='';
function pump(){
reader.read().then(({done,value})=>{
if(done){controller.close();return}
const chunk=new TextDecoder().decode(value);
buf+=chunk;
let processed=chunk;
const rx=/\[simpan_memori:\s*([^\]\n]+)\]/gi;
let m;
while((m=rx.exec(buf))){
const fact=m[1].trim();
if(fact&&!MEM.includes(fact)){
MEM.push(fact);saveMem();
console.log('Memori baru disimpan:',fact);
}
}
processed=processed.replace(rx,'');
controller.enqueue(new TextEncoder().encode(processed));
pump();
}).catch(e=>controller.error(e));
}
pump();
}
});
return new Response(stream,{headers:res.headers,status:res.status,statusText:res.statusText});
};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const ib=$('#ib');
if(SR&&ib){
const h=$('header');
if(h&&!document.getElementById('xvb')){
h.insertAdjacentHTML('beforeend',`<div id="xh-actions"><button id="xvb" aria-label="Mode Bicara">🎙️</button></div>`);
}
const vbox=document.createElement('div');vbox.id='xvoice';
vbox.innerHTML=`<button id="xv-close" aria-label="Tutup telepon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg></button><div id="xv-head"><div id="xv-name"></div><div id="xv-time">Memanggil...</div></div><div id="xv-orb" role="button" aria-label="Orb suara"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg></div><div id="xv-tx" class="dim"></div><div id="xv-status"></div><button id="xv-spk" type="button" aria-label="Speaker aktif">🔊</button>`;
document.body.appendChild(vbox);
const elTx=document.getElementById('xv-tx'),elSt=document.getElementById('xv-status'),elOrb=document.getElementById('xv-orb');
const SILENCE_MS=1500;
const MAX_EMPTY=6;
let SPK=true,state='idle',rec=null,live=false,sess=0,sil=0,empties=0,svcRetry=0,micOk=false,wl=null;
const ICON={idle:'🎙️',listen:'🎙️',think:'💭',speak:'🔊'};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const readyTone=()=>{};
const setState=(s,msg)=>{
state=s;
vbox.classList.remove('s-idle','s-listen','s-think','s-speak');
vbox.classList.add('s-'+s);
if(msg!==undefined)elSt.textContent=msg;
};
const showTx=(t,dim)=>{elTx.classList.toggle('dim',!!dim);elTx.textContent=t};
const elName=document.getElementById('xv-name'),elTime=document.getElementById('xv-time');
let t0=0,tick=0;
const fmt=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const startTimer=()=>{if(tick)return;t0=Date.now();const u=()=>{elTime.textContent='Terhubung · '+fmt(Math.floor((Date.now()-t0)/1000))};u();tick=setInterval(u,1000)};
const stopTimer=()=>{clearInterval(tick);tick=0;elTime.textContent='Memanggil...'};
const wake=async()=>{try{if(navigator.wakeLock&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}}catch(e){wl=null}};
const unwake=()=>{try{if(wl)wl.release()}catch(e){}wl=null};
const ensureMic=async()=>{
if(micOk)return true;
try{
if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){
const st=await navigator.mediaDevices.getUserMedia({audio:true});
st.getTracks().forEach(t=>t.stop());
}
micOk=true;return true;
}catch(e){
const n=e&&e.name;
if(n==='NotAllowedError'||n==='SecurityError'){setState('idle','Izin mikrofon ditolak. Aktifkan di Pengaturan, lalu ketuk orb.');return false}
if(n==='NotFoundError'){setState('idle','Mikrofon tidak ditemukan.');return false}
micOk=true;return true;
}
};
const killRec=()=>{
clearTimeout(sil);
if(typeof bargeStop==='function')bargeStop();
const r=rec;rec=null;
if(r){r.onresult=r.onerror=r.onend=null;try{r.abort()}catch(e){}}
};
const listen=()=>{
if(!live)return;
killRec();
const my=++sess;
let got='',fatal=false;
const r=new SR();rec=r;
r.lang='id-ID';r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
setState('listen','');
showTx('Silakan bicara…',true);
r.onresult=e=>{
if(my!==sess)return;
let t='';
for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;
t=t.trim();if(!t)return;
got=t;empties=0;
showTx(t,false);
clearTimeout(sil);
sil=setTimeout(()=>{if(my===sess&&rec===r){try{r.stop()}catch(e){}}},SILENCE_MS);
};
r.onerror=e=>{
if(my!==sess)return;
const c=e.error;
if(c==='no-speech'||c==='aborted')return;
fatal=true;
if(c==='service-not-allowed'&&!svcRetry){
svcRetry=1;
setTimeout(()=>{if(live&&my===sess)listen()},700);
return;
}
const msg=(c==='not-allowed'||c==='service-not-allowed')?'Pengenalan suara tidak diizinkan. Cek izin mikrofon dan Dikte (Pengaturan > Umum > Papan Ketik), lalu ketuk orb.'
:c==='audio-capture'?'Mikrofon tidak terdeteksi. Ketuk orb untuk coba lagi.'
:c==='network'?'Pengenalan suara butuh internet. Ketuk orb untuk coba lagi.'
:'Input suara gagal ('+c+'). Ketuk orb untuk coba lagi.';
setState('idle',msg);
};
r.onend=()=>{
if(my!==sess)return;
clearTimeout(sil);rec=null;
if(fatal||!live)return;
if(got){svcRetry=0;handle(got);return}
empties++;
if(empties>=MAX_EMPTY){empties=0;setTimeout(()=>{if(live&&my===sess&&state==='listen')listen()},1200);return}
setTimeout(()=>{if(live&&my===sess&&state==='listen')listen()},400);
};
try{r.start()}
catch(e){rec=null;setState('idle','Tidak bisa memulai mikrofon. Ketuk orb untuk coba lagi.')}
};
const prep=t=>{
let s=String(t||'');
s=s.replace(/```[\s\S]*?```/g,' Kodenya ada di chat. ');
try{if(typeof plain==='function')s=plain(s)}catch(e){}
s=s.replace(/^[ \t]*(?:[-\u2022]|\d+[.)])[ \t]+/gm,'')
.replace(/([^.!?\u2026:;,\n])[ \t]*\n+[ \t]*/g,'$1. ').replace(/[ \t]*\n+[ \t]*/g,' ')
.replace(/\bdll\b/gi,'dan lain-lain').replace(/\bdsb\b/gi,'dan sebagainya').replace(/\bdst\b/gi,'dan seterusnya')
.replace(/\byg\b/gi,'yang').replace(/\bdgn\b/gi,'dengan').replace(/\butk\b/gi,'untuk').replace(/\btdk\b/gi,'tidak')
.replace(/\bkrn\b/gi,'karena').replace(/\bsdh\b/gi,'sudah').replace(/\bjgn\b/gi,'jangan')
.replace(/%/g,' persen').replace(/&/g,' dan ');
s=s.replace(/\[\/?c(?:=#?\w+)?\]/g,'')
.replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,'$1')
.replace(/https?:\/\/\S+/g,'')
.replace(/[*_`#>~|]+/g,' ')
.replace(/\p{Extended_Pictographic}/gu,'')
.replace(/\s+/g,' ').trim();
if(s.length>1200){
const c=s.slice(0,1200),k=Math.max(c.lastIndexOf('. '),c.lastIndexOf('? '),c.lastIndexOf('! '));
s=k>300?c.slice(0,k+1):c;
}
return s;
};
const chunk=t=>{
const parts=t.match(/[^.!?…\n]+[.!?…]*\s*/g)||[t];
const out=[];let cur='',lim=170;
for(const p of parts){
if(cur&&(cur+p).length>lim){out.push(cur.trim());cur=p;lim=300}else cur+=p;
}
if(cur.trim())out.push(cur.trim());
return out;
};
const getVoice=()=>{try{
const vs=(speechSynthesis.getVoices()||[]).filter(v=>/^id[-_]/i.test(v.lang));
if(!vs.length)return null;
return vs.find(v=>/natural|neural|online|enhanced|premium|siri/i.test(v.name))||vs.find(v=>/google/i.test(v.name))||vs.find(v=>/gadis|damayanti|ardi|microsoft/i.test(v.name))||vs[0];
}catch(e){return null}};
const speak=(text,my)=>new Promise(res=>{
const ss=window.speechSynthesis;
if(!ss||!text||!SPK){res();return}
const q=chunk(text);let left=q.length,done=false,wd=0,poll=0;
const fin=()=>{if(done)return;done=true;clearTimeout(wd);clearInterval(poll);res()};
if(!left){fin();return}
try{ss.cancel()}catch(e){}
const v=getVoice();
q.forEach(part=>{
const u=new SpeechSynthesisUtterance(part);
u.lang='id-ID';
u.rate=0.97+Math.random()*0.06;
u.pitch=0.98+Math.random()*0.1+(/\?\s*$/.test(part)?0.08:0);
u.volume=1;
if(v)u.voice=v;
let fired=false;
const go=()=>{if(fired)return;fired=true;if(--left<=0)fin()};
u.onend=go;u.onerror=go;
try{ss.speak(u)}catch(e){go()}
});
poll=setInterval(()=>{if(!live||my!==sess||!SPK){if(live&&my===sess){try{ss.cancel()}catch(e){}}fin()}},250);
wd=setTimeout(()=>{if(live&&my===sess){try{ss.cancel()}catch(e){}}fin()},Math.max(20000,text.length*130+20000));
});
const handle=async text=>{
const my=++sess;
setState('think','');
showTx(text,true);
const txEl=$('#tx'),ms=$('#ms');
if(!txEl||typeof window.send!=='function'){setState('idle','Chat belum siap. Ketuk orb untuk coba lagi.');return}
try{
let n=0;
while(typeof busy!=='undefined'&&busy&&n<50&&live&&my===sess){await wait(200);n++}
if(typeof busy!=='undefined'&&busy){setState('idle','Bot masih sibuk. Ketuk orb untuk coba lagi.');return}
}catch(e){}
if(!live||my!==sess)return;
const before=ms?ms.querySelectorAll('.bm').length:0;
txEl.value=text;
txEl.dispatchEvent(new Event('input',{bubbles:true}));
try{await window.send()}catch(e){}
if(!live||my!==sess)return;
const all=ms?ms.querySelectorAll('.bm'):[];
const last=all.length>before?all[all.length-1]:null;
const reply=last?prep(last.dataset.t||last.textContent||''):'';
if(!reply){
showTx('Bot belum bisa menjawab. Coba tanya lagi.',true);
setState('think','');
await wait(1500);
if(live&&my===sess)listen();
return;
}
await wait(150);
if(!live||my!==sess)return;
showTx(reply,false);
setState('speak','');
bargeStart(reply,my);
await speak(reply,my);
bargeStop();
if(!live||my!==sess)return;
await wait(350);
if(live&&my===sess){readyTone();await wait(300);if(live&&my===sess)listen()}
};
let bi=null;
const bNorm=x=>String(x||'').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,' ').split(/\s+/).filter(Boolean);
const bargeStop=()=>{const r=bi;bi=null;if(r){r.onresult=r.onerror=r.onend=null;try{r.abort()}catch(e){}}};
const bargeStart=(replyText,my)=>{
bargeStop();
if(!SR||!SPK)return;
const botW=new Set(bNorm(replyText));
const t0=Date.now();
let r;try{r=new SR()}catch(e){return}
r.lang='id-ID';r.interimResults=true;r.continuous=true;r.maxAlternatives=1;
r.onresult=e=>{
if(bi!==r||my!==sess||state!=='speak'||Date.now()-t0<900)return;
let said='';
for(let i=0;i<e.results.length;i++)said+=' '+e.results[i][0].transcript;
const w=bNorm(said);
const novel=w.filter(x=>!botW.has(x));
if(w.length>=3&&novel.length>=2){
bargeStop();
sess++;
try{speechSynthesis.cancel()}catch(er){}
listen();
}
};
r.onerror=()=>{};
r.onend=()=>{if(bi===r&&live&&state==='speak'){try{r.start()}catch(er){bi=null}}};
bi=r;
try{r.start()}catch(e){bi=null}
};
const begin=async()=>{
live=true;window.XCALL=true;empties=0;svcRetry=0;
try{elName.textContent=(cfg.bots[cur].name)||'XBOT'}catch(e){elName.textContent='XBOT'}
elTime.textContent='Memanggil...';
vbox.classList.add('on');
showTx('Menyiapkan mikrofon…',true);
setState('think','');
try{if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}}catch(e){}
wake();
const ok=await ensureMic();
if(!live)return;
if(!ok){elTime.textContent='Gagal terhubung';return}
startTimer();
await wait(250);
if(!live)return;
const hr=new Date().getHours(),waktu=hr>=4&&hr<11?'pagi':hr>=11&&hr<15?'siang':hr>=15&&hr<18?'sore':'malam';
const namaBot=(cfg.bots[cur]&&cfg.bots[cur].name)||'aku';
const sapa=[`Halo! Selamat ${waktu}. Ada yang bisa saya bantu?`,`Halo, selamat ${waktu}! Ini ${namaBot}. Ada yang bisa saya bantu?`,`Selamat ${waktu}! Akhirnya telponnya diangkat juga. Ada yang bisa saya bantu?`][Math.floor(Math.random()*3)];
const mySess=sess;
showTx(sapa,false);
setState('speak','');
await speak(sapa,mySess);
if(!live||mySess!==sess)return;
await wait(350);
if(live){readyTone();await wait(300);if(live)listen()}
};
const end=()=>{
live=false;window.XCALL=false;sess++;stopTimer();
killRec();
try{speechSynthesis.cancel()}catch(e){}
vbox.classList.remove('on');
setState('idle','');
unwake();
};
elOrb.onclick=()=>{
if(state==='listen'){
if(rec){try{rec.stop()}catch(e){}}
}else if(state==='speak'){
sess++;
try{speechSynthesis.cancel()}catch(e){}
listen();
}else if(state==='idle'&&live){
empties=0;svcRetry=0;
(async()=>{if(await ensureMic()&&live){startTimer();listen()}})();
}
};
document.getElementById('xvb').onclick=begin;
document.getElementById('xv-close').onclick=end;
const elSpk=document.getElementById('xv-spk');
const paintSpk=()=>{elSpk.textContent=SPK?'🔊':'🔈';elSpk.setAttribute('aria-label',SPK?'Speaker aktif':'Speaker mati')};
elSpk.onclick=()=>{SPK=!SPK;paintSpk();if(!SPK){try{speechSynthesis.cancel()}catch(e){}}};
paintSpk();
document.addEventListener('visibilitychange',()=>{
if(!live)return;
if(document.hidden){
sess++;killRec();
try{speechSynthesis.cancel()}catch(e){}
setState('idle','Dijeda. Ketuk orb untuk lanjut.');
}else wake();
});
}
const fi=$('#fi');
if(fi){
fi.addEventListener('change',e=>{
const f=e.target.files&&e.target.files[0];
if(f&&f.name.toLowerCase().endsWith('.csv')){
const r=new FileReader();
r.onload=()=>{
try{
const lines=String(r.result).split('\n').map(l=>l.trim()).filter(Boolean);
if(lines.length<3)return;
const headers=lines[0].split(',').map(h=>h.trim().replace(/["']/g,''));
const rows=lines.slice(1,10).map(l=>l.split(',').map(c=>c.trim().replace(/["']/g,'')));
const data=rows.map(r=>[r[0],parseFloat(r[1])||0]).filter(x=>!isNaN(x[1]));
if(data.length<2)return;
const max=Math.max(...data.map(d=>d[1]));
const chart=document.createElement('div');chart.className='xchart';
chart.innerHTML=`<h5>📊 ${esc(f.name)} (Preview)</h5>`+data.map(d=>`
            <div class="xbar-row">
              <div class="xbar-label" title="${esc(d[0])}">${esc(d[0])}</div>
              <div class="xbar-track"><div class="xbar-fill" style="width:${(d[1]/max)*100}%"></div></div>
              <div class="xbar-val">${d[1]}</div>
            </div>`).join('');
const ms=$('#ms');
const div=document.createElement('div');
div.className='bm';
const inner=document.createElement('div');
inner.className='bt';
inner.appendChild(chart);
div.appendChild(inner);
ms.appendChild(div);
ms.scrollTop=ms.scrollHeight;
toast('📊 Grafik otomatis dibuat dari CSV');
}catch(e){}
};
r.readAsText(f);
}
},true);
}
const origFetch2=window.fetch;
window.fetch=async function(input,init){
const res=await origFetch2.apply(this,arguments);
const url=typeof input==='string'?input:(input&&input.url)||'';
if(!url.includes('/chat')||!res.body) return res;
const clone=res.clone();
clone.text().then(text=>{
const lastUser=(window.hist||[]).filter(m=>m.role==='user').pop();
if(!lastUser)return;
const prompt=lastUser.content.toLowerCase();
if(/ekspor|simpan|download|buat file/.test(prompt)){
let fin=null;
text.split('\n').forEach(l=>{if(!l.trim())return;try{const j=JSON.parse(l);if(!j.s&&j.text)fin=j}catch(e){}});
if(!fin||!fin.text)return;
const clean=fin.text.replace(/[*_`#]/g,'').trim();
if(/excel|xlsx|csv/.test(prompt)){
const blob=new Blob(['\ufeff'+clean],{type:'text/csv;charset=utf-8'});
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Data_AI.csv';a.click();
setTimeout(()=>toast('✓ File CSV diunduh'),500);
}
else if(/word|docx|doc/.test(prompt)){
const html=`<html><head><meta charset="utf-8"></head><body><pre style="font-family:sans-serif;white-space:pre-wrap">${esc(clean)}</pre></body></html>`;
const blob=new Blob([html],{type:'application/msword'});
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Dokumen_AI.doc';a.click();
setTimeout(()=>toast('✓ File Word (.doc) diunduh'),500);
}
}
}).catch(()=>{});
return res;
};
})();