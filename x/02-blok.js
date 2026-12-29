(()=>{
'use strict';
const SW='xbot_x9engine';
const isOn=()=>{try{return localStorage.getItem(SW)==='1'}catch(e){return false}};
const PREV=window.fetch.bind(window);
const ENC=new TextEncoder();
const PROV={
gemini:{name:'Gemini',url:'https://generativelanguage.googleapis.com/v1beta/openai',models:['gemini-3.8-flash','gemini-3.6-flash','gemini-3.5-flash-lite','gemini-3.1-flash-lite','gemini-2.5-flash','gemini-2.5-flash-lite']},
groq:{name:'Groq',url:'https://api.groq.com/openai/v1',models:['openai/gpt-oss-120b','openai/gpt-oss-20b','qwen/qwen3.8-27b']},
openrouter:{name:'OpenRouter',url:'https://openrouter.ai/api/v1',models:['openrouter/free','openai/gpt-oss-120b:free','nvidia/nemotron-3-super-120b-a12b:free','qwen/qwen3.8-27b:free']}
};
const ORDER=['gemini','groq','openrouter'];
const BAD=Object.create(null);
const BAD_MS=300000, MAX_TRIES=8;
const lst=v=>String(v==null?'':v).split(',').map(s=>s.trim()).filter(Boolean);
const uniq=a=>[...new Set(a)];
const LJ=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}};
function liveCfg(){let c=null;try{c=typeof cfg!=='undefined'?cfg:null}catch(e){}return c||LJ('xbot')}
function getKeys(body){
const c=liveCfg(),s=LJ('xbot'),n=LJ('cfg2'),bk=(body&&body.keys)||{},ck=c.keys||{},sk=s.keys||{},nsr=n.search||{};
const med=c.media||s.media||{};
return {
gemini:uniq([...lst(bk.gemini),...lst(ck.gemini),...lst(sk.gemini),...lst(n.gemini)]),
groq:uniq([...lst(bk.groq),...lst(ck.groq),...lst(sk.groq),...lst(n.groq)]),
openrouter:uniq([...lst(c.orKey),...lst(s.orKey),...lst(n.openrouter)]),
serper:uniq([...lst(med.serper),...lst(nsr.serper)]),
tavily:uniq([...lst(bk.tavily),...lst(ck.tavily),...lst(sk.tavily),...lst(nsr.tavily)]),
firecrawl:uniq([...lst(bk.firecrawl),...lst(ck.firecrawl),...lst(sk.firecrawl),...lst(nsr.firecrawl)])
};
}
const abortErr=()=>{try{return new DOMException('Aborted','AbortError')}catch(e){const x=new Error('Aborted');x.name='AbortError';return x}};
async function req(url,opt,sig,ms){
const c=new AbortController();let timedOut=false;
const to=setTimeout(()=>{timedOut=true;c.abort()},ms||20000),onAb=()=>c.abort();
if(sig){if(sig.aborted)c.abort();else sig.addEventListener('abort',onAb,{once:true})}
try{
const r=await PREV(url,{...opt,signal:c.signal});
let t='';try{t=await r.text()}catch(e){if(sig&&sig.aborted)throw abortErr()}
let j=null;try{j=JSON.parse(t)}catch(e){}
return {ok:r.ok,status:r.status,j,t};
}catch(e){
if(sig&&sig.aborted)throw abortErr();
const x=new Error(timedOut?'waktu habis':((e&&e.message)||'gagal terhubung'));x.net=true;throw x;
}finally{clearTimeout(to);if(sig)sig.removeEventListener('abort',onAb)}
}
const ENGINES=[
['Serper','serper',async(k,q,sig)=>{const r=await req('https://google.serper.dev/search',{method:'POST',headers:{'Content-Type':'application/json','X-API-KEY':k},body:JSON.stringify({q,num:5,hl:'id'})},sig);if(!r.ok)throw {status:r.status};return ((r.j&&r.j.organic)||[]).map(x=>({title:x.title,url:x.link,text:x.snippet||''}))}],
['Tavily','tavily',async(k,q,sig)=>{const r=await req('https://api.tavily.com/search',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+k},body:JSON.stringify({query:q,max_results:5})},sig);if(!r.ok)throw {status:r.status};return ((r.j&&r.j.results)||[]).map(x=>({title:x.title,url:x.url,text:x.content||''}))}],
['Firecrawl','firecrawl',async(k,q,sig)=>{const r=await req('https://api.firecrawl.dev/v2/search',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+k},body:JSON.stringify({query:q,limit:5})},sig);if(!r.ok)throw {status:r.status};const j=r.j||{},a=Array.isArray(j.data)?j.data:((j.data&&j.data.web)||[]);return a.map(x=>({title:x.title||x.url,url:x.url,text:x.description||x.snippet||''}))}]
];
async function freeSearch(q,sig){
const qq=q.replace(/\s+/g,' ').trim().slice(0,150);if(!qq)return null;
for(const lang of ['id','en']){
try{
const u='https://'+lang+'.wikipedia.org/w/api.php?action=query&generator=search&gsrlimit=5&prop=extracts%7Cinfo&exintro=1&explaintext=1&exchars=700&exlimit=max&inprop=url&format=json&origin=*&gsrsearch='+encodeURIComponent(qq);
const r=await req(u,{},sig,15000);if(!r.ok)continue;
const res=Object.values((r.j&&r.j.query&&r.j.query.pages)||{}).sort((a,b)=>a.index-b.index).map(x=>({title:x.title,url:x.fullurl,text:x.extract||''})).filter(x=>x.url&&x.text);
if(res.length)return {name:'Wikipedia ('+lang+')',res,note:'Ini ringkasan ensiklopedia, bukan berita terbaru; jangan dianggap data terkini. '};
}catch(e){if(e&&e.name==='AbortError')throw e}
}
return null;
}
async function webSearch(q,K,sig){
for(const [name,kn,run] of ENGINES){
for(const k of (K[kn]||[])){
try{const res=(await run(k,q,sig)).filter(x=>x&&x.url);if(res.length)return {name,res};break}
catch(e){if(e&&e.name==='AbortError')throw e;const st=e&&e.status;if([401,402,403,429,432,433].includes(st))continue;break}
}
}
return await freeSearch(q,sig);
}
function searchQuery(q){
const s=q.slice(0,300);
if(!/berita|terbaru|terkini|hari ini|sekarang|news|latest|update/i.test(s))return s;
const d=new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
return (s+' '+d).slice(0,300);
}
function needSearch(q){
const t=(q||'').trim().toLowerCase();if(!t)return false;
const fresh=/berita|terbaru|terkini|hari ini|sekarang|saat ini|minggu ini|bulan ini|tahun ini|kemarin|besok|harga|kurs|cuaca|skor|jadwal|klasemen|hasil (pertandingan|pemilu)|rilis|update|latest|news|today|current|price|weather|score|202\d/;
if(fresh.test(t))return true;
if(t.length<15)return false;
if(/^(hai|halo|hi|hello|hei|terima kasih|makasih|thanks|oke|ok|siap|mantap)\b/.test(t)&&t.length<40)return false;
if(/```|[{};]\s*$|function\s|\bclass\s|<\/?[a-z]+>/.test(t))return false;
if(/^(buat(kan)?|tulis(kan)?|ubah|perbaiki|terjemahkan|translate|rangkum|ringkas|hitung|jelaskan kode|ganti|rapikan|koreksi|tolong (buat|tulis|ubah|perbaiki|terjemah|rangkum|hitung))\b/.test(t))return false;
if(/^[\d\s+\-*/().,^%=x]+$/.test(t))return false;
return true;
}
function searchContext(r){
const today=new Date().toLocaleDateString('id-ID',{dateStyle:'full'});
return `Hari ini ${today}. Berikut hasil pencarian web terbaru untuk pertanyaan pengguna (sumber: ${r.name}). ${r.note||''}Gunakan bila relevan, sebutkan rujukan seperti [1], [2], dan jangan mengarang sumber. Format jawaban: ringkas dan rapi, pakai tabel markdown untuk daftar berita atau perbandingan, dan jangan menulis daftar sumber di akhir karena sudah ditampilkan otomatis.\n\n`+
r.res.map((x,i)=>`[${i+1}] ${x.title}\n${x.url}\n${String(x.text).slice(0,700)}`).join('\n\n');
}
function buildChain(model,K){
const [sp,...rest]=String(model||'').split(':'),sm=rest.join(':'),chain=[];
const push=(p,m)=>{if(K[p]&&K[p].length&&!chain.some(x=>x.p===p&&x.m===m))chain.push({p,m})};
if(PROV[sp]){if(sm)push(sp,sm);PROV[sp].models.forEach(m=>push(sp,m))}
ORDER.forEach(p=>PROV[p].models.forEach(m=>push(p,m)));
const bad=x=>(BAD[x.p+'|'+x.m]||0)>Date.now();
return [...chain.filter(x=>!bad(x)),...chain.filter(bad)];
}
function textOf(j){
let t=j&&j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content;
if(Array.isArray(t))t=t.map(x=>(x&&x.text)||'').join('');
return String(t||'').replace(/<think>[\s\S]*?<\/think>/gi,'').trim();
}
async function answer(model,msgs,K,sig){
const chain=buildChain(model,K),dead=new Set();let last='',tries=0;
if(!chain.length)return {error:'Tidak ada key Gemini/Groq/OpenRouter yang terisi.'};
for(const t of chain){
if(dead.has(t.p))continue;if(tries>=MAX_TRIES)break;
if(sig&&sig.aborted)throw abortErr();
tries++;let authFail=0;const keys=K[t.p];
for(const key of keys){
try{
const r=await req(PROV[t.p].url+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify({model:t.m,messages:msgs})},sig,60000);
const em=r.j&&r.j.error?(r.j.error.message||JSON.stringify(r.j.error)):'';
if(r.ok&&!em){const x=textOf(r.j);if(x){delete BAD[t.p+'|'+t.m];return {text:x}}last=PROV[t.p].name+': jawaban kosong';break}
last=PROV[t.p].name+' ('+r.status+')'+(em?': '+String(em).slice(0,120):'');
if(r.status===401||r.status===403){authFail++;continue}
if(r.status===402||r.status===429)continue;
break;
}catch(e){
if(e&&e.name==='AbortError')throw e;
last=PROV[t.p].name+': '+((e&&e.message)||'gagal');break;
}
}
if(authFail&&authFail===keys.length)dead.add(t.p);
BAD[t.p+'|'+t.m]=Date.now()+BAD_MS;
}
return {error:'Mesin x9 gagal. Terakhir: '+(last||'-')};
}
function flat(m){
let c=m.content;
if(Array.isArray(c)){
if(c.some(x=>x&&typeof x==='object'&&x.type&&x.type!=='text'))return null;
c=c.map(x=>typeof x==='string'?x:(x&&x.text)||'').join('\n');
}
return typeof c==='string'?c:String(c==null?'':c);
}
function timeLine(body){
try{
const tz=body.tz||undefined,d=body.now?new Date(body.now):new Date();
const s=d.toLocaleString('id-ID',{timeZone:tz,weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',timeZoneName:'short'});
return '\n\n[Waktu] Sekarang '+s+(tz?' (zona '+tz+')':'')+'.';
}catch(e){return ''}
}
function toast(t){
try{
let e=document.getElementById('xx9t');
if(!e){e=document.createElement('div');e.id='xx9t';e.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 12px);transform:translateX(-50%);max-width:88vw;background:#1c1c1e;color:#fff;border:1px solid #2f3336;border-radius:14px;padding:9px 14px;font-size:13px;z-index:99;opacity:0;transition:opacity .25s;pointer-events:none;text-align:center';document.body.appendChild(e)}
e.textContent=t;e.style.opacity='1';clearTimeout(toast.t);toast.t=setTimeout(()=>{e.style.opacity='0'},3200);
}catch(e){}
}
window.fetch=function(input,init){
let body=null;
try{
if(isOn()&&init&&typeof init.body==='string'){
const url=typeof input==='string'?input:(input&&input.url)||'';
if(/\/chat\/?(\?|$)/.test(url)&&(!init.method||String(init.method).toUpperCase()==='POST')){
const b=JSON.parse(init.body);
if(b&&Array.isArray(b.messages)&&!b.image&&!b.image_gen)body=b;
}
}
}catch(e){body=null}
if(!body)return PREV(input,init);
const sig=init.signal||null;
const msgs=[];let nonText=false;
for(const m of body.messages){if(!m)continue;const c=flat(m);if(c===null){nonText=true;break}if(!c)continue;msgs.push({role:m.role==='assistant'?'assistant':(m.role==='system'?'system':'user'),content:c})}
if(nonText||!msgs.length)return PREV(input,init);
const stream=new ReadableStream({async start(ctl){
const w=o=>{try{ctl.enqueue(ENC.encode(JSON.stringify(o)+'\n'))}catch(e){}};
try{
const K=getKeys(body);
let lastUser='';for(let i=msgs.length-1;i>=0;i--)if(msgs[i].role==='user'){lastUser=msgs[i].content;break}
const sysIn=String(body.system||'');
const toolMode=sysIn.indexOf('[ALAT TERSEDIA]')>=0;
const toolReply=/^\s*\[HASIL ALAT/.test(lastUser);
const SKIPT=/(cuaca|weather|ramalan|\bkurs\b|\brate\b|jam\s+berapa|pukul\s+berapa|tanggal\s+berapa|hari\s+apa|dokumen|docx|\bword\b|laporan|proposal|\bcv\b|surat|foto|gambar|video|youtube|putar|ingatkan|pengingat|remind|\bkode\b|\bcode\b)/i;
const want=body.mode==='on'?true:(body.mode==='off'?false:(!toolReply&&needSearch(lastUser)&&(!toolMode||!SKIPT.test(lastUser))));
let sr=null;
if(want){w({s:'search'});try{sr=await webSearch(searchQuery(lastUser),K,sig)}catch(e){if(e&&e.name==='AbortError')throw e;sr=null}}
w({s:'think'});
const isMainC=sysIn.indexOf('[Info perangkat pengguna]')>=0;
let sysBase=sysIn;
if(isMainC){
let ru='';for(let i=msgs.length-1;i>=0;i--){const m=msgs[i];if(m.role==='user'&&!/^\s*\[HASIL ALAT/.test(m.content)&&!/^\s*Jangan panggil alat lagi/.test(m.content)){ru=m.content;break}}
const cutTo=(a,b,re)=>{if(re.test(ru))return;const i=sysBase.indexOf(a);if(i<0)return;const j=sysBase.indexOf(b,i+a.length);if(j<0)return;sysBase=sysBase.slice(0,i)+sysBase.slice(j)};
const cutIncl=(a,b,re)=>{if(re.test(ru))return;const i=sysBase.indexOf(a);if(i<0)return;const j=sysBase.indexOf(b,i+a.length);if(j<0)return;sysBase=sysBase.slice(0,i)+sysBase.slice(j+b.length)};
cutTo('\n\n[ALAT TAMBAHAN]','\n\n[ATURAN KEJUJURAN]',/(kode|code|coding|script|skrip|program|jalankan|javascript|python|hitung|itung|analisis|data|csv|json|xml|sql|html|file|berkas|unduh|download|simpan|ekspor|export|buat|tulis|ingat|pengingat|remind|alarm|jadwal|catatan|xlsx|excel|tabel)/i);
cutIncl('\n[Media] Kamu BISA','arahkan ke cara itu.',/(foto|gambar|image|video|film|lagu|musik|putar|play|audio|suara|youtube|tampilkan|perlihatkan|lihat|edit)/i);
cutIncl('\n[Diagram] Untuk diagram','Label singkat.',/(diagram|alur|flow|proses|hierarki|struktur|bagan|mermaid|skema|arsitektur|siklus|tahapan|langkah)/i);
}
const mm=(()=>{if(sysIn.indexOf('[Info perangkat pengguna]')<0)return '';try{const v=JSON.parse(localStorage.getItem('master2'));return typeof v==='string'?v.trim().slice(0,8000):''}catch(e){return ''}})();
let sys=(mm?'[PROMPT MASTER x9 - utamakan untuk gaya bicara, sapaan, dan aturan utama; berlaku di atas gaya bawaan di bawah ini]\n'+mm+'\n\n':'')+sysBase+timeLine(body);
if(isMainC)sys+='\n\n[Gaya jawaban] Untuk sapaan, obrolan santai, dan pertanyaan sederhana, jawab singkat (1-3 kalimat), langsung ke inti, tanpa pembuka atau penutup basa-basi. Jawab panjang hanya bila pengguna memintanya atau topiknya memang membutuhkan. Jika Prompt master menentukan gaya lain, ikuti Prompt master.';
if(sr&&sr.res&&sr.res.length)sys+='\n\n'+searchContext(sr);
if(toolMode&&sr&&sr.res&&sr.res.length)sys+='\n\n[PENCARIAN SUDAH DILAKUKAN] Hasil pencarian web sudah ada di atas. Abaikan aturan "wajib pakai alat search" dan jangan memanggil alat search/read/news/wiki lagi; jawab pengguna langsung dengan bahasa biasa memakai hasil itu.';
const all=[];if(sys.trim())all.push({role:'system',content:sys.trim()});
const r=await answer(body.model,[...all,...msgs],K,sig);
if(r.text){
w({s:'write'});
const fin={text:r.text};
if(sr&&sr.res&&sr.res.length)fin.sources=sr.res.map(x=>({title:x.title,url:x.url}));
w(fin);ctl.close();return;
}
toast('Mesin x9 gagal, pakai jalur lama');
const r2=await PREV(input,init),rd=r2.body.getReader();
for(;;){const {done,value}=await rd.read();if(done)break;ctl.enqueue(value)}
ctl.close();
}catch(e){try{ctl.error(e)}catch(x){}}
}});
return Promise.resolve(new Response(stream,{status:200,headers:{'Content-Type':'application/x-ndjson'}}));
};
function injectSwitch(root){
try{
if(!root||root.querySelector('#s_x9eng')||!root.querySelector('#s_ormode'))return;
const hp=root.querySelector('h3 + p'),hs=hp?hp.getAttribute('style')||'':'';
const h=[...root.querySelectorAll('h3')].find(x=>/Model gambar/i.test(x.textContent));
const on=isOn();
const html='<h3>Mesin x9</h3><p style="'+hs+'">On: jawaban teks dan pencarian web memakai mesin x9 (cadangan model Gemini/Groq/OpenRouter dan pencarian Serper, Tavily, Firecrawl, Wikipedia). Foto dan gambar tetap lewat server. Off: semuanya seperti biasa.</p>'
+'<select id="s_x9eng"><option value="0"'+(on?'':' selected')+'>Off (bawaan)</option><option value="1"'+(on?' selected':'')+'>On — pakai mesin x9</option></select>';
if(h)h.insertAdjacentHTML('beforebegin',html);
else{const sv=root.querySelector('#sv');if(!sv)return;sv.insertAdjacentHTML('beforebegin',html)}
const sel=root.querySelector('#s_x9eng');
if(sel)sel.onchange=()=>{try{localStorage.setItem(SW,sel.value==='1'?'1':'0')}catch(e){}toast(sel.value==='1'?'Mesin x9 AKTIF':'Mesin x9 mati')};
}catch(e){}
}
function watch(){
const sm=document.getElementById('sm');if(!sm)return false;
new MutationObserver(()=>injectSwitch(sm)).observe(sm,{childList:true,subtree:true});
injectSwitch(sm);return true;
}
if(!watch())document.addEventListener('DOMContentLoaded',watch);
window.__x9Engine={on:isOn,set:v=>{try{localStorage.setItem(SW,v?'1':'0')}catch(e){}}};
})();