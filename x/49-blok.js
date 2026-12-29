(function(){
var B=window.edhyxBridge; if(!B||!B.call) return;
var enc=encodeURIComponent, S={roots:[],apps:[],root:'',path:[],tab:'folder'};
function el(tag,o,kids){ var e=document.createElement(tag); if(o) for(var k in o){ if(k==='text') e.textContent=o[k]; else if(k==='style') e.style.cssText=o[k]; else e[k]=o[k] } (kids||[]).forEach(function(c){ if(c) e.appendChild(c) }); return e }
var st=document.createElement('style');
st.textContent='#xlp-fab{position:fixed;right:12px;bottom:150px;z-index:2147483000;width:44px;height:44px;border-radius:50%;border:1px solid #555;background:#1b1b1f;color:#fff;font-size:20px;opacity:.85}'
+'#xlp{position:fixed;left:0;right:0;bottom:0;max-height:75vh;overflow:auto;z-index:2147483001;background:#121214;color:#eee;font:14px/1.4 -apple-system,Segoe UI,sans-serif;border-top:1px solid #444;border-radius:14px 14px 0 0;padding:10px 12px 14px;display:none}'
+'#xlp button{font:inherit;color:#fff;background:#2a2a30;border:1px solid #444;border-radius:9px;padding:7px 11px;margin:3px 4px 3px 0}'
+'#xlp button.on{background:#3a5bd9;border-color:#3a5bd9}#xlp .row{display:flex;gap:8px;align-items:center;padding:8px 4px;border-bottom:1px solid #26262b}'
+'#xlp .row span{flex:1;word-break:break-all}#xlp input,#xlp textarea,#xlp select{width:100%;box-sizing:border-box;background:#1c1c21;color:#fff;border:1px solid #444;border-radius:8px;padding:8px;font:inherit;margin:4px 0}'
+'#xlp pre{white-space:pre-wrap;word-break:break-word;background:#0b0b0d;border:1px solid #2c2c32;border-radius:8px;padding:8px;margin:8px 0 0;max-height:30vh;overflow:auto;font-size:12px}'
+'#xlp .ok{color:#7ee787}#xlp .er{color:#ff8b8b}#xlp small{color:#999}';
document.head.appendChild(st);
var ban=el('div',{style:'position:fixed;top:0;left:0;right:0;z-index:2147483002;font:12px -apple-system,Segoe UI,sans-serif;display:none'});
var banTxt=el('span',{style:'flex:1'}), banLog=el('pre',{style:'margin:0;background:rgba(0,0,0,.9);color:#ddd;max-height:40vh;overflow:auto;padding:6px 10px;display:none;white-space:pre-wrap;font:11px/1.4 monospace'});
var banBar=el('div',{style:'padding:6px 10px;display:flex;gap:8px;align-items:center;color:#fff'},[banTxt,
el('button',{text:'Log',style:'padding:3px 9px;border-radius:8px;border:1px solid #fff6;background:#0004;color:#fff',onclick:function(){ banLog.style.display=banLog.style.display==='block'?'none':'block'; paintLog() }}),
el('button',{text:'⏹ STOP',style:'padding:3px 10px;border-radius:8px;border:1px solid #fff;background:#fff;color:#900;font-weight:700',onclick:function(){ B.setAuto('',0); tick() }})]);
ban.appendChild(banBar); ban.appendChild(banLog); document.body.appendChild(ban);
function fmt(t){ var d=new Date(t); return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)+':'+('0'+d.getSeconds()).slice(-2) }
function logText(){ return B.logs().slice(-40).map(function(l){ return fmt(l.t)+'  '+l.x }).join('\n')||'(belum ada kegiatan)' }
function paintLog(){ if(banLog.style.display==='block'){ banLog.textContent=logText(); banLog.scrollTop=banLog.scrollHeight } if(S.logEl){ S.logEl.textContent=logText(); S.logEl.scrollTop=S.logEl.scrollHeight } }
window.__xlpLog=paintLog;
function tick(){
var a=B.autoState();
if(!a.on){ ban.style.display='none'; return }
var m=Math.floor(a.left/60000), s=Math.floor(a.left%60000/1000);
ban.style.display='block'; banBar.style.background=a.level==='penuh'?'#b3261e':'#1b7a3a';
banTxt.textContent='⚡ Otomatis '+a.level.toUpperCase()+' · sisa '+m+':'+('0'+s).slice(-2);
}
setInterval(tick,1000);
var jobBusyP=false;
function jobRefresh(){
var jb=S.jobEl; if(!jb||!document.body.contains(jb)||jobBusyP) return; jobBusyP=true;
B.call('/job/status').then(function(r){ jobBusyP=false; var s=null; try{ s=JSON.parse(r) }catch(e){}
if(!s){ jb.textContent='Tugas panjang: (tidak terbaca)'; return }
var a=s.aktif, t=[];
if(a){ t.push('Tugas: '+a.nama+' · '+a.status.toUpperCase()+' · langkah '+(a.langkah+1)+'/'+a.total+' · '+a.detik+' dtk'+(s.antre?(' · antre '+s.antre):'')); t.push('Baris: '+a.baris) }
else t.push('Tidak ada tugas yang berjalan'+(s.antre?(' · antre '+s.antre):'')+(s.tersimpan?(' · '+s.tersimpan+' tugas terputus tersimpan'):''));
if(s.terakhir&&!a) t.push('Terakhir: '+s.terakhir.nama+' · '+s.terakhir.status+(s.terakhir.galat?(' · '+s.terakhir.galat):''));
t.push('— log bridge —'); (s.log||[]).forEach(function(l){ t.push(l) });
jb.textContent=t.join('\n') },function(e){ jobBusyP=false; jb.textContent='Jembatan: '+((e&&e.message)||e) })
}
setInterval(function(){ try{ if(panel.style.display==='block') jobRefresh() }catch(e){} },3000);
function vAuto(){
var cur=B.autoState();
body.appendChild(el('button',{text:'⏹ HENTIKAN SEMUA',style:'background:#b3261e;border-color:#ff6b6b;font-weight:700;width:100%;padding:12px',onclick:function(){
try{B.setAuto('',0)}catch(e){}
try{window.__xLapStop&&window.__xLapStop()}catch(e){}
try{B.call('/stop').catch(function(){})}catch(e){}
tick(); render() }}));
var jb=el('pre',{style:'max-height:22vh;white-space:pre-wrap',text:'Tugas panjang: memeriksa...'}); S.jobEl=jb;
body.appendChild(jb);
body.appendChild(el('div',{className:'row'},[
el('button',{text:'⏸ Jeda tugas',onclick:function(){ B.call('/job/pause').then(jobRefresh,function(e){ jb.textContent='Jembatan: '+(e&&e.message||e) }) }}),
el('button',{text:'▶ Lanjut tugas',onclick:function(){ B.call('/job/resume').then(jobRefresh,function(e){ jb.textContent='Jembatan: '+(e&&e.message||e) }) }})]));
jobRefresh();
body.appendChild(el('small',{text:cur.on?('Aktif: '+cur.level.toUpperCase()+' (spanduk di atas layar, ada tombol STOP)'):'Mati: bot meminta izin Anda untuk setiap aksi berisiko.'}));
body.appendChild(el('div',{className:'row'},[el('span',{text:'🟢 AMAN 30 menit: bot boleh membuat dokumen Word dan menyimpan gambar di C:\\EdhyX\\hasil lalu membukanya, tanpa bertanya. Aksi lain tetap minta izin.'})]));
body.appendChild(el('button',{text:'Aktifkan AMAN',className:'on',onclick:function(){ B.setAuto('aman',30); tick(); render() }}));
body.appendChild(el('div',{className:'row'},[el('span',{text:'🔴 PENUH 30 menit: SEMUA aksi laptop berjalan tanpa bertanya (buka aplikasi, ketik, tombol, mouse, baca dokumen, skrip).'})]));
body.appendChild(el('button',{text:'Aktifkan PENUH',style:'background:#8c1d18;border-color:#b3261e',onclick:function(){
if(window.confirm('MODE OTOMATIS PENUH\n\nSelama 30 menit bot menjalankan SEMUA aksi di laptop tanpa meminta izin.\n\nRisiko: halaman web yang dibaca bot bisa menyisipkan perintah palsu. Aktifkan hanya saat Anda mengawasi layar. Tombol STOP selalu ada di atas layar, dan menutup jendela hitam jembatan memutus semuanya.\n\nLanjutkan?')){ B.setAuto('penuh',30); tick(); render() } }}));
body.appendChild(el('button',{text:'Matikan',onclick:function(){ B.setAuto('',0); tick(); render() }}));
body.appendChild(el('small',{text:'Log kegiatan (terbaru di bawah):'})); S.logEl=el('pre',{style:'max-height:35vh'}); body.appendChild(S.logEl); paintLog();
}
var out=el('pre',{text:'Siap. Ini kendali manual: tidak memakai AI/API.'});
var body=el('div'), tabs=el('div'), stat=el('small');
var panel=el('div',{id:'xlp'},[el('div',{style:'display:flex;justify-content:space-between;align-items:center'},[el('b',{text:'💻 Laptop (tanpa AI)'}),el('button',{text:'Tutup',onclick:function(){ panel.style.display='none' }})]),stat,tabs,body,out]);
var fab=el('button',{id:'xlp-fab',text:'💻',title:'Kendali laptop manual',onclick:function(){ var show=panel.style.display!=='block'; panel.style.display=show?'block':'none'; if(show&&!S.roots.length) boot() }});
document.body.appendChild(fab); document.body.appendChild(panel);
function say(t,bad){ out.className=bad?'er':'ok'; out.textContent=t }
async function run(fn){ try{ await fn() }catch(e){ say('✗ '+((e&&e.message)||e),true) } }
function J(t){ try{ return JSON.parse(t) }catch(e){ throw new Error('Jawaban tidak dikenal. Pastikan jembatan sudah versi v3.') } }
async function boot(){ await run(async function(){ var r=J(await B.call('/roots')); S.roots=r.roots; S.apps=r.apps; S.more=r.more||[]; if(!S.root) S.root=r.roots[0]||''; stat.textContent='Tersambung ke laptop'; render() }) }
function setTab(t){ S.tab=t; render() }
function render(){
tabs.textContent='';
[['auto','⚡ Otomatis'],['folder','📁 Folder'],['app','🚀 Aplikasi'],['ketik','⌨️ Ketik'],['skrip','🤖 Skrip'],['catatan','📝 Catatan']].forEach(function(x){ tabs.appendChild(el('button',{text:x[1],className:S.tab===x[0]?'on':'',onclick:function(){ setTab(x[0]) }})) });
body.textContent='';
({auto:vAuto,folder:vFolder,app:vApp,ketik:vKetik,skrip:vSkrip,catatan:vCatatan})[S.tab]();
}
var rel=function(){ return S.path.join('\\') };
async function vFolder(){
var sel=el('select',{onchange:function(){ S.root=sel.value; S.path=[]; vFolder2() }});
S.roots.forEach(function(r){ var o=el('option',{text:r,value:r}); if(r===S.root) o.selected=true; sel.appendChild(o) });
body.appendChild(sel); var list=el('div'); body.appendChild(list); S.list=list; vFolder2();
}
async function vFolder2(){ var list=S.list; list.textContent='…'; await run(async function(){
var r=J(await B.call('/ls?root='+enc(S.root)+'&path='+enc(rel()))); list.textContent='';
list.appendChild(el('small',{text:S.root+'\\'+rel()}));
if(S.path.length) list.appendChild(el('div',{className:'row',onclick:function(){ S.path.pop(); vFolder2() }},[el('span',{text:'⬆ naik satu tingkat'})]));
r.items.forEach(function(i){
var row=el('div',{className:'row'});
if(i.d){ row.appendChild(el('span',{text:'📁 '+i.n})); row.onclick=function(){ S.path.push(i.n); vFolder2() } }
else{
row.appendChild(el('span',{text:'📄 '+i.n+'  ('+i.s+' B)'}));
var p=function(){ return rel()+(rel()?'\\':'')+i.n };
row.appendChild(el('button',{text:'Baca',onclick:function(){ run(async function(){ var t=await B.call('/get?root='+enc(S.root)+'&path='+enc(p())); say(t.length>12000?t.slice(0,12000)+'\n…(dipotong)':t) }) }}));
row.appendChild(el('button',{text:'Buka',onclick:function(){ run(async function(){ await B.call('/open?root='+enc(S.root)+'&path='+enc(p())); say('✓ dibuka di laptop: '+i.n) }) }}));
}
list.appendChild(row);
});
if(!r.items.length) list.appendChild(el('small',{text:'(kosong)'}));
}) }
function vApp(){
body.appendChild(el('small',{text:'Ketuk untuk menjalankan di laptop:'})); var g=el('div'); body.appendChild(g);
S.apps.forEach(function(a){ g.appendChild(el('button',{text:a,onclick:function(){ run(async function(){ await B.call('/app?name='+enc(a)); say('✓ dijalankan: '+a) }) }})) });
if(S.more&&S.more.length){ body.appendChild(el('small',{text:'Program lain di laptop (Start Menu):'})); var g2=el('div'); body.appendChild(g2); S.more.forEach(function(a){ g2.appendChild(el('button',{text:a,onclick:function(){ run(async function(){ await B.call('/app?name='+enc(a)); say('✓ dijalankan: '+a) }) }})) }) }
var u=el('input',{placeholder:'https://… (buka alamat web di Chrome laptop)'});
body.appendChild(u); body.appendChild(el('button',{text:'Buka di Chrome',onclick:function(){ run(async function(){ if(!u.value.trim()) throw new Error('isi alamat dulu'); await B.call('/app?name=chrome&url='+enc(u.value.trim())); say('✓ Chrome dibuka: '+u.value) }) }}));
}
function vKetik(){
var t=el('textarea',{rows:4,placeholder:'Teks yang akan diketik di jendela aktif laptop (maks 500 karakter)'}), c=el('input',{type:'checkbox',style:'width:auto;margin-right:6px'});
body.appendChild(t); body.appendChild(el('label',{},[c,document.createTextNode('tekan Enter di akhir')])); body.appendChild(el('br'));
body.appendChild(el('button',{text:'Ketik di laptop (tunda 2 detik)',onclick:function(){ run(async function(){ if(!t.value) throw new Error('teks kosong'); if(t.value.length>500) throw new Error('maks 500 karakter'); await B.call('/type?delay=2000'+(c.checked?'&enter=1':''),{method:'POST',headers:{'Content-Type':'text/plain'},body:t.value}); say('✓ diketik di laptop ('+t.value.length+' karakter)') }) }}));
body.appendChild(el('small',{text:'Teks masuk ke jendela yang sedang aktif di laptop. Pastikan jendela yang benar sudah di depan.'}));
}
function vSkrip(){
var sel=el('select'), n=el('input',{placeholder:'nama skrip (huruf/angka/-)'}), t=el('textarea',{rows:9,placeholder:'satu perintah per baris, contoh di bawah'});
var EX='# contoh: buka Notepad lalu ketik dan simpan\napp notepad\ntunggu 2\nketik Halo dari skrip EdhyX\ntombol ^s\ntunggu 1\nketik catatan-skrip\ntombol {ENTER}';
body.appendChild(el('small',{text:'Skrip berjalan sendiri di laptop, tanpa AI/API. Satu izin untuk semua langkah.'})); body.appendChild(sel); body.appendChild(n); body.appendChild(t);
body.appendChild(el('button',{text:'Contoh',onclick:function(){ t.value=EX; if(!n.value) n.value='contoh' }}));
body.appendChild(el('button',{text:'Simpan',onclick:function(){ run(async function(){ if(!n.value.trim()||!t.value.trim()) throw new Error('nama dan isi wajib'); var fn=B.sname(n.value); await B.call('/write?name='+enc(fn),{method:'POST',headers:{'Content-Type':'text/plain'},body:t.value}); say('✓ tersimpan: '+fn); ld() }) }}));
body.appendChild(el('button',{text:'▶ Jalankan',className:'on',onclick:function(){ run(async function(){ var c=await B.macro(t.value,n.value); say('✓ skrip mulai berjalan di laptop ('+c+' langkah). Pantau di jendela hitam jembatan.') }) }}));
body.appendChild(el('pre',{text:'Perintah:\napp NAMA            (notepad, calc, chrome, word, excel, atau nama program di Start Menu; pakai "tanda kutip" bila ada spasi)\napp chrome https://alamat\napp word Documents\\surat.docx\nbuka Documents\\foto.jpg\ntunggu 2     (detik)\nketik TEKS   |  tombol ^s {ENTER} {TAB} %{F4}\nklik X Y  klikkanan X Y  dobelklik X Y  pindah X Y  gulir 3\n# baris berawalan # = komentar',style:'font-size:11px;color:#aaa'}));
function ld(){ run(async function(){ var r=J(await B.call('/list')); sel.textContent=''; sel.appendChild(el('option',{text:'— pilih skrip tersimpan —',value:''})); r.files.filter(function(f){ return f.indexOf('skrip-')===0 }).forEach(function(f){ sel.appendChild(el('option',{text:f.slice(6,-4),value:f})) }) }) }
sel.onchange=function(){ if(!sel.value) return; run(async function(){ t.value=await B.call('/read?name='+enc(sel.value)); n.value=sel.value.slice(6,-4) }) }; ld();
}
function vCatatan(){
var list=el('div'), n=el('input',{placeholder:'nama-file.txt'}), t=el('textarea',{rows:5,placeholder:'isi catatan'});
body.appendChild(el('small',{text:'Folder C:\\EdhyX'})); body.appendChild(list); body.appendChild(n); body.appendChild(t);
function ld(){ run(async function(){ var r=J(await B.call('/list')); list.textContent=''; r.files.forEach(function(f){ list.appendChild(el('button',{text:f,onclick:function(){ run(async function(){ n.value=f; t.value=await B.call('/read?name='+enc(f)) }) }})) }); if(!r.files.length) list.appendChild(el('small',{text:'(kosong)'})) }) }
function sv(ap){ run(async function(){ if(!n.value.trim()) throw new Error('nama file kosong'); await B.call('/write?name='+enc(n.value.trim())+(ap?'&append=1':''),{method:'POST',headers:{'Content-Type':'text/plain'},body:t.value}); say('✓ tersimpan di laptop: '+n.value); ld() }) }
body.appendChild(el('button',{text:'Simpan',onclick:function(){ sv(false) }})); body.appendChild(el('button',{text:'Tambahkan',onclick:function(){ sv(true) }})); ld();
}
})();