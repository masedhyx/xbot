(()=>{
'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=m=>{let t=document.getElementById('xtoast9');if(!t){t=document.createElement('div');t.id='xtoast9';t.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#1c1c1e;color:#fff;padding:10px 18px;border-radius:14px;font-size:13px;z-index:99;box-shadow:0 8px 30px #000a;opacity:0;transition:opacity .2s;pointer-events:none;max-width:80vw;text-align:center';document.body.appendChild(t)}
t.textContent=m;t.style.opacity='1';clearTimeout(t._t);t._t=setTimeout(()=>t.style.opacity='0',2500)};
let AGENT_ON=false;
try{AGENT_ON=localStorage.getItem('xbot_agent9')==='1'}catch(e){}
const AGENT_SYS='\n\n[MODE AGEN AKTIF]\nKamu bekerja sebagai agen riset otonom untuk permintaan ini. Cara kerja: (1) pahami tujuan pengguna; kalau benar-benar ambigu ajukan SATU pertanyaan singkat, kalau tidak langsung kerjakan; (2) rencanakan langkah, lalu cari di web dengan beberapa kata kunci berbeda dan baca halaman sumbernya, bukan hanya cuplikan; (3) cocokkan fakta penting dengan minimal 2 sumber independen, utamakan sumber resmi/primer dan yang terbaru (nilai kebaruan dengan tanggal di info perangkat); bila sumber berbeda pendapat, sebutkan perbedaannya; (4) jangan mengarang: tandai dengan jelas apa yang belum terverifikasi. Format hasil: **Ringkasan** (2-3 kalimat jawaban inti), **Temuan** (poin-poin, tiap klaim penting disertai sumbernya), **Yang belum pasti** (hanya jika ada), **Sumber** (judul + URL). Untuk pertanyaan sederhana atau obrolan ringan, jawab singkat tanpa format laporan.';
const isMainChat=b=>!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]');
const origFetch9=window.fetch;
const AGD={cepat:['Cepat',1],std:['Seimbang',2],dalam:['Mendalam',4]};
let AG_D='std';try{const v=localStorage.getItem('xbot_agent_d');if(AGD[v])AG_D=v}catch(e){}
const AGDP={cepat:'\n[KEDALAMAN: CEPAT] 1-2 pencarian saja, baca 1 sumber, jawaban ringkas.',std:'\n[KEDALAMAN: SEIMBANG] 3-4 pencarian dengan kata kunci berbeda, baca minimal 2 halaman sumber.',dalam:'\n[KEDALAMAN: MENDALAM] Minimal 5 pencarian dari sudut berbeda, baca minimal 4 halaman sumber, bandingkan klaim antarsumber, tulis laporan terstruktur dan lengkap.'};
const AGTOOL='\n[ALAT UNTUK AGEN] Pakai alat yang tersedia: search dan read (baca halaman, bukan hanya cuplikan), code (hitungan atau olah data), dokumen (bila diminta Word/PDF), file (hanya untuk lampiran data seperti csv/xlsx; laporan utama disimpan otomatis oleh aplikasi, jangan buat berkas laporan sendiri), antrean_tambah (bila tugas terlalu besar untuk satu sesi: pecah 2-12 langkah untuk Ruang Bot). Tulis URL hanya yang benar-benar muncul di hasil alat; jangan mengarang tautan.';
const MK='xbot_agent_mem',RK='xbot_agent_rpt';
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){try{localStorage.setItem(k,JSON.stringify(v.slice(-Math.ceil(v.length/2))))}catch(e2){}}};
const agMem=()=>{let s='';try{const M=ld(MK,[]).slice(-4),H=(typeof hist!=='undefined'&&Array.isArray(hist))?hist.slice(0,-12):[];
if(M.length)s+='\n[Memori tugas agen: riset sebelumnya]\n'+M.map(m=>'- '+m.t+' ('+m.d+'): '+m.r).join('\n');
if(H.length)s+='\n[Konteks obrolan lebih awal, diringkas]\n'+H.map(m=>(m.role==='user'?'P: ':'A: ')+String(m.content||'').replace(/\s+/g,' ').slice(0,m.role==='user'?240:200)).join('\n').slice(-3200);
if(s)s+='\nPakai hanya bila relevan dengan tugas sekarang.'}catch(e){}return s};
const rdFin=async r=>{let f=null;const t=await r.text();for(const l of t.split('\n')){if(!l.trim())continue;try{const j=JSON.parse(l);if(!j.s)f=j}catch(e){}}return f};
const urlsOf=t=>[...new Set((String(t||'').match(/https?:\/\/[^\s)\]>"'<]+/g)||[]).map(u=>u.replace(/[.,;:!?]+$/,'')))];
const nu=u=>String(u).toLowerCase().replace(/^https?:\/\/(www\.)?/,'').replace(/[#?].*$/,'').replace(/\/$/,'');
const hostOf=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return String(u).slice(0,40)}};
const stx=(n,a)=>{a=a||{};return n==='search'?['search','Mencari: '+String(a.q||'').slice(0,60)]:n==='read'?['read','Membaca: '+hostOf(a.url)]:n==='code'?['analyze','Menghitung dengan kode']:n==='file'?['write','Menyimpan berkas: '+String(a.nama||a.name||'').slice(0,40)]:n==='dokumen'?['write','Membuat dokumen '+String(a.nama||'').slice(0,40)]:n==='antrean_tambah'?['think','Membuat tugas di Ruang Bot: '+String(a.judul||'').slice(0,40)]:n==='terminal'?['analyze','Sedang menjalankan perintah: '+String(a.cmd||'').replace(/\s+/g,' ').trim().slice(0,50)]:['analyze','Memakai alat: '+n]};
let RUN=null,hooked=0;
const hook=()=>{if(hooked||!window.XT||typeof window.XT.run!=='function')return;hooked=1;const p=window.XT.run;
window.XT.run=async function(n,a){const R=RUN;if(!R)return p.apply(this,arguments);const [st,tx]=stx(n,a),li=R.step(tx,st);
try{const res=await p.apply(this,arguments);R.done(li,1);
if(n==='search'&&res&&res.hasil)urlsOf(res.hasil).forEach(u=>R.seen.add(nu(u)));
if(n==='read'&&a&&a.url){R.seen.add(nu(a.url));R.readU.add(a.url)}
return res}catch(e){R.done(li,0);throw e}}};
const agCss=document.createElement('style');
agCss.textContent='.agp,.agp *{font-size:16px;font-style:italic;font-weight:400;text-transform:lowercase}.agp{margin:14px 0;padding:0;background:none;color:#d0d0d0}.agp summary{cursor:pointer}.agp ol{margin:8px 0 0;padding:0;list-style:none}.agp li{padding:3px 0;color:#8a8a8a}.agp li:before{content:"◌ "}.agp li.ok{color:#d0d0d0}.agp li.ok:before{content:"✓ ";color:#30d158}.agp li.er:before{content:"✕ ";color:#ff453a}#agd[hidden]{display:none}#agd .agr{display:flex;gap:6px;padding:2px 10px 6px}#pm #agd button{width:auto;flex:1;padding:8px 4px;font-size:14px;justify-content:center;border-radius:12px;background:#2c2c2e}#pm #agd button.on{background:#12282e;box-shadow:inset 0 0 0 1px rgba(23,195,230,.55)}#pm #agd #m_r{width:100%;flex:none;justify-content:flex-start;background:none;color:#17c3e6;padding:6px 16px;font-size:14px}.agm{position:fixed;inset:0;z-index:98;background:#000a;display:flex;align-items:flex-end;justify-content:center}.agb{width:100%;max-width:560px;max-height:75vh;overflow:auto;background:#1c1c1e;border-radius:20px 20px 0 0;padding:16px;color:#f2f2f2}.agt{display:flex;justify-content:space-between;margin-bottom:10px}.agi{display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid #2c2c2e}.agi div{flex:1;min-width:0}.agi b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px}.agi span{font-size:12px;color:#8e8e93}.agb button{padding:6px 10px;border-radius:10px;background:#2c2c2e;font-size:13px;color:#f2f2f2}';
document.head.appendChild(agCss);
function agReports(){
let m=document.getElementById('agm');if(m)m.remove();
const L=ld(RK,[]);m=document.createElement('div');m.id='agm';m.className='agm';
m.innerHTML='<div class="agb"><div class="agt"><b>Laporan agen</b><button data-x="1">Tutup</button></div>'+(L.length?L.map((r,i)=>'<div class="agi"><div><b>'+esc(r.t)+'</b><span>'+esc(r.d)+'</span></div><button data-u="'+i+'">Unduh</button><button data-c="'+i+'">Salin</button><button data-r="'+i+'">Hapus</button></div>').reverse().join(''):'<p style="color:#8e8e93">Belum ada laporan tersimpan.</p>')+'</div>';
m.onclick=async e=>{const t=e.target;if(t===m||t.dataset.x){m.remove();return}
const k=t.dataset.u!=null?'u':t.dataset.c!=null?'c':t.dataset.r!=null?'r':'';if(!k)return;
const i=+t.dataset[k],A=ld(RK,[]),r=A[i];if(!r)return;
if(k==='u'){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([r.md],{type:'text/markdown;charset=utf-8'}));a.href=u;a.download='laporan-agen-'+(r.id||i)+'.md';document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},5000)}
if(k==='c')toast(await cpy(r.md)?'Laporan disalin':'Gagal menyalin');
if(k==='r'){A.splice(i,1);sv(RK,A);agReports()}};
document.body.appendChild(m)}
const agRun=(input,init,b0)=>{
const enc=new TextEncoder();let ctl;const stream=new ReadableStream({start(c){ctl=c}});
const emit=o=>{try{ctl.enqueue(enc.encode(JSON.stringify(o)+'\n'))}catch(e){}};
const sig=init.signal,stopped=()=>!!(sig&&sig.aborted),[dl,N]=AGD[AG_D];
const card=add('<div class="agp"><details open><summary>agen bekerja...</summary><ol></ol></details></div>'),ol=card.querySelector('ol'),sm=card.querySelector('summary'),dt=card.querySelector('details'),stEl=(a=>a[a.length-1])(document.querySelectorAll('#ms .stt')),sp=stEl&&stEl.querySelector('span');
card.style.display='none';
const R={seen:new Set(),readU:new Set(),steps:[],
step(t,st){const li=document.createElement('li');li.textContent=String(t).toLowerCase();ol.appendChild(li);R.steps.push(t);if(sp&&sp.isConnected)sp.textContent=String(t).toLowerCase()+'...';try{sb()}catch(e){}return li},
done(li,ok){if(li)li.className=ok?'ok':'er'}};
const goal=(()=>{const m=b0.messages||[];for(let i=m.length-1;i>=0;i--)if(m[i].role==='user')return typeof m[i].content==='string'?m[i].content:'';return''})();
const sys0=b0.system+AGENT_SYS+AGTOOL+AGDP[AG_D]+agMem();
const call=async(msgs,sys,mode)=>{const r=await origFetch9.call(window,input,{...init,body:JSON.stringify({...b0,messages:msgs,system:sys,mode})});return rdFin(r)};
(async()=>{
let fin=null,used=0;const srcs=[];RUN=R;hook();
try{
let msgs=b0.messages;
for(let round=1;round<=N&&!stopped();round++){
used=round;
const rl=R.step(round===1?'Meriset dan menyusun jawaban':'Menutup kekurangan jawaban','think');
const f=await call(msgs,sys0,'on');R.done(rl,!!(f&&f.text&&!f.error));
if(!f||f.error||!f.text){if(!fin)fin=f||{error:'Balasan kosong dari server'};break}
fin=f;(f.sources||[]).forEach(x=>{if(x&&x.url&&!srcs.some(y=>y.url===x.url)){R.seen.add(nu(x.url));srcs.push(x)}});
if(round>=N||stopped())break;
const el=R.step('Mengevaluasi kecukupan jawaban','analyze');
let ev=null;try{ev=await call([{role:'user',content:'Tujuan pengguna: '+goal.slice(0,800)+'\n\nDraf jawaban:\n'+fin.text.slice(0,6000)+'\n\nNilai draf: apakah menjawab tujuan dengan lengkap, akurat, dan ada sumber? Balas HANYA JSON satu baris: {"cukup":true,"kurang":["..."],"cari":["kata kunci"]} (maks 3 kata kunci pencarian). Jangan panggil alat.'}],'Kamu pemeriksa kualitas riset yang ketat dan jujur. Balas hanya JSON.','off')}catch(e){}
let j=null;try{const m=ev&&ev.text&&ev.text.match(/\{[\s\S]*\}/);j=m&&JSON.parse(m[0])}catch(e){}
R.done(el,1);
if(!j||j.cukup||!Array.isArray(j.cari)||!j.cari.length){R.done(R.step('Jawaban dinilai cukup'),1);break}
msgs=[...b0.messages,{role:'assistant',content:fin.text},{role:'user',content:'Pemeriksa menemukan kekurangan: '+(Array.isArray(j.kurang)?j.kurang.join('; '):'')+'. Lakukan pencarian tambahan untuk: '+j.cari.slice(0,3).join(' | ')+'. Baca halaman sumbernya, lalu tulis ulang jawaban final lengkap yang menggabungkan temuan lama dan baru.'}];
}
}catch(e){if(!fin)fin=(e&&e.name==='AbortError')||stopped()?{text:'(dihentikan)'}:{error:'Agen gagal: '+((e&&e.message)||e)}}
RUN=null;
if(!fin)fin={text:'(dihentikan)'};
if(fin.text&&!fin.error&&fin.text!=='(dihentikan)'){
try{
const us=urlsOf(fin.text),bad=[],cl=R.step('Memeriksa sumber','analyze');let t=fin.text;
for(const u of us){const k=nu(u);let ok=R.seen.has(k);if(!ok)for(const s of R.seen)if(s.startsWith(k)||k.startsWith(s)){ok=true;break}if(!ok)bad.push(u)}
bad.forEach(u=>{t=t.split(u).join('[tautan tidak terverifikasi]')});
if(bad.length)t+='\n\n_Pemeriksaan sumber: '+bad.length+' tautan dihapus karena tidak ditemukan di hasil pencarian._';
else if(us.length)t+='\n\n_Pemeriksaan sumber: '+us.length+' tautan cocok dengan hasil pencarian._';
fin.text=t;R.done(cl,1);
const all=[...srcs];[...R.readU].slice(0,6).forEach(u=>{if(!all.some(y=>nu(y.url)===nu(u)))all.push({url:u,title:''})});
if(all.length)fin.sources=all;
if(t.length>700){
const d=new Date(),judul=(goal.replace(/\s+/g,' ').trim().slice(0,70))||'Laporan agen',id=d.toISOString().slice(0,16).replace(/[-:]/g,'').replace('T','-'),tg=d.toLocaleString('id-ID');
const md='# '+judul+'\n\n_'+tg+' · Mode Agen · '+dl+'_\n\n'+t+'\n\n## Proses\n'+R.steps.map(x=>'- '+x).join('\n')+(fin.sources&&fin.sources.length?'\n\n## Sumber\n'+fin.sources.map(x=>'- '+x.url).join('\n'):'');
const sl=R.step('Menyimpan laporan','write');
try{if(window.XF&&XF.q.length<5&&window.XT&&XT.run)await XT.run('file',{nama:'laporan-agen-'+id+'.md',isi:md})}catch(e){}
sv(RK,[...ld(RK,[]),{id,t:judul,d:tg,md:md.slice(0,60000)}].slice(-15));
sv(MK,[...ld(MK,[]),{t:judul,d:tg,r:t.replace(/\s+/g,' ').slice(0,280)}].slice(-6));
R.done(sl,1)}
}catch(e){}
}
sm.textContent=fin.error?'agen berhenti karena error':'proses agen · '+R.steps.length+' langkah · '+used+' putaran · '+R.seen.size+' sumber dicek';
dt.open=false;card.style.display=fin.error?'':'none';if(stEl)stEl.style.display='none';emit(fin);try{ctl.close()}catch(e){}
})();
return new Response(stream,{status:200,headers:{'Content-Type':'application/x-ndjson'}})};
window.fetch=async function(input,init){
const url=typeof input==='string'?input:(input&&input.url)||'';
if(AGENT_ON&&url.includes('/chat')&&init&&init.body){
let b=null;try{b=JSON.parse(init.body)}catch(e){}
if(b&&isMainChat(b)){
try{return await agRun(input,init,b)}catch(e){try{b.system=(b.system||'')+AGENT_SYS;b.mode='on';init={...init,body:JSON.stringify(b)}}catch(x){}}
}
}
return origFetch9.call(this,input,init);
};
function initMenu(){
const pm=$('#pm'),ma=$('#m_a'),mv=$('#m_v');
if(!pm)return;
const dot=ma&&ma.querySelector('.dt'),ag=$('#agd');
const tx=$('#tx'),ph0=tx?tx.placeholder:'';
let webPrev=null;
const webSet=on=>{try{webOn=on;const d=$('#m_w .dt');if(d)d.hidden=!on}catch(e){}};
const sync=()=>{if(dot)dot.hidden=!AGENT_ON;
try{if(AGENT_ON){if(webPrev===null)webPrev=!!webOn;webSet(true)}else if(webPrev!==null){webSet(webPrev);webPrev=null}}catch(e){}
if(ag){ag.hidden=!AGENT_ON;ag.querySelectorAll('[data-d]').forEach(x=>x.classList.toggle('on',x.dataset.d===AG_D));const r=$('#m_r');if(r)r.textContent='Laporan tersimpan ('+ld(RK,[]).length+')'}
try{if(tx)tx.placeholder=AGENT_ON?'Beri tugas ke agen ('+AGD[AG_D][0]+')...':ph0}catch(e){}};
sync();
if(ma)ma.onclick=()=>{AGENT_ON=!AGENT_ON;if(!AGENT_ON)pm.hidden=true;sync();try{localStorage.setItem('xbot_agent9',AGENT_ON?'1':'0')}catch(e){}toast(AGENT_ON?'Mode Agen AKTIF · '+AGD[AG_D][0]:'Mode Agen mati')};
if(ag)ag.onclick=e=>{const d=e.target.closest('[data-d]');
if(d){AG_D=d.dataset.d;try{localStorage.setItem('xbot_agent_d',AG_D)}catch(x){}sync();pm.hidden=true;toast('Kedalaman agen: '+AGD[AG_D][0])}
else if(e.target.closest('#m_r')){pm.hidden=true;agReports()}};
const mw=$('#m_w');if(mw)mw.addEventListener('click',()=>{if(AGENT_ON){webSet(true);toast('Web tetap aktif selama Mode Agen aktif')}});
if(mv)mv.onclick=()=>{pm.hidden=true;const b=document.getElementById('xvb');if(b)b.click();else toast('Mikrofon tidak didukung di browser ini')};
}
function getMsgs(){
const out=[];
document.querySelectorAll('#ms .um, #ms .bm').forEach(el=>{
if(el.classList.contains('um')){out.push({role:'user',text:el.textContent.trim()})}
else{const bt=el.querySelector('.bt');if(!bt)return;const c=bt.cloneNode(true);c.querySelectorAll('.ac,.src,.sc,.mp,.xcod,.tbc,.dg,.gxr,.lsr').forEach(x=>x.remove());const t=c.textContent.trim();if(t)out.push({role:'bot',text:t})}
});
return out;
}
function expMD(){const msgs=getMsgs();if(!msgs.length)return toast('Chat kosong');let md='# Ekspor XBOT\n\n'+new Date().toLocaleString('id-ID')+'\n\n';msgs.forEach(m=>{md+=(m.role==='user'?'### 🧑 Pengguna\n\n':'### 🤖 Bot\n\n')+m.text+'\n\n---\n\n'});const b=new Blob([md],{type:'text/markdown;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='chat_xbot_'+Date.now()+'.md';a.click();toast('✓ .md diunduh')}
function expPDF(){const msgs=getMsgs();if(!msgs.length)return toast('Chat kosong');let ar=document.getElementById('xprint-area');if(!ar){ar=document.createElement('div');ar.id='xprint-area';document.body.appendChild(ar)}ar.innerHTML='<h2>XBOT — Ekspor</h2><p style="font-size:12px;color:#666">'+new Date().toLocaleString('id-ID')+'</p>';msgs.forEach(m=>{const d=document.createElement('div');d.className='pm';d.innerHTML='<b>'+(m.role==='user'?'🧑 Pengguna':'🤖 Bot')+'</b><div>'+esc(m.text).replace(/\n/g,'<br>')+'</div>';ar.appendChild(d)});window.print();setTimeout(()=>{ar.innerHTML=''},1000)}
async function shareImg(){const last=document.querySelector('#ms .bm:last-child .bt');if(!last)return toast('Belum ada jawaban');toast('Menyiapkan gambar...');try{if(!window.html2canvas){await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';s.onload=ok;s.onerror=()=>no(new Error('gagal'));document.head.appendChild(s)})}const w=document.createElement('div');w.style.cssText='position:fixed;left:-9999px;top:0;width:600px;background:#000;padding:20px;color:#fff;font:15px/1.5 sans-serif;border-radius:16px';const c=last.cloneNode(true);c.style.maxWidth='560px';w.appendChild(c);document.body.appendChild(w);const cv=await window.html2canvas(w,{backgroundColor:'#000',scale:2,useCORS:true});w.remove();cv.toBlob(async b=>{if(!b)return toast('Gagal');const f=new File([b],'x.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='x.png';a.click();toast('✓ Diunduh')},'image/png',0.95)}catch(e){toast('Gagal: '+(e.message||e))}}
function injectExp(){
const rh=document.getElementById('rs').querySelector('.rh');
if(!rh || rh.querySelector('.xexp')) return;
const b=document.createElement('span');
b.className='xexp';
b.innerHTML='<button id="xe-md" aria-label="Ekspor .md" title="Ekspor .md">📂</button><button id="xe-pdf" aria-label="Ekspor PDF" title="Ekspor PDF">🖨️</button><button id="xe-img" aria-label="Ekspor gambar" title="Ekspor gambar">📀</button>';
rh.appendChild(b);
const mdBtn = document.getElementById('xe-md');
const pdfBtn = document.getElementById('xe-pdf');
const imgBtn = document.getElementById('xe-img');
if(mdBtn) mdBtn.onclick = expMD;
if(pdfBtn) pdfBtn.onclick = expPDF;
if(imgBtn) imgBtn.onclick = shareImg;
}
function init(){
initMenu();
const rs=$('#rs');if(rs)new MutationObserver(()=>{if(!rs.hidden)injectExp()}).observe(rs,{attributes:true,attributeFilter:['hidden']});
setTimeout(()=>{if(rs&&!rs.hidden)injectExp()},2000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else setTimeout(init,600);
})();