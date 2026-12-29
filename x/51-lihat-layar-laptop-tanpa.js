(function(){try{
if(window.__xLayar)return;window.__xLayar=1;
var B=window.edhyxBridge,XT=window.XT;
if(!B||typeof B.call!=='function'||!XT||typeof XT.laptop!=='function')return;
var BASE='http://127.0.0.1:8787',enc=encodeURIComponent;
var TJS=['https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js','https://cdnjs.cloudflare.com/ajax/libs/tesseract.js/5.1.1/tesseract.min.js'];
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
function two(n){return ('0'+n).slice(-2)}
function jam(){var d=new Date();return two(d.getHours())+':'+two(d.getMinutes())+':'+two(d.getSeconds())}
function qs(o){var a=[];for(var k in o){if(o[k]!=null&&o[k]!=='')a.push(k+'='+enc(String(o[k])))}return a.join('&')}
function penuh(){try{var a=B.autoState();return !!(a&&a.on&&a.level==='penuh')}catch(e){return false}}
function izinku(t){if(penuh())return;if(!window.confirm('EdhyX ingin: '+t+'\n\nIzinkan?'))throw new Error('Ditolak oleh pengguna')}
async function lokal(){
try{
var t='';try{t=localStorage.getItem('edhyx_bridge_token')||''}catch(e){}
var c=new AbortController(),to=setTimeout(function(){c.abort()},1500);
var r=await fetch(BASE+'/ping',{headers:{'X-Token':t},signal:c.signal});
clearTimeout(to);return r.ok;
}catch(e){return false}
}
async function ambilLayar(o){
o=o||{};
var loc=await lokal();
var w=parseInt(o.lebar,10)||(loc?1600:900);w=Math.max(320,Math.min(w,3840));
var q=parseInt(o.mutu,10)||(loc?70:40);q=Math.max(10,Math.min(q,95));
var par='&w='+w+'&q='+q+'&fmt=jpg',parts=[],tot=1,m=null;
for(var p=0;p<tot;p++){
var t;
try{t=await B.call('/read?name=@layar&p='+p+par)}
catch(e){
var em=String((e&&e.message)||e);
if(/tidak ada|terlalu besar|ditolak|tidak ditemukan/i.test(em))throw new Error('Jembatan di laptop belum versi terbaru (belum ada fitur layar). Ganti EdhyX-Bridge.ps1 dengan yang baru lalu jalankan ulang.');
throw e;
}
var h=String(t).split('|');
if(h.length<6)throw new Error('Jawaban layar tidak dikenal: '+String(t).slice(0,80));
tot=parseInt(h[0],10)||1;if(tot>60)throw new Error('Gambar layar terlalu besar; kecilkan "lebar" atau "mutu".');
if(!m)m={sw:+h[1],sh:+h[2],iw:+h[3],ih:+h[4]};
parts.push(h.slice(5).join('|'));
}
return {url:'data:image/jpeg;base64,'+parts.join(''),sw:m.sw,sh:m.sh,iw:m.iw,ih:m.ih,lokal:loc};
}
var TP=null,TW=null;
function muatTess(){
if(window.Tesseract)return Promise.resolve();
if(!TP){TP=(async function(){
for(var i=0;i<TJS.length;i++){
try{await new Promise(function(ok,no){var s=document.createElement('script');s.src=TJS[i];s.onload=ok;s.onerror=function(){s.remove();no(new Error('x'))};document.head.appendChild(s)});if(window.Tesseract)return}catch(e){}
}
TP=null;throw new Error('Mesin OCR tidak bisa dimuat (pemuatan pertama butuh internet)');
})()}
return TP;
}
async function ocr(url){
await muatTess();
try{
if(!TW)TW=await window.Tesseract.createWorker('eng');
var r=await TW.recognize(url);return r.data||{};
}catch(e){TW=null;throw e}
}
function ringkasOcr(d,m){
var k=m.sw/m.iw,out=[],L=d.lines||[];
L.forEach(function(l){
var tx=String(l.text||'').replace(/\s+/g,' ').trim();
if(tx.length<2||!l.bbox||(l.confidence!=null&&l.confidence<35))return;
out.push('('+Math.round((l.bbox.x0+l.bbox.x1)/2*k)+','+Math.round((l.bbox.y0+l.bbox.y1)/2*k)+') '+tx);
});
if(!out.length)out=String(d.text||'').split('\n').map(function(x){return x.trim()}).filter(function(x){return x.length>1});
var s=out.join('\n');
return s.length>7000?s.slice(0,7000)+'\n…(dipotong)':s;
}
var V=null,VI=null,VT=null;
function tampil(s,ket){
try{
if(!V){
V=document.createElement('div');
V.style.cssText='position:fixed;left:8px;right:8px;bottom:72px;margin:0 auto;max-width:560px;z-index:2147483003;background:rgba(18,18,20,.96);border:1px solid #555;border-radius:12px;padding:6px;display:none;font:12px -apple-system,Segoe UI,sans-serif;color:#ddd';
var bar=document.createElement('div');bar.style.cssText='display:flex;gap:8px;align-items:center;margin-bottom:4px';
VT=document.createElement('span');VT.style.cssText='flex:1';
var x=document.createElement('button');x.textContent='✕';x.style.cssText='border:1px solid #666;background:#2a2a30;color:#fff;border-radius:8px;padding:2px 9px;font:inherit';
x.onclick=function(){V.style.display='none'};
bar.appendChild(VT);bar.appendChild(x);
VI=document.createElement('img');VI.style.cssText='display:block;width:100%;max-height:34vh;object-fit:contain;background:#000;border-radius:8px';
VI.onclick=function(){VI.style.maxHeight=VI.style.maxHeight==='34vh'?'78vh':'34vh'};
V.appendChild(bar);V.appendChild(VI);document.body.appendChild(V);
}
VI.style.maxHeight='34vh';VI.src=s.url;
VT.textContent=(ket||'🖥️ Layar laptop')+' · '+s.sw+'×'+s.sh+' · '+jam()+' (ketuk gambar untuk memperbesar)';
V.style.display='block';
}catch(e){}
}
async function aksiLayar(a){
izinku('melihat layar laptop sekarang (tangkapan layar)');
var s=await ambilLayar(a);
tampil(s,'🖥️ Dilihat bot');
var info='Layar laptop '+s.sw+'×'+s.sh+' piksel, diambil '+jam()+(s.lokal?'':' lewat relay (resolusi kecil, teks kecil bisa salah baca)')+'. Gambarnya sudah ditampilkan ke pengguna.';
if(a.ocr===false)return {teks:info+' OCR dimatikan.'};
try{
var d=await ocr(s.url),t=ringkasOcr(d,s);
if(!t.trim())return {teks:info+'\nTidak ada teks yang terbaca (layar mungkin hanya gambar/ikon).'};
return {teks:info+'\nTeks terbaca. Tanda (x,y) = titik tengah baris pada koordinat layar sebenarnya, bisa dipakai untuk klik X Y:\n'+t};
}catch(e){
return {teks:info+'\nOCR gagal ('+String((e&&e.message)||e)+'). Isi layar tidak bisa dibaca bot; minta pengguna menyebutkannya.'};
}
}
async function ketikPanjang(tx,a){
izinku('mengetik teks panjang ('+tx.length+' karakter) di jendela yang sedang aktif di laptop:\n"'+tx.slice(0,200)+'…"'+(a.enter?' lalu menekan Enter':''));
var PAR=5000,n=Math.ceil(tx.length/PAR);
for(var i=0;i<n;i++){
var piece=tx.slice(i*PAR,(i+1)*PAR),last=(i===n-1);
await B.call('/type?'+qs({enter:(last&&a.enter)?1:'',delay:i===0?(a.tunda?Math.min(Number(a.tunda)||0,5000):1500):0}),{method:'POST',headers:{'Content-Type':'text/plain'},body:piece});
if(!last)await sleep(Math.min(piece.length*12,90000)+1000);
}
return {teks:'✓ diketik di laptop ('+tx.length+' karakter, bertahap '+n+' bagian)'};
}
var oldL=XT.laptop;
XT.laptop=async function(a){
a=a||{};
var aksi=String(a.aksi||'').toLowerCase();
if(aksi==='layar')return await aksiLayar(a);
if(aksi==='ketik'){var tx=String(a.teks==null?'':a.teks);if(tx.length>500)return await ketikPanjang(tx,a)}
return oldL.apply(this,arguments);
};
window.edhyxLayar={ambil:ambilLayar,tampil:tampil,ocr:ocr};
function pasangTombol(){
var p=document.getElementById('xlp');if(!p||p.__lay)return;p.__lay=1;
var row=document.createElement('div');row.style.cssText='margin-top:10px;border-top:1px solid #26262b;padding-top:8px';
var b=document.createElement('button');b.textContent='🖥️ Lihat layar laptop';
var sm=document.createElement('small');sm.style.cssText='display:block;margin-top:4px;color:#999';sm.textContent='Tangkap layar langsung dari laptop, tanpa AI/API.';
b.onclick=async function(){
b.disabled=true;sm.textContent='Mengambil layar…';
try{var s=await ambilLayar({});tampil(s,'🖥️ Layar laptop');sm.textContent='✓ '+s.sw+'×'+s.sh+(s.lokal?'':' (lewat relay, resolusi kecil)')}
catch(e){sm.textContent='✗ '+String((e&&e.message)||e)}
b.disabled=false;
};
row.appendChild(b);row.appendChild(sm);p.appendChild(row);
}
pasangTombol();
var MK2='[Layar laptop]';
var SYS4='\n\n'+MK2+' Alat laptop punya aksi tambahan: layar {"ocr":true} = ambil tangkapan layar laptop (tanpa API) lalu baca teksnya dengan OCR lokal; hasilnya TEKS layar beserta koordinat (x,y) tiap baris untuk dipakai klik X Y. Gambar utuh tidak bisa kamu lihat, jadi ikon/foto tidak terbaca; pengguna ikut melihat gambarnya. Pakai layar sebelum mengklik dan sesudah aksi penting untuk memeriksa hasil. Argumen opsional: lebar (320-3840), mutu (10-95). Kalimat "Bot tidak bisa melihat layar" di atas sudah tidak berlaku. Aksi ketik sekarang TANPA batas karakter (teks panjang diketik bertahap). Aksi layar dan ketik panjang meminta persetujuan pengguna kecuali mode otomatis PENUH aktif.';
var pS=window.galeriSysFor;
window.galeriSysFor=function(b){
var s='';
try{s=typeof pS==='function'?(pS.apply(this,arguments)||''):''}catch(e){s=''}
try{
var all=String(s)+String((b&&typeof b.system==='string')?b.system:'');
if(all.indexOf('kendali LAPTOP')>=0&&all.indexOf(MK2)<0)s=String(s)+SYS4;
}catch(e){}
return s;
};
}catch(e){try{console.warn('Fitur lihat layar laptop tidak aktif:',e)}catch(_){}}})();