(()=>{
if(window._xArtefak2)return;
window._xArtefak2=1;
try{
const XT=window.XT;
if(!XT)return;
const MAXB=500000,MAXN=8,MAXV=8,MAXR=20,KEY='xbot_artefak2';
const kb=n=>n<1024?n+' B':n<1048576?Math.round(n/1024)+' KB':(n/1048576).toFixed(1)+' MB';
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const CSP_OFF="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' https://cdnjs.cloudflare.com https://cdn.jsdelivr.net; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src data: https://fonts.gstatic.com; img-src data: blob:; media-src data: blob:; connect-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'";
const CSP_ON="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' https:; style-src 'unsafe-inline' https:; font-src data: https:; img-src data: blob: https:; media-src data: blob: https:; connect-src https: wss:; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'";
const inj=(h,csp)=>{
const M='<meta http-equiv="Content-Security-Policy" content="'+csp+'">';
if(/<head[^>]*>/i.test(h))return h.replace(/<head[^>]*>/i,m=>m+M);
if(/<html[^>]*>/i.test(h))return h.replace(/<html[^>]*>/i,m=>m+'<head>'+M+'</head>');
return '<!DOCTYPE html><html><head><meta charset="utf-8">'+M+'</head><body>'+h+'</body></html>';
};
const JN=j=>{
j=String(j==null?'':j).toLowerCase().trim();
if(/^(html?|web|halaman)$/.test(j))return'html';
if(/^(react|jsx|tsx)$/.test(j))return'react';
if(/^(markdown|md|dokumen|doc|docs|teks|text|laporan)$/.test(j))return'markdown';
if(j==='svg')return'svg';
if(/^(mermaid|diagram|mmd|flowchart)$/.test(j))return'mermaid';
return'';
};
const guess=k=>{
const t=String(k).trim();
if(/^<svg[\s>]/i.test(t))return'svg';
if(/^(<!doctype|<html|<head|<body|<div|<style|<script|<main|<section)/i.test(t))return'html';
if(/^(graph|flowchart|sequenceDiagram|classDiagram|stateDiagram|erDiagram|gantt|pie|journey|mindmap)\b/.test(t))return'mermaid';
if(/\bfunction\s+App\b|export\s+default|from\s+['"]react['"]|\buseState\s*\(/.test(t))return'react';
if(/^#{1,6}\s/.test(t))return'markdown';
return'html';
};
const LBL={html:'Kode · HTML',react:'Kode · React',markdown:'Dokumen · Markdown',svg:'Gambar · SVG',mermaid:'Diagram · Mermaid'};
const inl=t=>{
t=esc(t);
t=t.replace(/`([^`]+)`/g,'<code>$1</code>');
t=t.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/__([^_]+)__/g,'<b>$1</b>');
t=t.replace(/(^|[^*])\*([^*\s][^*]*)\*/g,'$1<i>$2</i>');
t=t.replace(/~~([^~]+)~~/g,'<s>$1</s>');
t=t.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
return t;
};
const md2html=src=>{
const L=String(src).replace(/\r/g,'').split('\n');const o=[];let i=0;
const isTbl=(a,b)=>!!a&&!!b&&a.indexOf('|')>=0&&/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(b);
const cells=r=>r.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(x=>x.trim());
const LI=/^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
while(i<L.length){
const ln=L[i];let m;
if(/^\s*```/.test(ln)){const b=[];i++;while(i<L.length&&!/^\s*```/.test(L[i]))b.push(L[i++]);i++;o.push('<pre><code>'+esc(b.join('\n'))+'</code></pre>');continue}
if(!ln.trim()){i++;continue}
if((m=/^(#{1,6})\s+(.*)$/.exec(ln))){o.push('<h'+m[1].length+'>'+inl(m[2])+'</h'+m[1].length+'>');i++;continue}
if(/^\s*([-*_])(\s*\1){2,}\s*$/.test(ln)){o.push('<hr>');i++;continue}
if(/^\s*>/.test(ln)){const b=[];while(i<L.length&&/^\s*>/.test(L[i]))b.push(L[i++].replace(/^\s*>\s?/,''));o.push('<blockquote>'+md2html(b.join('\n'))+'</blockquote>');continue}
if(isTbl(ln,L[i+1])){
const h=cells(ln);i+=2;const rows=[];
while(i<L.length&&L[i].trim()&&L[i].indexOf('|')>=0)rows.push(cells(L[i++]));
o.push('<div class="tw"><table><thead><tr>'+h.map(x=>'<th>'+inl(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+inl(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');continue;
}
if((m=LI.exec(ln))){
const ord=/\d/.test(m[2]);const it=[];
while(i<L.length&&(m=LI.exec(L[i]))){
let t=m[3];const tk=/^\[([ xX])\]\s+(.*)$/.exec(t);
t=tk?'<input type="checkbox" disabled'+(tk[1]!==' '?' checked':'')+'> '+inl(tk[2]):inl(t);
it.push('<li style="margin-left:'+(Math.min(m[1].length,8)*8)+'px">'+t+'</li>');i++;
}
const tg=ord?'ol':'ul';o.push('<'+tg+'>'+it.join('')+'</'+tg+'>');continue;
}
const p=[];
while(i<L.length&&L[i].trim()&&!/^\s*(```|#{1,6}\s|>|([-*+]|\d+[.)])\s)/.test(L[i])&&!isTbl(L[i],L[i+1]))p.push(L[i++]);
if(!p.length)p.push(L[i++]);
o.push('<p>'+p.map(inl).join('<br>')+'</p>');
}
return o.join('\n');
};
const MDCSS=':root{color-scheme:light dark}*{box-sizing:border-box}body{margin:0 auto;padding:20px 18px 48px;max-width:760px;font:16px/1.7 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#fff;color:#1c1c1e;word-wrap:break-word}h1,h2,h3,h4{line-height:1.3;margin:1.4em 0 .5em}h1{font-size:1.7em}h2{font-size:1.4em;border-bottom:1px solid #8884;padding-bottom:.2em}p{margin:.7em 0}code{font:.9em ui-monospace,Menlo,Consolas,monospace;background:#8882;padding:.1em .35em;border-radius:5px}pre{background:#8882;padding:12px;border-radius:10px;overflow-x:auto}pre code{background:none;padding:0}blockquote{margin:.8em 0;padding:.1em 14px;border-left:4px solid #8886;color:#6b6b70}hr{border:0;border-top:1px solid #8885;margin:1.4em 0}ul,ol{padding-left:1.4em}li{margin:.25em 0}a{color:#0a66d6}.tw{overflow-x:auto}table{border-collapse:collapse;width:100%;margin:.8em 0}th,td{border:1px solid #8885;padding:7px 10px;text-align:left}th{background:#8882}@media(prefers-color-scheme:dark){body{background:#121212;color:#e8e8ea}a{color:#6cb0ff}blockquote{color:#a0a0a6}}@media print{body{max-width:none}}';
const HK=['useState','useEffect','useLayoutEffect','useRef','useMemo','useCallback','useReducer','useContext','createContext','Fragment','memo','forwardRef','useId'];
const reactSrc=code=>{
let c=String(code);let nm='';
c=c.replace(/^[ \t]*import[\s\S]*?from\s*['"][^'"]+['"];?[ \t]*$/gm,'').replace(/^[ \t]*import\s+['"][^'"]+['"];?[ \t]*$/gm,'');
c=c.replace(/export\s+default\s+function\s+([A-Za-z_$][\w$]*)/,(m,n)=>{nm=n;return'function '+n});
c=c.replace(/export\s+default\s+class\s+([A-Za-z_$][\w$]*)/,(m,n)=>{nm=n;return'class '+n});
c=c.replace(/^[ \t]*export\s+default\s+([A-Za-z_$][\w$]*)\s*;?[ \t]*$/m,(m,n)=>{nm=n;return''});
c=c.replace(/export\s+default\s+/,'const __App=');
c=c.replace(/\bexport\s+(?=(const|let|var|function|class)\b)/g,'');
return{c,nm:nm||'App',self:/createRoot\s*\(|ReactDOM\.render\s*\(/.test(c)};
};
const reactDoc=code=>{
const r=reactSrc(code);
const ret='typeof '+r.nm+'!=="undefined"?'+r.nm+':(typeof __App!=="undefined"?__App:null)';
let jsx='(function(){try{var C=(function('+HK.join(',')+'){return (function(){\n'+r.c+'\n;'+(r.self?'return null;':'return '+ret+';')+'\n})()})('+HK.map(h=>'React.'+h).join(',')+');'
+(r.self?'':'if(!C)throw new Error("Komponen App tidak ditemukan. Definisikan function App().");ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(C));')
+'}catch(e){window.showErr(e)}})();';
jsx=jsx.replace(/<\/script/gi,'<\\/script');
return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0}body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}</style>'
+'<script>window.showErr=function(e){var r=document.getElementById("root");if(r)r.innerHTML="";var p=document.createElement("pre");p.style.cssText="color:#b3261e;white-space:pre-wrap;padding:12px;font:13px/1.5 monospace";p.textContent="Kesalahan: "+(e&&e.message?e.message:e);document.body.appendChild(p)};addEventListener("error",function(ev){window.showErr(ev.error||ev.message)});addEventListener("load",function(){setTimeout(function(){if(typeof React==="undefined"||typeof Babel==="undefined"){var p=document.createElement("p");p.style.cssText="padding:16px;font:14px system-ui;color:#777";p.textContent="Pustaka React belum termuat. Pastikan HP online lalu tekan Ulang.";document.body.appendChild(p)}},3000)})<\/script>'
+'<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"><\/script>'
+'<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"><\/script>'
+'<script src="https://cdn.jsdelivr.net/npm/@babel/standalone@7.24.0/babel.min.js"><\/script></head><body><div id="root"></div>'
+'<script type="text/babel" data-presets="react">'+jsx+'<\/script></body></html>';
};
const buildDoc=(j,k)=>{
k=String(k);
if(j==='react')return reactDoc(k);
if(j==='markdown')return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+MDCSS+'</style></head><body>'+md2html(k)+'</body></html>';
if(j==='svg')return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;background:#fff}body{display:flex;align-items:center;justify-content:center}svg{max-width:100%;max-height:100%;height:auto}</style></head><body>'+k.replace(/<script[\s\S]*?<\/script>/gi,'')+'</body></html>';
if(j==='mermaid')return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;padding:16px;background:#fff;font-family:system-ui,sans-serif}.mermaid{text-align:center}#e{color:#b3261e;font-size:14px;white-space:pre-wrap}</style><script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"><\/script></head><body><pre class="mermaid">'+esc(k)+'</pre><div id="e"></div><script>addEventListener("load",function(){var e=document.getElementById("e");if(typeof mermaid==="undefined"){e.textContent="Pustaka Mermaid belum termuat. Pastikan HP online lalu tekan Ulang.";return}try{mermaid.initialize({startOnLoad:false,securityLevel:"strict"});mermaid.run({querySelector:".mermaid"}).catch(function(x){e.textContent="Diagram salah: "+(x&&x.message||x)})}catch(x){e.textContent=String(x)}})<\/script></body></html>';
return k;
};
const REG=[],PQ=[];let SEQ=0;
const cur=r=>r.v[r.v.length-1].k;
try{
const o=JSON.parse(localStorage.getItem(KEY)||'null');
if(o&&Array.isArray(o.r)){
o.r.forEach(r=>{if(r&&r.id&&Array.isArray(r.v)&&r.v.length&&JN(r.jenis))REG.push({id:String(r.id),judul:String(r.judul||'artefak'),jenis:r.jenis,v:r.v.filter(x=>x&&typeof x.k==='string'),n:r.n||r.v.length,t:r.t||0,_cards:[]})});
SEQ=Math.max(o.n||0,REG.length);
}
}catch(e){}
for(let i=REG.length-1;i>=0;i--)if(!REG[i].v.length)REG.splice(i,1);
const save=()=>{
try{
let r=REG.map(x=>({id:x.id,judul:x.judul,jenis:x.jenis,v:x.v,n:x.n,t:x.t}));
let s=JSON.stringify({n:SEQ,r});
while(s.length>2500000&&r.length>1){r.shift();s=JSON.stringify({n:SEQ,r})}
try{localStorage.setItem(KEY,s)}catch(e){
r=r.map(x=>Object.assign({},x,{v:x.v.slice(-1)}));
localStorage.setItem(KEY,JSON.stringify({n:SEQ,r}));
}
}catch(e){}
};
const touch=r=>{
r._cards=(r._cards||[]).filter(c=>c.sub&&c.sub.isConnected);
r._cards.forEach(c=>{c.sub.textContent=r.del?'Dihapus':(c.upd?'Diperbarui · ':'')+LBL[r.jenis]+(r.n>1?' · v'+r.n:'');if(c.ti)c.ti.textContent=r.judul});
};
const commit=(r,k)=>{
r.v.push({k:String(k),t:Date.now()});
while(r.v.length>MAXV)r.v.shift();
r.n=(r.n||1)+1;r.t=Date.now();touch(r);save();
};
const qadd=(r,upd)=>{
const now=Date.now();
for(let i=PQ.length-1;i>=0;i--)if(now-PQ[i].t>=600000)PQ.splice(i,1);
const e=PQ.find(x=>x.rec===r);
if(e){e.upd=e.upd&&upd;e.t=now;return}
if(PQ.length>=MAXN)throw new Error('Maksimal '+MAXN+' artefak per jawaban');
PQ.push({rec:r,upd,t:now});
};
const daftarTxt=()=>REG.slice().sort((a,b)=>b.t-a.t).slice(0,8).map(r=>r.id+' "'+r.judul+'" ('+r.jenis+', v'+r.n+', '+kb(cur(r).length)+')').join('; ');
const find=a=>{
if(!REG.length)throw new Error('Belum ada artefak. Buat dulu dengan alat artefak.');
const k=String((a&&(a.id||a.nama||a.judul))||'').trim().toLowerCase();
if(!k)return REG.slice().sort((x,y)=>y.t-x.t)[0];
const r=REG.find(x=>x.id.toLowerCase()===k)||REG.find(x=>x.judul.toLowerCase()===k)||REG.find(x=>x.judul.toLowerCase().indexOf(k)>=0);
if(!r)throw new Error('Artefak "'+k.slice(0,40)+'" tidak ditemukan. Yang ada: '+daftarTxt());
return r;
};
const cleanJudul=j=>String(j||'').trim().replace(/[\\\/:*?"<>|\u0000-\u001f]+/g,'_').replace(/\.(html?|jsx|md|svg)$/i,'').slice(0,60);
const pick=(a,ks)=>{for(const k of ks)if(a[k]!=null)return a[k];return null};
XT.artefak=async a=>{
a=a||{};
const judul=cleanJudul(a.judul||a.title||a.nama)||'artefak';
let k=pick(a,['html','kode','code','isi','content','teks']);
if(k==null||String(k).trim()==='')throw new Error('Isi artefak kosong');
k=String(k);
if(k.length>MAXB)throw new Error('Isi terlalu besar (maksimal 500 KB)');
const j=JN(a.jenis||a.tipe||a.type)||guess(k);
let rec=a.baru===true?null:REG.find(x=>x.judul.toLowerCase()===judul.toLowerCase());
let upd=false;
if(rec){qadd(rec,true);upd=true;rec.jenis=j;commit(rec,k)}
else{
const id='a'+(++SEQ);
rec={id,judul,jenis:j,v:[{k,t:Date.now()}],n:1,t:Date.now(),_cards:[]};
try{qadd(rec,false)}catch(e){SEQ--;throw e}
REG.push(rec);
while(REG.length>MAXR)REG.shift();
save();
}
return{ok:true,id:rec.id,judul:rec.judul,jenis:rec.jenis,versi:rec.n,ukuran:kb(k.length),
catatan:(upd?'Artefak lama diperbarui (versi '+rec.n+'), bukan artefak baru. ':'')+'Artefak tampil di chat sebagai kartu. Jangan menempelkan ulang kode; cukup jelaskan singkat. Untuk revisi berikutnya pakai artefak_edit dengan id "'+rec.id+'".'};
};
XT.artefak_edit=async a=>{
a=a||{};
const rec=find(a);
let k=cur(rec);
const full=pick(a,['html','kode','code','isi','content']);
const E=Array.isArray(a.edit)?a.edit:Array.isArray(a.edits)?a.edits:Array.isArray(a.perubahan)?a.perubahan:null;
if(full!=null&&String(full).trim()!=='')k=String(full);
else if(E&&E.length){
for(const p of E){
if(!p||typeof p!=='object')throw new Error('Setiap perubahan harus berbentuk {"cari":"...","ganti":"..."}');
const cari=pick(p,['cari','find','lama']),ganti=pick(p,['ganti','replace','baru']);
if(cari==null||String(cari)==='')throw new Error('"cari" kosong');
const c=String(cari),g=ganti==null?'':String(ganti);
const n=k.split(c).length-1;
if(n===0)throw new Error('Teks "'+c.slice(0,50)+'" tidak ditemukan di artefak. Panggil artefak_baca untuk melihat kode terkini, atau kirim "html" lengkap.');
const semua=p.semua===true||a.semua===true;
if(n>1&&!semua)throw new Error('Teks "'+c.slice(0,50)+'" muncul '+n+' kali. Perpanjang "cari" agar unik atau pakai "semua":true.');
k=semua?k.split(c).join(g):k.replace(c,()=>g);
}
}else if(!(a.judul&&JN(a.jenis||'')===''))throw new Error('Isi "edit" (daftar {cari,ganti}) atau "html" (kode lengkap baru)');
if(k.length>MAXB)throw new Error('Isi terlalu besar (maksimal 500 KB)');
const jj=JN(a.jenis||a.tipe||a.type);
const nj=cleanJudul(a.judul);
const berubah=k!==cur(rec)||(jj&&jj!==rec.jenis)||(nj&&nj!==rec.judul);
if(!berubah)throw new Error('Tidak ada perubahan pada artefak');
qadd(rec,true);
if(nj)rec.judul=nj;
if(jj)rec.jenis=jj;
if(k!==cur(rec))commit(rec,k);else{rec.t=Date.now();touch(rec);save()}
return{ok:true,id:rec.id,judul:rec.judul,jenis:rec.jenis,versi:rec.n,ukuran:kb(k.length),catatan:'Artefak diperbarui di kartu yang sama. Jangan menempelkan ulang kode; cukup jelaskan singkat apa yang diubah.'};
};
XT.artefak_baca=async a=>{
a=a||{};
const rec=find(a),k=cur(rec);
const mulai=Math.max(0,parseInt(a.mulai,10)||0);
const uk=Math.min(30000,Math.max(500,parseInt(a.ukuran,10)||12000));
const out={id:rec.id,judul:rec.judul,jenis:rec.jenis,versi:rec.n,ukuran:kb(k.length),mulai,kode:k.slice(mulai,mulai+uk)};
if(mulai+uk<k.length)out.lanjut=mulai+uk;
return out;
};
XT.artefak_daftar=async()=>({jumlah:REG.length,daftar:REG.slice().sort((x,y)=>y.t-x.t).map(r=>({id:r.id,judul:r.judul,jenis:r.jenis,versi:r.n,ukuran:kb(cur(r).length)}))});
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
const FI={html:['html','text/html'],react:['html','text/html'],markdown:['md','text/markdown'],svg:['svg','image/svg+xml'],mermaid:['mmd','text/plain']};
const fileOf=(rec,k)=>{
const fi=FI[rec.jenis]||FI.html;
const nama=(rec.judul.replace(/[\\\/:*?"<>|\u0000-\u001f]+/g,'_')||'artefak')+'.'+fi[0];
const isi=rec.jenis==='react'?buildDoc('react',k):k;
return{name:nama,blob:new Blob([isi],{type:fi[1]+';charset=utf-8'})};
};
const dl=f=>{const a=document.createElement('a'),u=URL.createObjectURL(f.blob);a.href=u;a.download=f.name;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},8000)};
const shr=async f=>{try{const file=new File([f.blob],f.name,{type:f.blob.type});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:f.name});return}}catch(e){if(e&&e.name==='AbortError')return}dl(f)};
const delRec=r=>{
r.del=true;
const i=REG.indexOf(r);if(i>=0)REG.splice(i,1);
for(let j=PQ.length-1;j>=0;j--)if(PQ[j].rec===r)PQ.splice(j,1);
(r._cards||[]).forEach(c=>{try{c.sub.textContent='Dihapus';if(c.box){c.box.style.opacity='.5';c.box.style.cursor='default'}}catch(e){}});
save();
};
const openView=rec=>{
if(rec.del||document.getElementById('xa2-ov'))return;
let net=false,code=false,vi=rec.v.length-1;
const doc=()=>inj(buildDoc(rec.jenis,rec.v[vi].k),net?CSP_ON:CSP_OFF);
const vnum=()=>rec.n-(rec.v.length-1-vi);
const ov=document.createElement('div');
ov.id='xa2-ov';
ov.setAttribute('role','dialog');ov.setAttribute('aria-label',rec.judul);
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
tt.textContent=rec.judul;
tt.style.cssText='font-size:16px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
const sub=document.createElement('div');
sub.style.cssText='font-size:12px;color:#9a9aa0';
tw.append(tt,sub);r1.append(bk,tw);
const r2=document.createElement('div');
r2.style.cssText='display:flex;gap:8px;overflow-x:auto;-webkit-overflow-scrolling:touch';
const fr=document.createElement('iframe');
fr.setAttribute('sandbox','allow-scripts');
fr.setAttribute('title',rec.judul);
fr.style.cssText='flex:1 1 auto;display:block;width:100%;min-height:0;border:0;background:#fff';
const ta=document.createElement('textarea');
ta.setAttribute('spellcheck','false');ta.setAttribute('autocapitalize','off');ta.setAttribute('autocorrect','off');
ta.style.cssText='flex:1 1 auto;display:none;width:100%;min-height:0;border:0;resize:none;padding:12px;background:#0e0e10;color:#e8e8ea;font:12.5px/1.5 ui-monospace,Menlo,Consolas,monospace;white-space:pre;overflow:auto;outline:none;box-sizing:border-box';
const render=()=>{if(code)return;fr.srcdoc='';setTimeout(()=>{fr.srcdoc=doc()},30)};
const bCode=mkBtn('Kode',()=>{
if(!code){ta.value=rec.v[vi].k;code=true}else{code=false;render()}
sync();
});
const bApply=mkBtn('Terapkan',()=>{
const val=ta.value;
if(!val.trim()||val.length>MAXB)return;
if(val!==rec.v[vi].k||vi!==rec.v.length-1){
if(val!==cur(rec))commit(rec,val);
vi=rec.v.length-1;
}
code=false;render();sync();
});
const bVer=mkBtn('Riwayat',()=>{
vi=vi>0?vi-1:rec.v.length-1;
if(code)ta.value=rec.v[vi].k;else render();
sync();
});
const bRest=mkBtn('Pulihkan',()=>{
const k=rec.v[vi].k;
if(k!==cur(rec))commit(rec,k);
vi=rec.v.length-1;
if(code)ta.value=rec.v[vi].k;else render();
sync();
});
const bNet=mkBtn('Izinkan internet',()=>{
if(!net){
let ok=false;
try{ok=window.confirm('Izinkan artefak ini mengakses internet?\n\nKode di dalamnya bisa mengirim apa yang Anda ketik di artefak ini ke situs luar. Izinkan hanya jika Anda percaya. Data dan API key bot tetap aman.')}catch(e){}
if(!ok)return;
net=true;
}else net=false;
bNet.textContent=net?'Matikan internet':'Izinkan internet';
bNet.style.background=net?'#7a2e2e':'#2c2c2e';
sync();render();
});
const bCopy=mkBtn('Salin',()=>{copyTxt(rec.v[vi].k).then(ok=>{bCopy.textContent=ok?'Tersalin':'Gagal';setTimeout(()=>{bCopy.textContent='Salin'},1500)})});
const bReload=mkBtn('Ulang',()=>{code=false;sync();render()});
const bDl=mkBtn('Unduh',()=>dl(fileOf(rec,rec.v[vi].k)));
const bShare=mkBtn('Bagikan',()=>shr(fileOf(rec,rec.v[vi].k)));
const sync=()=>{
const lat=vi===rec.v.length-1;
sub.textContent=LBL[rec.jenis]+(rec.n>1?' · v'+vnum():'')+(lat?'':' · versi lama')+(net?' · internet aktif':'');
bVer.style.display=rec.v.length>1?'':'none';
bVer.textContent=lat?'Riwayat':'v'+vnum();
bRest.style.display=lat?'none':'';
bCode.textContent=code?'Pratinjau':'Kode';
bApply.style.display=code?'':'none';
fr.style.display=code?'none':'block';
ta.style.display=code?'block':'none';
};
const rn=document.createElement('div');
rn.style.cssText='display:none;gap:8px;align-items:center';
const inp=document.createElement('input');
inp.type='text';inp.maxLength=60;inp.setAttribute('aria-label','Nama baru artefak');
inp.style.cssText='flex:1;min-width:0;padding:8px 10px;border:1px solid #3a3a3e;border-radius:10px;background:#0e0e10;color:#fff;font:inherit;font-size:14px;outline:none';
const doRen=()=>{
const n=cleanJudul(inp.value);
if(!n)return;
let nn=n,k=2;
while(REG.some(x=>x!==rec&&x.judul.toLowerCase()===nn.toLowerCase()))nn=n.slice(0,54)+' ('+(k++)+')';
rec.judul=nn;tt.textContent=nn;
ov.setAttribute('aria-label',nn);fr.setAttribute('title',nn);
touch(rec);save();rn.style.display='none';
};
inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();doRen()}};
rn.append(inp,mkBtn('Simpan',doRen),mkBtn('Batal',()=>{rn.style.display='none'}));
const bRen=mkBtn('Ganti nama',()=>{inp.value=rec.judul;rn.style.display='flex';try{inp.focus();inp.select()}catch(e){}});
let dt=0;
const bDel=mkBtn('Hapus',()=>{
if(!dt){
bDel.textContent='Yakin hapus?';bDel.style.background='#7a2e2e';
dt=setTimeout(()=>{dt=0;bDel.textContent='Hapus';bDel.style.background='#2c2c2e'},3500);
return;
}
clearTimeout(dt);delRec(rec);close();
});
r2.append(bCode,bApply,bVer,bRest,bNet,bCopy,bReload,bDl,bShare,bRen,bDel);
hd.append(r1,r2,rn);
ov.append(hd,fr,ta);
const close=()=>{document.removeEventListener('keydown',onKey,true);ov.remove()};
const onKey=e=>{if(e.key==='Escape'){e.stopPropagation();close()}};
document.addEventListener('keydown',onKey,true);
bk.onclick=close;
sync();
fr.srcdoc=doc();
document.body.appendChild(ov);
try{bk.focus()}catch(e){}
};
const buildCard=(rec,upd)=>{
const box=document.createElement('div');
box.setAttribute('role','button');box.tabIndex=0;
box.setAttribute('aria-label','Buka artefak '+rec.judul);
box.style.cssText='margin:10px 0 6px;display:flex;align-items:stretch;gap:16px;height:70px;border:1px solid #2c2c31;border-radius:14px;overflow:hidden;background:#17171c;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .15s,border-color .15s';
const th=document.createElement('div');
th.style.cssText='flex:none;width:57px;margin:14px 0 0 18px;border-radius:12px 12px 0 0;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,#352208,#251806);color:#f0a020';
const ic=rec.jenis==='markdown'
?'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/>'
:'<path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/><path d="M13.5 5l-3 14"/>';
th.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ic+'</svg>';
const tx=document.createElement('div');
tx.style.cssText='min-width:0;flex:1;display:flex;flex-direction:column;justify-content:center;gap:2px;padding:0 14px 0 0';
const t1=document.createElement('div');
t1.textContent=rec.judul;
t1.style.cssText='font-size:17px;font-weight:500;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
const t2=document.createElement('div');
t2.textContent=(upd?'Diperbarui · ':'')+LBL[rec.jenis]+(rec.n>1?' · v'+rec.n:'');
t2.style.cssText='font-size:13px;color:#9a9aa0';
tx.append(t1,t2);box.append(th,tx);
(rec._cards=rec._cards||[]).push({sub:t2,ti:t1,box,upd:!!upd});
const hov=on=>{box.style.background=on?'#202026':'#17171c';box.style.borderColor=on?'#3c3c42':'#2c2c31'};
box.addEventListener('pointerdown',()=>hov(1));
['pointerup','pointerleave','pointercancel'].forEach(ev=>box.addEventListener(ev,()=>hov(0)));
box.onclick=e=>{e.preventDefault();e.stopPropagation();if(!rec.del)openView(rec)};
box.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!rec.del)openView(rec)}};
return box;
};
const msEl=document.getElementById('ms');
if(msEl&&window.MutationObserver)new MutationObserver(ml=>{
try{
for(const m of ml)for(const n of m.addedNodes){
if(n.nodeType!==1||!n.classList.contains('bm')||n.classList.contains('xr'))continue;
if(!PQ.length)continue;
const now=Date.now(),L=PQ.splice(0,PQ.length).filter(e=>now-e.t<600000);
if(!L.length)continue;
const wrap=document.createElement('div');
L.forEach(e=>wrap.appendChild(buildCard(e.rec,e.upd)));
n.appendChild(wrap);
}
}catch(e){}
}).observe(msEl,{childList:true});
const KWA=/\bartefak\b|\bartifacts?\b|(pratinjau|preview|tampilkan|munculkan|jalankan)[^.\n]{0,25}(langsung|di chat|dalam chat)/i;
const WIDE=/\b(buat(kan|in)?|bikin(in|kan)?|bangun|rancang|susun|create|make|build|generate|coding(kan)?|kodekan|tulis(kan)?)\b[^.\n]{0,40}\b(kalkulator|calculator|game|permainan|kuis|quiz|simulasi|dasbor|dashboard|timer|stopwatch|to-?do(\s*list)?|konverter|converter|tracker|pelacak|aplikasi|app|website|web|landing\s*page|animasi|visualisasi|diagram|flowchart|mermaid|svg|react|komponen|formulir|generator|kanban|countdown|hitung(an)?\s+mundur)\b/i;
const EXCL=/\b(docx?|word|pdf|xlsx?|excel|csv|jpe?g|png|poster|undangan|flyer|banner|brosur|spanduk|infografis|sertifikat|python|terminal|linux|bash|apk|flutter|kotlin|swift)\b/i;
const EDITX=/\b(ubah(lah)?|ganti(lah)?|edit|revisi|perbaiki|benerin|betulin|tambah(kan|in)?|hapus|buang|kurangi|modif(ikasi)?|update|perbarui|sesuaikan|besarkan|kecilkan|warna|tema|bug|error|rusak|lebih\s+\w+|jadikan|lanjutkan)\b/i;
const MKA='[Alat artefak lanjutan]';
const SYSA=(ada,edit)=>'\n\n'+MKA+' Aturan artefak (melengkapi dan menggantikan batas lama): bila pengguna minta sesuatu yang bisa dijalankan atau dilihat langsung (kalkulator, game, kuis, simulasi, dasbor, timer, aplikasi kecil, halaman, diagram, ilustrasi, komponen React, dokumen tampil di chat), JANGAN hanya menempelkan kode; buat artefak dengan satu baris: <tool>{"name":"artefak","args":{"judul":"Kalkulator","jenis":"html","html":"..."}}</tool> tanpa teks lain. "jenis": html (default; satu halaman lengkap dengan CSS dan JavaScript di dalamnya), react (JSX murni: tanpa import/export; hooks sudah tersedia langsung: useState, useEffect, useRef, useMemo, useCallback, useReducer, useContext; definisikan komponen bernama App dan jangan render sendiri; React dimuat dari CDN sehingga butuh HP online), markdown (dokumen/laporan/catatan; isi berupa teks Markdown), svg (isi <svg ...>), mermaid (isi kode diagram Mermaid). Isi boleh ditulis di "html" atau "kode". Maksimal 500 KB per artefak dan 8 artefak per jawaban. Semua aturan umum artefak tetap berlaku: "judul", "jenis", dan isi berada di dalam "args"; penutup harus </tool>; JSON valid satu baris (baris baru ditulis \\n, tanda kutip ganda di dalam isi ditulis \\"); tanpa localStorage/cookie dan tanpa alert/confirm/prompt; internet mati sampai pengguna menekan Izinkan internet di artefak (pustaka dari cdnjs.cloudflare.com atau cdn.jsdelivr.net tetap bisa dimuat bila HP online); tampilan harus muat di lebar HP (sekitar 360 px). REVISI: JANGAN membuat artefak baru. Perubahan kecil: <tool>{"name":"artefak_edit","args":{"id":"a1","edit":[{"cari":"teks lama persis","ganti":"teks baru"}]}}</tool> ("cari" harus muncul tepat sekali di kode; tambahkan "semua":true untuk mengganti semuanya). Perubahan besar: {"id":"a1","html":"kode lengkap baru"}. Bila belum tahu kode terkininya, panggil lebih dulu <tool>{"name":"artefak_baca","args":{"id":"a1"}}</tool> (daftar artefak: artefak_daftar). Judul yang sama pada alat artefak juga memperbarui artefak itu, kecuali "baru":true. Setelah hasil alat muncul, jelaskan singkat apa yang dibuat atau diubah.'+(ada?' Artefak yang ada sekarang: '+ada+'.':'');
const isMain=b=>!!b&&!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]');
const lastU=b=>{
const ms=Array.isArray(b&&b.messages)?b.messages:[];
for(let i=ms.length-1;i>=0;i--)if(ms[i]&&ms[i].role==='user'){
const c=ms[i].content;
return typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):'';
}
return '';
};
const pg=window.galeriSysFor;
window.galeriSysFor=function(b){
let s='';
try{s=typeof pg==='function'?(pg.apply(this,arguments)||''):''}catch(e){s=''}
try{
if(!isMain(b))return s;
s=String(s);
if(s.includes(MKA))return s;
const u=lastU(b);
const ex=EXCL.test(u)&&!KWA.test(u);
const t=KWA.test(u)||(!ex&&WIDE.test(u))||(!ex&&REG.length>0&&EDITX.test(u));
if(t)s+=SYSA(REG.length?daftarTxt():'');
}catch(e){}
return s;
};
if(typeof XT.run==='function'&&!XT._xA2st){
XT._xA2st=1;
const pr=XT.run;
XT.run=async function(name,args){
let sp=null,old='';
try{
if(name==='artefak'||name==='artefak_edit'||name==='artefak_baca'){
const all=document.querySelectorAll('#ms .stt span');
sp=all[all.length-1]||null;
if(sp&&sp.isConnected){
let t,j='';
if(name==='artefak'){
j=cleanJudul(args&&(args.judul||args.title||args.nama));
const ada=!!j&&!(args&&args.baru===true)&&REG.some(x=>x.judul.toLowerCase()===j.toLowerCase());
t=(ada?'sedang memperbarui artefak':'sedang membuat artefak')+(j?': '+j.slice(0,30):'')+'...';
}else if(name==='artefak_edit'){
try{j=find(args).judul}catch(e){}
t='sedang mengedit artefak'+(j?': '+j.slice(0,30):'')+'...';
}else t='sedang membaca artefak...';
old=sp.textContent;
if(old!==t)sp.textContent=t;
}else sp=null;
}
}catch(e){sp=null}
try{return await pr.apply(this,arguments)}
finally{try{if(sp&&sp.isConnected&&/artefak/.test(sp.textContent))sp.textContent=old}catch(e){}}
};
}
try{window.XA2={REG,buildDoc,inj,CSP_OFF,CSP_ON,cur,LBL,openView}}catch(_){}
}catch(e){try{console.warn('Artefak lanjutan tidak aktif:',e)}catch(_){}}
})();