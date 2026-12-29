(()=>{
if(window._xJP)return;window._xJP=1;
try{
const XT=window.XT,WS=window.XWS;
if(!XT||typeof XT.run!=='function'||!WS||!WS.tools||typeof WS.tools.ruang_baca!=='function'||typeof WS.tools.ruang_daftar!=='function'){console.warn('Jalankan & perbaiki: ruang kerja tidak ditemukan, blok tidak aktif');return}
const CODE_MAX=20000;
const RUNX={py:'py',js:'js',mjs:'js',sh:'sh',html:'html',htm:'html',json:'json'};
const DATAX=/\.(csv|json|txt|md|ya?ml|ini|cfg|toml)$/i;
const PKG=/^(numpy|pandas|scipy|sympy|networkx|bs4|yaml|sklearn|statsmodels|matplotlib|PIL|seaborn|lxml)$/;
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};
const msg=e=>String((e&&e.message)||e);
const extOf=p=>{const m=/\.([A-Za-z0-9]+)$/.exec(String(p));return m?m[1].toLowerCase():''};
const normPath=p=>String(p==null?'':p).replace(/\\/g,'/').replace(/[\u0000-\u001f]/g,'').trim().replace(/^(\.\/)+/,'').replace(/^\/+/,'').replace(/\/{2,}/g,'/');
const SANT=s=>String(s==null?'':s).replace(/<(\/?)(tool)\b/gi,'<\u200b$1$2');
const UNS=s=>String(s==null?'':s).replace(/<\u200b(\/?)(tool)\b/gi,'<$1$2');
const cut=(s,n)=>{s=String(s==null?'':s);if(s.length<=n)return s;const h=Math.floor(n*.35),t=n-h;return s.slice(0,h)+'\n…(dipotong)…\n'+s.slice(-t)};
try{const o=lsGet('xjp_old');if(o!==null){const v=JSON.parse(o);if(v&&v.v!=null)lsSet('xbot_maxstep',String(v.v));else lsDel('xbot_maxstep');lsDel('xjp_old')}}catch(e){}
async function readFull(path){
if(typeof WS.zip==='function'){
try{const o=await WS.zip(path);if(o&&o.n===1&&o.blob&&o.name===path.split('/').pop())return await o.blob.text()}catch(e){}
}
const out=[];let from=1;
for(let g=0;g<400;g++){
const r=await WS.tools.ruang_baca({path,dari_baris:from});
out.push(r.teks);
if(!r.lanjut_dari_baris)break;
from=r.lanjut_dari_baris;
}
return UNS(out.join('\n'));
}
const ENVERR=/Gagal memuat Python|terlalu lama dimuat|Worker tidak tersedia/;
async function runPy(p,src,list){
const mods=new Set();
const scan=t=>{for(const m of String(t).matchAll(/^\s*(?:import|from)\s+([A-Za-z_]\w*)/gm))if(PKG.test(m[1]))mods.add(m[1])};
scan(src);
const M='/ws/'+p;
const build=extras=>{
const F={};F[M]=src;
for(const e of extras)F['/ws/'+e.p]=e.t;
const L=[];
for(const m of mods)L.push('import '+m);
L.push('import sys, os, json');
L.push('_F = json.loads('+JSON.stringify(JSON.stringify(F))+')');
L.push('for _p, _t in _F.items():');
L.push('    os.makedirs(os.path.dirname(_p), exist_ok=True)');
L.push("    with open(_p, 'w', encoding='utf-8', errors='replace') as _f:");
L.push('        _f.write(_t)');
L.push('_M = '+JSON.stringify(M));
L.push('_D = os.path.dirname(_M)');
L.push("for _x in (_D, '/ws'):");
L.push('    if _x not in sys.path: sys.path.insert(0, _x)');
L.push('os.chdir(_D)');
L.push('sys.argv = [_M]');
L.push('def __xjp_fail(e):');
L.push('    import traceback');
L.push("    fr = [f for f in traceback.extract_tb(e.__traceback__) if str(f.filename).startswith('/ws/')]");
L.push('    L = []');
L.push('    if fr:');
L.push("        L.append('Traceback (most recent call last):')");
L.push('        for f in fr[-8:]:');
L.push("            L.append('  File \"%s\", line %s, in %s' % (f.filename, f.lineno, f.name))");
L.push("            if f.line: L.append('    ' + f.line.strip())");
L.push("    L.append(''.join(traceback.format_exception_only(type(e), e)).rstrip())");
L.push("    print('\\n'.join(L).replace('/ws/', ''))");
L.push("    print('__XJP_FAIL__')");
L.push('try:');
L.push("    exec(compile(_F[_M], _M, 'exec'), {'__name__': '__main__', '__file__': _M})");
L.push('except SystemExit as _e:');
L.push('    if _e.code not in (None, 0):');
L.push("        print('SystemExit: %s' % (_e.code,))");
L.push("        print('__XJP_FAIL__')");
L.push('except BaseException as _e:');
L.push('    __xjp_fail(_e)');
return L.join('\n');
};
const extras=[];
let code=build(extras);
if(code.length>CODE_MAX)return{ok:false,error:'Berkas terlalu besar untuk dijalankan di sini (alat Python membatasi sekitar 14.000 karakter per skrip). Pecah menjadi beberapa berkas lalu jalankan skrip utamanya.'};
const dir=p.includes('/')?p.slice(0,p.lastIndexOf('/')+1):'';
const cand=(list.berkas||[]).filter(x=>x.path!==p&&((extOf(x.path)==='py'&&x.ukuran<=9000)||(DATAX.test(x.path)&&x.ukuran<=4000)))
.sort((a,b)=>{const pa=extOf(a.path)==='py'?0:1,pb=extOf(b.path)==='py'?0:1;if(pa!==pb)return pa-pb;const da=a.path.startsWith(dir)?0:1,db=b.path.startsWith(dir)?0:1;return da-db||a.ukuran-b.ukuran}).slice(0,25);
for(const c of cand){
let t;try{t=await readFull(c.path)}catch(e){continue}
const nx=extras.concat([{p:c.path,t}]);
const c2=build(nx);
if(c2.length>CODE_MAX-300)continue;
extras.push({p:c.path,t});code=c2;
if(extOf(c.path)==='py')scan(t);
}
code=build(extras);
if(code.length>CODE_MAX)code=build(extras.slice(0,0));
const r=await XT.code({lang:'python',code});
const out=String(r&&r.output||'');
const fail=!!(r&&r.error)||/__XJP_FAIL__/.test(out);
const res={ok:!fail,bahasa:'python',ms:r&&r.ms};
const txt=out.replace(/__XJP_FAIL__\n?/g,'').trim();
if(txt)res.keluaran=txt;
if(r&&r.grafik)res.grafik=r.grafik;
if(r&&r.error){res.error=r.error;if(ENVERR.test(r.error))res.masalah_lingkungan=true}
if(r&&r.hasil&&!fail)res.hasil=r.hasil;
if(extras.length)res.berkas_pendamping=extras.length;
return res;
}
async function runJs(p,src){
if(src.length>CODE_MAX)return{ok:false,error:'Skrip terlalu besar untuk dijalankan di sini (maks 20.000 karakter). Pecah menjadi beberapa berkas.'};
const r=await XT.code({lang:'js',code:src})||{};
const res={ok:!r.error,bahasa:'javascript',ms:r.ms};
if(r.output)res.keluaran=r.output;
if(r.error)res.error=r.error;else if(r.hasil)res.hasil=r.hasil;
res.catatan_bahasa='Berjalan di kotak pasir tanpa DOM, tanpa jaringan, dan tanpa import/require berkas lain.';
return res;
}
function runHtml(p,src){
const re=/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
let m,idx=0,cek=0,lewat=0;const bad=[];
while((m=re.exec(src))){
idx++;const attrs=m[1]||'',body=m[2];
if(/\bsrc\s*=/i.test(attrs)){lewat++;continue}
const ty=(/\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs)||[])[1];
if(ty&&!/^(text\/javascript|application\/javascript|text\/ecmascript)$/i.test(ty)){lewat++;continue}
if(!body.trim()){lewat++;continue}
const head=src.slice(0,m.index+m[0].indexOf('>')+1);
const mulai=head.split('\n').length;
cek++;
try{new Function(body)}
catch(e){
if(e&&e.name==='EvalError')return{ok:false,masalah_lingkungan:true,bahasa:'html',error:'Browser ini melarang pemeriksaan sintaks (EvalError).'};
bad.push({skrip_ke:idx,mulai_baris:mulai,jumlah_baris:body.split('\n').length,pesan:msg(e)});
}
}
const res={ok:!bad.length,bahasa:'html (cek sintaks)'};
if(bad.length){res.error=bad.length+' skrip inline punya kesalahan sintaks:\n'+bad.slice(0,5).map(b=>'- skrip ke-'+b.skrip_ke+' (mulai baris '+b.mulai_baris+', '+b.jumlah_baris+' baris): '+b.pesan).join('\n');res.catatan_bahasa='Browser tidak memberi nomor baris tepat. Baca bagian skrip yang disebut (ruang_baca dari baris mulai) lalu cari penyebabnya (kurung, kutip, koma, atau titik koma yang kurang).'}
else res.keluaran='Sintaks '+cek+' skrip inline valid'+(lewat?' ('+lewat+' skrip lain dilewati: eksternal/bukan JavaScript/kosong)':'')+'.';
if(res.ok)res.catatan_bahasa='Ini hanya pemeriksaan sintaks; halaman tidak dijalankan.';
return res;
}
function runJson(p,src){
try{JSON.parse(src);return{ok:true,bahasa:'json',keluaran:'Format JSON valid.'}}
catch(e){
const m=msg(e);let pos=NaN;const a=/position (\d+)/.exec(m),b=/line (\d+) column (\d+)/.exec(m);let lc='';
if(b)lc=' (baris '+b[1]+', kolom '+b[2]+')';
else if(a){pos=+a[1];const pre=src.slice(0,pos).split('\n');lc=' (baris '+pre.length+', kolom '+(pre[pre.length-1].length+1)+')'}
return{ok:false,bahasa:'json',error:m+lc};
}
}
async function runSh(p,src){
if(typeof XT.linux!=='function')return{ok:false,masalah_lingkungan:true,bahasa:'sh',error:'Terminal Linux tidak tersedia di aplikasi ini.'};
const cmd="sh <<'XJPEOF'\n"+src.replace(/\r/g,'').replace(/\n+$/,'')+'\nXJPEOF';
if(cmd.length>1500)return{ok:false,bahasa:'sh',error:'Skrip terlalu panjang untuk Terminal (maks sekitar 1.450 karakter). Pecah menjadi skrip yang lebih kecil.'};
let r;
try{r=await XT.linux({cmd})}
catch(e){const m=msg(e);return{ok:false,bahasa:'sh',masalah_lingkungan:/Izin terminal/.test(m)||undefined,error:m}}
if(!r||!r.ok)return{ok:false,bahasa:'sh',error:(r&&r.error)||'Terminal gagal menjalankan skrip'};
const t=String(r.keluaran||'');const m=/\[exit (\d+)\]\s*$/m.exec(t);
const code=m?+m[1]:null,timeout=/waktu habis/.test(t);
const res={ok:code===0&&!timeout,bahasa:'sh (BusyBox)',kode_keluar:code};
const body=t.replace(/\n?\[exit \d+\]\s*$/m,'').trim();
if(body)res.keluaran=body;
if(!res.ok)res.error=timeout?'Waktu habis (20 detik), skrip dihentikan.':'Skrip keluar dengan kode '+code+'.';
return res;
}
async function core(path){
const p=normPath(path);
if(!p)return{ok:false,error:'Path kosong'};
const kind=RUNX[extOf(p)];
if(!kind)return{ok:false,berkas:p,tidak_didukung:true,error:'Jenis berkas ".'+extOf(p)+'" belum bisa dijalankan. Didukung: .py, .js, .sh, .html/.htm (cek sintaks skrip inline), .json (cek format).'};
let list;
try{list=await WS.tools.ruang_daftar({})}catch(e){return{ok:false,berkas:p,masalah_lingkungan:true,error:'Ruang kerja tidak bisa dibaca: '+msg(e)}}
let f=(list.berkas||[]).find(x=>x.path===p);
if(!f){
try{await WS.tools.ruang_baca({path:p});f={path:p,ukuran:0}}
catch(e){return{ok:false,berkas:p,error:msg(e)}}
}
if(kind==='py'&&f.ukuran>CODE_MAX-1500)return{ok:false,berkas:p,bahasa:'python',error:'Berkas terlalu besar untuk dijalankan di sini (sekitar '+f.ukuran+' karakter; batas sekitar 14.000). Pecah menjadi beberapa berkas.'};
if((kind==='js')&&f.ukuran>CODE_MAX)return{ok:false,berkas:p,bahasa:'javascript',error:'Berkas terlalu besar untuk dijalankan di sini (maks 20.000 karakter).'};
let src;
try{src=await readFull(p)}catch(e){return{ok:false,berkas:p,error:'Gagal membaca berkas: '+msg(e)}}
let r;
try{
r=kind==='py'?await runPy(p,src,list):kind==='js'?await runJs(p,src):kind==='sh'?await runSh(p,src):kind==='html'?runHtml(p,src):runJson(p,src);
}catch(e){r={ok:false,error:msg(e)}}
r.berkas=p;
if(r.keluaran)r.keluaran=SANT(cut(r.keluaran,3500));
if(r.error)r.error=SANT(cut(r.error,2500));
if(r.hasil)r.hasil=SANT(cut(r.hasil,800));
return r;
}
let sess=null;
const snaps=new Map();
async function snap(p){p=normPath(p);if(!p||snaps.has(p)||snaps.size>=20)return;try{snaps.set(p,await readFull(p))}catch(e){}}
const endSess=()=>{
if(!sess)return;
try{if(sess.old==null)lsDel('xbot_maxstep');else lsSet('xbot_maxstep',sess.old);lsDel('xjp_old')}catch(e){}
sess=null;try{document.dispatchEvent(new Event('xjp-end'))}catch(e){}
};
const watch=()=>{
let seen=false,quiet=0;const t0=Date.now();
const tick=()=>{
if(!sess)return;
const sd=document.getElementById('sd'),busy=!!(sd&&sd.dataset.b);
if(busy){seen=true;quiet=0}else if(seen||Date.now()-t0>20000)quiet++;
if(quiet>=2||Date.now()-t0>15*60000){endSess();return}
setTimeout(tick,1000);
};
setTimeout(tick,1000);
};
function kirimKeChat(text,max){
const tx=document.getElementById('tx'),sd=document.getElementById('sd');
if(!tx||!sd)return'Kolom chat tidak ditemukan.';
if(sd.dataset.b)return'Bot masih menjawab. Tunggu selesai atau tekan ■ dulu.';
if(window.__sendPre||window.__eyeSweeping)return'Aplikasi sedang menyiapkan kamera. Coba lagi sebentar.';
endSess();
const old=lsGet('xbot_maxstep');
lsSet('xjp_old',JSON.stringify({v:old}));lsSet('xbot_maxstep','12');
sess={max,used:0,old};
const sm=document.getElementById('sm');if(sm&&!sm.hidden)sm.hidden=true;
if(document.body.classList.contains('o')){const mb=document.getElementById('mb');if(mb)mb.click()}
const draft=tx.value;
tx.value=text;try{tx.dispatchEvent(new Event('input',{bubbles:true}))}catch(e){}
sd.click();
setTimeout(()=>{try{if(draft&&!tx.value)tx.value=draft}catch(e){}},500);
watch();return'';
}
const wsMsg=(p,max)=>'▶ Jalankan & perbaiki sendiri: '+p+' (ruang kerja, maks '+max+' percobaan)';
async function jalankan(a){
a=a||{};
const path=normPath(a.path);
if(!path)throw new Error('Path kosong. Contoh: {"path":"app.py"}');
if(sess){
sess.used++;
if(sess.used>sess.max)return{ok:false,berkas:path,batas_percobaan:true,error:'Batas '+sess.max+' percobaan sudah tercapai.',catatan:'Berhenti memanggil ruang_jalankan. Jelaskan ke pengguna apa yang sudah diperbaiki dan masalah apa yang tersisa.'};
}
let diedit=null;
if(Array.isArray(a.edits)&&a.edits.length){
const ep=a.edit_path?normPath(a.edit_path):path;
try{
await snap(ep);
const e=await WS.tools.ruang_edit({path:ep,edits:a.edits});
diedit={path:ep,penggantian:e.penggantian,baris_pertama:e.baris_pertama};
}catch(er){
if(sess)sess.used--;
return{ok:false,tahap:'edit',berkas:path,error:SANT(msg(er)),catatan:'Edit gagal, berkas belum dijalankan. Baca ulang bagian itu dengan ruang_baca, salin teks "cari" persis, lalu panggil lagi.'};
}
}
const r=await core(path);
if(a.percobaan!=null)r.percobaan=a.percobaan;
if(sess)r.sisa_percobaan=Math.max(0,sess.max-sess.used);
if(diedit)r.edit_diterapkan=diedit;
if(r.ok)r.catatan='Lolos tanpa error. Berhenti dan laporkan hasilnya.';
else if(r.masalah_lingkungan)r.catatan='Ini masalah lingkungan, bukan bug di kode. Jangan mengubah kode; jelaskan masalahnya ke pengguna.';
else if(r.tidak_didukung)r.catatan='Jenis berkas ini tidak bisa dijalankan. Jelaskan ke pengguna.';
else r.catatan='Gagal. Cari penyebab di kode (ruang_baca/ruang_cari), lalu panggil ruang_jalankan lagi dengan "edits" dan "percobaan" berikutnya. Kalau tidak ada lagi yang bisa diperbaiki, berhenti dan jelaskan.';
return r;
}
const prevRun=XT.run;
XT.run=async function(name,args){
if(name==='ruang_jalankan'){
try{const sps=document.querySelectorAll('#ms .stt span'),sp=sps[sps.length-1];if(sp&&sp.isConnected&&/^(.*? )?sedang /.test(sp.textContent))sp.textContent='sedang menjalankan berkas: '+String((args&&args.path)||'').slice(0,30)+'...'}catch(e){}
return jalankan(args||{});
}
return prevRun.apply(this,arguments);
};
const MK='[Jalankan & perbaiki]';
const lastUser=b=>{const ms=Array.isArray(b.messages)?b.messages:[];for(let i=ms.length-1;i>=0;i--)if(ms[i]&&ms[i].role==='user'){const c=ms[i].content;return typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):''}return''};
const briefHint=()=>'\n\n'+MK+' Alat tambahan ruang kerja: <tool>{"name":"ruang_jalankan","args":{"path":"app.py","percobaan":1}}</tool> menjalankan berkas (.py Python, .js JavaScript, .sh lewat Terminal bila diizinkan, .html = cek sintaks skrip inline, .json = cek format) dan mengembalikan ok, keluaran, atau error beserta baris. Untuk menjalankan lalu memperbaiki: panggil lagi dengan "edits":[{"cari":"teks persis","ganti":"teks baru"}] (diterapkan lalu langsung dijalankan dalam satu langkah) dan naikkan "percobaan" setiap kali; berhenti saat ok:true atau setelah 5 percobaan. Python berjalan di browser tanpa internet, maks 10 detik; berkas .py/.csv/.json kecil lain di ruang kerja ikut tersedia untuk import dan open().';
const wsHint=(p,n)=>'\n\n'+MK+' Pengguna menekan tombol "Jalankan & perbaiki sendiri" untuk berkas '+JSON.stringify(p)+' di ruang kerja (maks '+n+' percobaan). Kerjakan sampai selesai tanpa bertanya:'
+'\n1. Panggil <tool>{"name":"ruang_jalankan","args":{"path":'+JSON.stringify(p)+',"percobaan":1}}</tool>.'
+'\n2. Jika ok:true, berhenti dan laporkan hasilnya (jangan mengubah apa pun).'
+'\n3. Jika ok:false: baca bagian bermasalah dengan ruang_baca ("nomor":true, sekitar baris pada traceback) bila perlu, tentukan penyebabnya, lalu panggil ruang_jalankan lagi dengan "percobaan" berikutnya dan "edits":[{"cari":"teks persis dari berkas","ganti":"teks baru"}] (diterapkan lalu langsung dijalankan). Bila bug ada di berkas lain, tambahkan "edit_path".'
+'\n4. Satu alat per langkah. Perbaiki seminimal mungkin: jangan menulis ulang berkas, jangan mengubah perilaku yang sudah benar, jangan menghapus pemeriksaan atau tes agar lolos.'
+'\n5. Jika masalah_lingkungan:true (mis. Python gagal dimuat karena tanpa internet, atau izin Terminal belum aktif) jangan mengubah kode; jelaskan masalahnya. Jika batas_percobaan:true, berhenti.'
+'\n6. Setelah selesai ringkas: error awal, perbaikan (berkas dan baris), hasil akhir. Beri tahu bahwa perubahan bisa dibatalkan lewat tombol "Kembalikan ke sebelum diperbaiki" di Pengaturan > Jalankan & Perbaiki Sendiri.';
const termHint=(cmd,n)=>'\n\n'+MK+' Pengguna menekan tombol "Jalankan & perbaiki sendiri" di Terminal Linux untuk perintah: '+cmd+' (maks '+n+' percobaan). Kerjakan sampai selesai tanpa bertanya:'
+'\n1. Jalankan lewat alat linux: <tool>{"name":"linux","args":{"cmd":'+JSON.stringify(cmd)+'}}</tool>.'
+'\n2. Jika keluaran berakhir [exit 0] tanpa pesan error, berhenti dan laporkan hasilnya.'
+'\n3. Jika gagal, selidiki dengan perintah singkat (ls, cat, sed -n \'1,40p\' berkas), perbaiki berkas lewat shell (sed -i, atau cat > berkas <<\'EOF\' ... EOF untuk berkas kecil), lalu jalankan ulang. Satu alat per langkah, perubahan sekecil mungkin.'
+'\n4. Batasan: BusyBox 32-bit tanpa python/apt/internet; satu perintah maks 1.500 karakter dan 20 detik; berkas di terminal hilang bila halaman ditutup. Jangan menghapus pemeriksaan atau tes agar lolos.'
+'\n5. Setelah selesai ringkas: error awal, apa yang diubah, hasil akhir. Jika masih gagal setelah '+n+' percobaan, jelaskan sisa masalah.';
const prevG=window.galeriSysFor;
window.galeriSysFor=function(b){
let s='';
try{s=typeof prevG==='function'?(prevG.apply(this,arguments)||''):''}catch(e){s=''}
try{
if(b&&!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]')&&!String(s).includes(MK)){
const u=lastUser(b).trim();
const mt=/▶ Jalankan & perbaiki sendiri \(Terminal, maks (\d+) percobaan\): ([\s\S]+)$/.exec(u);
const mw=!mt&&/▶ Jalankan & perbaiki sendiri: (.+?) \(ruang kerja, maks (\d+) percobaan\)\s*$/.exec(u);
if(mt)s=String(s)+termHint(mt[2],mt[1]);
else if(mw)s=String(s)+wsHint(mw[1],mw[2]);
else if(String(s).includes('[Ruang kerja virtual]'))s=String(s)+briefHint();
}
}catch(e){}
return s;
};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const getMax=()=>{const n=parseInt(lsGet('xjp_max'),10);return n===3||n===5||n===8?n:5};
const sm=document.getElementById('sm');
let curCard=null;
document.addEventListener('xjp-end',()=>{try{if(curCard&&curCard.isConnected)curCard._r()}catch(e){}});
const build=()=>{
if(!sm||sm.hidden)return;
const ex=sm.querySelector('#xjpui');if(ex){try{ex._r()}catch(e){}return}
const w=el('div');w.id='xjpui';
w.appendChild(el('h3',null,'Jalankan & Perbaiki Sendiri'));
w.appendChild(el('p','xj-p','Pilih berkas dari Ruang Kerja. Bot menjalankannya, membaca error, memperbaiki, lalu menjalankan ulang sampai lolos atau percobaan habis. Didukung: .py, .js, .sh (lewat Terminal Linux), .html (cek sintaks skrip), .json (cek format).'));
const box=el('div','xj-box');w.appendChild(box);
const sel=el('select');sel.setAttribute('aria-label','Berkas');box.appendChild(sel);
const r0=el('div','xj-row');
r0.appendChild(el('span','xj-l','Maks percobaan'));
const mx=el('select','xj-n');[3,5,8].forEach(n=>{const o=el('option',null,String(n));o.value=n;mx.appendChild(o)});mx.value=String(getMax());mx.onchange=()=>lsSet('xjp_max',mx.value);
r0.appendChild(mx);box.appendChild(r0);
const r1=el('div','xj-row'),bR=el('button','xj-b','▶ Jalankan'),bF=el('button','xj-b pri','🔧 Jalankan & perbaiki sendiri');
r1.appendChild(bR);r1.appendChild(bF);box.appendChild(r1);
const r2=el('div','xj-row'),bU=el('button','xj-b','↩ Kembalikan ke sebelum diperbaiki');r2.appendChild(bU);box.appendChild(r2);
const st=el('div','xj-s');box.appendChild(st);
const out=el('pre','xj-o');box.appendChild(out);
const show=(txt,bad)=>{out.textContent=txt;out.classList.toggle('bad',!!bad)};
let busy=false;
const refresh=async()=>{
try{
const cur=sel.value;const l=await WS.tools.ruang_daftar({});
const fs=(l.berkas||[]).filter(x=>RUNX[extOf(x.path)]).sort((a,b)=>a.path<b.path?-1:1);
sel.textContent='';
if(!fs.length){const o=el('option',null,'(belum ada berkas yang bisa dijalankan)');o.value='';sel.appendChild(o);sel.disabled=bR.disabled=bF.disabled=true}
else{fs.forEach(x=>{const o=el('option',null,x.path+'  ·  '+x.baris+' baris');o.value=x.path;sel.appendChild(o)});if(cur&&fs.some(x=>x.path===cur))sel.value=cur;sel.disabled=busy;bR.disabled=bF.disabled=busy}
}catch(e){sel.textContent='';sel.disabled=bR.disabled=bF.disabled=true}
bU.disabled=!snaps.size;
};
w._r=refresh;
const fmt=r=>{
let s=(r.ok?'✅ Lolos':'❌ Gagal')+(r.bahasa?' · '+r.bahasa:'')+(r.ms!=null?' · '+r.ms+' ms':'')+'\n';
if(r.keluaran)s+='\n'+r.keluaran+'\n';
if(r.hasil)s+='\n=> '+r.hasil+'\n';
if(r.error)s+='\n'+r.error+'\n';
if(r.grafik)s+='\n'+r.grafik+'\n';
if(r.catatan_bahasa)s+='\n('+r.catatan_bahasa+')\n';
return s.trim();
};
bR.onclick=async()=>{
if(busy||!sel.value)return;busy=true;bR.disabled=bF.disabled=sel.disabled=true;st.textContent='Menjalankan '+sel.value+'… (Python pertama kali butuh internet dan bisa agak lama)';show('');
try{const r=await core(sel.value);show(fmt(r),!r.ok);st.textContent=''}
catch(e){show('Gagal: '+msg(e),true);st.textContent=''}
busy=false;refresh();
};
bF.onclick=async()=>{
if(busy||!sel.value)return;const p=sel.value;
busy=true;bR.disabled=bF.disabled=sel.disabled=true;
try{
snaps.clear();await snap(p);
const err=kirimKeChat(wsMsg(p,getMax()),getMax());
if(err){st.textContent=err;snaps.clear()}
else st.textContent='';
}catch(e){st.textContent='Gagal memulai: '+msg(e)}
busy=false;refresh();
};
bU.onclick=async()=>{
if(!snaps.size)return;
if(!confirm('Kembalikan '+snaps.size+' berkas ke kondisi sebelum perbaikan otomatis? Perubahan sesudahnya (termasuk yang Anda buat sendiri) akan hilang.'))return;
let n=0,bad=0;
for(const [p,t] of [...snaps]){try{await WS.tools.ruang_tulis({path:p,isi:t});n++}catch(e){bad++}}
if(!bad)snaps.clear();
st.textContent=n+' berkas dikembalikan'+(bad?', '+bad+' gagal':'')+'.';refresh();
};
curCard=w;
const anchor=sm.querySelector('#xwsui');
if(anchor&&anchor.parentNode===sm)sm.insertBefore(w,anchor.nextSibling);else sm.appendChild(w);
refresh();
};
if(sm)new MutationObserver(build).observe(sm,{attributes:true,attributeFilter:['hidden'],childList:true});
try{
const ov=document.getElementById('xtm');
const ti=ov&&ov.querySelector('.xtm-ti');
if(ov&&ti&&ti.parentNode){
const bar=el('div','xjp-tbar'),tb=el('button',null,'🔧 Jalankan & perbaiki sendiri'),hint=el('span',null,'Ketik perintah atau nama berkas ruang kerja di kotak bawah, lalu tekan tombol ini.');
tb.type='button';bar.appendChild(tb);bar.appendChild(hint);ti.parentNode.insertBefore(bar,ti);
const tin=ov.querySelector('#xtm-in'),stt=ov.querySelector('#xtm-st'),chk=ov.querySelector('#xtm-bot');
const flash=m=>{if(!stt)return;const o=stt.textContent;stt.textContent=m;setTimeout(()=>{if(stt.textContent===m)stt.textContent=o},3500)};
let tbusy=false;
tb.onclick=async()=>{
if(tbusy)return;
const v=((tin&&tin.value)||'').trim();
if(!v){flash('Ketik perintah atau nama berkas dulu');return}
tbusy=true;
try{
const p=normPath(v);let isWs=false;
if(RUNX[extOf(p)]){try{const l=await WS.tools.ruang_daftar({});isWs=(l.berkas||[]).some(x=>x.path===p)}catch(e){}}
if((!isWs||extOf(p)==='sh')&&chk&&!chk.checked){flash('Centang "Izinkan bot" dulu');return}
const max=getMax();
const text=isWs?wsMsg(p,max):'▶ Jalankan & perbaiki sendiri (Terminal, maks '+max+' percobaan): '+v;
snaps.clear();if(isWs)await snap(p);
ov.classList.remove('show');
const err=kirimKeChat(text,max);
if(err){ov.classList.add('show');flash(err);snaps.clear();return}
if(tin)tin.value='';
}finally{tbusy=false}
};
}
}catch(e){try{console.warn('Tombol terminal tidak aktif:',e)}catch(_){}}
window.XJP={jalankan,core,sesi:()=>sess&&{max:sess.max,used:sess.used},cadangan:()=>[...snaps.keys()]};
}catch(e){try{console.warn('Jalankan & perbaiki sendiri tidak aktif:',e)}catch(_){}}
})();