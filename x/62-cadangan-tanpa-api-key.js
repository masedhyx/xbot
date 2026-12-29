(()=>{
if(window._xCadangan)return;window._xCadangan=1;
try{
const XT=window.XT;if(!XT||typeof XT.search!=='function')return;
const off=()=>{try{return localStorage.getItem('xbot_cadangan')==='0'}catch(e){return false}};
const enc=encodeURIComponent;
const clip=(x,n)=>String(x==null?'':x).replace(/\s+/g,' ').trim().slice(0,n);
const ENT={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};
const dec=s=>String(s||'').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&(#x?[0-9a-f]+|[a-z]+);/gi,(m,e)=>{
if(e[0]==='#'){try{const n=e[1]==='x'||e[1]==='X'?parseInt(e.slice(2),16):parseInt(e.slice(1),10);return n>0&&n<1114112?String.fromCodePoint(n):''}catch(x){return ''}}
const v=ENT[e.toLowerCase()];return v==null?m:v}).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const fetchT=async(u,ms,o)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||9000);
try{const r=await fetch(u,{...(o||{}),signal:c.signal});if(!r.ok)throw new Error('HTTP '+r.status);return await r.text()}finally{clearTimeout(t)}};
const first=ps=>new Promise((res,rej)=>{let n=ps.length,err=null;if(!n)return rej(new Error('kosong'));ps.forEach(p=>p.then(res,e=>{err=err||e;if(--n===0)rej(err)}))});
const XPX=u=>{try{const b=(typeof SERVER_URL==='string'&&SERVER_URL)?SERVER_URL:'https://xbot.edhymaster70.workers.dev';return b.replace(/\/$/,'')+'/px?u='+encodeURIComponent(u)}catch(e){return ''}};
const PROXY=[XPX,u=>'https://corsproxy.io/?'+enc(u),u=>'https://api.allorigins.win/raw?url='+enc(u),u=>'https://api.codetabs.com/v1/proxy?quest='+enc(u)];
const viaProxy=(u,ok,ms)=>first(PROXY.map(f=>fetchT(f(u),ms||9000).then(t=>{if(!ok(t))throw new Error('isi proxy tidak valid');return t})));
const getJ=async(u,ms,noProxy)=>{
try{return JSON.parse(await fetchT(u,ms))}
catch(e){if(noProxy||/^HTTP /.test(String(e&&e.message)))throw e}
return JSON.parse(await viaProxy(u,x=>/^\s*[\[{]/.test(x),ms))};
const pack=(q,sumber,items,note)=>{
const o={q,sumber:sumber+' (cadangan tanpa key)',hasil:items.map((x,i)=>(i+1)+'. '+clip(x.title,200)+(x.meta?' ('+clip(x.meta,80)+')':'')+(x.url?'\n'+x.url:'')+(x.text?'\n'+clip(x.text,500):'')).join('\n\n').slice(0,3500)};
if(note)o.catatan=note;
try{Object.defineProperty(o,'_src',{value:items.map(x=>x.url).filter(u=>/^https?:\/\//.test(u||''))})}catch(e){}
return o};
const tgl=s=>{const d=new Date(s);return isNaN(d)?clip(s,30):d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})};
const parseRSS=x=>{const out=[],re=/<item\b[^>]*>([\s\S]*?)<\/item>/gi;let m;
while((m=re.exec(String(x)))&&out.length<8){const b=m[1];
const g=t=>{const k=b.match(new RegExp('<'+t+'\\b[^>]*>([\\s\\S]*?)</'+t+'>','i'));return k?dec(k[1]):''};
let title=g('title');const src=g('source');if(src&&title.endsWith(' - '+src))title=title.slice(0,-(src.length+3));
const url=g('link');if(!title||!/^https?:\/\//.test(url))continue;
out.push({title,url,meta:[src,g('pubDate')?tgl(g('pubDate')):''].filter(Boolean).join(', ')})}
return out};
const uddg=h=>{const m=String(h||'').match(/[?&]uddg=([^&"'\s)]+)/);if(m){try{return decodeURIComponent(m[1])}catch(e){return ''}}
const u=String(h||'').replace(/^\/\//,'https://');return /^https?:\/\//.test(u)&&!/duckduckgo\.com/.test(u)?u:''};
const parseDDG=x=>{x=String(x);const A=[],S=[];let m;
const ra=/<a\b[^>]*class="[^"]*result__a[^"]*"[^>]*>([\s\S]*?)<\/a>/gi;
while((m=ra.exec(x))){const tag=m[0].slice(0,m[0].indexOf('>')+1),h=(tag.match(/href="([^"]*)"/)||[])[1]||'';const u=uddg(dec(h).replace(/&amp;/g,'&')||h);if(u&&!/duckduckgo\.com\/y\.js/.test(h))A.push({title:dec(m[1]),url:u,at:m.index})}
const rs=/<a\b[^>]*class="[^"]*result__snippet[^"]*"[^>]*>([\s\S]*?)<\/a>/gi;
while((m=rs.exec(x)))S.push({text:dec(m[1]),at:m.index});
return A.slice(0,6).map((a,i)=>{const nx=A[i+1]?A[i+1].at:Infinity;const s=S.find(z=>z.at>a.at&&z.at<nx);return {title:a.title,url:a.url,text:s?s.text:''}}).filter(a=>a.title)};
const parseDDGmd=x=>{x=String(x);const out=[],seen=new Set(),re=/\[([^\]\n]{3,200})\]\((https?:\/\/[^)\s]+)\)/g;let m;
while((m=re.exec(x))&&out.length<6){const u=uddg(m[2]);if(!u||seen.has(u)||/duckduckgo\.com/.test(u))continue;seen.add(u);
const tail=x.slice(re.lastIndex,re.lastIndex+400).split(/\n\s*\n|\n#|\[/)[0];
out.push({title:clip(m[1].replace(/^#+\s*/,''),200),url:u,text:clip(tail.replace(/\(https?:[^)]*\)/g,''),300)})}
return out};
const clean=q=>clip(String(q).replace(/\b(berita|terbaru|terkini|hari ini|sekarang|kabar|update|latest|news|today|breaking|baru saja)\b/gi,' '),120);
const sNews=async q=>{
const t=clean(q)||'Indonesia',mk=s=>'https://news.google.com/rss/search?q='+enc(s)+'&hl=id&gl=ID&ceid=ID:id';
let it=[];
try{it=parseRSS(await viaProxy(mk(t+' when:7d'),s=>/<item\b/i.test(s),9000))}catch(e){}
if(!it.length)it=parseRSS(await viaProxy(mk(t),s=>/<item\b/i.test(s),9000));
if(!it.length)throw new Error('Google News: kosong');
return pack(q,'Google News RSS',it)};
const sDDG=async q=>{
const u='https://html.duckduckgo.com/html/?q='+enc(q);let it=[];
try{it=parseDDG(await viaProxy(u,s=>/result__a/.test(s),9000))}catch(e){}
if(!it.length){try{it=parseDDGmd(await fetchT('https://r.jina.ai/'+u,12000,{headers:{'X-Return-Format':'markdown'}}))}catch(e){}}
if(!it.length)throw new Error('DuckDuckGo: kosong');
return pack(q,'DuckDuckGo',it)};
const sWiki=async q=>{
for(const lang of ['id','en']){try{const w=await XT.wiki({q,lang});if(w&&w.ringkas)return pack(q,'Wikipedia ('+lang+')',[{title:w.judul,url:w.url,text:w.ringkas}],'Ini ringkasan ensiklopedia, bukan berita terbaru; jangan dianggap data terkini.')}catch(e){}}
throw new Error('Wikipedia: kosong')};
const NEWSY=/berita|terbaru|terkini|hari ini|kabar|news|latest|breaking|update|baru saja/i;
const _s=XT.search;
XT.search=async function(a){
if(off())return _s.apply(this,arguments);
let err=null,r=null;
try{r=await _s.apply(this,arguments)}catch(e){err=e}
if(r&&r.hasil&&String(r.hasil).trim().length>=20)return r;
const q=String(a&&a.q||'').trim();
if(!q){if(err)throw err;return r}
const fails=[];
for(const f of (NEWSY.test(q)?[sNews,sDDG,sWiki]:[sDDG,sWiki])){
try{const o=await f(q);if(o&&o.hasil)return o}catch(e){fails.push(clip(e&&e.message||e,80))}}
throw new Error((err?clip(err.message,160)+'; ':'')+'cadangan tanpa key juga gagal: '+fails.join('; '))};
const wd=async q=>{const out=[];
for(const l of ['id','en']){try{const j=await getJ('https://www.wikidata.org/w/api.php?action=wbsearchentities&format=json&origin=*&limit=5&language='+l+'&uselang='+l+'&search='+enc(q));
(j.search||[]).forEach(x=>{if(!out.some(o=>o.url.endsWith('/'+x.id)))out.push({title:(x.label||x.id)+' ('+x.id+')',url:'https://www.wikidata.org/wiki/'+x.id,text:x.description||''})})}catch(e){}
if(out.length>=3)break}
if(!out.length)throw new Error('Wikidata: tidak ditemukan');return pack(q,'Wikidata',out.slice(0,6))};
const kamus=async q=>{const w=q.trim().split(/\s+/)[0].toLowerCase(),out=[];
for(const l of ['id','en']){try{const j=await getJ('https://'+l+'.wiktionary.org/api/rest_v1/page/definition/'+enc(w),9000,true);
Object.keys(j).sort((a,b)=>(a===l?-1:0)-(b===l?-1:0)).forEach(k=>(j[k]||[]).forEach(e=>{
const ds=(e.definitions||[]).slice(0,3).map(d=>dec(d.definition)).filter(Boolean);
if(ds.length&&out.length<6)out.push({title:w+(e.partOfSpeech?' — '+e.partOfSpeech:'')+' ['+k+']',url:'https://'+l+'.wiktionary.org/wiki/'+enc(w),text:ds.join(' | ')})}))}catch(e){}
if(out.length>=2)break}
if(!out.length)throw new Error('Wiktionary: kata tidak ditemukan');return pack(q,'Wiktionary',out)};
const absOf=ii=>{if(!ii||typeof ii!=='object')return '';const a=[];Object.keys(ii).forEach(w=>(ii[w]||[]).forEach(p=>{a[p]=w}));return a.filter(Boolean).join(' ')};
const riset=async q=>{let it=[];
try{const j=await getJ('https://api.openalex.org/works?per-page=5&select=id,display_name,publication_year,doi,cited_by_count,authorships,abstract_inverted_index&search='+enc(q));
it=(j.results||[]).map(x=>({title:x.display_name,url:x.doi||x.id||'',meta:[(x.authorships||[]).slice(0,3).map(a=>a&&a.author&&a.author.display_name).filter(Boolean).join(', '),x.publication_year,x.cited_by_count!=null?'dikutip '+x.cited_by_count+'x':''].filter(Boolean).join(' · '),text:absOf(x.abstract_inverted_index)})).filter(x=>x.title)}catch(e){}
if(!it.length){const j=await getJ('https://api.crossref.org/works?rows=5&select=title,DOI,author,issued,container-title&query='+enc(q));
it=((j.message&&j.message.items)||[]).map(x=>({title:(x.title||[])[0],url:x.DOI?'https://doi.org/'+x.DOI:'',meta:[(x.author||[]).slice(0,3).map(a=>[a.given,a.family].filter(Boolean).join(' ')).join(', '),x.issued&&x.issued['date-parts']&&x.issued['date-parts'][0]&&x.issued['date-parts'][0][0],(x['container-title']||[])[0]].filter(Boolean).join(' · ')})).filter(x=>x.title)}
if(!it.length)throw new Error('Jurnal: tidak ditemukan');return pack(q,'OpenAlex/Crossref',it)};
const hn=async q=>{const j=await getJ('https://hn.algolia.com/api/v1/search?hitsPerPage=8&'+(q?'tags=story&query='+enc(q):'tags=front_page'));
const it=(j.hits||[]).filter(x=>x.title).map(x=>({title:x.title,url:x.url||'https://news.ycombinator.com/item?id='+x.objectID,meta:[x.points!=null?x.points+' poin':'',x.num_comments!=null?x.num_comments+' komentar':'',x.created_at?tgl(x.created_at):''].filter(Boolean).join(', ')}));
if(!it.length)throw new Error('Hacker News: kosong');return pack(q,'Hacker News',it)};
const ol=async q=>{const j=await getJ('https://openlibrary.org/search.json?limit=6&fields=key,title,author_name,first_publish_year,subject&q='+enc(q));
const it=(j.docs||[]).filter(x=>x.title).map(x=>({title:x.title,url:'https://openlibrary.org'+x.key,meta:[(x.author_name||[]).slice(0,2).join(', '),x.first_publish_year].filter(Boolean).join(', '),text:(x.subject||[]).slice(0,5).join(', ')}));
if(!it.length)throw new Error('Open Library: tidak ditemukan');return pack(q,'Open Library',it)};
const gd=async q=>{const j=await getJ('https://api.gdeltproject.org/api/v2/doc/doc?mode=artlist&maxrecords=8&format=json&sort=datedesc&query='+enc(q));
const it=(j.articles||[]).filter(x=>x.title&&x.url).map(x=>({title:x.title,url:x.url,meta:[x.domain,x.sourcecountry,x.seendate?tgl(String(x.seendate).replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/,'$1-$2-$3T$4:$5:$6Z')):''].filter(Boolean).join(', ')}));
if(!it.length)throw new Error('GDELT: kosong');return pack(q,'GDELT',it)};
const J={wikidata:wd,kamus,riset,teknologi:hn,buku:ol,web:sDDG};
const AL={jurnal:'riset',paper:'riset',tech:'teknologi',hackernews:'teknologi',kata:'kamus',arti:'kamus',kitab:'buku',search:'web'};
XT.ilmu=async(a={})=>{let j=String(a.jenis||'').toLowerCase().trim();j=AL[j]||j;const q=String(a.q||'').trim(),f=J[j];
if(!f)throw new Error('jenis harus: '+Object.keys(J).join(', '));
if(!q&&j!=='teknologi'&&j!=='berita')throw new Error('Isi "q"');
return await f(q)};
const KW=/wikidata|arti kata|artinya|kamus|definisi|makna kata|jurnal|riset|penelitian|paper|ilmiah|hacker ?news|buku|novel|penulis|pengarang|isbn|berita dunia|internasional|luar negeri|global/i;
const SYS='\n\n[Alat pengetahuan terbuka] Untuk permintaan ini panggil alat dengan satu baris <tool>{"name":"ilmu","args":{"jenis":"...","q":"kata kunci"}}</tool> tanpa teks lain.\n- ilmu {"jenis":"wikidata|kamus|riset|teknologi|buku|web","q":"kata kunci"} : wikidata = fakta entitas; kamus = arti kata (Wiktionary); riset = jurnal ilmiah (OpenAlex/Crossref); teknologi = Hacker News; buku = Open Library; web = pencarian DuckDuckGo. Hanya sebutkan fakta yang ada di hasil alat dan sertakan sumbernya.';
const pg=window.galeriSysFor;
window.galeriSysFor=function(b){let s='';try{s=pg?pg.call(this,b)||'':''}catch(e){}
try{if(off())return s;const ms=Array.isArray(b&&b.messages)?b.messages:[];let u='';
for(let i=ms.length-1;i>=0;i--)if(ms[i]&&ms[i].role==='user'){const c=ms[i].content;u=typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):'';break}
if(KW.test(u))s+=SYS}catch(e){}
return s};
window._xCadangan={v:1,sNews,sDDG,sWiki,parseRSS,parseDDG,parseDDGmd};
}catch(e){try{console.warn('Cadangan tanpa key tidak aktif:',e)}catch(_){}}
})();