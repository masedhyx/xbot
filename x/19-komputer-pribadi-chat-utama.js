(()=>{
if(window._xMainComp)return;
window._xMainComp=1;
try{
const XT=window.XT;
if(!XT||typeof XT.run!=='function')return;
const KC='xbot_maincomp',MAXF=30,MAXC=80000;
let D={};try{D=JSON.parse(localStorage.getItem(KC)||'{}')||{}}catch(e){D={}}
const save=()=>{try{localStorage.setItem(KC,JSON.stringify(D))}catch(e){throw new Error('Penyimpanan browser penuh')}};
const cn=n=>String(n==null?'':n).replace(/^(\.\/|~\/|\/home\/[^/]+\/)/,'').trim().replace(/[^\w.\- ()]/g,'_').slice(0,40);
const put=(n,t,tambah)=>{
n=cn(n);if(!n)throw new Error('Nama berkas kosong');
const v=(tambah&&D[n]?D[n].t:'')+String(t==null?'':t);
if(v.length>MAXC)throw new Error('Berkas maksimal 80.000 karakter');
if(!D[n]&&Object.keys(D).length>=MAXF)throw new Error('Komputermu penuh (maks 30 berkas), hapus dulu yang tidak dipakai');
D[n]={t:v,ts:Date.now()};save();return {n,len:v.length};
};
const find=n=>{n=cn(n);if(!n)return null;if(D[n])return n;const k=Object.keys(D).find(x=>x.toLowerCase().includes(n.toLowerCase()));return k||null};
const pn=u=>Math.min(12000,Math.max(500,parseInt(u)||4000));
const T={};
T.simpan=async({nama,isi,tambah}={})=>{const r=put(nama,isi,tambah);return {ok:true,nama:r.n,ukuran:r.len}};
T.buka=async({nama,mulai=0,ukuran}={})=>{
if(!cn(nama))return {berkas:Object.keys(D).map(k=>({nama:k,ukuran:D[k].t.length}))};
const k=find(nama);if(!k)throw new Error('Berkas "'+nama+'" tidak ada. Yang ada: '+(Object.keys(D).join(', ')||'(kosong)'));
const o=Math.max(0,parseInt(mulai)||0),n=pn(ukuran);
return {nama:k,total:D[k].t.length,mulai:o,teks:D[k].t.slice(o,o+n),lanjut:o+n<D[k].t.length?o+n:null};
};
T.hapus=async({nama}={})=>{const k=D[cn(nama)]?cn(nama):null;if(!k)throw new Error('Berkas "'+nama+'" tidak ada');delete D[k];save();return {ok:true,dihapus:k}};
T.kirim=async({nama}={})=>{
const k=D[cn(nama)]?cn(nama):null;if(!k)throw new Error('Berkas "'+nama+'" tidak ada di komputermu');
return XT.file({nama:k,isi:D[k].t});
};
const tok=line=>{const R=[];let cur='',has=false,q=null;const p=()=>{if(has){R.push({w:cur});cur='';has=false}};
for(let k=0;k<line.length;k++){const c=line[k];
if(q){if(c===q)q=null;else cur+=c;continue}
if(c==='"'||c==="'"){q=c;has=true;continue}
if(c===' '||c==='\t'||c==='\n'){p();continue}
if(c==='|'){p();if(line[k+1]==='|'){k++;R.push({op:'||'})}else R.push({op:'|'});continue}
if(c==='&'&&line[k+1]==='&'){p();k++;R.push({op:'&&'});continue}
if(c===';'){p();R.push({op:';'});continue}
if(c==='>'){p();if(line[k+1]==='>'){k++;R.push({op:'>>'})}else R.push({op:'>'});continue}
cur+=c;has=true}
if(q)throw new Error('tanda kutip belum ditutup');
p();return R};
const need=n=>{const k=find(n);if(!k)throw new Error('tidak ada berkas: '+n);return k};
const src=(a,inp)=>{const f=a.find(x=>x[0]!=='-');if(f)return D[need(f)].t;if(inp==null)throw new Error('butuh nama berkas atau masukan pipa');return inp};
const lines=t=>{const L=String(t).split('\n');if(L.length&&L[L.length-1]==='')L.pop();return L};
const nopt=(a,d)=>{const i=a.indexOf('-n');if(i>=0&&a[i+1]!=null){const v=parseInt(a[i+1]);a.splice(i,2);return isNaN(v)?d:v}const j=a.findIndex(x=>/^-\d+$/.test(x));if(j>=0){const v=-parseInt(a.splice(j,1)[0]);return v}return d};
const C={
ls:async()=>Object.keys(D).map(k=>k+'  ('+D[k].t.length+' karakter)').join('\n')+(Object.keys(D).length?'\n':''),
pwd:async()=>'/komputer-chat-utama\n',
date:async()=>new Date().toString()+'\n',
echo:async a=>a.join(' ')+'\n',
cat:async(a,i)=>{if(!a.length)return i==null?'':i;return a.map(f=>D[need(f)].t).join('')},
touch:async a=>{a.forEach(f=>{if(!find(f))put(f,'')});return ''},
rm:async a=>{a.filter(x=>x[0]!=='-').forEach(f=>{const k=need(f);delete D[k]});save();return ''},
cp:async a=>{const [x,y]=a.filter(z=>z[0]!=='-');if(!x||!y)throw new Error('cp butuh asal dan tujuan');put(y,D[need(x)].t);return ''},
mv:async a=>{const [x,y]=a.filter(z=>z[0]!=='-');if(!x||!y)throw new Error('mv butuh asal dan tujuan');const k=need(x),t=D[k].t;put(y,t);if(cn(y)!==k)delete D[k];save();return ''},
head:async(a,i)=>{const n=nopt(a,10);return lines(src(a,i)).slice(0,n).join('\n')+'\n'},
tail:async(a,i)=>{const n=nopt(a,10);const L=lines(src(a,i));return L.slice(Math.max(0,L.length-n)).join('\n')+'\n'},
wc:async(a,i)=>{const t=src(a,i),l=lines(t).length,w=(t.match(/\S+/g)||[]).length,c=t.length;
return (a.includes('-l')?l:a.includes('-w')?w:a.includes('-c')?c:l+' '+w+' '+c)+'\n'},
grep:async(a,i)=>{const fl=a.filter(x=>x[0]==='-'),r=a.filter(x=>x[0]!=='-');const pat=r.shift();if(pat==null)throw new Error('grep butuh pola');
const ci=fl.some(x=>x.includes('i')),inv=fl.some(x=>x.includes('v')),num=fl.some(x=>x.includes('n')),cnt=fl.some(x=>x.includes('c'));
let re;try{re=new RegExp(pat,ci?'i':'')}catch(e){re=new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),ci?'i':'')}
const L=lines(src(r,i)),out=[];L.forEach((s,k)=>{if(re.test(s)!==inv)out.push(num?(k+1)+':'+s:s)});
return cnt?out.length+'\n':(out.length?out.join('\n')+'\n':'')},
sort:async(a,i)=>{const n=a.includes('-n'),r=a.includes('-r');const L=lines(src(a.filter(x=>x[0]!=='-'),i));
L.sort(n?(x,y)=>(parseFloat(x)||0)-(parseFloat(y)||0):(x,y)=>x<y?-1:x>y?1:0);if(r)L.reverse();return L.join('\n')+(L.length?'\n':'')},
uniq:async(a,i)=>{const c=a.includes('-c');const L=lines(src(a.filter(x=>x[0]!=='-'),i)),o=[];
L.forEach(s=>{const z=o[o.length-1];if(z&&z.s===s)z.n++;else o.push({s,n:1})});return o.map(z=>(c?z.n+' ':'')+z.s).join('\n')+(o.length?'\n':'')},
cut:async(a,i)=>{let d='\t',f=1;const r=[];for(let k=0;k<a.length;k++){if(a[k]==='-d'){d=a[++k]}else if(/^-d./.test(a[k])){d=a[k].slice(2)}else if(a[k]==='-f'){f=parseInt(a[++k])||1}else if(/^-f\d/.test(a[k])){f=parseInt(a[k].slice(2))||1}else r.push(a[k])}
return lines(src(r,i)).map(s=>s.split(d)[f-1]||'').join('\n')+'\n'},
curl:async a=>{const u=a.find(x=>/^https?:/i.test(x));if(!u)throw new Error('curl: URL https belum diberikan');const r=await XT.run('http_get',{url:u});return String(r&&r.teks||'')+'\n'}
};
const runCmd=async(w,inp,redir)=>{
const name=w[0];if(!name)return '';
if(!C[name])throw new Error(name+': perintah tidak dikenal. Tersedia: '+Object.keys(C).join(' '));
return C[name](w.slice(1),inp);
};
const shRun=async line=>{
const T0=tok(line);let out='',code=0,err='';
const segs=[];let cur=[],op=';';
for(const t of T0){if(t.op===';'||t.op==='&&'||t.op==='||'){segs.push({op,t:cur});cur=[];op=t.op}else cur.push(t)}
segs.push({op,t:cur});
for(const s of segs){
if(s.op==='&&'&&code!==0)continue;if(s.op==='||'&&code===0)continue;
if(!s.t.length)continue;
try{
const cmds=[];let c=[];for(const t of s.t){if(t.op==='|'){cmds.push(c);c=[]}else c.push(t)}cmds.push(c);
let inp=null,res='';
for(let k=0;k<cmds.length;k++){
let w=[],rd=null;const toks=cmds[k];
for(let j=0;j<toks.length;j++){const t=toks[j];if(t.op==='>'||t.op==='>>'){const f=toks[j+1];if(!f||f.op)throw new Error('tujuan pengalihan kosong');rd={tambah:t.op==='>>',f:f.w};j++}else if(t.w!=null)w.push(t.w)}
res=await runCmd(w,inp);
if(rd){put(rd.f,res,rd.tambah);res=''}
inp=res;
}
out+=res;code=0;
}catch(e){err+=((e&&e.message)||String(e))+'\n';code=1}
}
return {keluaran:out.slice(0,4000),kode:code,error:err||undefined,dipotong:out.length>4000||undefined};
};
T.terminal=async({cmd}={})=>{
cmd=String(cmd||'').trim();if(!cmd)throw new Error('Perintah kosong');
if(cmd.length>1500)throw new Error('Perintah terlalu panjang');
try{return await shRun(cmd)}catch(e){return {keluaran:'',kode:2,error:(e&&e.message)||String(e)}}
};
const prevRun=XT.run;
XT.run=async function(name,args){
if(!Object.prototype.hasOwnProperty.call(T,name))return prevRun.apply(this,arguments);
try{return await prevRun.apply(this,arguments)}
catch(e){
const m=String((e&&e.message)||e);
if(/Komputer pribadi hanya untuk bot|tidak dikenal/.test(m))return T[name](args||{});
throw e;
}
};
window._xMainCompDbg={get:()=>D};
const MK='[Komputer pribadi chat utama]';
const SYS3='\n\n'+MK+' Kamu punya komputer pribadi kecil (tersimpan di browser, maks 30 berkas, 80.000 karakter per berkas). Panggil dengan satu baris <tool>{"name":"...","args":{...}}</tool> tanpa teks lain, hanya bila pengguna memintanya atau benar-benar perlu:'
+'\n- terminal {"cmd":"ls; cat data.csv | grep kopi | wc -l"} : terminal virtual (ls cat echo > >> touch rm cp mv head tail wc grep sort uniq cut date pwd, curl https://..., pipa | dan && ;). Hanya berkas komputer ini yang terlihat.'
+'\n- simpan {"nama":"catatan.md","isi":"...","tambah":false} : simpan berkas di komputermu; buka {"nama":"catatan.md"} membaca isinya (tanpa nama = daftar berkas); hapus {"nama":"..."} menghapus'
+'\n- kirim {"nama":"catatan.md"} : tampilkan berkas komputermu sebagai tombol Unduh/Bagikan di chat'
+'\n- laptop : kendali LAPTOP asli pengguna lewat EdhyX Bridge (BUKAN komputer pribadi virtual; pakai hanya bila pengguna menyebut laptop). args.aksi: daftar | baca {"nama"} | tulis {"nama","isi","tambah"} (folder C:\\EdhyX); folder {"root":"Documents","path":"sub"} (tanpa root = daftar folder & aplikasi yang diizinkan); ambil {"root","path"} baca isi dokumen txt/csv/json/docx/xlsx; buka {"root","path"} buka berkas di aplikasinya; app {"nama":"notepad","url":"https://..."} atau {"nama":"word","root":"Documents","path":"surat.docx"} jalankan aplikasi; ketik {"teks":"...","enter":false} ketik di jendela aktif. Skrip otomatis banyak langkah TANPA AI: skrip_jalan {"isi":"..."} | skrip_simpan {"nama","isi"} | skrip {"nama"} | skrip_daftar. Sintaks skrip, satu perintah per baris: app NAMA [https://url | Root\\path] | buka Root\\path | tunggu DETIK | ketik TEKS | ketikmanusia TEKS (mengetik huruf demi huruf seperti manusia, sekitar 15 huruf per detik; teks satu baris) | ketikberkas Root\\path (mengetik isi berkas teks sepanjang apa pun seperti manusia; untuk teks sangat panjang tulis dulu ke C:\\EdhyX dengan aksi tulis dan tambah, lalu ketikberkas EdhyX\\nama.txt) | tombol {SENDKEYS, mis. ^s atau {ENTER}} | klik X Y | klikkanan X Y | dobelklik X Y | pindah X Y | gulir N. PERINTAH TAMBAHAN skrip (tugas panjang berjam-jam tanpa AI): ulang N|selamanya ... akhir; selama KONDISI ... akhir; jika KONDISI ... lain ... akhir; coba N ... akhir (diulang bila gagal); abaikan PERINTAH; keluar; selesai; set NAMA NILAI; tambah NAMA [N]; {NAMA} {ulangan} {waktu} bisa dipakai di argumen; catat TEKS; tunggusampai KONDISI [batas DETIK]; fokus|maksimal|minimal|pulihkan|tutup JUDUL; salin TEKS; tempel; drag X1 Y1 X2 Y2; klikelemen NAMA (klik tombol berdasarkan namanya, lebih andal dari koordinat); layar [nama.png] (simpan tangkapan layar ke hasil); bacalayar (isi jendela aktif jadi teks di layar.txt, bacalah dengan aksi baca nama layar.txt). KONDISI: jendela X | tidakjendela X | teks X (teks ada di jendela aktif) | tidakteks X | berkas Root\\path | proses X | NAMA==nilai (juga != < > <= >=). Batas waktu tugas diatur pengguna; pengguna bisa menghentikan lewat HENTIKAN SEMUA atau Ctrl+Alt+F12. Untuk tugas bertahap, tulis SATU skrip lengkap lalu jalankan sekali (pengguna hanya mengizinkan sekali); simpan bila akan diulang. Bot tidak bisa melihat layar: utamakan pintasan keyboard dan beri tunggu secukupnya. Dokumen & gambar: dokumen {"nama":"rumah","judul":"Judul","isi":"# Bagian\\n- poin\\n**tebal**\\n![](gambar1.png)","buka":true} membuat file Word (.doc) di C:\\EdhyX\\hasil lalu membukanya di Word (isi memakai # judul, - poin, **tebal**); simpan_gambar {"url":"https://...","nama":"gambar1.png"} mengunduh gambar ke folder yang sama (png/jpg/gif; panggil SEBELUM dokumen yang memakainya). Tugas riset: pakai alat search/read untuk mencari & membaca, rangkum sendiri, lalu SATU aksi dokumen. Bila mode otomatis aktif, aksi tidak meminta izin lagi; bila ditolak pengguna, BERHENTI dan tanyakan. Aksi ambil/buka/app/ketik/skrip biasanya meminta persetujuan pengguna. Jangan menyatakan berhasil sebelum hasil alat ada.';
const KW=/laptop|terminal|komputer|simpan|berkas|file|catatan|buka|hapus|kirim|unduh|download|ls\b|cat\b|grep|csv|txt|\.md|\.json|folder|script|skrip|catat|ingat/i;
const prev=window.galeriSysFor;
window.galeriSysFor=function(b){
let s='';
try{s=typeof prev==='function'?(prev.apply(this,arguments)||''):''}catch(e){s=''}
try{
if(b&&!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]')){
const ms=Array.isArray(b.messages)?b.messages:[];let u='';
for(let i=ms.length-1;i>=0;i--)if(ms[i]&&ms[i].role==='user'){const c=ms[i].content;u=typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):'';break}
if(KW.test(u)&&!String(s).includes(MK))s=String(s)+SYS3;
}
}catch(e){}
return s;
};
}catch(e){try{console.warn('Komputer pribadi chat utama tidak aktif:',e)}catch(_){}}
})();