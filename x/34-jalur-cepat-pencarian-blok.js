(()=>{
try{
if(window.__XFAST)return;
const CHAT=(()=>{try{return SERVER_URL.replace(/\/$/,'')+'/chat'}catch(e){return 'https://xbot.edhymaster70.workers.dev/chat'}})();
const prev=window.fetch.bind(window);
const enc=new TextEncoder(),dec=new TextDecoder();
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const isOn=()=>lsGet('xbot_fast')!=='0';
const agentOn=()=>lsGet('xbot_agent9')==='1';
const conf=()=>{let c=null;try{if(typeof cfg!=='undefined'&&cfg)c=cfg}catch(e){}if(!c){try{c=JSON.parse(lsGet('xbot'))}catch(e){}}return c||{}};
const keysOf=()=>{const c=conf();return {serper:String((c.media&&c.media.serper)||'').trim(),tavily:String((c.keys&&c.keys.tavily)||'').trim()}};
const FRESH=/(terbaru|terkini|termutakhir|mutakhir|paling\s+baru|terupdate|up\s?to\s?date|\bupdate(an)?\b|\bberita\b|kabar\s+(terbaru|terkini)|hari\s+ini|saat\s+ini|baru\s+saja|barusan|kemarin|minggu\s+ini|bulan\s+ini|tahun\s+ini|trending|\bviral\b|\blatest\b|\bnewest\b|\bbreaking\b|\bnews\b|\bcurrent(ly)?\b|\btoday\b|this\s+(week|month|year)|\brilis\b|\bdirilis\b|\breleased?\b|klasemen|\bskor\b|hasil\s+pertandingan|harga\s+(saham|emas|bitcoin|btc|kripto|crypto|minyak|bbm|dolar|bensin)|(siapa|apa|berapa|bagaimana|gimana)[^.?!\n]{0,60}\bsekarang\b)/i;
const SKIP=/(cuaca|weather|ramalan|\bkurs\b|\brate\b|jam\s+berapa|pukul\s+berapa|tanggal\s+berapa|hari\s+apa|dokumen|docx|\bword\b|laporan|proposal|\bcv\b|surat|foto|gambar|video|youtube|putar|ingatkan|pengingat|remind|\bkode\b|\bcode\b)/i;
const NEWS=/(berita|news|breaking|kabar)/i;
const lastUserText=b=>{const ms=Array.isArray(b&&b.messages)?b.messages:[];for(let i=ms.length-1;i>=0;i--){const m=ms[i];if(m&&m.role==='user'){const c=m.content;return typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):''}}return''};
const eligible=(input,init)=>{
try{
if(!isOn()||agentOn())return null;
const url=typeof input==='string'?input:(input&&input.url)||'';
if(url!==CHAT||!init||typeof init.body!=='string')return null;
const b=JSON.parse(init.body);
if(!b||b.image_gen||b.image)return null;
if(typeof b.system!=='string'||!b.system.includes('[Info perangkat pengguna]'))return null;
if(b.mode==='off')return null;
const u=lastUserText(b).trim();
if(!u||u.length>400||u.indexOf('[HASIL ALAT')===0)return null;
if(SKIP.test(u))return null;
if(!(FRESH.test(u)||(b.mode==='on'&&u.length>=12)))return null;
const k=keysOf();if(!k.serper&&!k.tavily)return null;
return {b,u,k};
}catch(e){return null}
};
const todayId=()=>{try{return new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}catch(e){return new Date().toDateString()}};
const queryOf=u=>{const s=u.replace(/\s+/g,' ').slice(0,250);return /berita|terbaru|terkini|hari ini|sekarang|news|latest|update/i.test(s)?(s+' '+todayId()).slice(0,300):s};
const T_MS=6000;
const timed=(url,opt,sig)=>{
const c=new AbortController(),t=setTimeout(()=>c.abort(),T_MS);
const onAbort=()=>c.abort();
if(sig){if(sig.aborted)c.abort();else sig.addEventListener('abort',onAbort,{once:true})}
return prev(url,{...opt,signal:c.signal}).finally(()=>{clearTimeout(t);if(sig)sig.removeEventListener('abort',onAbort)});
};
const clip=(s,n)=>String(s||'').replace(/\s+/g,' ').trim().slice(0,n);
async function viaSerper(key,q,sig){
const r=await timed('https://google.serper.dev/search',{method:'POST',headers:{'Content-Type':'application/json','X-API-KEY':key},body:JSON.stringify({q,gl:'id',hl:'id',num:6})},sig);
if(!r.ok)throw new Error('Serper HTTP '+r.status);
const j=await r.json(),L=(j.organic||[]).filter(x=>x&&x.link),P=[],S=[];
const ab=j.answerBox;if(ab){const t=ab.answer||ab.snippet||ab.title;if(t)P.push('Jawaban cepat: '+clip(t,500))}
const kg=j.knowledgeGraph;if(kg&&kg.description)P.push((kg.title?kg.title+': ':'')+clip(kg.description,400));
const ts=(j.topStories||[]).filter(x=>x&&x.link).slice(0,3);
ts.forEach(x=>{P.push('Berita: '+clip(x.title,160)+(x.source?' - '+x.source:'')+(x.date?' ('+x.date+')':'')+'\n'+x.link);S.push({url:x.link,title:clip(x.title,120)})});
L.forEach((x,i)=>{P.push((i+1)+'. '+clip(x.title||x.link,160)+(x.date?' ('+x.date+')':'')+'\n'+x.link+'\n'+clip(x.snippet,450));S.push({url:x.link,title:clip(x.title,120)})});
if(!L.length&&!ts.length&&!P.length)throw new Error('Serper kosong');
return {sumber:'Serper',hasil:P.join('\n\n').slice(0,3200),src:S.slice(0,6)};
}
async function viaTavily(key,q,sig){
const r=await timed('https://api.tavily.com/search',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify({query:q,max_results:5,search_depth:'basic',include_answer:true,topic:NEWS.test(q)?'news':'general'})},sig);
if(!r.ok)throw new Error('Tavily HTTP '+r.status);
const j=await r.json(),L=(j.results||[]).filter(x=>x&&x.url),P=[],S=[];
if(j.answer)P.push('Ringkasan: '+clip(j.answer,500));
L.forEach((x,i)=>{P.push((i+1)+'. '+clip(x.title||x.url,160)+(x.published_date?' ('+x.published_date+')':'')+'\n'+x.url+'\n'+clip(x.content,500));S.push({url:x.url,title:clip(x.title,120)})});
if(!L.length)throw new Error('Tavily kosong');
return {sumber:'Tavily',hasil:P.join('\n\n').slice(0,3200),src:S.slice(0,6)};
}
const CACHE=new Map();
async function searchFast(q,k,sig){
const ck=q.toLowerCase(),hit=CACHE.get(ck);
if(hit&&Date.now()-hit.t<300000)return hit.v;
let res=null;
if(k.serper){try{res=await viaSerper(k.serper,q,sig)}catch(e){if(sig&&sig.aborted)throw e}}
if(!res&&k.tavily){try{res=await viaTavily(k.tavily,q,sig)}catch(e){if(sig&&sig.aborted)throw e}}
if(res){CACHE.set(ck,{t:Date.now(),v:res});if(CACHE.size>30)CACHE.delete(CACHE.keys().next().value)}
return res;
}
const HINT=()=>'\n\n[JALUR CEPAT]\nHasil pencarian web sudah tersedia di pesan terakhir (hari ini '+todayId()+'). Jawab langsung berdasarkan hasil itu, ringkas dan rapi; jangan memanggil alat search/read/news lagi kecuali hasilnya jelas tidak cukup. Sebutkan tanggal sumber bila ada, dan jangan mengarang di luar hasil. Jika hasil kurang jelas atau lama, katakan terus terang.';
window.fetch=function(input,init){
const el=eligible(input,init);
if(!el)return prev(input,init);
const {b,u,k}=el,sig=init&&init.signal;
const q=queryOf(u);
let ctl;
return Promise.resolve(new Response(new ReadableStream({
start(c){ctl=c;
const abortErr=()=>{try{return new DOMException('Aborted','AbortError')}catch(e){const x=new Error('Aborted');x.name='AbortError';return x}};
if(sig){const ab=()=>{try{c.error(abortErr())}catch(_){}};if(sig.aborted)ab();else sig.addEventListener('abort',ab,{once:true})}
const line=o=>{try{c.enqueue(enc.encode(JSON.stringify(o)+'\n'))}catch(e){}};
(async()=>{
let sr=null;
line({s:'search'});
try{sr=await searchFast(q,k,sig)}catch(e){if(sig&&sig.aborted)throw e;sr=null}
let init2=init;
if(sr){
line({s:'think'});
const b2={...b,mode:'off',system:b.system+HINT(),messages:[...(b.messages||[]),
{role:'assistant',content:'<tool>'+JSON.stringify({name:'search',args:{q}})+'</tool>'},
{role:'user',content:'[HASIL ALAT search]: '+JSON.stringify({q,sumber:sr.sumber,hasil:sr.hasil})+'\nSekarang jawab pengguna dengan bahasa biasa.'}]};
init2={...init,body:JSON.stringify(b2)};
}
const r=await prev(input,init2);
const txt=await r.text();
for(const l of txt.split('\n')){
if(!l.trim())continue;
let o=null;try{o=JSON.parse(l)}catch(e){}
if(o&&!o.s&&!o.error&&sr&&(!Array.isArray(o.sources)||!o.sources.length))o.sources=sr.src;
c.enqueue(enc.encode((o?JSON.stringify(o):l)+'\n'));
}
c.close();
})().catch(e=>{try{c.error(sig&&sig.aborted?abortErr():e)}catch(_){}});
},
cancel(){}
}),{status:200,headers:{'Content-Type':'application/x-ndjson'}}));
};
window.__XFAST={on:isOn,eligible,searchFast};
try{const pc=u=>{if(!u||document.querySelector('link[rel=preconnect][href="'+u+'"]'))return;const l=document.createElement('link');l.rel='preconnect';l.href=u;l.crossOrigin='anonymous';document.head.appendChild(l)};
let w=null;try{w=new URL(SERVER_URL).origin}catch(e){}pc(w);const k0=keysOf();if(k0.serper)pc('https://google.serper.dev');if(k0.tavily)pc('https://api.tavily.com')}catch(e){}
try{const X=window.XT;if(X&&typeof X.search==='function'){const _old=X.search;
X.search=async a=>{
try{
if(isOn()&&!agentOn()&&a&&a.q){const k=keysOf();
if(k.serper||k.tavily){const sr=await searchFast(String(a.q).slice(0,300),k);
if(sr&&sr.hasil){const o={q:a.q,sumber:sr.sumber,hasil:sr.hasil};try{Object.defineProperty(o,'_src',{value:(sr.src||[]).map(x=>x&&x.url).filter(u=>typeof u==='string')})}catch(e){}return o}}}
}catch(e){}
return _old(a)}}}catch(e){}
}catch(e){try{console.warn('Jalur cepat tidak aktif:',e)}catch(_){}}
})();