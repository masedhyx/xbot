(()=>{
if(window._xHiasan)return;
window._xHiasan=1;
try{
const prev=window.galeriSysFor;
if(typeof prev!=='function')return;
const L=(a,b,c,d)=>'<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'"/>';
const PT=p=>'<path d="'+p+'"/>';
const PL=p=>'<polyline points="'+p+'"/>';
const CI=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
const RC=(x,y,w,h,r)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'"/>';
const FILE=PT('M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z')+PL('13 2 13 9 20 9');
const IC={
centang:PL('20 6 9 17 4 12'),
silang:L(18,6,6,18)+L(6,6,18,18),
peringatan:PT('M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z')+L(12,9,12,13)+L(12,17,12.01,17),
info:CI(12,12,10)+L(12,16,12,12)+L(12,8,12.01,8),
tanya:CI(12,12,10)+PT('M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3')+L(12,17,12.01,17),
kunci:RC(3,11,18,11,2)+PT('M7 11V7a5 5 0 0 1 10 0v4'),
buka_kunci:RC(3,11,18,11,2)+PT('M7 11V7a5 5 0 0 1 9.9-1'),
kunci_api:PT('M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4'),
lampiran:PT('M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48'),
folder:PT('M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z'),
berkas:FILE,
dokumen:FILE+L(16,13,8,13)+L(16,17,8,17)+L(10,9,8,9),
buku:PT('M4 19.5A2.5 2.5 0 0 1 6.5 17H20')+PT('M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'),
grafik:L(12,20,12,10)+L(18,20,18,4)+L(6,20,6,16),
paket:PT('M16.5 9.4l-9-5.19')+PT('M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z')+PL('3.27 6.96 12 12.01 20.73 6.96')+L(12,22.08,12,12),
cari:CI(11,11,8)+L(21,21,16.65,16.65),
tautan:PT('M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71')+PT('M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'),
unduh:PT('M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4')+PL('7 10 12 15 17 10')+L(12,15,12,3),
unggah:PT('M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4')+PL('17 8 12 3 7 8')+L(12,3,12,15),
kirim:L(22,2,11,13)+'<polygon points="22 2 15 22 11 13 2 9 22 2"/>',
terminal:PL('4 17 10 11 4 5')+L(12,19,20,19),
kode:PL('16 18 22 12 16 6')+PL('8 6 2 12 8 18'),
kamera:PT('M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z')+CI(12,13,4),
gambar:RC(3,3,18,18,2)+CI(8.5,8.5,1.5)+PL('21 15 16 10 5 21'),
jam:CI(12,12,10)+PL('12 6 12 12 16 14'),
kalender:RC(3,4,18,18,2)+L(16,2,16,6)+L(8,2,8,6)+L(3,10,21,10),
surel:PT('M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z')+PL('22,6 12,13 2,6'),
telepon:PT('M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'),
lokasi:PT('M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z')+CI(12,10,3),
dunia:CI(12,12,10)+L(2,12,22,12)+PT('M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'),
bintang:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
hati:PT('M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'),
ide:PT('M9 18h6')+PT('M10 22h4')+PT('M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14'),
perisai:PT('M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'),
kilat:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
sampah:PL('3 6 5 6 21 6')+PT('M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6')+L(10,11,10,17)+L(14,11,14,17)+PT('M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2'),
pensil:PT('M12 20h9')+PT('M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z'),
pengguna:PT('M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2')+CI(12,7,4),
data:'<ellipse cx="12" cy="5" rx="9" ry="3"/>'+PT('M21 12c0 1.66-4 3-9 3s-9-1.34-9-3')+PT('M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5'),
pengaturan:CI(12,12,3)+PT('M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z')
};
const AL={ok:'centang',check:'centang',berhasil:'centang',x:'silang',close:'silang',gagal:'silang',warning:'peringatan',alert:'peringatan',awas:'peringatan',help:'tanya',lock:'kunci',terkunci:'kunci',unlock:'buka_kunci','buka-kunci':'buka_kunci',terbuka:'buka_kunci',key:'kunci_api','kunci-api':'kunci_api',paperclip:'lampiran',attach:'lampiran',file:'berkas',doc:'dokumen',document:'dokumen',book:'buku',chart:'grafik',stats:'grafik',box:'paket',package:'paket',search:'cari',link:'tautan',download:'unduh',upload:'unggah',send:'kirim',code:'kode',coding:'kode',camera:'kamera',foto:'gambar',image:'gambar',photo:'gambar',clock:'jam',waktu:'jam',calendar:'kalender',mail:'surel',email:'surel',phone:'telepon',call:'telepon',pin:'lokasi',map:'lokasi',location:'lokasi',globe:'dunia',web:'dunia',star:'bintang',heart:'hati',bulb:'ide',idea:'ide',shield:'perisai',aman:'perisai',zap:'kilat',trash:'sampah',hapus:'sampah',edit:'pensil',tulis:'pensil',user:'pengguna',orang:'pengguna',database:'data',db:'data',settings:'pengaturan',gear:'pengaturan'};
const svg=n=>'<svg class="xic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="'+n+'">'+IC[n]+'</svg>';
const RE=/\[(ikon|icon|favicon):\s*([^\]\n]{1,80})\]/gi;
const mkIcon=v=>{
let k=String(v).trim().toLowerCase().replace(/\s+/g,'_');
if(!IC[k])k=AL[k]||AL[k.replace(/_/g,'-')]||null;
if(!k||!IC[k])return null;
const t=document.createElement('template');t.innerHTML=svg(k);return t.content.firstChild;
};
const mkFav=v=>{
let h='';try{h=new URL(/^https?:\/\//i.test(v)?v:'https://'+v).hostname.replace(/^www\./,'')}catch(e){}
if(!/^[\w.-]+\.[a-z]{2,}$/i.test(h))return null;
const im=document.createElement('img');im.className='xfv';im.alt='';im.width=16;im.height=16;im.loading='lazy';im.referrerPolicy='no-referrer';
const U=['https://www.google.com/s2/favicons?domain='+encodeURIComponent(h)+'&sz=64','https://icons.duckduckgo.com/ip3/'+encodeURIComponent(h)+'.ico'];
let i=0;im.onerror=()=>{i++;if(i<U.length)im.src=U[i];else im.style.display='none'};
im.src=U[0];return im;
};
const proc=root=>{
const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
const s=n.nodeValue;if(s.indexOf('[')<0||!/\[(ikon|icon|favicon):/i.test(s))return NodeFilter.FILTER_REJECT;
const p=n.parentElement;return p&&!p.closest('pre,code,script,style,textarea,.xfc')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
const list=[];while(w.nextNode())list.push(w.currentNode);
list.forEach(n=>{
const s=n.nodeValue;RE.lastIndex=0;let m,last=0,any=false;const fr=document.createDocumentFragment();
while((m=RE.exec(s))){
const el=m[1].toLowerCase()==='favicon'?mkFav(m[2]):mkIcon(m[2]);
fr.appendChild(document.createTextNode(s.slice(last,m.index)));
if(el)fr.appendChild(el);
last=m.index+m[0].length;any=true;
}
if(any){fr.appendChild(document.createTextNode(s.slice(last)));if(n.parentNode)n.parentNode.replaceChild(fr,n)}
});
};
const ms=document.getElementById('ms');
if(ms&&window.MutationObserver){
const pend=new Set();let sch=0;
const run=()=>{sch=0;const A=[...pend];pend.clear();A.forEach(el=>{try{if(el.isConnected)proc(el)}catch(e){}})};
new MutationObserver(ml=>{
for(const m of ml){
let t=m.target;if(t&&t.nodeType===3)t=t.parentElement;if(!t||!t.closest)continue;
const bt=t.closest('.bt');
if(bt)pend.add(bt);
else m.addedNodes&&m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.classList&&n.classList.contains('bt'))pend.add(n);n.querySelectorAll&&n.querySelectorAll('.bt').forEach(x=>pend.add(x))}});
}
if(!sch&&pend.size){sch=1;queueMicrotask(run)}
}).observe(ms,{childList:true,subtree:true,characterData:true});
setTimeout(()=>{try{ms.querySelectorAll('.bt').forEach(proc)}catch(e){}},1500);
}
const NAMA=Object.keys(IC).join(', ');
const MK_H='[Ikon, emoji, favicon & warna]';
const SYS_H='\n\n'+MK_H+' Hiasan kecil dipakai HANYA bila menambah makna, kamu yang menilai sendiri. Obrolan santai singkat, topik serius atau sedih, atau permintaan resmi cukup ditulis polos. Secukupnya (beberapa per jawaban), jangan di setiap baris, jangan di dalam blok kode.'
+'\nEmoji (ketik langsung): ✅ berhasil/benar ❌ gagal/salah 🆘 darurat 🆔 identitas 🔐 terkunci/aman 🔓 terbuka 🔑 kunci/API key 📎 lampiran 📚 referensi 📕 buku 📁 folder 🗃️ arsip 🗄️ penyimpanan 📊 data/grafik 🧾 rincian 📑 dokumen 📦 paket/hasil 📸📷 foto/kamera 🖥️ komputer 📡 jaringan/sinyal ⚙️ pengaturan 🔧 perbaikan 🧪 uji coba 🧽🪥 bersih-bersih 💎 berharga 📤 kirim ✍️ menulis 🧑‍💻 koding 🥷 ahli/diam-diam 👾 game 🦠 bug/virus 👋 sapaan 🙏 terima kasih/mohon 💪 semangat 🤘 keren 🤡😈👻👹 bercanda/usil/misterius 🥺 memohon/minta maaf 😴 ngantuk 😒😣 kesal/frustrasi 👣 jejak/langkah'
+'\nIkon garis (SVG): tulis [ikon: nama] di tengah kalimat; ukuran dan warnanya mengikuti teks. Nama: '+NAMA+'. Pakai ikon bila ingin tampilan rapi dan seragam (judul bagian, daftar fitur), emoji bila ingin ekspresif.'
+'\nFavicon situs: tulis [favicon: domain.com] tepat sebelum nama situs saat menyebut sumber, tautan, atau daftar situs (contoh: [favicon: github.com] GitHub). Jangan untuk situs yang tidak kamu yakin domainnya.'
+'\nWarna (aturan ini menggantikan larangan warna sebelumnya): kamu boleh memberi warna sendiri tanpa diminta, tetapi HANYA untuk hal yang benar-benar penting, biasanya 1-3 frasa pendek per jawaban, dengan [c=warna]teks[/c]. Panduan: merah = bahaya, error, peringatan, tenggat; hijau = berhasil, aman, disarankan; kuning = perhatian atau catatan; biru = istilah atau angka kunci; oranye = langkah penting. Teks biasa dan jawaban santai atau singkat tetap polos tanpa warna. Jangan mewarnai seluruh kalimat atau paragraf, judul, tabel, atau blok kode. Warna tidak mengubah ukuran atau jenis huruf. Bila pengguna meminta warna tertentu atau meminta tanpa warna, ikuti pengguna.';
const MK_T='[Terminal agen]';
const SYS_T='\n'+MK_T+'\n- terminal {"cmd":"ls; cat data.csv | grep kopi | wc -l"} : jalankan perintah di terminal virtual (ls cat echo > >> touch rm cp mv head tail wc grep sort uniq cut date pwd, curl https://..., pipa | dan && ;). Hanya berkas di komputer virtualmu yang terlihat; pakai untuk olah data atau catatan kerja, bukan untuk hal yang bisa dijawab langsung.';
window.galeriSysFor=function(b){
let s='';
try{s=prev.apply(this,arguments)||''}catch(e){s=''}
try{
if(b&&!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]')){
s=String(s);
if(b.system.includes('[ALAT UNTUK AGEN]')){
if(!s.includes(MK_T))s+=SYS_T;
}else if(!s.includes(MK_H)){
s+=SYS_H;
}
}
}catch(e){}
return s;
};
window._xHiasanIcons=IC;
}catch(e){try{console.warn('Tambahan ikon/emoji/favicon tidak aktif:',e)}catch(_){}}
})();