(()=>{
'use strict';
try{
let off=false;try{off=localStorage.getItem('xa_off')==='1'||/[?&]noadd=1(&|$)/.test(location.search)}catch(e){}
if(off)return;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const lsGet=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const toast=m=>{let t=document.getElementById('xa-toast');if(!t){t=document.createElement('div');t.id='xa-toast';document.body.appendChild(t)}
t.textContent=m;t.style.opacity='1';clearTimeout(t._t);t._t=setTimeout(()=>{t.style.opacity='0'},2800)};
const isBusy=()=>{try{return !!busy}catch(e){return false}};
const wasStopped=()=>{try{return !!stp}catch(e){return false}};
const getCfg=()=>{try{return cfg}catch(e){return null}};
const fmtD=t=>t?new Date(t).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'}):'tersimpan sebelumnya';
const PK='xbot_pmem',MM='xmem_meta',MI='xmem_init',CAP=50;
const pending=new Set();
let meta=lsGet(MM,{}),lastRaw=null;
const readMem=()=>{try{const a=JSON.parse(localStorage.getItem(PK)||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string'):[]}catch(e){return[]}};
const mk=f=>'f:'+f;
function reconcile(notify){
let raw='';try{raw=localStorage.getItem(PK)||''}catch(e){}
if(raw===lastRaw&&lastRaw!==null)return;
lastRaw=raw;
const arr=readMem();let first=false;
try{first=localStorage.getItem(MI)===null}catch(e){}
let changed=false;const fresh=[];
arr.forEach(f=>{if(!meta[mk(f)]){const man=pending.has(f);
meta[mk(f)]={t:first?0:Date.now(),s:(first||man)?1:0,m:man?1:0};changed=true;pending.delete(f);
if(!first&&!man)fresh.push(f)}});
Object.keys(meta).forEach(k=>{if(!arr.includes(k.slice(2))){delete meta[k];changed=true}});
if(changed)lsSet(MM,meta);
if(first){try{localStorage.setItem(MI,'1')}catch(e){}}
if(notify&&fresh.length)toast('🧠 Memori baru: '+fresh[0].slice(0,60)+(fresh.length>1?' (+'+(fresh.length-1)+')':'')+' — tinjau di Pengaturan › Kelola memori');
refreshBadge();
if(ov&&!ov.hidden&&!editing)renderMem();
}
const theirList=()=>document.getElementById('xmem-list');
function delFact(f){const L=theirList();if(!L)return false;
const li=[...L.querySelectorAll('li')].find(x=>x.firstChild&&x.firstChild.nodeValue===f);if(!li)return false;
const b=li.querySelector('.del');if(!b)return false;b.click();return !readMem().includes(f)}
function addFact(f){const L=theirList();if(!L)return false;
const inp=L.querySelector('#xmem-in'),b=L.querySelector('#xmem-add');if(!inp||!b)return false;
pending.add(f);inp.value=f;b.click();const ok=readMem().includes(f);if(!ok)pending.delete(f);return ok}
const needSettings=()=>toast('Buka lewat Pengaturan dulu');
let ov=null,editing=false,shown=[],query='';
function buildMem(){
ov=document.createElement('div');ov.id='xa-mem';ov.className='xa-ov';ov.hidden=true;
ov.innerHTML=`<div class="xa-in">
   <div class="xa-top"><b>🧠 Kelola Memori</b><button class="xa-btn" data-a="close">Tutup</button></div>
   <div class="xa-note">Fakta yang diingat bot chat utama. Fakta yang dicatat otomatis ditandai <span class="xa-badge">Baru</span> sampai kamu menyimpan atau menolaknya. Menolak = menghapus.</div>
   <div id="xa-cnt"></div>
   <input type="search" id="xa-q" placeholder="Cari memori…" aria-label="Cari memori">
   <div id="xa-list"></div>
   <div class="xa-add"><input type="text" id="xa-new" placeholder="Tambah fakta (mis: Nama saya Budi, suka kopi)"><button class="xa-btn pri" data-a="add">Tambah</button></div>
   <div class="xa-bar"><button class="xa-btn" data-a="ok-all">Simpan semua yang baru</button><button class="xa-btn" data-a="exp">Ekspor</button><button class="xa-btn" data-a="imp">Impor</button><button class="xa-btn dng" data-a="clr">Hapus semua</button></div>
   <input type="file" id="xa-file" accept=".json,application/json" hidden>
  </div>`;
document.body.appendChild(ov);
ov.addEventListener('click',onMemClick);
ov.querySelector('#xa-q').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();renderMem()});
ov.querySelector('#xa-new').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();doAdd()}});
ov.querySelector('#xa-file').addEventListener('change',onImport);
}
function renderMem(){
if(!ov)return;
const arr=readMem();
const nNew=arr.filter(f=>meta[mk(f)]&&!meta[mk(f)].s).length;
ov.querySelector('#xa-cnt').innerHTML=`<div class="xa-note">${arr.length}/${CAP} fakta${nNew?` · ${nNew} baru`:''}</div>`+
(arr.length>=CAP-5?`<div class="xa-warn">Mendekati batas ${CAP}. Kalau penuh, fakta paling lama terhapus otomatis oleh sistem.</div>`:'');
shown=arr.map((f,i)=>({f,i})).filter(x=>!query||x.f.toLowerCase().includes(query)).reverse();
const L=ov.querySelector('#xa-list');
if(!shown.length){L.innerHTML=`<div class="xa-note">${arr.length?'Tidak ada yang cocok.':'Belum ada memori.'}</div>`;return}
L.innerHTML=shown.map((x,j)=>{const m=meta[mk(x.f)]||{t:0,s:1};const isNew=!m.s;
return `<div class="xa-row${isNew?' new':''}" data-j="${j}"><div class="xa-txt">${esc(x.f)}</div>
     <div class="xa-meta">${isNew?'<span class="xa-badge">Baru</span>':''}<span>${m.m?'Manual · ':''}${esc(fmtD(m.t))}</span><span class="sp"></span>
     ${isNew?'<button class="xa-btn sm pri" data-a="keep">Simpan</button><button class="xa-btn sm dng" data-a="rej">Tolak</button>':'<button class="xa-btn sm" data-a="edit">Ubah</button><button class="xa-btn sm dng" data-a="del">Hapus</button>'}
     ${isNew?'<button class="xa-btn sm" data-a="edit">Ubah</button>':''}</div></div>`}).join('')
}
function openMem(){
if(!theirList()){needSettings();return}
if(!ov)buildMem();
lastRaw=null;reconcile(false);editing=false;query='';ov.querySelector('#xa-q').value='';
ov.hidden=false;renderMem();
}
function closeMem(){if(ov)ov.hidden=true;editing=false;refreshBadge()}
function markSeen(f){const m=meta[mk(f)];if(m){m.s=1;lsSet(MM,meta)}}
function doAdd(){
const inp=ov.querySelector('#xa-new'),v=inp.value.trim().replace(/\s+/g,' ');if(!v)return;
if(v.length>300)return toast('Maksimal 300 karakter');
if(readMem().includes(v))return toast('Fakta itu sudah ada');
if(readMem().length>=CAP&&!confirm('Memori sudah penuh ('+CAP+'). Fakta paling lama akan terhapus otomatis. Lanjut?'))return;
if(!addFact(v))return toast('Gagal menambah (buka lewat Pengaturan)');
inp.value='';lastRaw=null;reconcile(false)}
function startEdit(row,f){
editing=true;
row.querySelector('.xa-txt').outerHTML=`<input type="text" class="xa-ed" value="${esc(f)}" maxlength="300">`;
row.querySelector('.xa-meta').innerHTML=`<span class="sp"></span><button class="xa-btn sm pri" data-a="save">Simpan</button><button class="xa-btn sm" data-a="cancel">Batal</button>`;
const i=row.querySelector('.xa-ed');i.focus();i.setSelectionRange(f.length,f.length)}
function saveEdit(row,f){
const nv=row.querySelector('.xa-ed').value.trim().replace(/\s+/g,' ');
if(!nv)return toast('Teks tidak boleh kosong');
if(nv===f){editing=false;renderMem();return}
if(readMem().includes(nv))return toast('Fakta itu sudah ada');
const old=meta[mk(f)]||{t:0,m:0};
if(!delFact(f))return toast('Gagal mengubah (buka lewat Pengaturan)');
if(!addFact(nv)){addFact(f);editing=false;lastRaw=null;reconcile(false);return toast('Gagal menyimpan, dikembalikan')}
meta[mk(nv)]={t:old.t||Date.now(),s:1,m:old.m||0};lsSet(MM,meta);editing=false;lastRaw=null;reconcile(false)}
async function onMemClick(e){
const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
const row=b.closest('.xa-row'),it=row?shown[+row.dataset.j]:null;
if(a==='close')return closeMem();
if(a==='add')return doAdd();
if(a==='keep'&&it){markSeen(it.f);return renderMem()}
if(a==='rej'&&it||a==='del'&&it){
if(a==='del'&&!confirm('Hapus fakta ini?\n\n'+it.f))return;
if(!delFact(it.f))return toast('Gagal menghapus (buka lewat Pengaturan)');
lastRaw=null;reconcile(false);return}
if(a==='edit'&&it)return startEdit(row,it.f);
if(a==='cancel'){editing=false;return renderMem()}
if(a==='save'&&it)return saveEdit(row,it.f);
if(a==='ok-all'){readMem().forEach(markSeen);return renderMem()}
if(a==='exp'){const arr=readMem();
const data=JSON.stringify({app:'EdhyX',tipe:'memori',diekspor:new Date().toISOString(),fakta:arr.map(f=>({teks:f,t:(meta[mk(f)]||{}).t||0}))},null,1);
const u=URL.createObjectURL(new Blob([data],{type:'application/json'})),l=document.createElement('a');
l.href=u;l.download='memori-edhyx.json';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);return}
if(a==='imp')return ov.querySelector('#xa-file').click();
if(a==='clr'){const arr=readMem();if(!arr.length)return;
if(!confirm('Hapus SEMUA '+arr.length+' fakta memori? Tidak bisa dibatalkan. (Ekspor dulu bila perlu.)'))return;
let n=0;for(const f of arr){if(delFact(f))n++}lastRaw=null;reconcile(false);toast(n+' fakta dihapus')}
}
async function onImport(e){
const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
try{
const j=JSON.parse(await f.text());
const list=(Array.isArray(j)?j:(j&&j.fakta)||[]).map(x=>typeof x==='string'?x:(x&&x.teks)||'').map(x=>x.trim().replace(/\s+/g,' ')).filter(x=>x&&x.length<=300);
const cur=new Set(readMem()),add=[...new Set(list)].filter(x=>!cur.has(x));
if(!add.length)return toast('Tidak ada fakta baru di berkas itu');
if(cur.size+add.length>CAP&&!confirm('Total akan melewati '+CAP+' fakta; yang paling lama terhapus otomatis. Lanjut?'))return;
let n=0;for(const x of add){if(addFact(x))n++}lastRaw=null;reconcile(false);toast(n+' fakta diimpor')
}catch(err){toast('Berkas tidak valid')}
}
function refreshBadge(){
const b=document.getElementById('xa-memopen');if(!b)return;
const arr=readMem(),nNew=arr.filter(f=>meta[mk(f)]&&!meta[mk(f)].s).length;
b.textContent='🧠 Kelola memori · '+arr.length+' fakta'+(nNew?' · '+nNew+' baru':'')}
const sm=$('#sm');
if(sm)new MutationObserver(()=>{
if(sm.hidden||sm.querySelector('#xa-memrow'))return;
const d=document.createElement('div');d.id='xa-memrow';
d.innerHTML='<h3>Kelola memori</h3><button type="button" id="xa-memopen"></button>';
sm.appendChild(d);d.querySelector('button').onclick=openMem;refreshBadge()
}).observe(sm,{attributes:true,attributeFilter:['hidden']});
reconcile(false);
setInterval(()=>{if(document.visibilityState==='visible')reconcile(true)},3000);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ov&&!ov.hidden){closeMem()}});
const PLK='xplan_on';
let planOn=false;try{planOn=localStorage.getItem(PLK)==='1'}catch(e){}
const MINLEN=15;
let RUN=null,planAbort=null,INT=false;
const PLAN_SYS='Kamu perencana tugas. Pecah permintaan pengguna menjadi 2 sampai 7 langkah kerja yang berurutan, singkat, konkret, dan bisa dikerjakan satu per satu. Tulis dalam bahasa Indonesia. Balas HANYA berupa JSON array berisi string, tanpa teks lain, tanpa penjelasan. Contoh: ["Cari data terbaru","Bandingkan hasilnya","Tulis ringkasan"].';
function parsePlan(t){
t=String(t||'').replace(/```(?:json)?/gi,'');
const a=t.indexOf('['),b=t.lastIndexOf(']');
if(a>=0&&b>a){try{const j=JSON.parse(t.slice(a,b+1));
if(Array.isArray(j)){const s=j.map(x=>typeof x==='string'?x:(x&&(x.langkah||x.step||x.judul||x.teks))||'').map(x=>String(x).trim()).filter(Boolean);if(s.length)return s.slice(0,10)}}catch(e){}}
const L=t.split('\n').map(l=>l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/,'').trim()).filter(l=>l.length>3);
return L.length>=2?L.slice(0,10):[]}
async function genPlan(text,signal){
const c=getCfg();if(!c)throw new Error('Pengaturan belum siap');
let note='';try{if(img)note+='\n[Pengguna melampirkan sebuah foto]';if(docTxt)note+='\n[Pengguna melampirkan file: '+docTxt.name+']';if(att)note+='\n[Pengguna melampirkan berkas]'}catch(e){}
const body={messages:[{role:'user',content:'Permintaan pengguna:\n'+text+note}],image:null,image_gen:false,system:PLAN_SYS,
now:new Date().toISOString(),tz:Intl.DateTimeFormat().resolvedOptions().timeZone,model:c.model,imgModel:c.img,mode:'off',keys:c.keys};
const r=await fetch(String(c.url).replace(/\/$/,'')+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},signal,body:JSON.stringify(body)});
if(!r.body)throw new Error('Tidak ada respons');
const rd=r.body.getReader(),dc=new TextDecoder();let buf='',fin=null;
const eat=l=>{l=l.trim();if(!l)return;try{const j=JSON.parse(l);if(!j.s)fin=j}catch(e){}};
for(;;){const{done,value}=await rd.read();if(done)break;buf+=dc.decode(value,{stream:true});let i;
while((i=buf.indexOf('\n'))>=0){eat(buf.slice(0,i));buf=buf.slice(i+1)}}
eat(buf);
if(!fin)throw new Error('Respons kosong');
if(fin.error)throw new Error(String(fin.error));
return parsePlan(fin.text)}
let pl=null,planText='';
function buildPlan(){
pl=document.createElement('div');pl.id='xa-plan';pl.hidden=true;
pl.innerHTML='<div class="bk"></div><div class="sh" role="dialog" aria-label="Rencana"><div class="hd"><b>📋 Rencana</b><button class="xa-btn sm" data-a="cancel" aria-label="Tutup">✕</button></div><div class="rq"></div><div class="bd"></div></div>';
document.body.appendChild(pl);
pl.querySelector('.bk').onclick=()=>planCancel();
pl.addEventListener('click',onPlanClick);
pl.addEventListener('input',e=>{if(e.target.tagName==='TEXTAREA')fit(e.target)});
}
const fit=t=>{t.style.height='auto';t.style.height=Math.min(160,t.scrollHeight)+'px'};
function planCancel(){try{planAbort&&planAbort.abort()}catch(e){}planAbort=null;if(pl)pl.hidden=true}
function showLoading(){
pl.querySelector('.bd').innerHTML='<div class="ld"><i></i><span>Menyusun rencana…</span></div><div class="ft"><button class="xa-btn" data-a="cancel">Batal</button></div>'}
function showFail(msg){
pl.querySelector('.bd').innerHTML='<div class="xa-note">'+esc(msg)+'</div><div class="ft"><button class="xa-btn" data-a="retry">Coba lagi</button><button class="xa-btn pri" data-a="plain">Kirim tanpa rencana</button><button class="xa-btn" data-a="cancel">Tutup</button></div>'}
function showSteps(steps){
const bd=pl.querySelector('.bd');
bd.innerHTML='<div class="xa-note">Ubah, urutkan, atau hapus langkah. Setelah disetujui, tiap langkah dijalankan berurutan.</div><div id="xa-steps"></div><button class="xa-btn sm" data-a="addstep">+ Tambah langkah</button><div class="ft"><button class="xa-btn" data-a="regen">Susun ulang</button><button class="xa-btn pri" data-a="go">Mulai eksekusi</button><button class="xa-btn" data-a="cancel">Batal</button></div>';
const box=bd.querySelector('#xa-steps');steps.forEach(s=>box.appendChild(stepEl(s)));renumber()}
function stepEl(s){
const d=document.createElement('div');d.className='st';
d.innerHTML='<span class="n"></span><textarea rows="1" maxlength="400" aria-label="Langkah"></textarea><div class="ct"><button data-a="up" aria-label="Naik">▲</button><button data-a="dn" aria-label="Turun">▼</button><button data-a="rm" aria-label="Hapus">✕</button></div>';
const t=d.querySelector('textarea');t.value=s;setTimeout(()=>fit(t),0);return d}
function renumber(){const rows=[...pl.querySelectorAll('#xa-steps .st')];rows.forEach((r,i)=>{r.querySelector('.n').textContent=i+1});
const g=pl.querySelector('[data-a=go]');if(g)g.textContent='Mulai eksekusi ('+rows.length+')'}
async function openPlan(text){
if(!pl)buildPlan();planText=text;
pl.querySelector('.rq').textContent=text;pl.hidden=false;await makePlan()}
async function makePlan(){
showLoading();planAbort=new AbortController();const ac=planAbort;
const to=setTimeout(()=>{try{ac.abort()}catch(e){}},60000);
try{const steps=await genPlan(planText,ac.signal);
if(ac!==planAbort)return;
if(!steps.length)return showFail('Rencana tidak bisa dibaca dari jawaban model.');
showSteps(steps)
}catch(err){if(ac!==planAbort)return;showFail(err&&err.name==='AbortError'?'Penyusunan rencana terlalu lama.':'Gagal menyusun rencana: '+(err&&err.message||err))}
finally{clearTimeout(to)}}
function onPlanClick(e){
const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,row=b.closest('.st');
if(a==='cancel')return planCancel();
if(a==='retry'||a==='regen')return makePlan();
if(a==='plain'){planCancel();sendPlain(planText);return}
if(a==='addstep'){const box=pl.querySelector('#xa-steps');if(box.children.length>=10)return toast('Maksimal 10 langkah');
const el=stepEl('');box.appendChild(el);renumber();el.querySelector('textarea').focus();return}
if(a==='rm'&&row){const box=row.parentNode;if(box.children.length<=1)return toast('Minimal 1 langkah');row.remove();renumber();return}
if(a==='up'&&row&&row.previousElementSibling){row.parentNode.insertBefore(row,row.previousElementSibling);renumber();return}
if(a==='dn'&&row&&row.nextElementSibling){row.parentNode.insertBefore(row.nextElementSibling,row);renumber();return}
if(a==='go'){const steps=[...pl.querySelectorAll('#xa-steps textarea')].map(t=>t.value.trim().replace(/\s+/g,' ')).filter(Boolean);
if(!steps.length)return toast('Isi minimal satu langkah');
pl.hidden=true;planAbort=null;runPlan(planText,steps)}}
let pg=null;
function buildProg(){
pg=document.createElement('div');pg.id='xa-prog';pg.hidden=true;
pg.innerHTML='<div class="r"><span class="t"></span><button type="button" data-a="stop">■ Hentikan</button></div><div class="pb"><i></i></div>';
document.body.appendChild(pg);
pg.querySelector('button').onclick=()=>{
if(RUN&&RUN.on){RUN.halt=true;if(isBusy()){try{INT=true;window.send()}catch(e){}finally{INT=false}}}
else pg.hidden=true}}
function setProg(txt,pct,btn){if(!pg)buildProg();pg.hidden=false;pg.querySelector('.t').textContent=txt;pg.querySelector('.pb i').style.width=pct+'%';
const b=pg.querySelector('button');b.textContent=btn||'■ Hentikan'}
const errCount=()=>document.querySelectorAll('#ms .bt.err').length;
async function waitIdle(){let n=0;while(isBusy()&&n<200){await sleep(300);n++}}
function stepMsg(text,steps,i){
const N=steps.length,last=i===N-1;
if(i===0)return text+'\n\n📋 Rencana disetujui ('+N+' langkah):\n'+steps.map((s,k)=>(k+1)+'. '+s).join('\n')+'\n\n▶ Kerjakan HANYA Langkah 1/'+N+' sekarang: '+steps[0]+(N===1?'\nSetelah itu beri ringkasan hasil akhir.':'\n(Langkah berikutnya akan kuminta terpisah.)');
return '▶ Langkah '+(i+1)+'/'+N+': '+steps[i]+(last?'\nIni langkah terakhir: setelah selesai beri ringkasan hasil akhir dari seluruh rencana.':'')}
async function runPlan(text,steps){
if(RUN&&RUN.on)return toast('Rencana lain masih berjalan');
if(typeof window.send!=='function')return toast('Chat belum siap');
RUN={on:true,halt:false};const N=steps.length;let doneN=0,reason='';
const tx=$('#tx');
try{
for(let i=0;i<N;i++){
if(RUN.halt){reason='halt';break}
await waitIdle();
if(isBusy()){reason='busy';break}
setProg('Langkah '+(i+1)+'/'+N+': '+steps[i],Math.round(i/N*100));
tx.value=stepMsg(text,steps,i);
const eb=errCount();
INT=true;try{await window.send()}finally{INT=false}
if(RUN.halt||wasStopped()){reason='halt';break}
if(errCount()>eb){reason='err';break}
doneN=i+1}
}catch(err){reason='err'}
const lastI=doneN;RUN.on=false;
if(!reason){setProg('✅ Rencana selesai ('+N+' langkah)',100,'Tutup');setTimeout(()=>{if(pg&&!RUN.on&&pg.querySelector('.t').textContent.startsWith('✅'))pg.hidden=true},6000)}
else if(reason==='halt')setProg('⏹ Dihentikan setelah '+lastI+'/'+N+' langkah',Math.round(lastI/N*100),'Tutup');
else if(reason==='busy')setProg('⚠️ Chat sedang sibuk, rencana berhenti di langkah '+(lastI+1)+'/'+N,Math.round(lastI/N*100),'Tutup');
else setProg('⚠️ Langkah '+(lastI+1)+'/'+N+' gagal, rencana dihentikan',Math.round(lastI/N*100),'Tutup')}
async function sendPlain(text){
const tx=$('#tx');if(tx)tx.value=text;
try{INT=true;await window.send()}finally{INT=false}}
document.addEventListener('click',e=>{
const sd=e.target&&e.target.closest&&e.target.closest('#sd');if(!sd||INT)return;
if(RUN&&RUN.on){
if(isBusy()){RUN.halt=true;return}
e.stopImmediatePropagation();e.preventDefault();toast('Rencana sedang berjalan — tekan Hentikan dulu');return}
if(!planOn||isBusy())return;
const tx=$('#tx'),t=tx?tx.value.trim():'';
if(t.length<MINLEN||t.charAt(0)==='/')return;
if(typeof window.send!=='function')return;
e.stopImmediatePropagation();e.preventDefault();
try{if(typeof askPerm==='function')askPerm()}catch(err){}
openPlan(t)},true);
const pm=$('#pm');
if(pm&&!document.getElementById('xpl_t')){
const b=document.createElement('button');b.id='xpl_t';b.type='button';
b.innerHTML='<span>Rencana dulu</span><i class="dt" hidden></i>';
pm.appendChild(b);
const sync=()=>{b.querySelector('.dt').hidden=!planOn};sync();
b.onclick=()=>{planOn=!planOn;try{localStorage.setItem(PLK,planOn?'1':'0')}catch(e){}sync();pm.hidden=true;
toast(planOn?'Rencana dulu AKTIF: pesan panjang disusun jadi langkah sebelum dikerjakan':'Rencana dulu mati')}}
window.XADD={memori:()=>readMem().length,rencana:()=>planOn,matikan:()=>{try{localStorage.setItem('xa_off','1')}catch(e){}location.reload()}};
}catch(err){try{console.warn('Tambahan 9 tidak aktif:',err)}catch(_){}}
})();