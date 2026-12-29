(()=>{try{
if(window.XSELF)return;
const $=id=>document.getElementById(id);
const now=()=>Date.now();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const RE=document.documentElement;
const islandOn=()=>!RE.classList.contains('xdi-off');
const red=s=>String(s==null?'':s).replace(/(key|token|secret|authorization|bearer|apikey|api_key)(["'=:\s]+)[^\s"'&,;]+/gi,'$1$2***').replace(/[A-Za-z0-9_\-]{28,}/g,'***').slice(0,300);
const hhmm=t=>{const d=new Date(t),p=n=>(n<10?'0':'')+n;return p(d.getHours())+':'+p(d.getMinutes())};
const E=window.__xEarly||{t0:now(),err:[],con:[]};
const H={stage:null,cur:null,pend:null,tm:0,sup:0,shownIc:'',needRestore:false};
const pillUpd=()=>{try{window.__xstUpd&&window.__xstUpd()}catch(e){}};
const KIND={warn:'warn',ok:'check',info:'note'};
const kindOf=t=>/gagal|ditolak|dibatalkan|masalah|error|eror|rusak|dimatikan|bermasalah|penuh|butuh|tidak bisa|tidak dapat|tidak didukung|belum|izin|salah/i.test(t)?'warn':/lolos|diterapkan|disalin|dihapus|selesai|normal|menyala|dinyalakan|berhasil|sehat|aktif|tersimpan|diunduh|siap|✓/i.test(t)?'ok':'info';
function show(it){H.cur={t:it.t,i:it.i,at:now(),until:now()+it.ms};H.pend=null;clearTimeout(H.tm);H.tm=setTimeout(promote,it.ms+40);pillUpd()}
function promote(){const n=now();if(H.pend){const p=H.pend;H.pend=null;show(p)}else{if(H.cur&&n>=H.cur.until)H.cur=null;pillUpd()}}
function note(t,kind,ms){
t=String(t==null?'':t).replace(/\s+/g,' ').trim();if(!t)return;
if(!islandOn()){try{if(typeof window.toast==='function')window.toast(t)}catch(e){}return}
const it={t:t.slice(0,90),i:KIND[kind||kindOf(t)]||'note',ms:ms||Math.max(2600,Math.min(6500,1800+t.length*50))};
const n=now();
if(H.cur&&H.cur.t===it.t&&n<H.cur.until)return;
if(H.pend&&H.pend.t===it.t)return;
if(!H.cur||n>=H.cur.until)show(it);
else if(n-H.cur.at>=1500)show(it);
else{H.pend=it;clearTimeout(H.tm);H.tm=setTimeout(promote,Math.max(50,H.cur.at+1500-n))}
}
function stage(t,ic){H.stage={t,ic,until:0};pillUpd();syncIcon()}
function endStage(){H.stage=null;pillUpd()}
function holdFinal(t,ic,ms){H.stage={t,ic,until:now()+ms};setTimeout(()=>{pillUpd();syncIcon()},ms+60);pillUpd();syncIcon()}
const prevX=window.__xstExtra;
const PDS_NOTE=/^(Selesai dicek\.|Ada masalah: )/;
window.__xstExtra=()=>{
H.shownIc='';
try{
if(islandOn()){
const n=now();
if(H.stage){if(!H.stage.until||n<H.stage.until){H.shownIc=H.stage.ic;return{t:H.stage.t,i:'wait'}}H.stage=null}
if(H.cur){if(n<H.cur.until)return{t:H.cur.t,i:H.cur.i};H.cur=null}
}
}catch(e){}
let x=null;try{x=prevX?prevX():null}catch(e){}
if(x&&x.i==='wait')H.needRestore=true;
if(x&&H.sup>now()&&PDS_NOTE.test(String(x.t||'')))return null;
return x;
};
const SVG=(c,p)=>'<svg class="xs-ic xs-'+c+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const ICONS={
scan:SVG('scan','<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path class="ln" d="M7.5 12h9"/>'),
observe:SVG('observe','<path class="pl" d="M3 12h4l2.2-6 4 12 2.3-6H21"/>'),
report:SVG('report','<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9.5 4V3h5v1M9 10h6M9 14h6M9 18h3"/>'),
ok:SVG('ok','<path d="M12 3l8 3v6c0 4.4-3.2 7.8-8 9-4.8-1.2-8-4.6-8-9V6z"/><path d="M8.5 12.2l2.5 2.5 4.5-5"/>'),
bad:SVG('bad','<path d="M12 3l8 3v6c0 4.4-3.2 7.8-8 9-4.8-1.2-8-4.6-8-9V6z"/><path d="M12 8v5M12 16.2h.01"/>'),
fix:SVG('fix','<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1a6 6 0 0 1-8.26 7.06l-7.91 7.91a1 1 0 0 1-3-3l7.91-7.91A6 6 0 0 1 14.7 2.4z"/>')
};
let xiOrig=null;
function syncIcon(){
try{
const xi=document.querySelector('#xst .xst-i');if(!xi)return;
const has=xi.querySelector('svg.xs-ic'),want=H.shownIc;
if(want){
if(!has){xiOrig=xi.innerHTML;xi.innerHTML=ICONS[want]}
else if(!has.classList.contains('xs-'+want))xi.innerHTML=ICONS[want];
}else if(has&&H.needRestore&&xiOrig!==null){xi.innerHTML=xiOrig;H.needRestore=false}
}catch(e){}
}
try{
const u0=window.__xstUpd;
if(typeof u0==='function')window.__xstUpd=function(){const r=u0.apply(this,arguments);syncIcon();try{requestAnimationFrame(syncIcon)}catch(e){}return r};
const xi0=document.querySelector('#xst .xst-i');
if(xi0)new MutationObserver(syncIcon).observe(xi0,{childList:true});
}catch(e){}
let probing=false;
const TID=/toast|^mct$|^xx9t$|^xfo$/i;
const SKIP_ID=/^xrtoast$/;
const tracked=new WeakSet();
function fwd(el){if(probing||!islandOn())return;const t=(el.textContent||'').trim();if(t)note(t)}
function track(el){if(tracked.has(el))return;tracked.add(el);try{new MutationObserver(()=>fwd(el)).observe(el,{childList:true,characterData:true,subtree:true})}catch(e){}}
const looksToast=n=>n.tagName==='DIV'&&!n.id&&n.children.length===0&&/position:\s*fixed/i.test(n.getAttribute('style')||'')&&(n.textContent||'').length>0&&(n.textContent||'').length<=200;
let apLast='';
function trackAgent(el){
if(tracked.has(el))return;tracked.add(el);
const f=()=>{try{if(el.hidden||!islandOn())return;const s=el.querySelector('.t'),t=((s&&s.textContent)||'').trim();if(t&&t!==apLast){apLast=t;note(t,'info',4200)}}catch(e){}};
try{new MutationObserver(f).observe(el,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden']})}catch(e){}
f();
}
function onAdd(n){
if(!n||n.nodeType!==1||probing)return;
if(n.id==='xa-prog'){trackAgent(n);return}
if(SKIP_ID.test(n.id||''))return;
if(TID.test(n.id||'')){track(n);fwd(n);return}
if(looksToast(n)){if(islandOn())n.style.setProperty('display','none','important');track(n);fwd(n)}
}
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(onAdd)}).observe(document.body,{childList:true});
document.querySelectorAll('[id]').forEach(el=>{if(el.id==='xa-prog')trackAgent(el);else if(!SKIP_ID.test(el.id)&&TID.test(el.id))track(el)});
try{
const t0=window.toast;
if(typeof t0==='function'){const w=function(t){if(islandOn()){note(t);return}return t0.apply(this,arguments)};w.__xs=1;window.toast=w}
}catch(e){}
try{
const a0=window.alert.bind(window);
window.alert=function(m){if(islandOn()){note(m);return}return a0(m)};
}catch(e){}
const el=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
const scrollEnd=ms=>{try{if(typeof sb==='function')sb()}catch(e){}try{ms.scrollTop=ms.scrollHeight}catch(e){}};
function chatUser(text){const ms=$('ms');if(!ms)return;const w=$('wl');if(w)w.remove();ms.appendChild(el('div',text,'um'));scrollEnd(ms)}
function chatBot(fn){const ms=$('ms');if(!ms)return;const w=$('wl');if(w)w.remove();const d=el('div',null,'bm'),bt=el('div',null,'bt xs-rep');d.appendChild(bt);fn(bt);ms.appendChild(d);scrollEnd(ms);return d}
const S={busy:null,last:null,ack:0};
const row=(id,grp,n,s,m,x)=>Object.assign({id,grp,n,s,m},x||{});
const IGN=/ResizeObserver|AbortError|play\(\) request|The user aborted|signal is aborted/i;
const blockName=(sc,i)=>{
try{
let p=sc.previousSibling,k=0;
while(p&&k<8){
if(p.nodeType===8){const t=String(p.nodeValue||'').replace(/=+/g,' ').replace(/\s+/g,' ').trim();if(t)return t.slice(0,70)}
p=p.previousSibling;k++;
}
}catch(e){}
return sc.id?('skrip #'+sc.id):('skrip ke-'+(i+1));
};
const hasKey=()=>{try{const k=(typeof cfg!=='undefined'&&cfg&&cfg.keys)||{};return Object.keys(k).some(x=>String(k[x]||'').trim())||!!(typeof cfg!=='undefined'&&cfg&&String(cfg.orKey||'').trim())}catch(e){return false}};
const hasGemini=()=>{try{return !!String((typeof cfg!=='undefined'&&cfg&&cfg.keys&&cfg.keys.gemini)||'').trim()}catch(e){return false}};
const PROBES=[
['Kotak chat dan tombol kirim','bad',()=>{const m=[];if(!$('tx'))m.push('kotak ketik');if(!$('sd'))m.push('tombol kirim');if(!$('ms'))m.push('area pesan');if(typeof window.send!=='function')m.push('fungsi kirim');return m.length?['bad','Hilang: '+m.join(', ')]:['ok','Normal']}],
['Pengiriman chat tidak tertahan','warn',()=>{const a=window.__sendPre,b=window.__eyeSweeping;return(a||b)?['warn','Pengiriman tampak tertahan ('+(a?'menunggu kamera':'menyapu sekeliling')+'). Perbaiki diri bisa melepasnya.']:['ok','Normal']}],
['Dynamic Island (pil)','warn',()=>{if(!islandOn())return['na','Dimatikan di Pengaturan; notifikasi tampil sebagai toast biasa'];const m=[];if(!$('xdi'))m.push('pil hitam');if(!$('xst'))m.push('pil status');if(typeof window.__xstUpd!=='function')m.push('penggerak pil');return m.length?['bad','Hilang: '+m.join(', ')]:['ok','Normal']}],
['Notifikasi hanya di pil','warn',()=>{
if(!islandOn())return['na','Dynamic Island dimatikan; notifikasi tampil sebagai toast biasa'];
probing=true;let d='';
try{const p=document.createElement('div');p.id='xtoast';p.textContent='x';p.style.cssText='position:fixed;opacity:1';document.body.appendChild(p);d=getComputedStyle(p).display;p.remove()}finally{probing=false}
if(d!=='none')return['bad','Aturan penyembunyi toast tidak aktif. Perbaiki diri bisa memasangnya lagi.'];
const leak=[];
document.querySelectorAll('[id]').forEach(e=>{if(!TID.test(e.id)||SKIP_ID.test(e.id))return;try{const cs=getComputedStyle(e);if(cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>0&&(e.textContent||'').trim())leak.push('#'+e.id)}catch(_){}});
return leak.length?['warn','Masih terlihat di luar pil: '+leak.join(', ')]:['ok','Semua notifikasi diarahkan ke pil']}],
['Pengaturan dan API key','warn',()=>{if(typeof cfg==='undefined'||!cfg)return['bad','Data pengaturan (cfg) tidak terbaca'];return hasKey()?['ok','Ada API key terisi']:['warn','Belum ada API key AI yang diisi (Pengaturan)']}],
['Mesin mata bot','warn',()=>typeof mk==='function'&&typeof BOTS!=='undefined'?['ok','Normal']:['bad','Mesin animasi bot tidak ditemukan']],
['Kamera dan mata live','warn',()=>typeof eyeStart==='function'?['ok','Tersedia']:['bad','Fungsi kamera tidak ditemukan']],
['Telepon suara','warn',()=>$('xvoice')?['ok','Tersedia']:['na','Panel telepon belum dibuat (dibuat saat dipakai)']],
['Perekam suara','warn',()=>window.XREC?['ok','Tersedia']:['bad','Modul perekam tidak ditemukan']],
['Penampung berkas lampiran','warn',()=>window.XF&&window.XF.q?['ok','Tersedia']:['bad','Penampung berkas tidak ditemukan']],
['Alat chat utama (XT)','warn',()=>window.XT?['ok','Tersedia']:['bad','Objek alat chat XT tidak ditemukan']],
['Suara Piper (offline)','warn',()=>window.XPIPER?['ok','Tersedia']:['na','Tidak terpasang']],
['Penjaga perbaikan oleh bot (tahap 4)','warn',()=>window.PerbaikiDiri&&window.PerbaikiDiri.perbaikan&&window.PerbaikiDiri.perbaikan.tanya?['ok','Siap']:['warn','Modul perbaikan oleh bot tidak lengkap']]
];
async function doScan(o){
o=o||{};
if(S.busy)return S.busy;
const run=(async()=>{
const rows=[];
H.sup=now()+90000;
stage('scan diri sendiri','scan');
const tA=now();
try{
const PD=window.PerbaikiDiri;
if(PD&&PD.cek){
const t1=now();await PD.cek();
if(now()-t1<250)await sleep(4500);
(PD.status()||[]).forEach(r=>rows.push(row('pd_'+r.nama,'Sistem dasar',r.nama,r.status,r.pesan)));
}else rows.push(row('pd','Sistem dasar','Penjaga sistem bawaan','warn','Blok "Perbaiki diri sendiri" tidak ditemukan'));
}catch(e){rows.push(row('pd','Sistem dasar','Penjaga sistem bawaan','bad','Gagal dijalankan: '+red((e&&e.message)||e)))}
const feat=new Map();
(E.con||[]).forEach(c=>{
const m=String(c.m);
const mm=/^(.{3,70}?) tidak aktif\s*:\s*(.*)$/i.exec(m)||/^(.{3,70}?):\s*(.*(?:tidak ditemukan|tidak diaktifkan).*)$/i.exec(m)||/^(.{3,70}?) butuh blok\s*(.*)$/i.exec(m)||/^(EdhyX Islamic [a-z ]+):\s*(.*)$/i.exec(m)||/^(.{3,70}?) tidak aktif\s*$/i.exec(m);
if(!mm)return;
const n=mm[1].replace(/^\[|\]$/g,'').trim();
if(!feat.has(n))feat.set(n,mm[2]||'');
});
feat.forEach((why,n)=>rows.push(row('ft_'+n,'Fitur gagal aktif',n,'bad','Gagal diaktifkan saat aplikasi dibuka'+(why?': '+red(why).slice(0,150):''),{fx:'ai'})));
if(!feat.size)rows.push(row('ft_ok','Fitur gagal aktif','Blok fitur tambahan','ok','Semua terpasang saat aplikasi dibuka'));
let sx=0,tot=0,csp=false;
const sc=[...document.scripts].filter(s=>(!s.src||/^\d\d-[\w-]+\.js$/.test(s.getAttribute('src')))&&(!s.type||/^(text|application)\/(javascript|ecmascript)$/i.test(s.type)));
for(let i=0;i<sc.length;i++){
const code=sc[i].src?await fetch(sc[i].src).then(r=>r.ok?r.text():'').catch(()=>''):sc[i].textContent;if(!code||code.length<20)continue;
tot++;
try{new Function(code)}
catch(e){
if(e&&e.name==='SyntaxError'){sx++;rows.push(row('sx_'+i,'Skrip rusak (sintaks)',blockName(sc[i],i),'bad','Sintaks salah: '+red(e.message).slice(0,120)+'. Perlu diperbaiki di berkas, tidak bisa dari dalam aplikasi.',{fx:'manual'}))}
else if(e&&e.name==='EvalError'){csp=true;break}
}
if(i%6===5)await sleep(0);
}
if(csp)rows.push(row('sx_csp','Skrip rusak (sintaks)','Pemeriksa sintaks','warn','Browser melarang pemeriksaan kode (CSP). Bagian ini dilewati.'));
else if(!sx)rows.push(row('sx_ok','Skrip rusak (sintaks)','Sintaks '+tot+' skrip','ok','Tidak ada sintaks yang salah'));
const minA=1300-(now()-tA);if(minA>0)await sleep(minA);
stage('cek dan amati system','observe');
const tB=now();
for(const[n,sev,fn]of PROBES){
try{const r=fn();rows.push(row('pr_'+n,'Fitur',n,r[0],r[1],n==='Pengiriman chat tidak tertahan'?{fx:'send'}:n==='Notifikasi hanya di pil'?{fx:'pil'}:{}))}
catch(e){rows.push(row('pr_'+n,'Fitur',n,'warn','Pemeriksaan gagal: '+red((e&&e.message)||e)))}
}
const since=Math.max(S.ack,E.t0-1000,now()-30*60000);
const errs=new Map();
(E.err||[]).filter(x=>x.k==='js'&&x.t>=since&&!IGN.test(x.m)).forEach(x=>{
const loc=x.f?(x.f+(x.l?':'+x.l:'')):'';const k=x.m+'|'+loc;const o=errs.get(k)||{m:x.m,loc,c:0,t:0};o.c++;o.t=Math.max(o.t,x.t);errs.set(k,o);
});
let ei=0;
[...errs.values()].sort((a,b)=>b.t-a.t).slice(0,12).forEach(o=>{
const ago=Math.max(0,Math.round((now()-o.t)/60000));
rows.push(row('js_'+(ei++),'Error JavaScript','Error'+(o.loc?' di '+o.loc:' di aplikasi'),'bad',o.m+(o.c>1?' (terjadi '+o.c+'x)':'')+' · terakhir '+(ago<1?'barusan':ago+' menit lalu'),{fx:'ai'}));
});
if(errs.size>12)rows.push(row('js_more','Error JavaScript','Error lainnya','bad',(errs.size-12)+' jenis error lain tidak ditampilkan (lihat Pengaturan → Perbaiki diri sendiri → Salin catatan)',{fx:'manual'}));
if(!errs.size)rows.push(row('js_ok','Error JavaScript','Error JavaScript','ok','Tidak ada error dalam 30 menit terakhir'));
const seen=new Set();
(E.err||[]).filter(x=>x.k==='res').forEach(x=>{
if(seen.has(x.u))return;seen.add(x.u);
let h=x.u;try{const u=new URL(x.u,location.href);h=u.host+u.pathname.slice(-40)}catch(e){}
rows.push(row('rs_'+x.u,'Pustaka luar','Gagal dimuat: '+h,'warn',(navigator.onLine===false?'Sedang offline. ':'')+'Fitur yang memakai pustaka ini bisa tidak jalan.',{fx:'retry',u:x.u,tag:x.tag}));
});
if(!seen.size)rows.push(row('rs_ok','Pustaka luar','Pustaka dari internet','ok','Semua termuat'));
const minB=1400-(now()-tB);if(minB>0)await sleep(minB);
stage('laporkan kerusakan','report');
await sleep(1100);
const bads=rows.filter(r=>r.s==='bad'),warns=rows.filter(r=>r.s==='warn');
S.last={t:now(),rows,bads,warns};
H.sup=now()+8000;
if(bads.length)holdFinal('ditemukan '+bads.length+' kerusakan','bad',6500);
else if(warns.length)holdFinal(warns.length+' peringatan, tidak ada kerusakan','report',6000);
else holdFinal('system diri saya normal','ok',5500);
if(o.chat!==false)reportChat(S.last,o.title||'Hasil periksa diri');
return S.last;
})();
S.busy=run.finally(()=>{S.busy=null});
return S.busy;
}
function plain(res,title){
const L=[title+' · '+hhmm(res.t),''];
const sec=(h,a)=>{if(a.length){L.push(h);a.forEach((r,i)=>L.push((i+1)+'. '+r.n+' — '+r.m));L.push('')}};
sec('RUSAK:',res.bads);sec('PERINGATAN:',res.warns);
L.push('NORMAL: '+res.rows.filter(r=>r.s==='ok').map(r=>r.n).join(', '));
return L.join('\n');
}
async function copyTxt(t){try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(t);return true}}catch(e){}try{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0;top:0;left:0';document.body.appendChild(a);a.focus();a.select();const ok=document.execCommand('copy');a.remove();return ok}catch(e){return false}}
function reportChat(res,title,extra){
const oks=res.rows.filter(r=>r.s==='ok');
chatBot(bt=>{
bt.appendChild(el('b','🩺 '+title+' · '+hhmm(res.t)));
if(!res.bads.length&&!res.warns.length){
bt.appendChild(el('div','✅ System diri saya normal. '+oks.length+' pemeriksaan lolos, tidak ada yang rusak.'));
}else{
bt.appendChild(el('div','Saya menemukan '+res.bads.length+' kerusakan dan '+res.warns.length+' peringatan dari '+res.rows.filter(r=>r.s!=='na').length+' pemeriksaan.'));
const sec=(h,a)=>{if(!a.length)return;bt.appendChild(el('div',h,'xs-sh')).style.cssText='margin-top:8px;font-weight:600';const u=el('ul');a.forEach(r=>{const li=el('li');const b=el('b',r.n);li.appendChild(b);li.appendChild(document.createTextNode(' — '+r.m));u.appendChild(li)});bt.appendChild(u)};
sec('❌ Rusak',res.bads);sec('⚠️ Peringatan',res.warns);
}
if(oks.length){const d=el('div','✅ Normal: '+oks.map(r=>r.n).join(', '));d.style.cssText='margin-top:6px;opacity:.8;font-size:13px';bt.appendChild(d)}
if(extra)extra(bt);
else if(res.bads.length||res.warns.length){
const d=el('div','Belum ada yang saya ubah. Kalau kamu mau saya perbaiki otomatis, ketik "perbaiki sendiri" atau "terapkan sendiri". Yang tidak bisa diperbaiki dari dalam aplikasi akan saya sebutkan satu per satu.');d.style.marginTop='8px';bt.appendChild(d);
}
const cb=el('button','Salin laporan','xs-b');cb.type='button';cb.onclick=async()=>{note(await copyTxt(plain(res,title))?'laporan disalin':'gagal menyalin laporan')};bt.appendChild(cb);
});
}
const R={busy:false};
const loadRes=(u,tag)=>new Promise(res=>{
let e;try{
if(tag==='script'){e=document.createElement('script');e.src=u;e.async=true}
else{e=document.createElement('link');e.rel='stylesheet';e.href=u}
e.onload=()=>res(true);e.onerror=()=>{try{e.remove()}catch(_){}res(false)};
setTimeout(()=>res(false),9000);
document.head.appendChild(e);
}catch(x){res(false)}
});
async function aiFix(){
const P4=window.PerbaikiDiri&&window.PerbaikiDiri.perbaikan;
if(!P4||!P4.tanya||!P4.terapkan)return{ok:false,m:'modul perbaikan oleh bot tidak lengkap'};
if(!hasGemini())return{ok:false,m:'butuh key Gemini di Pengaturan supaya bot bisa menganalisis dan menyusun perbaikan'};
if(navigator.onLine===false)return{ok:false,m:'butuh internet untuk menganalisis dengan bot'};
let pr;
try{pr=await Promise.race([P4.tanya('Cek error yang tercatat dan fitur yang gagal aktif, lalu usulkan satu perbaikan.'),new Promise((_,rj)=>setTimeout(()=>rj(new Error('waktu analisis habis')),45000))])}
catch(e){return{ok:false,m:'analisis bot gagal: '+red((e&&e.message)||e).slice(0,120)}}
if(!pr||!pr.bisa||!pr.kode)return{ok:false,m:'bot menilai penyebabnya ada di kode internal berkas, tidak bisa ditambal dari dalam aplikasi'+(pr&&pr.analisis?'. Analisis: '+pr.analisis.slice(0,300):'')};
if(pr.risiko==='tinggi')return{ok:false,m:'perbaikan yang diusulkan berisiko tinggi, tidak saya terapkan otomatis. Usulan: '+pr.judul};
const chk=P4.periksa(pr.kode);
if(chk.block.length)return{ok:false,m:'usulan perbaikan ditolak pemeriksa keamanan ('+chk.block[0]+')'};
let okp=false;
try{okp=await Promise.race([P4.terapkan(pr,true),new Promise((_,rj)=>setTimeout(()=>rj(new Error('waktu uji habis')),60000))])}catch(e){return{ok:false,m:'gagal menerapkan: '+red((e&&e.message)||e).slice(0,100)}}
const mine=(P4.daftar()||[]).filter(p=>p.judul===pr.judul).pop();
if(!okp||!mine||!mine.aktif)return{ok:false,m:'perbaikan "'+pr.judul+'" dibatalkan otomatis setelah uji karena membuat keadaan memburuk'};
return{ok:true,m:'perbaikan "'+pr.judul+'" diterapkan dan lolos uji (risiko '+pr.risiko+'). '+(pr.alasan||'').slice(0,200)};
}
async function doRepair(){
if(R.busy){note('perbaikan sedang berjalan');return}
R.busy=true;
try{
if(!S.last||now()-S.last.t>10*60000)await doScan({chat:false});
const before=S.last.rows.filter(r=>r.s==='bad'||r.s==='warn');
if(!before.length){holdFinal('system diri saya normal','ok',5000);chatBot(bt=>{bt.appendChild(el('div','✅ Tidak ada yang perlu diperbaiki, system diri saya normal.'))});return}
H.sup=now()+120000;
stage('perbaikan diri sendiri','fix');
await sleep(1000);
const log=[];
let reloadHint=false;
for(const r of before.filter(r=>r.fx==='retry')){
const ok=await loadRes(r.u,r.tag);
if(ok){E.err=(E.err||[]).filter(x=>!(x.k==='res'&&x.u===r.u));reloadHint=true}
log.push({n:r.n,ok,m:ok?'berhasil dimuat ulang':'masih gagal dimuat (cek koneksi atau alamat pustaka)'});
}
if(before.some(r=>r.grp==='Sistem dasar'&&/Penyimpanan HP/.test(r.n))){
let n=0;['xbot_pds_log','xbot_pds_boot','xbot_pds_pboot'].forEach(k=>{try{if(localStorage.getItem(k)!==null){localStorage.removeItem(k);n++}}catch(e){}});
log.push({n:'Penyimpanan HP',ok:n>0,m:n?'catatan error lama dibersihkan ('+n+' berkas catatan). Chat dan memori tidak dihapus.':'tidak ada catatan yang bisa dibersihkan; hapus chat atau berkas lama secara manual'});
}
if(before.some(r=>r.fx==='send')){window.__sendPre=false;window.__eyeSweeping=false;log.push({n:'Pengiriman chat',ok:true,m:'penahan pengiriman dilepas'})}
if(before.some(r=>r.fx==='pil')){
if(!document.getElementById('xs-fixcss')){const s=document.createElement('style');s.id='xs-fixcss';s.textContent='html:not(.xdi-off) [id*="toast"]:not(#xrtoast),html:not(.xdi-off) #mct,html:not(.xdi-off) #xx9t,html:not(.xdi-off) #xfo{display:none!important}';document.head.appendChild(s)}
log.push({n:'Notifikasi hanya di pil',ok:true,m:'aturan penyembunyi toast dipasang ulang'});
}
if(before.some(r=>r.fx==='ai')){
const a=await aiFix();
log.push({n:'Error JavaScript dan fitur gagal aktif',ok:a.ok,m:a.m});
if(a.ok)S.ack=now();
}
before.filter(r=>r.fx==='manual').forEach(r=>log.push({n:r.n,ok:false,m:'harus diperbaiki di berkas aplikasi (tidak bisa dari dalam). Salin laporan dan kirim ke Claude.'}));
S.last=null;
const after=await doScan({chat:false});
const stillIds=new Set(after.rows.filter(r=>r.s==='bad'||r.s==='warn').map(r=>r.id));
const fixed=before.filter(r=>!stillIds.has(r.id)),left=after.rows.filter(r=>r.s==='bad'||r.s==='warn');
if(!left.length)holdFinal('system diri saya normal','ok',5500);
else holdFinal(left.length+' masalah belum bisa diperbaiki','bad',6500);
chatBot(bt=>{
bt.appendChild(el('b','🔧 Hasil perbaikan diri · '+hhmm(now())));
bt.appendChild(el('div',fixed.length?('Sudah beres ('+fixed.length+'): '+fixed.map(r=>r.n).join(', ')+'.'):'Belum ada yang berhasil dibereskan.')).style.marginTop='6px';
if(log.length){const u=el('ul');log.forEach(l=>{const li=el('li');li.appendChild(el('b',(l.ok?'✔ ':'✖ ')+l.n));li.appendChild(document.createTextNode(' — '+l.m));u.appendChild(li)});bt.appendChild(u)}
if(reloadHint)bt.appendChild(el('div','Pustaka sudah dimuat ulang. Muat ulang aplikasi supaya fitur yang memakainya ikut aktif.'));
if(left.length){
bt.appendChild(el('div','Masih bermasalah setelah diperbaiki ('+left.length+'):')).style.cssText='margin-top:8px;font-weight:600';
const u=el('ul');left.forEach(r=>{const li=el('li');li.appendChild(el('b',(r.s==='bad'?'❌ ':'⚠️ ')+r.n));li.appendChild(document.createTextNode(' — '+r.m));u.appendChild(li)});bt.appendChild(u);
}else bt.appendChild(el('div','✅ Semua sudah normal. System diri saya normal.')).style.marginTop='8px';
const cb=el('button','Salin laporan','xs-b');cb.type='button';cb.onclick=async()=>{note(await copyTxt(plain(after,'Hasil periksa setelah perbaikan'))?'laporan disalin':'gagal menyalin laporan')};bt.appendChild(cb);
});
}finally{R.busy=false;if(H.stage&&!H.stage.until)endStage()}
}
const norm=s=>String(s||'').toLowerCase().replace(/[“”"'`]/g,'').replace(/\s+/g,' ').trim();
const SELF=/\b(dirimu|diri\s*mu|diri\s*sendiri|diri\s*kamu|kamu\s*sendiri|fiturmu|botmu|sistemmu|systemmu|semua\s+fitur(?:mu|\s+kamu)?|(?:sistem|system|fitur|bot|aplikasi|app)\s*(?:mu|kamu|sendiri|ini|edhyx|xbot))\b/;
const VCHK=/\b(cek|periksa|scan|pindai|amati|diagnos\w*|tes|test|audit|deteksi|detect|analisa|analisis|lihat|tampilkan|laporkan|sebutkan|tunjukkan)\b/;
const PROB=/\b(rusak|error|eror|bug|bermasalah|macet|gagal|masalah|kerusakan|ngadat)\b/;
const FIXV=/\b(perbaiki|perbaikin|benerin|betulin|betulkan|terapkan|terapin|fix|repair|reparasi|pulihkan|atasi)\b/;
function intent(raw){
const t=norm(raw);if(!t||t.length>160)return null;
if(/^\/(scan|cekdiri|cek-diri|diagnosa|periksadiri)\b/.test(t))return'scan';
if(/^\/(perbaiki|perbaikidiri|repair)\b/.test(t))return'repair';
const neg=/\b(jangan|tidak usah|gak usah|nggak usah|ga usah|enggak usah|belum usah|batal|batalkan)\b/.test(t);
if(FIXV.test(t)){
const recent=S.last&&now()-S.last.t<30*60000;
const other=/\b(file|berkas|kode|html|dokumen|gambar|foto|teks|tulisan|kalimat|artikel|esai|skripsi|laporan|puisi|cerita|surat|email|nilai|soal|jawaban|terjemah\w*)\b/.test(t);
if(SELF.test(t)||(!other&&(/\bsendiri\b/.test(t)||(recent&&t.length<=70))))return neg?'norepair':'repair';
return null;
}
if(neg)return null;
if(SELF.test(t)&&(VCHK.test(t)||PROB.test(t)))return'scan';
if(/\b(ada|apa|adakah)\b.*\b(rusak|error|eror|bermasalah|macet)\b/.test(t)&&(/\b(fitur|sistem|system|bot|aplikasi|dirimu|kamu)\b/.test(t)||t.length<=40))return'scan';
if(/\b(tampilkan|tunjukkan|sebutkan|laporkan|lihat)\b.*\b(error|eror|kerusakan|fitur\s+(yang\s+)?rusak)\b/.test(t)&&/\b(sistem|system|fitur|bot|aplikasi|kamu|mu)\b/.test(t))return'scan';
return null;
}
const isBusy=()=>{try{return typeof busy!=='undefined'&&!!busy}catch(e){return false}};
function grab(){
try{
const tx=$('tx');if(!tx||isBusy())return null;
const v=tx.value,k=intent(v);if(!k)return null;
tx.value='';tx.dispatchEvent(new Event('input',{bubbles:true}));tx.style.height='auto';
return{k,v};
}catch(e){return null}
}
async function handle(k,v){
chatUser(v);
try{
if(k==='scan'){if(S.busy||R.busy){note('sedang memeriksa, tunggu sebentar','info');return}await doScan({chat:true})}
else if(k==='repair')await doRepair();
else if(k==='norepair'){chatBot(bt=>bt.appendChild(el('div','Baik, tidak saya terapkan. Perbaikan hanya jalan kalau kamu suruh.')));note('perbaikan tidak diterapkan','info')}
}catch(e){note('pemeriksaan diri gagal: '+red((e&&e.message)||e).slice(0,60),'warn');try{console.warn('Periksa diri lewat chat gagal:',e)}catch(_){}endStage()}
}
document.addEventListener('click',e=>{try{if(e.target&&e.target.closest&&e.target.closest('#sd')){const g=grab();if(g){e.preventDefault();e.stopImmediatePropagation();handle(g.k,g.v)}}}catch(x){}},true);
document.addEventListener('keydown',e=>{try{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target&&e.target.id==='tx'){const g=grab();if(g){e.preventDefault();e.stopImmediatePropagation();handle(g.k,g.v)}}}catch(x){}},true);
{const s0=window.send;if(typeof s0==='function')window.send=function(){const g=grab();if(g){handle(g.k,g.v);return Promise.resolve()}return s0.apply(this,arguments)}}
function pasang(){
const w=$('pds-wrap');if(!w||w.querySelector('#xs-wrap'))return;
const d=el('div',null);d.id='xs-wrap';
d.appendChild(el('div','Atau ketik langsung di chat: "tolong cek dirimu sendiri ada yang rusak gak?". Semua tahapnya tampil di pil. Perbaikan baru jalan kalau kamu suruh: "perbaiki sendiri".','xs-t'));
const r=el('div',null,'xs-r');
const b1=el('button','Scan diri (lapor di chat)');b1.type='button';b1.onclick=()=>handle('scan','Cek dirimu sendiri, ada yang rusak?');
const b2=el('button','Perbaiki sendiri');b2.type='button';b2.onclick=()=>handle('repair','Perbaiki sendiri');
r.append(b1,b2);d.appendChild(r);w.appendChild(d);
}
const sm=$('sm');
if(sm)new MutationObserver(()=>{try{pasang()}catch(e){}}).observe(sm,{attributes:true,attributeFilter:['hidden'],childList:true,subtree:true});
setTimeout(pasang,1500);
window.XSELF={scan:doScan,perbaiki:doRepair,terakhir:()=>S.last,niat:intent};
window.__xPill={note,stage,endStage};
}catch(e){try{console.warn('Periksa diri lewat chat tidak aktif:',e)}catch(_){}}})();