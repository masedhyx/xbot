(()=>{
if(window._xArtefak)return;
window._xArtefak=1;
try{
const XT=window.XT;
if(!XT)return;
const kb=n=>n<1024?n+' B':n<1048576?Math.round(n/1024)+' KB':(n/1048576).toFixed(1)+' MB';
const CSP_OFF="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' https://cdnjs.cloudflare.com https://cdn.jsdelivr.net; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src data: https://fonts.gstatic.com; img-src data: blob:; media-src data: blob:; connect-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'";
const CSP_ON="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' https:; style-src 'unsafe-inline' https:; font-src data: https:; img-src data: blob: https:; media-src data: blob: https:; connect-src https: wss:; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'";
const inj=(h,csp)=>{
const M='<meta http-equiv="Content-Security-Policy" content="'+csp+'">';
if(/<head[^>]*>/i.test(h))return h.replace(/<head[^>]*>/i,m=>m+M);
if(/<html[^>]*>/i.test(h))return h.replace(/<html[^>]*>/i,m=>m+'<head>'+M+'</head>');
return '<!DOCTYPE html><html><head><meta charset="utf-8">'+M+'</head><body>'+h+'</body></html>';
};
const resizer=id=>'<script>(function(){var d=document.documentElement;function s(){try{var h=Math.ceil(Math.max(d.offsetHeight,document.body?document.body.offsetHeight:0));parent.postMessage({xa:"'+id+'",h:h},"*")}catch(e){}}addEventListener("load",s);try{new ResizeObserver(s).observe(d)}catch(e){}setTimeout(s,300)})()<\/script>';
XT.artefak=async a=>{
a=a||{};
const judul=String(a.judul||a.title||a.nama||'').trim().replace(/[\\\/:*?"<>|\u0000-\u001f]+/g,'_').replace(/\.html?$/i,'').slice(0,60)||'artefak';
let html=a.html!=null?a.html:a.isi!=null?a.isi:a.content;
if(html==null||String(html).trim()==='')throw new Error('HTML kosong');
html=String(html);
if(html.length>300000)throw new Error('HTML terlalu besar (maksimal 300 KB)');
if(!window.XF||!Array.isArray(window.XF.q))throw new Error('Penampung berkas belum siap');
if(window.XF.q.length>=5)throw new Error('Maksimal 5 berkas per jawaban');
let nama=judul+'.html',k=2;
while(window.XF.q.some(f=>f.name===nama))nama=judul+'-'+(k++)+'.html';
const blob=new Blob([html],{type:'text/html;charset=utf-8'});
window.XF.q.push({name:nama,blob,t:Date.now()});
(window._xAQ=window._xAQ||[]).push({name:nama,judul,html,t:Date.now()});
if(window._xAQ.length>5)window._xAQ.shift();
return{ok:true,nama,ukuran:kb(blob.size),catatan:'Artefak tampil di chat dengan tombol Unduh/Bagikan. Jangan menempelkan ulang kode; cukup jelaskan singkat.'};
};
const copyTxt=async t=>{
try{await navigator.clipboard.writeText(t);return true}
catch(e){
try{
const ta=document.createElement('textarea');
ta.value=t;ta.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';
document.body.appendChild(ta);ta.focus();ta.select();
const ok=document.execCommand('copy');ta.remove();return ok;
}catch(e2){return false}
}
};
const mkBtn=(t,fn)=>{
const b=document.createElement('button');
b.type='button';b.textContent=t;
b.style.cssText='flex:none;padding:7px 12px;border:0;border-radius:10px;background:#2c2c2e;color:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap';
b.onclick=fn;
return b;
};
const openView=g=>{
if(document.getElementById('xa-ov'))return;
let net=false;
const mkDoc=n=>inj(g.html,n?CSP_ON:CSP_OFF);
let doc=mkDoc(false);
const ov=document.createElement('div');
ov.id='xa-ov';
ov.setAttribute('role','dialog');ov.setAttribute('aria-label',g.judul);
ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;background:#121212;color:#fff;display:flex;flex-direction:column;font-family:inherit';
const hd=document.createElement('div');
hd.style.cssText='flex:none;display:flex;flex-direction:column;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 10px;background:#1c1c1e;border-bottom:1px solid #2e2e32';
const r1=document.createElement('div');
r1.style.cssText='display:flex;align-items:center;gap:10px;min-width:0';
const bk=document.createElement('button');
bk.type='button';bk.setAttribute('aria-label','Tutup');
bk.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
bk.style.cssText='flex:none;width:38px;height:38px;border:0;border-radius:50%;background:#2c2c2e;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0';
const tw=document.createElement('div');
tw.style.cssText='min-width:0;flex:1';
const tt=document.createElement('div');
tt.textContent=g.judul;
tt.style.cssText='font-size:16px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
const sub=document.createElement('div');
sub.textContent='Kode · HTML';
sub.style.cssText='font-size:12px;color:#9a9aa0';
tw.append(tt,sub);r1.append(bk,tw);
const r2=document.createElement('div');
r2.style.cssText='display:flex;gap:8px;overflow-x:auto;-webkit-overflow-scrolling:touch';
const fr=document.createElement('iframe');
fr.setAttribute('sandbox','allow-scripts');
fr.setAttribute('title',g.judul);
fr.style.cssText='flex:1 1 auto;display:block;width:100%;min-height:0;border:0;background:#fff';
const reload=()=>{fr.srcdoc='';setTimeout(()=>{fr.srcdoc=doc},30)};
const bCopy=mkBtn('Salin',()=>{copyTxt(g.html).then(ok=>{bCopy.textContent=ok?'Tersalin':'Gagal';setTimeout(()=>{bCopy.textContent='Salin'},1500)})});
const bNet=mkBtn('Izinkan internet',()=>{
if(!net){
let ok=false;
try{ok=window.confirm('Izinkan artefak ini mengakses internet?\n\nKode di dalamnya bisa mengirim apa yang Anda ketik di artefak ini ke situs luar. Izinkan hanya jika Anda percaya. Data dan API key bot tetap aman.')}catch(e){}
if(!ok)return;
net=true;
}else net=false;
doc=mkDoc(net);
bNet.textContent=net?'Matikan internet':'Izinkan internet';
bNet.style.background=net?'#7a2e2e':'#2c2c2e';
sub.textContent='Kode · HTML'+(net?' · internet aktif':'');
reload();
});
const bReload=mkBtn('Ulang',reload);
r2.append(bNet,bCopy,bReload);
hd.append(r1,r2);
ov.append(hd,fr);
const close=()=>{document.removeEventListener('keydown',onKey,true);ov.remove()};
const onKey=e=>{if(e.key==='Escape'){e.stopPropagation();close()}};
document.addEventListener('keydown',onKey,true);
bk.onclick=close;
fr.srcdoc=doc;
document.body.appendChild(ov);
try{bk.focus()}catch(e){}
};
const buildCard=g=>{
const box=document.createElement('div');
box.setAttribute('role','button');box.tabIndex=0;
box.setAttribute('aria-label','Buka artefak '+g.judul);
box.style.cssText='margin:10px 0 6px;display:flex;align-items:stretch;gap:16px;height:70px;border:1px solid #2c2c31;border-radius:14px;overflow:hidden;background:#17171c;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .15s,border-color .15s';
const th=document.createElement('div');
th.style.cssText='flex:none;width:57px;margin:14px 0 0 18px;border-radius:12px 12px 0 0;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,#352208,#251806);color:#f0a020';
th.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/><path d="M13.5 5l-3 14"/></svg>';
const tx=document.createElement('div');
tx.style.cssText='min-width:0;flex:1;display:flex;flex-direction:column;justify-content:center;gap:2px;padding:0 14px 0 0';
const t1=document.createElement('div');
t1.textContent=g.judul;
t1.style.cssText='font-size:17px;font-weight:500;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
const t2=document.createElement('div');
t2.textContent='Kode · HTML';
t2.style.cssText='font-size:13px;color:#9a9aa0';
tx.append(t1,t2);box.append(th,tx);
const hov=on=>{box.style.background=on?'#202026':'#17171c';box.style.borderColor=on?'#3c3c42':'#2c2c31'};
box.addEventListener('pointerdown',()=>hov(1));
['pointerup','pointerleave','pointercancel'].forEach(ev=>box.addEventListener(ev,()=>hov(0)));
box.onclick=e=>{e.preventDefault();e.stopPropagation();openView(g)};
box.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openView(g)}};
return box;
};
const msEl=document.getElementById('ms');
if(msEl&&window.MutationObserver)new MutationObserver(ml=>{
try{
for(const m of ml)for(const n of m.addedNodes){
if(n.nodeType!==1||!n.classList.contains('bm')||n.classList.contains('xr'))continue;
const Q=window._xAQ;
if(!Q||!Q.length)continue;
const now=Date.now(),cards=[...n.querySelectorAll('.xfc b')];
window._xAQ=Q.filter(g=>{
if(now-g.t>=600000)return false;
const b=cards.find(x=>x.textContent==='\u{1F4C4} '+g.name);
if(!b||!b.parentNode||!b.parentNode.parentNode)return true;
b.parentNode.parentNode.insertBefore(buildCard(g),b.parentNode);
return false;
});
}
}catch(e){}
}).observe(msEl,{childList:true});
const KWA=/\bartefak\b|\bartifacts?\b|(pratinjau|preview|tampilkan|munculkan|jalankan)[^.\n]{0,25}(langsung|di chat|dalam chat)/i;
const ASYS='\n\n[Alat artefak] Kalau pengguna minta hasil tampil langsung di chat seperti artefak (halaman HTML yang bisa dijalankan: kalkulator, game kecil, kuis, simulasi, dasbor, halaman interaktif): JANGAN hanya menempelkan kode. Panggil alat artefak dengan satu baris: <tool>{"name":"artefak","args":{"judul":"Kalkulator","html":"<!DOCTYPE html>..."}}</tool> tanpa teks lain. Wajib: "judul" dan "html" berada di dalam "args"; penutup harus </tool>; JSON valid satu baris (baris baru di dalam teks ditulis \\n, tanda kutip ganda di dalam html ditulis \\"); html = satu halaman lengkap dengan CSS dan JavaScript langsung di dalamnya; tanpa localStorage/cookie dan tanpa alert/confirm/prompt; internet MATI secara default dan baru aktif bila pengguna menekan tombol Izinkan internet di kartu artefak, jadi bila halaman butuh data dari internet (fetch ke API https yang mengizinkan CORS, gambar https, pustaka dari CDN) wajib tampilkan pesan ramah "Tekan Izinkan internet di atas untuk memuat data" saat gagal, dan jangan menaruh kunci rahasia di kode; tanpa itu pakai data: URI atau SVG dan pustaka dari cdnjs.cloudflare.com atau cdn.jsdelivr.net; jangan ada loop tak berujung; tampilan harus muat di lebar HP (sekitar 360 px). Setelah hasil alat muncul, jelaskan singkat apa yang dibuat.';
const pg=window.galeriSysFor;
window.galeriSysFor=function(b){
let s='';
try{s=pg?pg.apply(this,arguments)||'':''}catch(e){}
try{
if(b&&!b.image_gen&&String(b.system||'').includes('[Info perangkat pengguna]')){
const ms=Array.isArray(b.messages)?b.messages:[];
let u='';
for(let i=ms.length-1;i>=0;i--)if(ms[i]&&ms[i].role==='user'){
const c=ms[i].content;
u=typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):'';
break;
}
if(KWA.test(u)&&!(/\b(jpe?g|png)\b/i.test(u)&&!/artefak|artifact/i.test(u)))s+=ASYS;
}
}catch(e){}
return s;
};
}catch(e){try{console.warn('Alat artefak tidak aktif:',e)}catch(_){}}
})();