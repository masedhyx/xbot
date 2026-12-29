(()=>{
'use strict';
if(window.__BSMART11) return;
const A=window.__BS_API;
if(!A||typeof cfg==='undefined'||typeof HIDE==='undefined'){ console.warn('Bot Smart: prasyarat tidak ditemukan, tidak diaktifkan'); return; }
window.__BSMART11=1;
const KEY='xbot_bsmart11';
const BS={on:false};
try{ BS.on=JSON.parse(localStorage.getItem(KEY)||'{}').on===true }catch(e){ BS.on=false }
const saveBS=()=>{ try{ localStorage.setItem(KEY,JSON.stringify({on:BS.on})) }catch(e){} };
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clip=(x,n=100)=>{ x=String(x==null?'':x).replace(/\s+/g,' ').trim(); return x.length<=n?x:x.slice(0,n-1)+'…' };
const plain=s=>String(s==null?'':s).replace(/\[[^\]]*\]/g,'').replace(/[*_`#>~|]+/g,'').replace(/\s+/g,' ').trim();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const ids=()=>cfg.bots.map((_,i)=>i).filter(i=>!HIDE.includes(i));
const nm=i=>cfg.bots[i]?cfg.bots[i].name:'Bot';
const MARK='[Bot Smart]', MARK_TUGAS='[TUGAS KHUSUS]';
const lastUserTxt=()=>{ const L=A.getLOG(); for(let j=L.length-1;j>=0;j--){ if(L[j].f===-1&&L[j].k==='user') return String(L[j].full||'') } return '' };
const CTX=[];
const CK='xbot_bscomp';
let COMP={}; try{ COMP=JSON.parse(localStorage.getItem(CK)||'{}')||{} }catch(e){ COMP={} }
const saveComp=()=>{ try{ localStorage.setItem(CK,JSON.stringify(COMP)) }catch(e){ throw new Error('Penyimpanan browser penuh') } };
const drive=i=>COMP[i]||(COMP[i]={});
const cname=n=>String(n==null?'':n).trim().replace(/[^\w.\- ()]/g,'_').slice(0,40);
const curBot=()=>{ if(!CTX.length) throw new Error('Komputer pribadi hanya untuk bot di panel/Ruang Bot'); return CTX[CTX.length-1] };
const isKoding=i=>!!(cfg.role&&cfg.role[i]==='koding');
const XTO=window.XT;
const FX={buka_komp:['scan','fokus'],ketik:['ketik','fokus'],kode:['analyze','teliti'],simpan:['berkas','ketik'],bukaf:['read','berkas'],kirim:['berkas','fokus'],bacaf:['read','teliti'],terjemah:['read','ketik'],gambar:['look','scan'],api:['search','scan']};
const DYN=[]; const PREV=new Map(); const OPENED=new Set();
function stat(i,label,fx){
try{
if(!A.STG) return;
if(!A.STG[label]){ A.STG[label]=[fx,label]; DYN.push(label); while(DYN.length>40) delete A.STG[DYN.shift()] }
if(!PREV.has(i)) PREV.set(i,A.getS(i));
A.setS(i,label);
}catch(e){}
}
function statEnd(i){
try{
OPENED.delete(i);
if(!PREV.has(i)) return;
const p=PREV.get(i); PREV.delete(i);
if(p&&p.s) A.setS(i,p.s,p.f); else A.clr(i);
}catch(e){}
}
const TSTAT={code:['menjalankan kode di komputer',FX.kode],simpan:['menyimpan berkas di komputer',FX.simpan],buka:['membuka berkas di komputer',FX.bukaf],hapus:['membereskan berkas di komputer',FX.kirim],kirim:['mengirim berkas ke Ruang Bot',FX.kirim],berkas_baca:['membaca berkas bersama',FX.bacaf],terjemah:['menerjemahkan teks',FX.terjemah],cari_gambar:['mencari gambar',FX.gambar],http_get:['mengambil data dari API',FX.api]};
const COMPUTER=new Set(['terminal','code','simpan','buka','hapus','kirim','berkas_baca']);
async function withStatus(i,name,fn){
if(COMPUTER.has(name)&&!OPENED.has(i)){ OPENED.add(i); stat(i,'membuka komputer',FX.buka_komp); await wait(650) }
const m=TSTAT[name]; if(m) stat(i,m[0],m[1]);
return fn();
}
function putFile(i,n,t,tambah){
const d=drive(i); n=cname(n); if(!n) throw new Error('nama berkas kosong');
const v=(tambah&&d[n]?d[n].t:'')+t;
if(v.length>80000) throw new Error(n+': melebihi 80.000 karakter');
if(!d[n]&&Object.keys(d).length>=30) throw new Error('komputer penuh (maks 30 berkas)');
d[n]={t:v,ts:Date.now()};
}
const fnm=a=>cname(String(a==null?'':a).replace(/^(\.\/|~\/|\/home\/[^/]+\/)/,''));
function shTok(line){
const T=[]; let cur='',has=false,q=null;
const push=()=>{ if(has){ T.push({w:cur}); cur='';has=false } };
for(let k=0;k<line.length;k++){
const c=line[k];
if(q){ if(c===q) q=null; else if(c==='\\'&&q==='"'&&k+1<line.length&&/["\\$`]/.test(line[k+1])) cur+=line[++k]; else cur+=c; continue }
if(c==='"'||c==="'"){ q=c; has=true; continue }
if(c===' '||c==='\t'||c==='\n'){ push(); continue }
if(c==='|'){ push(); if(line[k+1]==='|'){ k++; T.push({op:'||'}) } else T.push({op:'|'}); continue }
if(c==='&'&&line[k+1]==='&'){ push(); k++; T.push({op:'&&'}); continue }
if(c===';'){ push(); T.push({op:';'}); continue }
if(c==='>'){ push(); if(line[k+1]==='>'){ k++; T.push({op:'>>'}) } else T.push({op:'>'}); continue }
cur+=c; has=true;
}
if(q) throw new Error('tanda kutip tidak ditutup');
push(); return T;
}
const numArg=(a,def)=>{ const n=parseInt(a,10); return isNaN(n)?def:n };
async function shCmd(i,argv,stdin,ctxo){
const d=drive(i),c=argv[0],a=argv.slice(1);
const flags=a.filter(x=>/^-[a-zA-Z]+$/.test(x)).join('').replace(/-/g,''),rest=a.filter(x=>!/^-[a-zA-Z]+$/.test(x));
const E=(m,code=1)=>({out:'',err:m,code});
const O=t=>({out:t,err:'',code:0});
const readF=n=>{ const f=d[fnm(n)]; return f?f.t:null };
switch(c){
case 'help': return O('Perintah: ls [-l], cat, echo, touch, rm, cp, mv, head, tail, wc, grep [-i -n -c -v], sort [-r -n -u], uniq [-c], cut -d X -f N, date, pwd, whoami, curl URL, node berkas.js (khusus bot koding). Pipa | dan > >> && ; didukung.\n');
case 'pwd': return O('/home/'+nm(i).replace(/\s+/g,'_').toLowerCase()+'\n');
case 'whoami': return O(nm(i)+'\n');
case 'date': return O(new Date().toString()+'\n');
case 'clear': return O('');
case 'ls': { const k=Object.keys(d).sort(); if(flags.includes('l')) return O(k.map(n=>String(d[n].t.length).padStart(7)+' '+n).join('\n')+(k.length?'\n':'')); return O(k.join('\n')+(k.length?'\n':'')) }
case 'echo': return O(rest.join(' ')+'\n');
case 'cat': { if(!rest.length) return O(stdin||''); let o='',er=''; for(const n of rest){ const t=readF(n); if(t==null) er+='cat: '+n+': tidak ada berkas itu\n'; else o+=t+(t.endsWith('\n')?'':'\n') } return {out:o,err:er,code:er?1:0} }
case 'touch': for(const n of rest){ if(!d[fnm(n)]) putFile(i,n,'',false) } return O('');
case 'rm': { let er=''; for(const n of rest){ if(d[fnm(n)]) delete d[fnm(n)]; else if(!flags.includes('f')) er+='rm: '+n+': tidak ada berkas itu\n' } return {out:'',err:er,code:er?1:0} }
case 'cp': case 'mv': { if(rest.length!==2) return E(c+': format: '+c+' asal tujuan'); const t=readF(rest[0]); if(t==null) return E(c+': '+rest[0]+': tidak ada berkas itu'); putFile(i,rest[1],t,false); if(c==='mv'&&fnm(rest[0])!==fnm(rest[1])) delete d[fnm(rest[0])]; return O('') }
case 'head': case 'tail': { let n=10; const ni=a.indexOf('-n'),nj=a.findIndex(x=>/^-n\d+$/.test(x)); if(ni>=0) n=numArg(a[ni+1],10); else if(nj>=0) n=numArg(a[nj].slice(2),10); else { const m=a.find(x=>/^-\d+$/.test(x)); if(m) n=-parseInt(m,10) } const f=rest.filter(x=>!(ni>=0&&x===a[ni+1])&&!/^-\d+$/.test(x)&&!/^-n\d+$/.test(x))[0]; const t=f?readF(f):stdin; if(t==null) return E(c+': '+f+': tidak ada berkas itu'); const L=t.split('\n'); if(L[L.length-1]==='') L.pop(); return O((c==='head'?L.slice(0,n):L.slice(-n)).join('\n')+(L.length?'\n':'')) }
case 'wc': { const f=rest[0],t=f?readF(f):stdin; if(t==null) return E('wc: '+f+': tidak ada berkas itu'); const l=t?t.split('\n').length-(t.endsWith('\n')?1:0):0,w=(t.trim()?t.trim().split(/\s+/).length:0),ch=t.length; const parts=[]; if(!flags||flags.includes('l')) parts.push(l); if(!flags||flags.includes('w')) parts.push(w); if(!flags||flags.includes('c')) parts.push(ch); return O(parts.join(' ')+(f?' '+f:'')+'\n') }
case 'grep': { const pat=rest[0]; if(pat==null) return E('grep: pola kosong'); let re; try{ re=new RegExp(pat,flags.includes('i')?'i':'') }catch(e){ re=new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),flags.includes('i')?'i':'') } const files=rest.slice(1); const src=files.length?files.map(n=>[n,readF(n)]):[[null,stdin]]; let out='',cnt=0; for(const [n,t] of src){ if(t==null) return E('grep: '+n+': tidak ada berkas itu'); t.split('\n').forEach((ln,ix)=>{ if(ix===t.split('\n').length-1&&ln==='') return; const hit=re.test(ln); if(hit!==flags.includes('v')){ cnt++; out+=(files.length>1?n+':':'')+(flags.includes('n')?(ix+1)+':':'')+ln+'\n' } }) } return O(flags.includes('c')?cnt+'\n':out) }
case 'sort': { const f=rest[0],t=f?readF(f):stdin; if(t==null) return E('sort: '+f+': tidak ada berkas itu'); let L=t.split('\n'); if(L[L.length-1]==='') L.pop(); L.sort(flags.includes('n')?(x,y)=>parseFloat(x)-parseFloat(y)||(x<y?-1:x>y?1:0):(x,y)=>x<y?-1:x>y?1:0); if(flags.includes('r')) L.reverse(); if(flags.includes('u')) L=L.filter((x,k)=>k===0||x!==L[k-1]); return O(L.join('\n')+(L.length?'\n':'')) }
case 'uniq': { const f=rest[0],t=f?readF(f):stdin; if(t==null) return E('uniq: '+f+': tidak ada berkas itu'); const L=t.split('\n'); if(L[L.length-1]==='') L.pop(); const R=[]; for(const x of L){ if(R.length&&R[R.length-1][0]===x) R[R.length-1][1]++; else R.push([x,1]) } return O(R.map(r=>flags.includes('c')?String(r[1]).padStart(4)+' '+r[0]:r[0]).join('\n')+(R.length?'\n':'')) }
case 'cut': { let dl='\t',fl='1',skip=new Set(); a.forEach((x,k)=>{ if(x==='-d'){ dl=a[k+1]==null?'\t':a[k+1]; skip.add(k);skip.add(k+1) } else if(/^-d.+/.test(x)){ dl=x.slice(2); skip.add(k) } else if(x==='-f'){ fl=a[k+1]||'1'; skip.add(k);skip.add(k+1) } else if(/^-f.+/.test(x)){ fl=x.slice(2); skip.add(k) } }); const fs=String(fl).split(',').map(x=>parseInt(x,10)-1); const f=a.filter((x,k)=>!skip.has(k))[0],t=f?readF(f):stdin; if(t==null) return E('cut: '+f+': tidak ada berkas itu'); const L=t.split('\n'); if(L[L.length-1]==='') L.pop(); return O(L.map(x=>{ const p=x.split(dl); return fs.map(k=>p[k]==null?'':p[k]).join(dl) }).join('\n')+(L.length?'\n':'')) }
case 'curl': { const u=rest.find(x=>/^https?:/i.test(x)); if(!u) return E('curl: URL https belum diberikan'); stat(i,'mengambil data dari API',FX.api); try{ const r=await XTO.http_get({url:u}); return O(r.teks+(r.dipotong?'\n…(dipotong)':'')+'\n') }catch(e){ return E('curl: '+((e&&e.message)||e),6) } }
case 'node': { if(!isKoding(i)) return E('node: hanya untuk bot koding'); const n=rest[0]; const t=n?readF(n):null; if(t==null) return E('node: '+n+': tidak ada berkas itu'); stat(i,'menjalankan kode di komputer',FX.kode); const o={}; for(const k in d) o[k]=d[k].t; const r=await XTO.code({lang:'js',code:'const DATA='+JSON.stringify(o)+';\n'+t}); let out=(r&&r.output?r.output+'\n':'')+(r&&r.hasil!==undefined?String(typeof r.hasil==='string'?r.hasil:JSON.stringify(r.hasil))+'\n':''); if(r&&r.error) return {out,err:'node: '+r.error+'\n',code:1}; return O(out) }
case 'python': case 'python3': case 'pip': case 'npm': case 'sudo': return E(c+': tidak tersedia di komputer ini (gunakan node untuk menjalankan kode)',127);
default: return E(c+': perintah tidak dikenal (ketik help)',127);
}
}
async function shRun(i,line){
const T=shTok(String(line||'')); if(!T.length) return {keluaran:'',kode:0};
let seq=[[]]; for(const t of T){ if(t.op===';'||t.op==='&&'||t.op==='||'){ seq.push(t.op); seq.push([]) } else seq[seq.length-1].push(t) }
let out='',lastCode=0,n=0;
for(let k=0;k<seq.length;k+=2){
const op=k>0?seq[k-1]:';'; if(op==='&&'&&lastCode!==0) continue; if(op==='||'&&lastCode===0) continue;
const pipe=[[]]; for(const t of seq[k]){ if(t.op==='|') pipe.push([]); else pipe[pipe.length-1].push(t) }
let stdin='',res={out:'',err:'',code:0},redir=null;
for(const seg of pipe){
const argv=[]; let rd=null;
for(let x=0;x<seg.length;x++){ const t=seg[x]; if(t.op==='>'||t.op==='>>'){ const nx=seg[x+1]; if(!nx||nx.op) throw new Error('nama berkas tujuan hilang setelah '+t.op); rd={m:t.op,f:nx.w}; x++ } else if(t.op) throw new Error('sintaks tidak dikenal: '+t.op); else argv.push(t.w) }
if(!argv.length) continue;
if(++n>10) throw new Error('maksimal 10 perintah per panggilan');
res=await shCmd(i,argv,stdin,{}); stdin=res.out; redir=rd;
if(res.err) out+=res.err+(res.err.endsWith('\n')?'':'\n');
}
if(redir){ putFile(i,redir.f,res.out,redir.m==='>>'); res.out='' }
out+=res.out; lastCode=res.code;
}
out=out.length>4000?out.slice(0,4000)+'\n…(keluaran dipotong)':out;
return {keluaran:out,kode:lastCode};
}
if(XTO){
XTO.terjemah=async({teks,ke='Inggris',dari='otomatis'})=>{
teks=String(teks||'').trim(); if(!teks) throw new Error('Teks kosong');
const i=ids()[0]; if(i==null) throw new Error('Tidak ada bot');
const r=await A.get.call()(i,{sys:'Kamu penerjemah profesional. Terjemahkan teks dari pengguna ke bahasa '+ke+(dari&&dari!=='otomatis'?' (bahasa asal: '+dari+')':'')+'. Pertahankan makna, nada, format, dan nama diri. Balas HANYA hasil terjemahan, tanpa penjelasan dan tanpa tanda kutip tambahan.',user:teks.slice(0,3000),mode:'off',to:25000});
const t=r&&r.text?String(r.text).replace(/\[simpan_memori:[^\]]*\]/gi,'').trim():'';
if(!t) throw new Error('Terjemahan gagal, coba lagi');
return {ke,hasil:t.slice(0,3500)};
};
XTO.cari_gambar=async({q})=>{
q=String(q||'').trim(); if(!q) throw new Error('Kata kunci kosong');
if(!window.STK||typeof STK.find!=='function') throw new Error('Pencarian gambar tidak tersedia');
const out=[],seen=new Set();
for(let n=0;n<4&&out.length<3;n++){
try{ const x=await STK.find(q,'foto'); if(x&&x.src&&!seen.has(x.src)){ seen.add(x.src); out.push({url:x.src,oleh:x.by||'',sumber:x.name||''}) } }catch(e){}
}
if(!out.length) throw new Error('Tidak menemukan gambar untuk "'+q+'"');
return {q,hasil:out,cara:'Tampilkan dengan menulis [foto: URL] di baris terpisah.'};
};
XTO.berkas_baca=async({nama,mulai=0,ukuran})=>{
const F=A.files(); if(!F.length) throw new Error('Belum ada berkas bersama');
const k=String(nama||'').trim().toLowerCase();
const f=(k&&(F.find(x=>x.name.toLowerCase()===k)||F.find(x=>x.name.toLowerCase().includes(k))))||(!k?F[F.length-1]:null);
if(!f) throw new Error('Berkas "'+nama+'" tidak ada. Yang ada: '+F.map(x=>x.name).join(', '));
if(!f.text) throw new Error(f.name+' bukan berkas teks (gambar/video/audio)');
const o=Math.max(0,parseInt(mulai)||0),n=pageSize(ukuran),t=f.text.slice(o,o+n);
return {nama:f.name,total:f.text.length,mulai:o,teks:t,lanjut:o+n<f.text.length?o+n:null};
};
XTO.simpan=async({nama,isi,tambah})=>{
const i=curBot(),d=drive(i),n=cname(nama); if(!n) throw new Error('Nama berkas kosong');
const t=(tambah&&d[n]?d[n].t:'')+String(isi==null?'':isi);
if(t.length>80000) throw new Error('Berkas maksimal 80.000 karakter');
if(!d[n]&&Object.keys(d).length>=30) throw new Error('Komputermu penuh (maks 30 berkas), hapus dulu yang tidak dipakai');
d[n]={t,ts:Date.now()}; saveComp();
return {ok:true,nama:n,ukuran:t.length};
};
XTO.buka=async({nama,mulai=0,ukuran})=>{
const i=curBot(),d=drive(i),n=cname(nama);
if(!n) return {berkas:Object.keys(d).map(k=>({nama:k,ukuran:d[k].t.length}))};
const f=d[n]||d[Object.keys(d).find(k=>k.toLowerCase().includes(n.toLowerCase()))||''];
if(!f) throw new Error('Berkas "'+nama+'" tidak ada. Yang ada: '+(Object.keys(d).join(', ')||'(kosong)'));
const o=Math.max(0,parseInt(mulai)||0),pn=pageSize(ukuran);
return {nama:n,total:f.t.length,mulai:o,teks:f.t.slice(o,o+pn),lanjut:o+pn<f.t.length?o+pn:null};
};
XTO.hapus=async({nama})=>{
const i=curBot(),d=drive(i),n=cname(nama);
if(!d[n]) throw new Error('Berkas "'+nama+'" tidak ada');
delete d[n]; saveComp(); return {ok:true,dihapus:n};
};
XTO.kirim=async({nama})=>{
const i=curBot(),d=drive(i),n=cname(nama);
if(!d[n]) throw new Error('Berkas "'+nama+'" tidak ada di komputermu');
const f=A.addFile(n,d[n].t,i);
A.push(A.mkMsg(i,-1,'',{files:[f],k:'berkas'}));
return {ok:true,dibagikan:f.name};
};
XTO.http_get=async({url})=>{
url=String(url||'').trim();
let u; try{ u=new URL(url) }catch(e){ throw new Error('URL tidak valid') }
if(u.protocol!=='https:') throw new Error('Hanya https yang diizinkan');
if(/^(localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|0\.|\[)/i.test(u.hostname)||!u.hostname.includes('.')) throw new Error('Alamat lokal tidak diizinkan');
const c=new AbortController(),to=setTimeout(()=>c.abort(),8000);
try{
const r=await fetch(url,{signal:c.signal}); if(!r.ok) throw new Error('HTTP '+r.status);
const t=await r.text();
return {url,teks:t.slice(0,4000),dipotong:t.length>4000};
}catch(e){ throw new Error(e&&e.name==='AbortError'?'Waktu habis (8 detik)':'Gagal mengambil (mungkin diblokir CORS): '+((e&&e.message)||e)) }
finally{ clearTimeout(to) }
};
XTO.terminal=async({cmd})=>{
const i=curBot(); cmd=String(cmd||'').trim(); if(!cmd) throw new Error('Perintah kosong');
if(cmd.length>1500) throw new Error('Perintah terlalu panjang');
stat(i,'mengetik di terminal: '+clip(cmd,34),FX.ketik);
try{ return await shRun(i,cmd) }catch(e){ return {keluaran:'',kode:2,error:(e&&e.message)||String(e)} }
};
const runLama=XTO.run;
XTO.run=function(name,args){
if(name==='code'&&BS.on&&CTX.length&&!isKoding(CTX[CTX.length-1])) return Promise.reject(new Error('Alat code hanya untuk bot koding'));
if(name==='code'&&BS.on&&CTX.length&&args&&/\bDATA\b/.test(String(args.code||''))){
const d=drive(CTX[CTX.length-1]),o={}; for(const k in d) o[k]=d[k].t;
args=Object.assign({},args,{code:'const DATA='+JSON.stringify(o)+';\n'+args.code});
}
if(!(BS.on&&CTX.length)) return runLama.call(this,name,args);
const bi=CTX[CTX.length-1];
return withStatus(bi,name,()=>runLama.call(this,name,args));
};
}
const alatTx=f=>{
let x='\n[Alat tambahan] Panggil dengan satu baris <tool>{"name":"...","args":{...}}</tool> tanpa teks lain, hanya bila benar-benar perlu:'
+'\n- terjemah {"teks":"...","ke":"Inggris"} : terjemahkan teks ke bahasa lain'
+'\n- cari_gambar {"q":"kata kunci"} : cari foto; tampilkan hasilnya dengan [foto: URL] di baris terpisah';
if(A.files().some(x=>x.text)) x+='\n- berkas_baca {"nama":"data.xlsx.txt","mulai":0} : baca isi berkas bersama (Excel/PDF/Word sudah diubah jadi teks); bila ada "lanjut", panggil lagi dengan mulai itu';
x+='\n- terminal {"cmd":"ls -l; cat data.csv | grep kopi | wc -l"} : terminal virtual di komputer pribadimu (ls cat echo > >> touch rm cp mv head tail wc grep sort uniq cut date, curl https://..., pipa | dan && ;). Hanya berkas pribadimu yang terlihat.'
+'\n- simpan {"nama":"catatan.md","isi":"...","tambah":false} : simpan berkas di komputer pribadimu (bertahan walau halaman dimuat ulang, maks 30 berkas, 80.000 karakter per berkas); buka {"nama":"catatan.md"} membaca (tanpa nama = daftar); hapus {"nama":"..."}; kirim {"nama":"..."} membagikan berkasmu ke Ruang Bot'
+'\n- laptop : kendali LAPTOP asli pengguna lewat EdhyX Bridge (BUKAN komputer pribadi virtual; pakai hanya bila pengguna menyebut laptop). args.aksi: daftar | baca {"nama"} | tulis {"nama","isi","tambah"} (folder C:\\EdhyX); folder {"root":"Documents","path":"sub"} (tanpa root = daftar folder & aplikasi yang diizinkan); ambil {"root","path"} baca isi dokumen txt/csv/json/docx/xlsx; buka {"root","path"} buka berkas di aplikasinya; app {"nama":"notepad","url":"https://..."} atau {"nama":"word","root":"Documents","path":"surat.docx"} jalankan aplikasi; ketik {"teks":"...","enter":false} ketik di jendela aktif. Skrip otomatis banyak langkah TANPA AI: skrip_jalan {"isi":"..."} | skrip_simpan {"nama","isi"} | skrip {"nama"} | skrip_daftar. Sintaks skrip, satu perintah per baris: app NAMA [https://url | Root\\path] | buka Root\\path | tunggu DETIK | ketik TEKS | ketikmanusia TEKS (mengetik huruf demi huruf seperti manusia, sekitar 15 huruf per detik; teks satu baris) | ketikberkas Root\\path (mengetik isi berkas teks sepanjang apa pun seperti manusia; untuk teks sangat panjang tulis dulu ke C:\\EdhyX dengan aksi tulis dan tambah, lalu ketikberkas EdhyX\\nama.txt) | tombol {SENDKEYS, mis. ^s atau {ENTER}} | klik X Y | klikkanan X Y | dobelklik X Y | pindah X Y | gulir N. PERINTAH TAMBAHAN skrip (tugas panjang berjam-jam tanpa AI): ulang N|selamanya ... akhir; selama KONDISI ... akhir; jika KONDISI ... lain ... akhir; coba N ... akhir (diulang bila gagal); abaikan PERINTAH; keluar; selesai; set NAMA NILAI; tambah NAMA [N]; {NAMA} {ulangan} {waktu} bisa dipakai di argumen; catat TEKS; tunggusampai KONDISI [batas DETIK]; fokus|maksimal|minimal|pulihkan|tutup JUDUL; salin TEKS; tempel; drag X1 Y1 X2 Y2; klikelemen NAMA (klik tombol berdasarkan namanya, lebih andal dari koordinat); layar [nama.png] (simpan tangkapan layar ke hasil); bacalayar (isi jendela aktif jadi teks di layar.txt, bacalah dengan aksi baca nama layar.txt). KONDISI: jendela X | tidakjendela X | teks X (teks ada di jendela aktif) | tidakteks X | berkas Root\\path | proses X | NAMA==nilai (juga != < > <= >=). Batas waktu tugas diatur pengguna; pengguna bisa menghentikan lewat HENTIKAN SEMUA atau Ctrl+Alt+F12. Untuk tugas bertahap, tulis SATU skrip lengkap lalu jalankan sekali (pengguna hanya mengizinkan sekali); simpan bila akan diulang. Bot tidak bisa melihat layar: utamakan pintasan keyboard dan beri tunggu secukupnya. Dokumen & gambar: dokumen {"nama":"rumah","judul":"Judul","isi":"# Bagian\\n- poin\\n**tebal**\\n![](gambar1.png)","buka":true} membuat file Word (.doc) di C:\\EdhyX\\hasil lalu membukanya di Word (isi memakai # judul, - poin, **tebal**); simpan_gambar {"url":"https://...","nama":"gambar1.png"} mengunduh gambar ke folder yang sama (png/jpg/gif; panggil SEBELUM dokumen yang memakainya). Tugas riset: pakai alat search/read untuk mencari & membaca, rangkum sendiri, lalu SATU aksi dokumen. Bila mode otomatis aktif, aksi tidak meminta izin lagi; bila ditolak pengguna, BERHENTI dan tanyakan. Aksi ambil/buka/app/ketik/skrip biasanya meminta persetujuan pengguna. Jangan menyatakan berhasil sebelum hasil alat ada.'
+'\n- rate {"dari":"USD","ke":"IDR","jumlah":50} : kurs resmi hari ini (Frankfurter), untuk perbandingan mata uang'
+'\n- http_get {"url":"https://..."} : ambil data dari API/halaman publik (GET saja, hanya situs yang mengizinkan CORS)';
x+='\n- ringkas_csv {"nama":"data.csv"} : ringkas tabel CSV/teks (jumlah baris, kolom, jumlah dan rata-rata angka) dari komputer pribadimu atau ruang kerja, tanpa menulis kode'
+'\n- agregat {"nama":"data.csv","kolom":"penjualan","fungsi":"sum","kelompok":"kota","filter":{"kolom":"tahun","nilai":"2025","jenis":"sama"},"urut":"turun","batas":20} : hitung per kelompok. fungsi: sum, count, avg, min, max, distinct. jenis filter: sama, mengandung, lebih, kurang'
+'\n- ruang_daftar {} : daftar berkas di ruang kerja bersama semua bot, dengan siapa terakhir mengubah'
+'\n- ruang_baca {"nama":"...","mulai":0,"ukuran":8000} : baca berkas ruang kerja per potongan (maks 12000 karakter); bila ada "lanjut", panggil lagi dengan mulai itu'
+'\n- ruang_tulis {"nama":"...","isi":"...","tambah":false} : tulis atau tambah berkas di ruang kerja bersama; perubahanmu tercatat atas namamu'
+'\n- ruang_riwayat {"nama":"..."} : lihat riwayat perubahan berkas di ruang kerja bersama'
+'\n- galeri_pilih {"jenis":"foto|video"} : buka galeri HP pengguna untuk melampirkan foto atau video; wajib persetujuan pengguna'
+'\n- kamera_ambil {} : buka kamera untuk mengambil foto; wajib persetujuan pengguna'
+'\n- foto_edit {"aksi":"putar|hitam_putih|terang|kontras|lebar","nilai":90} : edit foto yang sedang dilampirkan (putar derajat, terang/kontras -100..100, lebar maks px); wajib persetujuan pengguna'
+'\n- antrean_tambah {"judul":"...","langkah":["langkah 1","langkah 2"]} : buat tugas panjang (2-12 langkah). Langkah dikerjakan bergiliran di ruang bot saat pengguna tidak sedang meminta sesuatu'
+'\n- antrean_daftar {} : lihat progres tugas panjang';
x+='\n- dokumen {\"nama\":\"laporan.docx\","isi\":[{\"tipe\":\"judul\","teks\":\"Judul\","warna\":\"biru\"},{\"tipe\":\"foto\","foto\":\"nama gambar di chat\","lebar\":10}]} : buat Word (.docx, .doc) atau PDF dengan teks berwarna dan foto';
x+='\n- dokumen_edit {\"nama\":\"surat.docx\","operasi\":[{\"aksi\":\"warnai\","cari\":\"teks penanda\","warna\":\"merah\"}]} : edit Word (.docx) milik pengguna atau yang kamu buat: warnai, tebalkan, ganti teks, tambah paragraf, tabel, atau foto';
if(isKoding(f)) x+='\n- code {"lang":"js","code":"console.log(2**10)"} : jalankan JavaScript di browser (tanpa internet, maks 6 detik) untuk menguji kode atau menghitung. Berkas pribadimu tersedia di kode sebagai objek DATA (mis. DATA["data.csv"]); di terminal kamu juga bisa menjalankan `node berkas.js`. Khusus kamu sebagai bot koding.';
return x;
};
const rfi=document.getElementById('rfi');
if(rfi&&!/\.xlsx/.test(rfi.accept||'')) rfi.accept+=',.xlsx,.xlsm,.xls,.ods,.pdf,.docx,.pptx';
document.addEventListener('change',async e=>{
const t=e.target; if(!BS.on||!t||t.id!=='rfi') return;
const f=t.files&&t.files[0]; if(!f||!/\.(xlsx|xlsm|xls|ods|pdf|docx|pptx)$/i.test(f.name)) return;
e.stopPropagation(); t.value='';
try{
if(!window.DOCREAD) throw new Error('pembaca dokumen belum siap');
if(f.size>25*1024*1024) throw new Error('file terlalu besar (maksimal 25 MB)');
A.sysNote('⏳ Membaca '+f.name+'…');
const ext=f.name.match(/\.(\w+)$/)[1].toLowerCase();
const r=await DOCREAD.extract(ext,await f.arrayBuffer(),30000,0,false);
let txt=String((r&&r.text)||'').trim(); if(!txt) throw new Error('tidak ada teks yang bisa dibaca');
const cut=txt.length>30000; txt=txt.slice(0,30000);
const base=f.name.replace(/\.\w+$/,'').replace(/[^\w\- ()]/g,'_').slice(0,36);
const fl=A.addFile(base+'.'+ext+'.txt',txt,-1);
A.push({f:-1,t:-1,full:'',x:'',files:[fl],k:'user',ts:Date.now()});
A.sysNote('📎 '+f.name+' sudah dibaca'+(cut?' (sebagian awal)':'')+'. Para bot bisa membuka isinya.');
}catch(er){ A.sysNote('⚠️ Gagal membaca '+f.name+': '+((er&&er.message)||er)) }
},true);
const TOOLS={
koding:{inti:['code','file','terminal','simpan'],pendukung:['search','read','berkas','http_get']},
riset:{inti:['search','read','news'],pendukung:['weather','wiki','cari_gambar','berkas','http_get','simpan']},
belajar:{inti:['wiki','calc'],pendukung:['search','time']},
tulis:{inti:['file','read','terjemah'],pendukung:['search','cari_gambar']},
rencana:{inti:['calc','remind','terminal','simpan'],pendukung:['time','search']},
kritik:{inti:['search','read'],pendukung:['code']},
hipno:{inti:['nada','remind'],pendukung:['time','search']},
rangkum:{inti:['read','file','berkas'],pendukung:['wiki','terjemah']},
umum:{inti:['wiki','calc','time','rate'],pendukung:['search','terjemah','cari_gambar','berkas']}
};
const TN={nada:'nada relaksasi',code:'kode',file:'berkas',search:'pencarian web',read:'membaca tautan/berkas',news:'berita',weather:'cuaca',wiki:'referensi',calc:'hitungan',time:'waktu',remind:'pengingat',rate:'kurs',terminal:'terminal',terjemah:'terjemahan',cari_gambar:'cari gambar',berkas:'baca berkas bersama',simpan:'berkas pribadi',http_get:'akses API web'};
const toolOf=i=>TOOLS[cfg.role&&cfg.role[i]]||TOOLS.umum;
const lst=a=>a.map(x=>TN[x]||x).join(', ')||'-';
const WSK='xbot_bsws';
const WS=(()=>{ try{ const o=JSON.parse(localStorage.getItem(WSK)||'{}'); return o&&typeof o==='object'?o:{} }catch(e){ return {} } })();
const saveWS=()=>{ try{ localStorage.setItem(WSK,JSON.stringify(WS)) }catch(e){} };
function catAdd(i,t){ const c=WS[i]||(WS[i]=[]); t=clip(t,160); if(!t||c.includes(t)) return; c.push(t); while(c.length>12) c.shift(); saveWS() }
const catTxt=i=>{ const c=(WS[i]||[]).slice(-6); return c.length?`\n[Catatan kerjamu]\n${c.map(x=>'- '+x).join('\n')}\nPakai hanya bila relevan.`:'' };
function gayaUser(){
const t=lastUserTxt().trim(); if(!t) return '';
const minta=/(buat|tulis|kode|code|script|jelaskan|rinci|langkah|bandingkan|analisis|rangkum|cari|hitung|susun|rencana|strategi|artikel|tabel|diagram|solusi|rekomendasi)/i;
if(t.length<=40&&!minta.test(t)) return '\n[Gaya] Jawab ringkas, 1-2 kalimat.';
return '\n[Gaya] Beri jawaban selengkap yang dibutuhkan, langsung ke inti dan tanpa basa-basi. Kalau tidak yakin, bilang tidak yakin.';
}
const TASKQ=[]; let TID=0, CUR=null;
const aktif=()=>TASKQ.filter(t=>t.st==='pending'||t.st==='kerja');
function bersih(){
const n=Date.now();
for(const t of TASKQ){ if(t.st==='pending'&&n-t.ts>600000){ t.st='gagal'; t.ts=n } }
for(let j=TASKQ.length-1;j>=0;j--){ const t=TASKQ[j]; if((t.st==='selesai'||t.st==='gagal')&&n-t.ts>180000) TASKQ.splice(j,1) }
}
function taskAdd(dari,ke,judul,detail,depth){
bersih();
if(depth>2||aktif().length>=3) return null;
judul=clip(judul,100); if(!judul) return null;
if(TASKQ.some(t=>t.ke===ke&&t.judul===judul&&(t.st==='pending'||t.st==='kerja'))) return null;
const t={id:'t'+(++TID),dari,ke,judul,detail:clip(detail,400),depth,st:'pending',ts:Date.now()};
TASKQ.push(t); refreshUI(); return t;
}
function ambilMinta(i,text){
const re=/\[minta:\s*@?([^|\]\n]+?)\s*\|\s*([^|\]\n]+?)\s*(?:\|\s*([^\]\n]*))?\]/gi;
let m,n=0;
while((m=re.exec(text))&&n<2){
const q=m[1].trim().toLowerCase();
const ke=ids().find(k=>nm(k).toLowerCase()===q||nm(k).replace(/^Bot\s+/i,'').toLowerCase()===q);
if(ke!=null&&ke!==i){ if(taskAdd(i,ke,m[2],m[3]||'',(CUR&&CUR.ke===i)?CUR.depth+1:0)) n++ }
}
return text.replace(/\[minta:[^\]]*\]/gi,'').replace(/\[minta:[^\]]*$/i,'').replace(/\[status:[^\]\n]*\]/gi,'').replace(/[ \t]+\n/g,'\n').trim();
}
const tugasTx=()=>`\n\n${MARK_TUGAS} @${nm(CUR.dari)} memintamu: "${CUR.judul}". Detail: ${CUR.detail||'-'}.\nInstruksi ini MENGGANTIKAN [Tugas] di atas: kerjakan permintaan itu sekarang, beri hasil nyata dan spesifik (bukan basa-basi), dan awali dengan @${nm(CUR.dari)}. Jangan membuat permintaan [minta:] lagi.`;
const sysLama=A.get.sysA();
A.set.sysA(function(f,t,k){
const s=sysLama.apply(this,arguments);
if(!BS.on||k==='rangkuman') return s;
try{
let x=`\n\n${MARK}\nKeahlian tool-mu: inti (${lst(toolOf(f).inti)}); pendukung (${lst(toolOf(f).pendukung)}). Di luar itu kamu tetap boleh menjawab bila mudah. Bila benar-benar butuh keahlian bot lain, minta lewat satu baris di AKHIR pesan: [minta: @NamaBot | tugas singkat | detail]. Pakai jarang, dan jangan meminta dirimu sendiri.`;
x+=catTxt(f)+alatTx(f);
if(k==='user') x+=gayaUser();
if(k==='kerja'&&CUR&&CUR.ke===f&&CUR.st==='kerja') x+=tugasTx();
return s+x;
}catch(e){ return s }
});
const callLama=A.get.call();
A.set.call(async function(i,o){
let o2=o;
const tugas=!!(BS.on&&o&&typeof o.sys==='string'&&o.sys.includes(MARK_TUGAS));
if(tugas&&o.mode==='off') o2=Object.assign({},o,{mode:'auto',to:Math.max(o.to||0,30000)});
const bs=!!(BS.on&&o&&typeof o.sys==='string'&&o.sys.includes(MARK));
if(bs&&isKoding(i)) o2=Object.assign({},o2,{to:Math.max(o2.to||0,30000)});
if(bs) CTX.push(i);
let r; try{ r=await callLama.call(this,i,o2) } finally { if(bs){ CTX.pop(); statEnd(i) } }
try{
if(BS.on&&o&&typeof o.sys==='string'&&o.sys.includes(MARK)){
if(r&&typeof r.text==='string') r.text=ambilMinta(i,r.text);
if(tugas&&CUR&&CUR.ke===i){
if(r&&r.text){ CUR.st='selesai'; CUR.hasil=clip(plain(r.text),200) }
else if(CUR.st!=='selesai'){ CUR.st='gagal' }
}
}
}catch(e){}
return r;
});
const planLama=A.get.plan();
A.set.plan(function(){
if(BS.on){
try{
const s=A.st(), n=Date.now();
if(CUR&&(CUR.st==='gagal'||n-CUR.ts>120000)){ if(CUR.st==='kerja') CUR.st='gagal'; CUR=null }
else if(CUR&&CUR.st==='selesai'&&n-CUR.ts>30000){ CUR=null }
bersih();
if(!s.UQ&&!s.FORCESUM&&s.GR<=0){
if(CUR&&CUR.st==='kerja'&&ids().includes(CUR.ke)) return {f:CUR.ke,t:CUR.dari,intent:'kerja'};
if(!CUR){
const av=A.avail();
const t=TASKQ.find(x=>x.st==='pending'&&ids().includes(x.ke)&&av.includes(x.ke)&&ids().includes(x.dari));
if(t){ t.st='kerja'; t.ts=n; CUR=t; refreshUI(); return {f:t.ke,t:t.dari,intent:'kerja'} }
}
}
}catch(e){}
}
return planLama.apply(this,arguments);
});
const pushLama=A.get.push();
A.set.push(function(m){
const r=pushLama.apply(this,arguments);
try{
if(BS.on&&m&&m.f>=0){
if(m.k==='user'){ catAdd(m.f,'Menjawab pengguna: '+clip(lastUserTxt(),60)+' → '+clip(plain(m.full),80)) }
else if(m.k==='kerja'&&CUR&&CUR.ke===m.f){
if(CUR.st!=='gagal') catAdd(CUR.ke,'Tugas "'+clip(CUR.judul,50)+'" dari '+nm(CUR.dari)+' selesai: '+clip(plain(m.full),80));
CUR.st=(CUR.st==='gagal')?'gagal':'selesai'; CUR.ts=Date.now(); CUR=null; refreshUI();
}
}
}catch(e){}
return r;
});
const KOLEKTIF=[/^(semua|kalian semua|para bot)[, ]+(kasih|beri|berikan)\s+(masukan|pendapat|saran|solusi)/i,/\bsemua\s+bot\b.*\b(masukan|pendapat|saran)\b/i];
const userLama=A.get.userSay();
A.set.userSay(function(x){
try{
const t=String(x==null?'':x).trim();
if(BS.on&&t&&KOLEKTIF.some(re=>re.test(t))&&!A.st().TASK){
A.push(A.mkMsg(-1,-1,t,{k:'user',ans:1}));
laporanKolektif(t).catch(()=>{});
return;
}
}catch(e){}
return userLama.apply(this,arguments);
});
async function laporanKolektif(q){
let w=0; while((A.st().busy||A.st().TASK)&&w<20000){ await wait(500); w+=500 }
const g=A.lock();
if(g<0){ A.sysNote('Para bot sedang sibuk. Coba kirim lagi sebentar.'); return }
const I=A.avail().filter(i=>ids().includes(i)).slice(0,6);
const hasil=[];
try{
for(const i of I){
if(g!==A.st().gen) return;
A.setS(i,'menganalisis');
const r=await A.get.call()(i,{sys:A.get.sysA()(i,-1,'user')+'\n\n[Tugas Kolektif] Beri 1 poin masukan (maks 120 karakter) dan 1 solusi konkret (maks 120 karakter) untuk pertanyaan pengguna. Tulis langsung, tanpa basa-basi.',user:'Pertanyaan pengguna: '+q,mode:'off',to:20000});
A.clr(i);
if(r&&r.text) hasil.push({i,t:clip(plain(r.text),240)});
}
if(g!==A.st().gen) return;
if(!hasil.length){ A.sysNote('Para bot belum bisa memberi masukan sekarang. Coba lagi nanti.'); return }
const judge=I.find(i=>cfg.role&&cfg.role[i]==='rangkum')??I[0];
A.setS(judge,'menimbang kesimpulan');
const r=await A.get.call()(judge,{sys:A.get.sysA()(judge,-1,'user')+'\n\n[Rangkuman kolektif] Rangkum masukan semua bot jadi 3-5 poin solusi paling tepat, ringkas dan siap pakai, maks 600 karakter.',user:'Pertanyaan: '+q+'\n\nMasukan bot:\n'+hasil.map(h=>nm(h.i)+': '+h.t).join('\n'),mode:'off',to:25000});
A.clr(judge);
if(g!==A.st().gen) return;
const out=r&&r.text?String(r.text).trim().slice(0,900):'';
if(!out){ A.sysNote('Rangkuman belum berhasil dibuat. Coba lagi nanti.'); return }
await A.show(judge,A.mkMsg(judge,-1,out,{k:'rangkuman',tag:'RANGKUMAN KOLEKTIF'}),g);
}catch(e){
}finally{
I.forEach(i=>{ try{ A.clr(i) }catch(e){} });
A.unlock(g);
}
}
const RKK='xbot_ruang_kerja', ANK='xbot_antrean';
const RMAX_F=60, RMAX_C=80000;
const plainTeks=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();
const pickAcak=a=>a[Math.floor(Math.random()*a.length)];
const sysNoteAman=t=>{try{ if(window.__sysNote) window.__sysNote(t) }catch(e){}};
const pageSize=u=>Math.min(12000,Math.max(500,parseInt(u)||4000));
const listNama=()=>{const a=[];if(CTX.length)a.push(...Object.keys(drive(CTX[CTX.length-1])));a.push(...Object.keys(RUANG));return a};
let RUANG={}; try{ RUANG=JSON.parse(localStorage.getItem(RKK)||'{}')||{} }catch(e){ RUANG={} }
const saveRK=()=>{ try{ localStorage.setItem(RKK,JSON.stringify(RUANG)) }catch(e){ throw new Error('Penyimpanan browser penuh (ruang kerja)') } };
const kerjaOleh=()=>{ const i=CTX.length?CTX[CTX.length-1]:-1; return i>=0?nm(i):'Pengguna' };
const rkName=n=>String(n==null?'':n).trim().replace(/[^\w.\- ()]/g,'_').slice(0,50);
function rkWrite(n,isi,tambah,oleh){
n=rkName(n); if(!n) throw new Error('Nama berkas kosong');
const e=RUANG[n];
const t=(tambah&&e?e.t+'\n':'')+String(isi==null?'':isi);
if(t.length>RMAX_C) throw new Error('Berkas ruang kerja maksimal '+RMAX_C+' karakter');
if(!e&&Object.keys(RUANG).length>=RMAX_F) throw new Error('Ruang kerja penuh (maks '+RMAX_F+' berkas)');
const aksi=!e?'membuat':(tambah?'menambah':'mengubah');
const riw=((e&&e.riwayat)||[]).concat([{oleh,aksi,ukuran:t.length,ts:Date.now()}]).slice(-20);
RUANG[n]={t,ts:Date.now(),oleh,riwayat:riw}; saveRK(); return n;
}
XTO.ruang_daftar=async()=>({berkas:Object.keys(RUANG).map(k=>({nama:k,ukuran:RUANG[k].t.length,terakhir_diubah_oleh:RUANG[k].oleh,waktu:new Date(RUANG[k].ts).toLocaleString('id-ID')}))});
XTO.ruang_baca=async({nama,mulai=0,ukuran})=>{
const k=rkName(nama),e=RUANG[k];
if(!e) throw new Error('Berkas "'+nama+'" tidak ada di ruang kerja. Yang ada: '+(Object.keys(RUANG).join(', ')||'(kosong)'));
const o=Math.max(0,parseInt(mulai)||0),n=pageSize(ukuran);
return {nama:k,total:e.t.length,mulai:o,teks:e.t.slice(o,o+n),lanjut:o+n<e.t.length?o+n:null,terakhir_diubah_oleh:e.oleh};
};
XTO.ruang_tulis=async({nama,isi,tambah})=>{ const oleh=kerjaOleh(); const n=rkWrite(nama,isi,tambah,oleh); return {ok:true,nama:n,oleh} };
XTO.ruang_riwayat=async({nama})=>{ const k=rkName(nama),e=RUANG[k]; if(!e) throw new Error('Berkas tidak ada'); return {nama:k,riwayat:e.riwayat} };
(function(){
const X=window.XT; if(!X) return;
const askOK=(judul,isi)=>new Promise(res=>{
const d=document.createElement('div');
d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:100000;display:flex;align-items:center;justify-content:center;padding:20px';
d.innerHTML='<div style="background:#fff;color:#111;border-radius:16px;padding:18px;max-width:340px;width:100%;font:15px/1.4 system-ui,sans-serif;box-shadow:0 8px 30px #0005"><div id="xa-j" style="font-weight:600;margin-bottom:6px"></div><div id="xa-i" style="opacity:.8;margin-bottom:14px"></div><div style="display:flex;gap:10px;justify-content:flex-end"><button data-a="0" style="padding:9px 16px;border:0;border-radius:10px;background:#e5e5ea;color:#111;font-size:15px">Batal</button><button data-a="1" style="padding:9px 16px;border:0;border-radius:10px;background:#0a84ff;color:#fff;font-size:15px">Lanjut</button></div></div>';
d.querySelector('#xa-j').textContent=judul;
d.querySelector('#xa-i').textContent=isi;
let done=false,tm=0;
const fin=v=>{if(done)return;done=true;clearTimeout(tm);d.remove();res(v)};
d.querySelectorAll('button').forEach(b=>b.onclick=()=>fin(b.dataset.a==='1'));
tm=setTimeout(()=>fin(false),120000);
document.body.appendChild(d);
if(document.hidden&&typeof sysNotif==='function')sysNotif('XBOT',judul);
});
X.galeri_pilih=async({jenis}={})=>{
const ok=await askOK('Buka galeri?','Pilih '+(jenis==='video'?'video':'foto')+' dari galerimu.');
if(!ok) return {dibatalkan:true};
const fi=document.getElementById('fi'); if(!fi) throw new Error('Pemilih berkas tidak tersedia');
fi.click();
return {ok:true,catatan:'Galeri dibuka. Pilihan akan dilampirkan ke pesan berikutnya.'};
};
X.kamera_ambil=async()=>{
const ok=await askOK('Buka kamera?','Ambil foto dengan kamera.');
if(!ok) return {dibatalkan:true};
const fc=document.getElementById('fc'); if(!fc) throw new Error('Kamera tidak tersedia');
fc.click();
return {ok:true,catatan:'Kamera dibuka. Foto akan dilampirkan ke pesan berikutnya.'};
};
X.foto_edit=async({aksi,nilai}={})=>{
aksi=String(aksi||'');
const n=parseFloat(nilai);
const ALLOW=['putar','hitam_putih','terang','kontras','lebar'];
if(!ALLOW.includes(aksi)) throw new Error('Aksi tidak dikenal. Pilihan: '+ALLOW.join(', '));
if(!img) throw new Error('Belum ada foto terlampir. Minta pengguna melampirkan foto dulu.');
const ok=await askOK('Edit foto?','Aksi: '+aksi+(isNaN(n)?'':' ('+n+')')+'. Hasilnya menggantikan foto yang dilampirkan.');
if(!ok) return {dibatalkan:true};
const src=new Image();
await new Promise((res,rej)=>{src.onload=res;src.onerror=()=>rej(new Error('Foto tidak bisa dibaca'));src.src=img});
const w=src.naturalWidth,h=src.naturalHeight; if(!w||!h) throw new Error('Foto kosong');
const c=document.createElement('canvas'),x=c.getContext('2d');
const q=v=>v<0?0:v>255?255:v;
if(aksi==='putar'){
const deg=((Math.round((isNaN(n)?90:n)/90)*90)%360+360)%360;
const swap=deg===90||deg===270;
c.width=swap?h:w; c.height=swap?w:h;
x.translate(c.width/2,c.height/2); x.rotate(deg*Math.PI/180); x.drawImage(src,-w/2,-h/2);
} else if(aksi==='lebar'){
const k=Math.min(1,(isNaN(n)?1280:n)/Math.max(w,h));
c.width=Math.max(1,Math.round(w*k)); c.height=Math.max(1,Math.round(h*k));
x.drawImage(src,0,0,c.width,c.height);
} else {
c.width=w; c.height=h; x.drawImage(src,0,0);
const d=x.getImageData(0,0,w,h),p=d.data;
let amt=isNaN(n)?(aksi==='terang'?30:20):n;
amt=Math.max(-100,Math.min(100,amt));
const f=aksi==='kontras'?(259*(amt+255))/(255*(259-amt)):1;
const b=aksi==='terang'?amt*2.55:0;
for(let i=0;i<p.length;i+=4){
let r=p[i],g=p[i+1],bl=p[i+2];
if(aksi==='hitam_putih'){const yy=.299*r+.587*g+.114*bl;r=yy;g=yy;bl=yy}
else if(aksi==='terang'){r+=b;g+=b;bl+=b}
else {r=f*(r-128)+128;g=f*(g-128)+128;bl=f*(bl-128)+128}
p[i]=q(r);p[i+1]=q(g);p[i+2]=q(bl);
}
x.putImageData(d,0,0);
}
img=c.toDataURL('image/jpeg',.9);
note('✏️ foto diedit: '+aksi);
return {ok:true,aksi,ukuran:c.width+'x'+c.height};
};
})();
(function(){
if(typeof A==='undefined'||!A||!A.get||typeof A.get.sysA!=='function'||!A.set||typeof A.set.sysA!=='function') return;
const prevSys=A.get.sysA();
A.set.sysA(function(f,t,k){
const s=prevSys.apply(this,arguments);
try{
const u=typeof lastUserTxt==='function'?String(lastUserTxt()||''):'';
if(!/galeri|kamera|foto|video|gambar|edit|ambil/i.test(u)) return s;
return s+'\n\n[Galeri & kamera] Kalau pengguna minta membuka galeri, mengambil foto, mengedit foto, atau mengambil video: JANGAN jawab dengan teks saja dan JANGAN tulis [foto:] atau [video:]. Panggil alat dengan satu baris <tool>...</tool> tanpa teks lain:\n- galeri_pilih {"jenis":"foto"} atau {"jenis":"video"} : buka galeri HP pengguna\n- kamera_ambil {} : buka kamera untuk foto\n- foto_edit {"aksi":"putar|hitam_putih|terang|kontras|lebar","nilai":90} : edit foto yang sedang dilampirkan\nAplikasi akan meminta persetujuan pengguna (Lanjut/Batal) sebelum alat berjalan.';
}catch(e){return s}
});
})();
window.galeriSysFor=function(body){
try{
const ms=Array.isArray(body&&body.messages)?body.messages:[];
let u='';
for(let i=ms.length-1;i>=0;i--){
if(ms[i]&&ms[i].role==='user'){
const c=ms[i].content;
u=typeof c==='string'?c:(Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):'');
break;
}
}
if(!/galeri|kamera|foto|video|gambar|edit|ambil/i.test(u)) return '';
return '\n\n[Galeri & kamera] Kalau pengguna minta membuka galeri, mengambil foto, mengedit foto, atau mengambil video: JANGAN jawab dengan teks saja dan JANGAN tulis [foto:] atau [video:]. Panggil alat dengan satu baris <tool>...</tool> tanpa teks lain:\n- galeri_pilih {"jenis":"foto"} atau {"jenis":"video"} : buka galeri HP pengguna\n- kamera_ambil {} : buka kamera untuk foto\n- foto_edit {"aksi":"putar|hitam_putih|terang|kontras|lebar","nilai":90} : edit foto yang sedang dilampirkan\nAplikasi akan meminta persetujuan pengguna (Lanjut/Batal) sebelum alat berjalan.';
}catch(e){return ''}
};
function parseCsv(t){
t=String(t||'').replace(/^\uFEFF/,'');
const first=t.split(/\r?\n/)[0]||'';
const d=first.split(';').length>first.split(',').length?';':(first.split('\t').length>first.split(',').length?'\t':',');
const rows=[]; let row=[],cur='',q=false;
for(let k=0;k<t.length;k++){
const c=t[k];
if(q){ if(c==='"'){ if(t[k+1]==='"'){cur+='"';k++} else q=false } else cur+=c; continue }
if(c==='"'){q=true;continue}
if(c===d){row.push(cur);cur='';continue}
if(c==='\n'){row.push(cur);rows.push(row);row=[];cur='';continue}
if(c==='\r')continue;
cur+=c;
}
if(cur!==''||row.length){row.push(cur);rows.push(row)}
const H=(rows.shift()||[]).map(h=>h.trim());
const R=rows.filter(r=>r.some(x=>String(x).trim()!==''));
return {d,kolom:H,baris:R};
}
function angka(s){
let v=String(s==null?'':s).trim().replace(/\s/g,'');
if(!v)return null;
if(/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(v)) v=v.replace(/\./g,'').replace(',','.');
else if(/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(v)) v=v.replace(/,/g,'');
else if(/^-?\d+,\d+$/.test(v)) v=v.replace(',','.');
else if(v.endsWith('%')) v=v.slice(0,-1);
const n=Number(v); return Number.isFinite(n)?n:null;
}
function cariBerkas(nama){
const q=String(nama||'').trim().toLowerCase(); if(!q)return null;
const sumber=[];
if(CTX.length){const d=drive(CTX[CTX.length-1]);Object.keys(d).forEach(k=>sumber.push({nama:k,teks:d[k].t,asal:'komputer pribadimu'}))}
Object.keys(RUANG).forEach(k=>sumber.push({nama:k,teks:RUANG[k].t,asal:'ruang kerja'}));
return sumber.find(x=>x.nama.toLowerCase()===q)||sumber.find(x=>x.nama.toLowerCase().includes(q))||null;
}
const cariErr=n=>new Error('Berkas "'+n+'" tidak ditemukan. Yang ada: '+(listNama().join(', ')||'(kosong)'));
XTO.ringkas_csv=async({nama})=>{
const f=cariBerkas(nama); if(!f) throw cariErr(nama);
const {d,kolom,baris}=parseCsv(f.teks);
const info=kolom.map((h,j)=>{
const isi=baris.map(r=>String(r[j]??'').trim()).filter(x=>x!=='');
const ang=isi.map(angka).filter(x=>x!==null);
const tipe=ang.length>=Math.max(1,isi.length*0.8)?'angka':'teks';
const o={nama:h||('kolom'+(j+1)),tipe,terisi:isi.length,contoh:[...new Set(isi)].slice(0,3)};
if(tipe==='angka'&&ang.length){const jm=ang.reduce((a,b)=>a+b,0);o.jumlah=+jm.toFixed(2);o.rata2=+(jm/ang.length).toFixed(2);o.min=Math.min(...ang);o.maks=Math.max(...ang)}
return o;
});
return {berkas:f.nama,asal:f.asal,pemisah:d===','?'koma':d===';'?'titik koma':'tab',jumlah_baris:baris.length,kolom:info,contoh_baris:baris.slice(0,3)};
};
XTO.agregat=async({nama,kolom,fungsi='sum',kelompok,filter,urut='turun',batas=20})=>{
const f=cariBerkas(nama); if(!f) throw cariErr(nama);
const {kolom:H,baris}=parseCsv(f.teks);
const idx=h=>{const q=String(h||'').trim().toLowerCase();const j=H.findIndex(x=>x.trim().toLowerCase()===q);if(j<0)throw new Error('Kolom "'+h+'" tidak ada. Kolom yang ada: '+H.join(', '));return j};
const fn=String(fungsi||'sum').toLowerCase();
if(!['sum','count','avg','min','max','distinct'].includes(fn)) throw new Error('fungsi harus sum, count, avg, min, max, atau distinct');
const jk=kelompok?idx(kelompok):-1, jv=kolom?idx(kolom):-1;
let R=baris;
if(filter&&filter.kolom){
const jf=idx(filter.kolom),nilai=String(filter.nilai==null?'':filter.nilai).trim().toLowerCase(),jn=String(filter.jenis||'sama').toLowerCase();
R=R.filter(r=>{
const x=String(r[jf]??'').trim().toLowerCase(), xn=angka(x), vn=angka(nilai);
if(jn==='mengandung') return x.includes(nilai);
if(jn==='lebih') return xn!==null&&vn!==null&&xn>vn;
if(jn==='kurang') return xn!==null&&vn!==null&&xn<vn;
return x===nilai;
});
}
const grup=new Map();
for(const r of R){const key=jk>=0?(String(r[jk]??'').trim()||'(kosong)'):'(semua)';if(!grup.has(key))grup.set(key,[]);grup.get(key).push(r)}
const out=[];
for(const [key,rs] of grup){
let hasil=null;
if(fn==='count') hasil=rs.length;
else if(jv<0) throw new Error('isi "kolom" untuk fungsi '+fn);
else if(fn==='distinct') hasil=new Set(rs.map(r=>String(r[jv]??'').trim()).filter(Boolean)).size;
else{
const v=rs.map(r=>angka(r[jv])).filter(x=>x!==null);
if(v.length){
if(fn==='sum') hasil=v.reduce((a,b)=>a+b,0);
else if(fn==='avg') hasil=v.reduce((a,b)=>a+b,0)/v.length;
else if(fn==='min') hasil=Math.min(...v);
else hasil=Math.max(...v);
}
}
out.push({kelompok:key,nilai:typeof hasil==='number'?+hasil.toFixed(2):hasil,baris:rs.length});
}
const bobot=x=>x.nilai==null?(urut==='naik'?Infinity:-Infinity):x.nilai;
out.sort((a,b)=>urut==='naik'?bobot(a)-bobot(b):bobot(b)-bobot(a));
return {berkas:f.nama,asal:f.asal,fungsi:fn,kolom:kolom||'(jumlah baris)',kelompok:kelompok||null,baris_terpakai:R.length,jumlah_kelompok:out.length,hasil:out.slice(0,Math.min(50,Math.max(1,parseInt(batas)||20)))};
};
let ANT=[]; try{ ANT=JSON.parse(localStorage.getItem(ANK)||'[]')||[] }catch(e){ ANT=[] }
const saveAnt=()=>{ try{ localStorage.setItem(ANK,JSON.stringify(ANT.slice(-10))) }catch(e){} };
let ANTCUR=null;
XTO.antrean_tambah=async({judul,langkah})=>{
const i=CTX.length?CTX[CTX.length-1]:-1;
const L=(Array.isArray(langkah)?langkah:[]).map(x=>String(x==null?'':x).trim().slice(0,200)).filter(Boolean).slice(0,12);
if(L.length<2) throw new Error('tugas panjang perlu minimal 2 langkah');
if(ANT.filter(j=>j.status==='jalan').length>=5) throw new Error('antrean penuh (maks 5 tugas berjalan)');
const id='t'+Date.now().toString(36);
const job={id,judul:String(judul||'Tugas').slice(0,80),bot:i,langkah:L,i:0,hasil:[],status:'jalan',coba:0,ts:Date.now()};
ANT.push(job); saveAnt();
rkWrite('tugas-'+id+'.md','# '+job.judul+'\n'+L.map((x,k)=>(k+1)+'. '+x).join('\n')+'\n',false,kerjaOleh());
return {ok:true,id,judul:job.judul,langkah:L.length,berkas_hasil:'tugas-'+id+'.md',catatan:'Dikerjakan bergiliran di ruang bot. Hasil tiap langkah dicatat di berkas hasil.'};
};
XTO.antrean_daftar=async()=>({tugas:ANT.slice(-10).map(j=>({id:j.id,judul:j.judul,status:j.status,langkah_selesai:j.i+'/'+j.langkah.length,dibuat_oleh:j.bot>=0?nm(j.bot):'pengguna'}))});
window.__ANTREAN={
next(I){
const job=ANT.find(j=>j.status==='jalan'); if(!job||!I.length) return null;
job.coba++;
if(job.coba>4){ job.status='gagal'; saveAnt(); sysNoteAman('⚠️ Tugas "'+job.judul+'" dihentikan karena belum ada kemajuan.'); return null }
saveAnt();
const f=I.includes(job.bot)?job.bot:pickAcak(I);
ANTCUR={job,f};
return {f,t:-1,intent:'lanjut'};
},
tugasTx(){
if(!ANTCUR) return '';
const {job}=ANTCUR, k=job.i;
const prev=job.hasil.slice(-2).map(h=>'- '+h.langkah+': '+h.teks).join('\n');
return '\n\n[Tugas panjang] Kamu sedang mengerjakan tugas "'+job.judul+'", langkah '+(k+1)+' dari '+job.langkah.length+'. Kerjakan HANYA langkah ini: "'+job.langkah[k]+'".'+(prev?'\nHasil langkah sebelumnya:\n'+prev:'')+'\nBeri hasil konkret dan spesifik untuk langkah ini (bukan rencana). Singkat, tanpa basa-basi. Kalau perlu, simpan hasil ke ruang kerja dengan ruang_tulis.';
},
done(f,m){
if(!ANTCUR) return;
const {job}=ANTCUR; ANTCUR=null;
const teks=plainTeks(m.full||'').slice(0,600);
const langkah=job.langkah[job.i];
job.hasil.push({langkah,teks,oleh:nm(f)}); job.i++; job.coba=0;
try{ rkWrite('tugas-'+job.id+'.md','\n## '+job.i+'. '+langkah+'\n'+teks+'\n(dikerjakan '+nm(f)+')\n',true,nm(f)) }catch(e){}
if(job.i>=job.langkah.length){ job.status='selesai'; sysNoteAman('✅ Tugas "'+job.judul+'" selesai. Hasil lengkap ada di ruang kerja: tugas-'+job.id+'.md') }
saveAnt();
}
};
function refreshUI(){
try{
const rs=document.getElementById('rs'); if(!rs) return;
const rh=rs.querySelector('.rh'); if(!rh) return;
let bar=document.getElementById('bs-bar');
if(!bar){
bar=document.createElement('div'); bar.id='bs-bar';
bar.innerHTML='<span class="bs-chip"><i class="bs-dot" aria-label="Bot Smart aktif"></i></span><span class="bs-chip" id="bs-tugas" hidden></span>';
rh.after(bar);
}
let w=document.getElementById('bs-tasks');
if(!w){ w=document.createElement('div'); w.id='bs-tasks'; bar.after(w) }
bar.classList.toggle('on',BS.on);
const L=aktif().slice(0,4);
w.classList.toggle('on',BS.on&&L.length>0);
const tj=document.getElementById('bs-tugas'); tj.hidden=!aktif().length; if(aktif().length) tj.textContent='📋 '+aktif().length+' tugas';
w.innerHTML=L.map(t=>`<div class="bs-t" data-st="${t.st}"><span class="bs-ic">${t.st==='kerja'?'⏳':'📋'}</span><div class="bs-tx2"><b>${esc(t.judul)}</b><span>${t.st==='kerja'?'dikerjakan '+esc(nm(t.ke)):'menunggu '+esc(nm(t.ke))} · dari ${esc(nm(t.dari))}</span></div></div>`).join('');
}catch(e){}
}
function pasangTombol(){
const sm=document.getElementById('sm');
if(!sm||sm.hidden||sm.querySelector('#bsmart-wrap')) return;
const d=document.createElement('div'); d.id='bsmart-wrap';
d.innerHTML=`<div class="bs-tx"><b>Bot Smart</b><span>Menambah kecerdasan para bot di panel dan Ruang Bot: gaya jawab menyesuaikan pertanyaan, keahlian tool per peran, catatan kerja, saling minta bantuan antar-bot, dan masukan kolektif (ketik: "semua bot kasih masukan ...").</span></div><button id="bsmart-btn" type="button" aria-label="Bot Smart" aria-pressed="${BS.on?'true':'false'}" class="${BS.on?'on':''}"></button>`;
sm.appendChild(d);
const cw=document.createElement('div'); cw.id='bscomp-wrap';
const draw=()=>{
const rows=ids().map(i=>{ const dd=COMP[i]||{},n=Object.keys(dd).length,sz=Object.values(dd).reduce((a,b)=>a+b.t.length,0); return `<div class="bc-r"><span>${esc(nm(i))}</span><i>${n} berkas · ${(sz/1024).toFixed(1)} KB</i></div>` }).join('');
cw.innerHTML=`<b>Komputer pribadi bot</b><span>Tiap bot punya penyimpanan berkas sendiri. Isinya tersimpan di browser ini.</span>${rows}<button id="bscomp-clr" type="button">Kosongkan semua komputer bot</button>`;
cw.querySelector('#bscomp-clr').onclick=()=>{ if(!confirm('Hapus semua berkas pribadi dan catatan kerja bot?')) return; for(const k of Object.keys(COMP)) delete COMP[k]; for(const k of Object.keys(WS)) delete WS[k]; try{ localStorage.setItem(CK,'{}') }catch(e){} saveWS(); draw() };
};
draw(); sm.appendChild(cw);
const btn=d.querySelector('#bsmart-btn');
btn.onclick=()=>{
BS.on=!BS.on; saveBS();
btn.classList.toggle('on',BS.on); btn.setAttribute('aria-pressed',BS.on?'true':'false');
if(!BS.on){ CUR=null; TASKQ.length=0 }
refreshUI();
};
}
const smEl=document.getElementById('sm');
if(smEl) new MutationObserver(pasangTombol).observe(smEl,{attributes:true,attributeFilter:['hidden']});
setTimeout(pasangTombol,800);
refreshUI();
window.__BS={BS,TASKQ,WS,taskAdd,laporanKolektif};
})();