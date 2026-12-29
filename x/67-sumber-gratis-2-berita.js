(()=>{
if(window._xSumber2)return;window._xSumber2=1;
try{
const XT=window.XT;if(!XT||typeof XT.ilmu!=='function')return;
const off=()=>{try{return localStorage.getItem('xbot_sumber2')==='0'}catch(e){return false}};
const enc=encodeURIComponent;
const clip=(x,n)=>String(x==null?'':x).replace(/\s+/g,' ').trim().slice(0,n);
const ENT={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};
const dec=s=>String(s||'').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&(#x?[0-9a-f]+|[a-z]+);/gi,(m,e)=>{
if(e[0]==='#'){try{const n=e[1]==='x'||e[1]==='X'?parseInt(e.slice(2),16):parseInt(e.slice(1),10);return n>0&&n<1114112?String.fromCodePoint(n):''}catch(x){return ''}}
const v=ENT[e.toLowerCase()];return v==null?m:v}).replace(/<(script|style)\b[\s\S]*?<\/\1\s*>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const fetchT=async(u,ms,o)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||10000);
try{const r=await fetch(u,{...(o||{}),signal:c.signal});if(!r.ok)throw new Error('HTTP '+r.status);return await r.text()}finally{clearTimeout(t)}};
const first=ps=>new Promise((res,rej)=>{let n=ps.length,err=null;if(!n)return rej(new Error('kosong'));ps.forEach(p=>p.then(res,e=>{err=err||e;if(--n===0)rej(err)}))});
const XPX=u=>{try{const b=(typeof SERVER_URL==='string'&&SERVER_URL)?SERVER_URL:'https://xbot.edhymaster70.workers.dev';return b.replace(/\/$/,'')+'/px?u='+encodeURIComponent(u)}catch(e){return ''}};
const PROXY=[XPX,u=>'https://corsproxy.io/?'+enc(u),u=>'https://api.allorigins.win/raw?url='+enc(u),u=>'https://api.codetabs.com/v1/proxy?quest='+enc(u)];
const viaProxy=(u,ok,ms)=>first(PROXY.map(f=>fetchT(f(u),ms||10000).then(t=>{if(!ok(t))throw new Error('isi proxy tidak valid');return t})));
const getT=async(u,ok,ms,noProxy)=>{
try{const t=await fetchT(u,ms);if(!ok||ok(t))return t}
catch(e){if(noProxy||/^HTTP /.test(String(e&&e.message)))throw e}
return viaProxy(u,ok||(()=>true),ms)};
const getJ=async(u,ms,noProxy)=>JSON.parse(await getT(u,x=>/^\s*[\[{]/.test(x),ms,noProxy));
const pack=(q,sumber,items,note)=>{
const o={q,sumber:sumber,hasil:items.map((x,i)=>(i+1)+'. '+clip(x.title,200)+(x.meta?' ('+clip(x.meta,120)+')':'')+(x.url?'\n'+x.url:'')+(x.text?'\n'+clip(x.text,500):'')).join('\n\n').slice(0,3800)};
if(note)o.catatan=note;
try{Object.defineProperty(o,'_src',{value:items.map(x=>x.url).filter(u=>/^https?:\/\//.test(u||''))})}catch(e){}
return o};
const tgl=s=>{const d=new Date(s);return isNaN(d)?clip(s,30):d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})};
const num=n=>{try{return Number(n).toLocaleString('id-ID')}catch(e){return String(n)}};
const none=n=>{throw new Error(n+': tidak ditemukan')};
const tag=(b,t)=>{const k=b.match(new RegExp('<'+t+'\\b[^>]*>([\\s\\S]*?)</'+t+'>','i'));return k?dec(k[1]):''};
const GN=(q,dom)=>'https://news.google.com/rss/search?hl=id&gl=ID&ceid=ID:id&q='+enc((q?q+' ':'')+'site:'+dom+' when:14d');
const situsDDG=async(q,dom,nama)=>{
const w=window._xCadangan&&window._xCadangan.sDDG;
if(typeof w!=='function')throw new Error(nama+': pencarian web cadangan belum aktif');
const o=await w('site:'+dom+' '+q);o.sumber=nama+' via DuckDuckGo (site:'+dom+')';return o};
const FEED={
cnnid:{n:'CNN Indonesia',d:'cnnindonesia.com',f:{terkini:'https://www.cnnindonesia.com/rss',nasional:'https://www.cnnindonesia.com/nasional/rss',internasional:'https://www.cnnindonesia.com/internasional/rss',ekonomi:'https://www.cnnindonesia.com/ekonomi/rss',teknologi:'https://www.cnnindonesia.com/teknologi/rss',olahraga:'https://www.cnnindonesia.com/olahraga/rss',hiburan:'https://www.cnnindonesia.com/hiburan/rss'}},
liputan6:{n:'Liputan6',d:'liputan6.com',f:{terkini:'https://feed.liputan6.com/rss',nasional:'https://feed.liputan6.com/rss/news',ekonomi:'https://feed.liputan6.com/rss/bisnis',teknologi:'https://feed.liputan6.com/rss/tekno',hiburan:'https://feed.liputan6.com/rss/showbiz',kesehatan:'https://feed.liputan6.com/rss/health'}},
republika:{n:'Republika',d:'republika.co.id',f:{terkini:'https://www.republika.co.id/rss'}},
kontan:{n:'Kontan',d:'kontan.co.id',f:{terkini:'https://www.kontan.co.id/rss'}}};
const parseRSS=x=>{const out=[],re=/<item\b[^>]*>([\s\S]*?)<\/item>/gi;let m;
while((m=re.exec(String(x)))&&out.length<40){const b=m[1];
let title=tag(b,'title');const src=tag(b,'source');if(src&&title.endsWith(' - '+src))title=title.slice(0,-(src.length+3));
const url=tag(b,'link')||((b.match(/<link[^>]*href="([^"]+)"/i)||[])[1]||'');if(!title||!/^https?:\/\//.test(url))continue;
out.push({title,url,meta:[src,tag(b,'pubDate')?tgl(tag(b,'pubDate')):''].filter(Boolean).join(', '),text:tag(b,'description')})}
return out};
const cocok=(it,q)=>{const w=String(q||'').toLowerCase().split(/\s+/).filter(z=>z.length>2);if(!w.length)return it;
return it.filter(x=>{const s=(x.title+' '+x.text).toLowerCase();return w.every(z=>s.includes(z))})};
const beritaId=async(kode,q,a)=>{
const F=FEED[kode],kat=String(a&&a.kategori||'terkini').toLowerCase();let it=[],viaGN=false;
const u=F.f[kat]||F.f.terkini;
if(u){try{it=cocok(parseRSS(await getT(u,s=>/<item\b/i.test(s),10000)),q)}catch(e){}}
if(!it.length){try{it=parseRSS(await viaProxy(GN(q,F.d),s=>/<item\b/i.test(s),10000));viaGN=true}catch(e){}}
if(!it.length)throw new Error(F.n+': tidak ada berita'+(q?' untuk "'+q+'"':''));
return pack(q,F.n+(viaGN?' (via Google News)':' (RSS)'),it.slice(0,8))};
const beritaLain=async q=>{
const ks=['cnnid','liputan6','republika','kontan'];
const rs=await Promise.all(ks.map(k=>beritaId(k,q).then(o=>({k,o}),()=>null)));
const ok=rs.filter(Boolean);if(!ok.length)throw new Error('Berita Indonesia (lainnya): semua sumber gagal/kosong');
const parts=ok.map(r=>'['+FEED[r.k].n+']\n'+r.o.hasil.split('\n\n').slice(0,3).join('\n\n'));
const o={q,sumber:ok.map(r=>FEED[r.k].n).join(', '),hasil:parts.join('\n\n').slice(0,3800)};
try{Object.defineProperty(o,'_src',{value:ok.reduce((s,r)=>s.concat(r.o._src||[]),[])})}catch(e){}
return o};
const SWD=new Set('apa itu adalah yang dan di ke dari untuk dengan pada atau saya cara tentang the a an of for to in how what is'.split(' '));
const devto=async q=>{
const kw=String(q||'').trim();
const lis=x=>Array.isArray(x)?x:String(x||'').split(',').map(s=>s.trim()).filter(Boolean);
const mapA=x=>({title:dec(x.title),url:x.url||(x.path?'https://dev.to'+x.path:''),
meta:[x.user&&(x.user.name||x.user.username),x.readable_publish_date,x.public_reactions_count!=null?x.public_reactions_count+' reaksi':'',x.reading_time_minutes!=null?x.reading_time_minutes+' mnt baca':(x.reading_time!=null?x.reading_time+' mnt baca':'')].filter(Boolean).join(' · '),
text:[lis(x.tag_list).slice(0,5).join(', '),x.description||''].filter(Boolean).join(' — ')});
let it=[];
if(kw){try{const j=await getJ('https://dev.to/search/feed_content?per_page=6&page=0&sort_by=hotness_score&sort_direction=desc&class_name=Article&search_fields='+enc(kw));
it=(j.result||[]).filter(x=>x&&x.title).map(mapA)}catch(e){}}
if(!it.length){const t=(kw.toLowerCase().match(/[a-z0-9]+/g)||[]).find(w=>w.length>1&&!SWD.has(w));
if(t){try{const j=await getJ('https://dev.to/api/articles?per_page=6&top=30&tag='+enc(t));
it=(Array.isArray(j)?j:[]).filter(x=>x&&x.title).map(mapA)}catch(e){}}}
if(!it.length)none('Dev.to');
return pack(q,'Dev.to',it.slice(0,6),'Artikel komunitas developer (bahasa Inggris); kualitas bervariasi, cek kembali hal penting.')};
const lobsters=async q=>{
const mapL=x=>({title:dec(x.title),url:x.url||x.comments_url||('https://lobste.rs/s/'+x.short_id),
meta:[x.score!=null?'skor '+x.score:'',x.comment_count!=null?x.comment_count+' komentar':'',x.created_at?tgl(x.created_at):'',(x.tags||[]).slice(0,4).join(', ')].filter(Boolean).join(' · '),
text:x.comments_url?'Diskusi: '+x.comments_url:''});
let it=[];
try{const j=await getJ('https://lobste.rs/search.json?what=stories&order=relevance&q='+enc(q));
const arr=Array.isArray(j)?j:(j.stories||j.results||[]);it=arr.filter(x=>x&&x.title).map(mapL)}catch(e){}
if(!it.length){
const rs=await Promise.allSettled(['hottest','newest'].map(p=>getJ('https://lobste.rs/'+p+'.json')));
let all=[];rs.forEach(r=>{if(r.status==='fulfilled'&&Array.isArray(r.value))all=all.concat(r.value)});
const seen=new Set();
it=cocok(all.filter(x=>{const k=x&&(x.short_id||x.title);if(!k||!x.title||seen.has(k))return false;seen.add(k);return true})
.map(x=>{const o=mapL(x);o.text=(o.text+' '+(x.tags||[]).join(' ')).trim();return o}),q).slice(0,6)}
if(!it.length)none('Lobsters');
return pack(q,'Lobsters',it.slice(0,6),'Diskusi komunitas teknologi (bahasa Inggris).')};
const mdn=async q=>{
const j=await getJ('https://developer.mozilla.org/api/v1/search?locale=en-US&size=6&q='+enc(q));
const it=(j.documents||[]).filter(x=>x&&x.title).slice(0,6).map(x=>({title:dec(x.title),
url:'https://developer.mozilla.org'+(x.mdn_url||('/'+(x.locale||'en-US')+'/docs/'+(x.slug||''))),
meta:String(x.slug||'').split('/').slice(0,3).join('/'),text:dec(x.summary||'')}));
if(!it.length)none('MDN');return pack(q,'MDN Web Docs',it,'Dokumentasi berbahasa Inggris; pakai kata kunci Inggris.')};
const doaj=async q=>{
let j=null,err=null;
for(const p of ['api/search/articles/','api/v3/search/articles/','api/v2/search/articles/']){
try{j=await getJ('https://doaj.org/'+p+enc(q)+'?pageSize=6');if(j&&Array.isArray(j.results))break;j=null}catch(e){err=e}}
if(!j)throw new Error('DOAJ: '+((err&&err.message)||'tidak ditemukan'));
const it=j.results.map(r=>r.bibjson||{}).filter(b=>b.title).slice(0,6).map(b=>{
const ln=(b.link||[]).find(l=>/fulltext/i.test(l.type||''))||(b.link||[])[0],doi=((b.identifier||[]).find(i=>/doi/i.test(i.type||''))||{}).id;
return{title:dec(b.title),url:doi?'https://doi.org/'+doi:(ln&&ln.url)||'',
meta:[(b.author||[]).slice(0,3).map(a=>a.name).join(', '),b.journal&&b.journal.title,b.year,'akses terbuka'].filter(Boolean).join(' · '),text:dec(b.abstract||'')}});
if(!it.length)none('DOAJ');return pack(q,'DOAJ (jurnal akses terbuka)',it)};
const core=async q=>{
let key='';try{key=localStorage.getItem('xbot_core_key')||''}catch(e){}
let gagal=false;
if(key){try{
const j=JSON.parse(await fetchT('https://api.core.ac.uk/v3/search/works?limit=6&q='+enc(q),10000,{headers:{Authorization:'Bearer '+key}}));
const it=(j.results||[]).filter(x=>x&&x.title).slice(0,6).map(x=>({title:dec(x.title),
url:x.doi?'https://doi.org/'+x.doi:(x.downloadUrl||((x.links||[])[0]&&x.links[0].url)||''),
meta:[(x.authors||[]).slice(0,3).map(a=>a.name).join(', '),x.yearPublished,x.publisher].filter(Boolean).join(' · '),text:dec(x.abstract||'')}));
if(it.length)return pack(q,'CORE (akses terbuka)',it)}catch(e){gagal=true}}
const o=await situsDDG(q,'core.ac.uk','CORE');
if(gagal)o.catatan='API CORE tidak bisa diakses dengan key tersimpan; ini hasil pencarian web.';
return o};
const trials=async q=>{
const j=await getJ('https://clinicaltrials.gov/api/v2/studies?pageSize=6&format=json&query.term='+enc(q));
const it=(j.studies||[]).map(s=>{const p=s.protocolSection||{},id=p.identificationModule||{},st=p.statusModule||{},ds=p.descriptionModule||{},cm=p.conditionsModule||{};
return{title:id.briefTitle||id.officialTitle,url:id.nctId?'https://clinicaltrials.gov/study/'+id.nctId:'',
meta:[id.nctId,st.overallStatus,(cm.conditions||[]).slice(0,3).join(', '),st.startDateStruct&&st.startDateStruct.date].filter(Boolean).join(' · '),text:ds.briefSummary||''}}).filter(x=>x.title);
if(!it.length)none('ClinicalTrials.gov');
return pack(q,'ClinicalTrials.gov',it.slice(0,6),'Registri uji klinis (kata kunci bahasa Inggris paling cocok). Terdaftar bukan berarti terbukti manjur; bukan nasihat medis.')};
const OBAT={parasetamol:'acetaminophen',paracetamol:'acetaminophen',amoksisilin:'amoxicillin',amoxicilin:'amoxicillin',ampisilin:'ampicillin',omeprazol:'omeprazole',amlodipin:'amlodipine',kaptopril:'captopril',deksametason:'dexamethasone',prednison:'prednisone',loratadin:'loratadine',setirizin:'cetirizine',cetirizin:'cetirizine',ranitidin:'ranitidine',asetosal:'aspirin',salbutamol:'albuterol',levotiroksin:'levothyroxine',klopidogrel:'clopidogrel',azitromisin:'azithromycin',siprofloksasin:'ciprofloxacin',metronidazol:'metronidazole',doksisiklin:'doxycycline',seftriakson:'ceftriaxone',diklofenak:'diclofenac',lansoprazol:'lansoprazole',kandesartan:'candesartan',glimepirid:'glimepiride',glibenklamid:'glyburide'};
const FDAF=[['indications_and_usage','Indikasi'],['contraindications','Kontraindikasi'],['warnings','Peringatan'],['adverse_reactions','Efek samping']];
const openfda=async q=>{
const w=(String(q).toLowerCase().match(/[a-z][a-z0-9-]+/g)||[])[0]||'';
if(!w)throw new Error('OpenFDA: isi nama obat (generik atau merek)');
const n=OBAT[w]||w,cands=[n];
if(n!==w)cands.push(w);
if(/(in|ol|il)$/.test(n))cands.push(n+'e');
let rs=[],pakai=n;
for(const c of cands){
try{const j=await getJ('https://api.fda.gov/drug/label.json?limit=2&search=openfda.generic_name:%22'+enc(c)+'%22+OR+openfda.brand_name:%22'+enc(c)+'%22');
rs=j.results||[];if(rs.length){pakai=c;break}}catch(e){}}
if(!rs.length)none('OpenFDA');
const a=x=>Array.isArray(x)?x[0]:x;
const it=rs.map(r=>{const o=r.openfda||{},nama=[a(o.brand_name),a(o.generic_name)].filter(Boolean);
return{title:nama.length?nama.join(' / '):pakai,url:'https://dailymed.nlm.nih.gov/dailymed/search.cfm?labeltype=all&query='+enc(pakai),
meta:[a(o.manufacturer_name),a(o.route)].filter(Boolean).join(' · '),
text:FDAF.map(f=>r[f[0]]?f[1]+': '+clip(a(r[f[0]]),230):'').filter(Boolean).join(' | ')}});
return pack(q,'OpenFDA (label obat AS)',it,'Label resmi FDA Amerika Serikat; produk di Indonesia (BPOM) bisa berbeda. Bukan nasihat medis: tanyakan dokter atau apoteker. Dosis sengaja tidak ditampilkan.')};
const J3={
republika:(q,a)=>beritaId('republika',q,a),
devto,lobsters,
doaj,clinicaltrials:trials,openfda};
const AL3={cnn:'cnnid',cnnindonesia:'cnnid',liputan_6:'liputan6',berita_lain:'beritalain','berita lain':'beritalain',
'dev.to':'devto',dev_to:'devto','lobste.rs':'lobsters',lobste:'lobsters',mozilla:'mdn',developer_mozilla:'mdn','mdn web docs':'mdn',
jurnal_terbuka:'doaj',openaccess:'doaj','core.ac.uk':'core',coreac:'core',
'clinicaltrials.gov':'clinicaltrials',clinical_trials:'clinicaltrials',ujiklinis:'clinicaltrials',uji_klinis:'clinicaltrials',
fda:'openfda',label_obat:'openfda',obat_fda:'openfda'};
const _ilmu=XT.ilmu;
XT.ilmu=async function(a){
a=a||{};
if(off())return _ilmu.apply(this,arguments);
let j=String(a.jenis||'').toLowerCase().trim();j=AL3[j]||j;
const f=J3[j];
if(!f)return _ilmu.apply(this,arguments);
const q=String(a.q||'').trim();
if(!q&&j!=='beritalain'&&!FEED[j])throw new Error('Isi "q"');
return await f(q,a)};
const KW3=/cnn ?indonesia|liputan ?6|republika|kontan|berita (?:lainnya|portal)|dev\.to|lobste|\bmdn\b|dokumentasi (?:mdn|web)|mozilla|\bdoaj\b|core\.ac\.uk|jurnal (?:akses )?terbuka|open ?access|clinical ?trials?|uji klinis|open ?fda|\bfda\b|label obat|kontraindikasi|efek samping obat/i;
const SMK3='[Sumber tambahan 2]';
const SYS3='\n\n'+SMK3+' Bila relevan, panggil alat dengan satu baris <tool>{"name":"ilmu","args":{"jenis":"...","q":"kata kunci"}}</tool> tanpa teks lain. Jenis tambahan:\n- Berita Indonesia: republika {"q":"","kategori":"terkini|nasional|ekonomi|teknologi|..."}\n- Teknologi: devto (artikel developer), lobsters (diskusi komunitas)\n- Ilmiah: doaj (jurnal akses terbuka)\n- Kesehatan: clinicaltrials (registri uji klinis; kata kunci Inggris), openfda (label obat FDA; q = nama obat generik atau merek)\nHasil kesehatan bukan nasihat medis; selalu sebutkan sumbernya.';
const pg3=window.galeriSysFor;
window.galeriSysFor=function(b){let s='';try{s=pg3?pg3.apply(this,arguments)||'':''}catch(e){}
try{if(off())return s;const ms=Array.isArray(b&&b.messages)?b.messages:[];let u='';
for(let i=ms.length-1;i>=0;i--)if(ms[i]&&ms[i].role==='user'){const c=ms[i].content;u=typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):'';break}
if(KW3.test(u)&&!String(s).includes(SMK3))s+=SYS3}catch(e){}
return s};
window._xSumber2={v:1,jenis:Object.keys(J3)};
}catch(e){try{console.warn('Sumber gratis tambahan 2 tidak aktif:',e)}catch(_){}}
})();