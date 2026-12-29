(()=>{
const E=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const LN={html:'HTML',css:'CSS',js:'JavaScript',json:'JSON',py:'Python'};
const KJ='const|let|var|function|return|if|else|for|while|new|class|import|export|from|async|await|try|catch|throw|switch|case|break|continue|true|false|null|undefined|this|typeof',KP='def|class|return|if|elif|else|for|while|import|from|as|try|except|finally|with|lambda|None|True|False|and|or|not|in|is|pass|yield|raise';
const SQ='"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'';
const RX={
html:[[/<!--[\s\S]*?-->/,'tc'],[/<\/?[A-Za-z][\w-]*|\/?>/,'tg'],[/"[^"]*"|'[^']*'/,'ts'],[/[\w:@-]+(?==)/,'ta']],
css:[[/\/\*[\s\S]*?\*\//,'tc'],[/"[^"]*"|'[^']*'/,'ts'],[/@[\w-]+/,'tk'],[/#[0-9a-fA-F]{3,8}\b/,'tn'],[/-?\d*\.?\d+(?:px|em|rem|%|vh|vw|ms|s|deg)?/,'tn'],[/[\w-]+(?=\s*:)/,'ta'],[/[.#]?[A-Za-z_][\w-]*(?=[^{}]*\{)/,'tg']],
js:[[/\/\/[^\n]*|\/\*[\s\S]*?\*\//,'tc'],[new RegExp(SQ+'|`(?:\\\\.|[^`\\\\])*`'),'ts'],[new RegExp('\\b(?:'+KJ+')\\b'),'tk'],[/\b\d+\.?\d*\b/,'tn'],[/[A-Za-z_$][\w$]*(?=\()/,'tf']],
py:[[/#[^\n]*/,'tc'],[new RegExp('"""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'|'+SQ),'ts'],[new RegExp('\\b(?:'+KP+')\\b'),'tk'],[/\b\d+\.?\d*\b/,'tn'],[/[A-Za-z_][\w]*(?=\()/,'tf']],
json:[[new RegExp('(?:'+SQ+')(?=\\s*:)'),'ta'],[new RegExp(SQ),'ts'],[/\b(?:true|false|null)\b/,'tk'],[/-?\d+\.?\d*(?:[eE][+-]?\d+)?/,'tn']]
};
const hl=(c,l)=>{const T=RX[l];if(!T)return E(c);const re=new RegExp(T.map(t=>'('+t[0].source+')').join('|'),'g');let o='',i=0,m;while((m=re.exec(c))){if(!m[0]){re.lastIndex++;continue}o+=E(c.slice(i,m.index));const k=m.slice(1).findIndex(x=>x!==undefined);o+='<span class="'+T[k][1]+'">'+E(m[0])+'</span>';i=m.index+m[0].length}return o+E(c.slice(i))};
const det=c=>/^\s*<(?:!doctype|html|head|body|div|svg|\w+[\s>])/i.test(c)?'html':/^\s*[{[]/.test(c)&&/"\s*:/.test(c)?'json':/^\s*(?:def |import \w+|from \w+ import|class \w+.*:)/m.test(c)?'py':/\b(?:const|let|function)\b|=>/.test(c)?'js':/[.#]?[\w-]+\s*\{[^}]*:/.test(c)?'css':'';
const AL={javascript:'js',jsx:'js',ts:'js',typescript:'js',python:'py',htm:'html',xml:'html',svg:'html'};
const SW=new Set('Berikut Ini Itu Ada Anda Saya Aku Kamu Kita Kami Mereka Dia Jika Kalau Namun Tetapi Tapi Karena Sebab Untuk Dengan Pada Dari Yang Dan Atau Juga Selain Setelah Sebelum Saat Ketika Dalam Hari Bulan Tahun Sabtu Minggu Senin Selasa Rabu Kamis Jumat Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember Mau Bisa Apakah Bagaimana Kenapa Mengapa Siapa Apa Kapan Dimana Silakan Terima Maaf Oke Tidak Belum Sudah Sedang Akan Semua Setiap Beberapa Banyak Lebih Paling Sangat Cukup Hanya Masih Pernah Selalu Sering Kode Contoh Tips Langkah Cara Hasil Info Jawaban Pertanyaan Hai Halo Sumber Berita Dunia Kalau Misalnya Contohnya Selamat Terima Kasih'.split(' '));
const AC=new Set('HTML CSS JSON API URL HTTP HTTPS PDF GPS USB SQL RAM CPU GPU WIB WITA WIT FAQ DNS SMS TTS LLM XML SVG PNG JPG GIF MP3 MP4 APK IOS KBps ISO'.split(' '));
const HRX=/([Pp]enting|[Cc]atatan|[Pp]erhatian|[Pp]eringatan|[Aa]was|[Hh]ati-hati|[Jj]angan|[Ww]ajib|[Bb]ahaya|[Ww]aspada)|((?:Kementerian|Badan|Dinas|Universitas|Institut|Polda|Polres|Polri|Kejaksaan|Mahkamah|Bank|Partai|Komisi|Dewan|Pemerintah|Pemprov|Pemkab|Pemkot|Lembaga|Satgas)(?:\s+[A-Z][\w-]*)+)|(\b[A-Z]{3,8}\b)|(\b[A-Z][a-z]{2,}(?:\s+[A-Z][a-z]+){0,3}\b)/g;
const marks=(t,first)=>{const r=[];let m;HRX.lastIndex=0;while((m=HRX.exec(t))){const p=t.slice(0,m.index),st=/^\s*$/.test(p)?first:/(?:[.!?:;•·–—*]|\d[.)])\s*$|\n\s*$/.test(p);
if(m[1])r.push([m.index,m.index+m[0].length,'hlw']);else if(m[2])r.push([m.index,m.index+m[0].length,'hli']);
else if(m[3]){if(!AC.has(m[3]))r.push([m.index,m.index+m[0].length,'hli'])}
else if(m[4]){const tk=[...m[4].matchAll(/\S+/g)];let a=0,b=tk.length-1;while(a<=b&&SW.has(tk[a][0]))a++;while(b>=a&&SW.has(tk[b][0]))b--;if(a>b)continue;if(a===b&&a===0&&st)continue;
const s=m.index+tk[a].index,e=m.index+tk[b].index+tk[b][0].length,w=t.slice(s,e);let h=0;for(const ch of w)h=(h*31+ch.charCodeAt(0))%6;r.push([s,e,'hl'+h])}}return r};
const Q=s=>document.querySelector(s),ms=Q('#ms');
const gp=Q('#gp');
if(gp){const f=()=>gp.classList.toggle('gq',gp.textContent.indexOf('GPS aktif')>-1);new MutationObserver(f).observe(gp,{childList:true,characterData:true,subtree:true});f()}
const fav=h=>{const i=new Image(),ok=/^[\w.-]+$/.test(h),u=ok?['https://www.google.com/s2/favicons?domain='+encodeURIComponent(h)+'&sz=64','https://icons.duckduckgo.com/ip3/'+h+'.ico','https://'+h+'/favicon.ico']:[];let k=0;i.className='gxfi';i.alt='';i.referrerPolicy='no-referrer';const bad=()=>{if(++k<u.length)i.src=u[k];else{const s=document.createElement('span');s.className='gxfl';s.textContent=(h[0]||'?').toUpperCase();i.replaceWith(s)}};i.onerror=bad;if(u.length)i.src=u[0];else queueMicrotask(()=>{k=0;bad()});return i};
const shw=rows=>{const o=document.createElement('div');o.className='gxo';o.innerHTML='<div class="gxsh"><div class="gxsb"><b>'+rows.length+' sumber</b><button aria-label="Tutup">✕</button></div></div>';const s=o.firstChild;rows.forEach(r=>{const a=document.createElement('a'),d=document.createElement('div');a.className='gxr';a.href=r.u;a.target='_blank';a.rel='noopener';d.innerHTML='<b>'+E(r.t||r.h)+'</b><span>'+E(r.h)+'</span>';a.append(fav(r.h),d);s.append(a)});o.onclick=e=>{if(e.target===o||e.target.closest('.gxsb button'))o.remove()};document.body.append(o)};
const src=box=>{const cs=[...box.querySelectorAll('.sc')];if(!cs.length)return;const rows=cs.map(a=>({u:/^https?:\/\//i.test(a.href)?a.href:'#',t:(a.querySelector('b')||{}).textContent||'',h:(a.querySelector('span')||{}).textContent||''}));
const chip=document.createElement('button'),f=document.createElement('span');chip.className='gxs';f.className='gf';[...new Map(rows.map(r=>[r.h,r])).values()].slice(0,3).forEach(r=>f.append(fav(r.h)));chip.append(f,document.createTextNode(rows.length+' sumber'));chip.onclick=()=>shw(rows);box.classList.add('gxd');const ac=box.querySelector('.ac');ac?ac.append(chip):box.append(chip)};
const DGC=['#1e40af','#0f766e','#5b21b6','#166534','#92400e','#9d174d'];let DGN=0;
const parseDg=src=>{const N=new Map(),Ed=[];
const get=t=>{t=t.trim();const m=t.match(/^([\w.-]*)(\(\(|\[\[|\[|\(|\{)\s*(.*?)\s*(\)\)|\]\]|\]|\)|\})$/);let id,lb,sh='';
if(m){id=m[1]||m[3];lb=m[3];sh=m[2]}else{id=lb=t}
lb=lb.replace(/^["']|["']$/g,'');id=id||lb;
if(!N.has(id))N.set(id,{id,lb,sh,lv:0});else if(m){const n=N.get(id);n.lb=lb;n.sh=sh}return N.get(id)};
for(const raw of src.split(/\n|;/)){const l=raw.trim();if(!l||/^(graph|flowchart|%%|subgraph|end$|classDef|class |style|linkStyle|direction)/i.test(l))continue;
const re=/\s*(?:-\.->|-->|==>|---|->|→)\s*(?:\|([^|]*)\|\s*)?/g,segs=[],labs=[];let last=0,mm;
while((mm=re.exec(l))){segs.push(l.slice(last,mm.index));labs.push(mm[1]||'');last=re.lastIndex}segs.push(l.slice(last));
const ns=segs.map(x=>x.trim()?get(x):null);
for(let i=0;i<ns.length-1;i++)if(ns[i]&&ns[i+1])Ed.push([ns[i],ns[i+1],labs[i].trim()])}
const ns=[...N.values()];
for(let k=0;k<ns.length;k++){let ch=0;for(const[a,b]of Ed)if(a!==b&&a.lv+1>b.lv&&a.lv+1<ns.length){b.lv=a.lv+1;ch=1}if(!ch)break}
return{ns,Ed}};
const drawDg=root=>{root.querySelectorAll('.dg[data-src]').forEach(c=>{let src;try{src=decodeURIComponent(c.dataset.src)}catch{return}
const{ns,Ed}=parseDg(src);if(!ns.length)return;c.innerHTML='';c.removeAttribute('data-src');
const max=Math.max(...ns.map(n=>n.lv)),w=document.createElement('div');w.className='dgw';
for(let l=0;l<=max;l++){const r=document.createElement('div');r.className='dgr';
ns.filter(n=>n.lv===l).forEach(n=>{const d=document.createElement('div');d.className='dgn'+(n.sh==='{'?' dd':'')+(n.sh==='(('||n.sh==='('?' dp':'');d.textContent=n.lb;d.style.background=DGC[l%DGC.length];n.el=d;r.append(d)});w.append(r)}
const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg'),mid='dgm'+(++DGN);svg.setAttribute('class','dgs');w.append(svg);c.append(w);
const paint=()=>{const R=w.getBoundingClientRect();svg.setAttribute('width',R.width);svg.setAttribute('height',R.height);
let h=`<defs><marker id="${mid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#8b8f98"/></marker></defs>`;
for(const[a,b,lab]of Ed){const A=a.el.getBoundingClientRect(),B=b.el.getBoundingClientRect();let d,mx,my;
if(b.lv>a.lv){const x1=A.left+A.width/2-R.left,y1=A.bottom-R.top,x2=B.left+B.width/2-R.left,y2=B.top-R.top-2,k=(y2-y1)/2;d=`M${x1} ${y1}C${x1} ${y1+k} ${x2} ${y2-k} ${x2} ${y2}`;mx=(x1+x2)/2;my=(y1+y2)/2}
else if(b.lv===a.lv){const r=B.left>A.left,x1=(r?A.right:A.left)-R.left,x2=(r?B.left-2:B.right+2)-R.left,y=A.top+A.height/2-R.top;d=`M${x1} ${y}L${x2} ${y}`;mx=(x1+x2)/2;my=y-6}
else{const x1=A.right-R.left,y1=A.top+A.height/2-R.top,x2=B.right-R.left+2,y2=B.top+B.height/2-R.top,ox=Math.max(x1,x2)+22;d=`M${x1} ${y1}C${ox} ${y1} ${ox} ${y2} ${x2} ${y2}`;mx=ox-6;my=(y1+y2)/2}
h+=`<path d="${d}" fill="none" stroke="#6b7280" stroke-width="1.6" marker-end="url(#${mid})"/>`;
if(lab)h+=`<text x="${mx}" y="${my}" text-anchor="middle" dominant-baseline="middle" font-size="11.5" fill="#c9ccd1" style="paint-order:stroke;stroke:#0b0b0c;stroke-width:5px">${E(lab)}</text>`}
svg.innerHTML=h};
paint();requestAnimationFrame(paint);setTimeout(paint,350);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(paint)})};
const card=(pre,raw,lang)=>{const c=raw.replace(/\n$/,'');let l=(lang||'').toLowerCase();l=AL[l]||l;if(!LN[l])l=det(c)||l;const n=c.split('\n').length,d=document.createElement('div');d.className='gxc'+(n>15?' fd':'');
d.innerHTML='<div class="gxh"><span>'+(LN[l]||(l?l.toUpperCase():'Kode'))+'</span><button data-k="c" aria-label="Salin"></button><button data-k="x" aria-label="Perbesar"></button></div><pre>'+(c.length>20000?E(c):hl(c,l))+'</pre>'+(n>15?'<button class="gxm2" data-k="m">Perluas</button>':'');d._c=c;pre.replaceWith(d)};
const SK=/^(PRE|CODE|A|BUTTON|SCRIPT|STYLE)$/;
const skip=n=>{for(;n&&n.nodeType===1;n=n.parentNode){if(SK.test(n.nodeName)||(n.classList&&/\b(gxc|gxs|src|ac)\b/.test(n.className))||(n.nodeName==='SPAN'&&n.style&&n.style.color))return 1}return 0};
const nodes=r=>{const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),a=[];let n;while((n=w.nextNode()))if(n.nodeValue.trim()&&!skip(n.parentNode))a.push(n);return a};
const LRX=/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|https?:\/\/[^\s<>()\]]+[^\s<>()\].,;:!?]/g;
const link=n=>{const t=n.nodeValue;LRX.lastIndex=0;if(!LRX.test(t))return;LRX.lastIndex=0;const f=document.createDocumentFragment();let i=0,m;while((m=LRX.exec(t))){f.append(t.slice(i,m.index));const a=document.createElement('a');a.href=m[2]||m[0];a.target='_blank';a.rel='noopener';a.textContent=m[1]||m[0];f.append(a);i=m.index+m[0].length}f.append(t.slice(i));n.replaceWith(f)};
const auto=n=>{const t=n.nodeValue,p=n.previousSibling,mk=marks(t,!p||p.nodeName==='BR');if(!mk.length)return;const f=document.createDocumentFragment();let i=0;mk.forEach(([a,b,c])=>{if(a<i)return;f.append(t.slice(i,a));const s=document.createElement('span');s.className=c;s.textContent=t.slice(a,b);f.append(s);i=b});f.append(t.slice(i));n.replaceWith(f)};
const enh=box=>{const bt=box.querySelector('.bt');if(!bt)return;
try{const bl=[...(box.dataset.t||'').matchAll(/```(\w*)\n?([\s\S]*?)```/g)].filter(m=>!/^(diagram|mermaid|flowchart)$/i.test(m[1])),ps=[...bt.querySelectorAll('pre')];if(ps.length&&ps.length===bl.length)ps.forEach((p,i)=>card(p,bl[i][2],bl[i][1]))}catch(e){}
try{drawDg(bt)}catch(e){}try{nodes(bt).forEach(link)}catch(e){}
try{const ac=box.querySelector('.ac');if(ac&&!ac.querySelector('[data-a=d]'))ac.insertAdjacentHTML('beforeend','<button data-a="d" aria-label="Kurang bagus"></button>');src(box)}catch(e){}};
if(ms){
new MutationObserver(list=>{for(const m of list){const b=m.target;if(b.classList&&b.classList.contains('bm')&&b.dataset.t&&!b.dataset.gx){b.dataset.gx='1';enh(b)}}}).observe(ms,{subtree:true,attributes:true,attributeFilter:['data-t']});
ms.addEventListener('click',e=>{
let b=e.target.closest('.gxc [data-k]');
if(b){const d=b.closest('.gxc'),k=b.dataset.k;
if(k==='c'){try{(typeof cpy==='function'?cpy(d._c):navigator.clipboard.writeText(d._c))}catch(x){}b.classList.add('ok');setTimeout(()=>b.classList.remove('ok'),1200)}
else if(k==='x')d.classList.toggle('fs');
else if(k==='m'){const f=d.classList.toggle('fd');b.textContent=f?'Perluas':'Ciutkan'}
return}
b=e.target.closest('.ac button[data-a]');if(!b)return;const k=b.dataset.a;
if(k==='c'||k==='h'){b.classList.add('ok');setTimeout(()=>b.classList.remove('ok'),1200)}
else if(k==='l'||k==='d'){const on=!b.classList.contains('on');b.parentNode.querySelectorAll('[data-a=l],[data-a=d]').forEach(x=>x.classList.remove('on'));b.classList.toggle('on',on)}
else if(k==='s'){setTimeout(()=>{b.classList.add('on');const t=setInterval(()=>{if(!(window.speechSynthesis&&speechSynthesis.speaking)){b.classList.remove('on');clearInterval(t)}},500)},300)}
})}
window.GX={enh,drawDg};
})();