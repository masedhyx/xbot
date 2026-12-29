(()=>{
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const YT=u=>{const m=String(u).match(/^https:\/\/(?:www\.|m\.|music\.)?(?:youtube\.com\/(?:watch\?(?:[^\s#]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/i);return m?m[1]:''};
const VID=/\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i,AUD=/\.(mp3|m4a|wav|ogg|oga|aac|flac|opus)(\?|#|$)/i,IMG=/\.(png|jpe?g|webp|gif|avif)(\?|#|$)/i;
const ok=u=>/^https:\/\/[^\s"'<>]+$/.test(String(u||''));
const LB={foto:'foto',video:'video',audio:'audio',musik:'lagu'};
const vidH=s=>`<video src="${E(s)}" controls playsinline preload="metadata"></video>`;
const imgH=s=>`<button class="mpi" aria-label="Buka foto"><img src="${E(s)}" alt="" loading="lazy"></button>`;
const ytH=id=>`<iframe src="https://www.youtube.com/embed/${id}" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
const audH=(s,t,sub,art)=>`<div class="mpa"><div class="mh">${art?`<img src="${E(art)}" alt="">`:'<div class="ic">🎵</div>'}<div><b>${E(t||'Audio')}</b>${sub?`<span>${E(sub)}</span>`:''}</div></div><audio src="${E(s)}" controls preload="metadata"></audio></div>`;
const miss=(it,e)=>`<div class="mpx">⚠️ ${LB[it.k]||'media'} “${E(it.q)}” ${e&&e.net?'tidak bisa dicari (iTunes tidak bisa dihubungi, cek koneksi).':'tidak ditemukan.'}${it.k!=='foto'&&!/^https?:/i.test(it.q)?` <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(it.q)}" target="_blank" rel="noopener">Cari di YouTube ↗</a>`:''}</div>`;
const J=async(u,ms)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||8000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw 0;return await r.json()}finally{clearTimeout(t)}};
const JH=async(u,h,ms)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||8000);try{const r=await fetch(u,{headers:h,signal:c.signal});if(!r.ok)throw 0;return await r.json()}finally{clearTimeout(t)}};
async function ytBest(q){
const ids=[],seen=new Set();const add=id=>{id=String(id||'');if(/^[\w-]{11}$/.test(id)&&!seen.has(id)&&ids.length<8){seen.add(id);ids.push(id)}};
try{const wj=await J(SERVER_URL.replace(/\/$/,'')+'/yt-search?q='+encodeURIComponent(q),8000);const a=Array.isArray(wj)?wj:(wj&&wj.items)||[];a.forEach(x=>{if(typeof x==='string')add(x);else if(x)add(x.id||x.videoId)})}catch(e){}
if(ids.length<4){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),10000);const r=await fetch('https://corsproxy.io/?'+encodeURIComponent('https://www.youtube.com/results?search_query='+encodeURIComponent(q)),{signal:c.signal});clearTimeout(t);const tx=await r.text();const re=/"videoId":"([\w-]{11})"/g;let m;while((m=re.exec(tx))&&ids.length<8)add(m[1])}catch(e){}}
if(!ids.length)return '';
const cek=async id=>{try{await J('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id),5000);return true}catch(e){return false}};
const hasil=await Promise.all(ids.slice(0,6).map(cek));
const k=hasil.indexOf(true);
return k>=0?ids[k]:ids[0];
}
const rnd=a=>a.length?a[Math.floor(Math.random()*Math.min(a.length,10))]:null;
const mk=()=>{try{return (typeof cfg!=='undefined'&&cfg&&cfg.media)||{}}catch(e){return {}}};
async function pixabay(q,key){
for(const lang of ['','id']){const j=await J('https://pixabay.com/api/?key='+encodeURIComponent(key)+'&q='+encodeURIComponent(q.slice(0,100))+'&per_page=15&safesearch=true&image_type=photo'+(lang?'&lang='+lang:''),8000);
const x=rnd((j.hits||[]).filter(x=>ok(x.webformatURL)));if(!x)continue;
return{src:x.webformatURL,kind:'foto',by:x.user||'',page:ok(x.pageURL)?x.pageURL:'https://pixabay.com',name:'Pixabay'}}
return null}
async function pexels(q,key){
for(const loc of ['','id-ID']){const j=await JH('https://api.pexels.com/v1/search?query='+encodeURIComponent(q.slice(0,100))+'&per_page=15'+(loc?'&locale='+loc:''),{Authorization:key},8000);
const x=rnd(j.photos||[]);if(!x)continue;const s=x.src||{},src=ok(s.large)?s.large:ok(s.medium)?s.medium:'';if(!src)continue;
return{src,kind:'foto',by:x.photographer||'',page:ok(x.url)?x.url:'https://www.pexels.com',name:'Pexels'}}
return null}
async function unsplash(q,key){
const j=await J('https://api.unsplash.com/search/photos?query='+encodeURIComponent(q.slice(0,100))+'&per_page=15&client_id='+encodeURIComponent(key),8000);
const x=rnd((j.results||[]).filter(x=>x&&x.urls&&ok(x.urls.regular)));if(!x)return null;
const u=x.links&&ok(x.links.html)?x.links.html:'https://unsplash.com';
return{src:x.urls.regular,kind:'foto',by:(x.user&&x.user.name)||'',page:u+(u.indexOf('?')<0?'?':'&')+'utm_source=xbot&utm_medium=referral',name:'Unsplash'}}
async function openverse(q){
const j=await J('https://api.openverse.org/v1/images/?q='+encodeURIComponent(q.slice(0,100))+'&page_size=15&mature=false',8000);
const x=rnd((j.results||[]).filter(x=>x&&(ok(x.thumbnail)||ok(x.url))));if(!x)return null;
return{src:ok(x.thumbnail)?x.thumbnail:x.url,kind:'foto',by:x.creator||'',page:ok(x.foreign_landing_url)?x.foreign_landing_url:'https://openverse.org',name:'Openverse'}}
const bisaDimuat=src=>new Promise(res=>{const i=new Image();let t=0;const f=v=>{clearTimeout(t);i.onload=i.onerror=null;res(v)};t=setTimeout(()=>f(false),7000);i.onload=()=>f(i.naturalWidth>0);i.onerror=()=>f(false);i.src=src});
async function wikipedia(q){const L=[];
for(const l of ['id','en']){try{const j=await J('https://'+l+'.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=5&gsrsearch='+encodeURIComponent(q.slice(0,100))+'&prop=pageimages&piprop=thumbnail&pithumbsize=800',8000);
Object.values((j.query||{}).pages||{}).sort((a,b)=>a.index-b.index).forEach(p=>{const u=p.thumbnail&&p.thumbnail.source;if(ok(u))L.push({src:u,kind:'foto',by:p.title,page:'https://'+l+'.wikipedia.org/?curid='+p.pageid,name:'Wikipedia'})})}catch(e){}
if(L.length)break}
return L}
async function openverseSemua(q){
const j=await J('https://api.openverse.org/v1/images/?q='+encodeURIComponent(q.slice(0,100))+'&page_size=15&mature=false',8000);const L=[];
(j.results||[]).slice(0,4).forEach(x=>{if(!x)return;[x.thumbnail,x.url].forEach(u=>{if(ok(u))L.push({src:u,kind:'foto',by:x.creator||'',page:ok(x.foreign_landing_url)?x.foreign_landing_url:'https://openverse.org',name:'Openverse'})})});
return L}
async function commons(q){
const j=await J('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch='+encodeURIComponent(q+' filetype:bitmap')+'&prop=imageinfo&iiprop=url&iiurlwidth=800',8000);
return Object.values((j.query||{}).pages||{}).sort((a,b)=>a.index-b.index).map(p=>{const i=(p.imageinfo||[])[0]||{};return{src:i.thumburl,kind:'foto',by:'',page:i.descriptionurl||'https://commons.wikimedia.org',name:'Wikimedia Commons'}}).filter(x=>ok(x.src))}
const tampil=new Set();
window.STK={has:()=>true,
async find(q,kind){const k=mk();q=String(q||'').trim();if(!q||kind!=='foto')return null;
const sumber=[];
if(k.pixabay)sumber.push(()=>pixabay(q,k.pixabay));
if(k.pexels)sumber.push(()=>pexels(q,k.pexels));
if(k.unsplash)sumber.push(()=>unsplash(q,k.unsplash));
sumber.push(()=>wikipedia(q),()=>openverseSemua(q),()=>commons(q));
const batas=Date.now()+20000,kunciF=c=>String(c.page||'').length>30?c.page:c.src,lama=[];
for(const cari of sumber){if(Date.now()>batas)break;try{const r=await cari();for(const c of [].concat(r||[]).slice(0,6)){if(tampil.has(kunciF(c))){lama.push(c);continue}if(Date.now()>batas)break;if(await bisaDimuat(c.src)){tampil.add(kunciF(c));return c}}}catch(e){}}
for(const c of lama.slice(0,3)){if(await bisaDimuat(c.src))return c}
return null}};
const stkH=s=>`<div class="mpw">${imgH(s.src)}<div class="mpc">📷 <a href="${E(s.page)}" target="_blank" rel="noopener">${E(s.by?s.by+' · ':'')}${E(s.name)}</a></div></div>`;
const PREF={video:/^video\/mp4$/,audio:/^audio\/(mpeg|mp3|wav|x-wav)$/};
const wm=async(q,kind)=>{const ft=kind==='foto'?'bitmap':kind==='video'?'video':'audio';
const j=await J('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=10&gsrsearch='+encodeURIComponent(q+' filetype:'+ft)+'&prop=imageinfo&iiprop=url|mime&iiurlwidth=800');
const p=Object.values((j.query||{}).pages||{}).sort((a,b)=>a.index-b.index),L=[];
for(const x of p){const i=(x.imageinfo||[])[0];if(!i)continue;const t=(x.title||'').replace(/^File:/,'').replace(/\.\w+$/,'').replace(/_/g,' ');
if(kind==='foto'){if(/^image\/(jpeg|png|webp)$/.test(i.mime)&&ok(i.thumburl))L.push({src:i.thumburl,title:t,mime:i.mime})}
else if(kind==='video'){if(/^video\/(webm|ogg|mp4)$/.test(i.mime)&&ok(i.url))L.push({src:i.url,title:t,mime:i.mime})}
else if(/^(audio\/(ogg|mpeg|mp3|wav|x-wav|flac|webm)|application\/ogg)$/.test(i.mime)&&ok(i.url))L.push({src:i.url,title:t,mime:i.mime})}
return L.find(x=>PREF[kind]&&PREF[kind].test(x.mime))||L[0]||null};
const itn=async q=>{let any=false;
for(const c of ['ID','US']){try{const j=await J('https://itunes.apple.com/search?media=music&entity=song&limit=8&country='+c+'&term='+encodeURIComponent(q));any=true;
const r=(j.results||[]).find(x=>ok(x.previewUrl));
if(r)return{src:r.previewUrl,title:r.trackName,sub:(r.artistName||'')+' · pratinjau 30 detik',art:ok(r.artworkUrl100)?r.artworkUrl100.replace('100x100bb','300x300bb'):''}}catch(e){}}
if(!any){const e=new Error('net');e.net=1;throw e}
return null};
async function resolve(it){const q=it.q;
if(/^https?:\/\//i.test(q)){if(!ok(q))throw 0;const y=it.k!=='foto'&&YT(q);if(y)return ytH(y);
if(it.k==='foto'){if(await bisaDimuat(q))return imgH(q);
let kata='';try{const m=[...hist].reverse().find(m=>m.role==='user'&&typeof m.content==='string');kata=m?m.content.replace(/https?:\/\/\S+/g,' ').replace(/(^|\s)\/?(tolong|coba|dong|kasih|carikan|cari|tampilkan|perlihatkan|lihatkan|lihat|minta|mau|saya|aku|foto|gambar)(?=\s|$)/gi,' ').replace(/\s+/g,' ').trim().slice(0,80):''}catch(e){}
const sx=kata?await STK.find(kata,'foto'):null;if(sx)return stkH(sx);throw 0}
if(it.k==='video')return vidH(q);
let n='';try{n=decodeURIComponent(q.split('#')[0].split('?')[0].split('/').pop()||'').replace(/\.\w+$/,'')}catch(e){}
return audH(q,n)}
if(it.k==='foto'){let sx=null;try{sx=await STK.find(q,'foto')}catch(e){}if(sx)return stkH(sx);throw 0}
if(it.k!=='foto'){try{const id=await ytBest(q);if(id)return ytH(id)}catch(e){}}
let r=null;
if(it.k==='musik'){let net=0;try{r=await itn(q)}catch(e){net=e&&e.net?1:0}if(!r){try{const w=await wm(q,'audio');if(w)r={src:w.src,title:w.title,sub:'Wikimedia Commons'}}catch(e){}}if(!r){const e=new Error('x');e.net=net;throw e}return audH(r.src,r.title,r.sub,r.art)}
try{r=await wm(q,it.k)}catch(e){}
if(!r)throw 0;
return it.k==='foto'?imgH(r.src):it.k==='video'?vidH(r.src):audH(r.src,r.title,'Wikimedia Commons')}
const TAG=/\[(foto|video|audio|musik|lagu):\s*([^\]\n]{1,200})\]/gi;
const MP=window.MP={
parse(raw){const items=[],tags=[];
const out=String(raw||'').split(/(```[\s\S]*?```)/).map((p,i)=>i%2?p:p.replace(TAG,(m,k,q)=>{k=k.toLowerCase();if(k==='lagu')k='musik';q=q.trim();if(q&&items.length<4){items.push({k,q});tags.push('['+k+': '+q+']')}return''})).join('');
return{text:out.replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim(),items,tags:tags.join('\n')}},
mount(box,items){const bt=box.querySelector('.bt');if(!bt||!items.length)return;const w=document.createElement('div');w.className='mp';bt.after(w);
items.forEach(it=>{const s=document.createElement('div');s.className='mpl';s.textContent='⏳ mencari '+(LB[it.k]||'media')+'...';w.appendChild(s);
resolve(it).then(h=>{s.outerHTML=h}).catch(e=>{s.outerHTML=miss(it,e)})})},
ytBest,
async find(k,q){try{return '<div class="mp">'+await resolve({k,q})+'</div>'}catch(e){return '<div class="mp">'+miss({k,q},e)+'</div>'}},
att(a,im){if(a&&a.k==='v')return `<div class="mp">${vidH(a.url)}</div>`;
if(a&&a.k==='a')return `<div class="mp">${audH(a.url,String(a.name||'Audio').replace(/\.\w+$/,''),'Audio dari kamu')}</div>`;
return im?`<img src="${im}">`:''},
urls(t){const h=(String(t||'').match(/https:\/\/[^\s<>"')\]]+/g)||[]).slice(0,3).map(u=>{const y=YT(u);if(y)return ytH(y);if(IMG.test(u))return imgH(u);if(VID.test(u))return vidH(u);if(AUD.test(u))return audH(u,decodeURIComponent((u.split('?')[0].split('#')[0].split('/').pop()||'audio')).replace(/\.\w+$/,''));return''}).join('');
return h?`<div class="mp" style="margin-top:8px">${h}</div>`:''},
userText(t,a){if(!a)return t;const n=a.name||'';
return a.k==='a'?(t||'Aku melampirkan audio ini.')+`\n[Pengguna melampirkan audio "${n}". Isinya sudah ditranskrip otomatis dan ada di pesan ini; aplikasi memutarkannya untuk pengguna.]`
:(t||'Jelaskan video ini.')+`\n[Pengguna melampirkan video "${n}". Kamu hanya menerima satu cuplikan gambarnya; aplikasi memutarkannya untuk pengguna.]`}
};
document.addEventListener('error',e=>{const t=e.target;if(!t||!t.closest||!t.closest('.mp'))return;
if(t.matches('.mh img')){t.style.display='none';return}
const c=t.closest('.mp>*');if(c)c.outerHTML='<div class="mpx">⚠️ media tidak bisa dimuat (link rusak atau format tidak didukung)</div>'},true);
document.addEventListener('play',e=>{document.querySelectorAll('.mp video,.mp audio').forEach(m=>{if(m!==e.target)m.pause()})},true);
const z=document.createElement('div');z.id='mpz';z.hidden=true;z.innerHTML='<img alt=""><button aria-label="Tutup">✕</button>';document.body.appendChild(z);
z.onclick=()=>{z.hidden=true;z.firstChild.removeAttribute('src')};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.mpi'),i=b?b.querySelector('img'):(e.target.closest&&e.target.closest('.um img,.bt img'));
if(!i||i.closest('.sc,.mpa,#mpz'))return;z.firstChild.src=i.currentSrc||i.src;z.hidden=false});
})();