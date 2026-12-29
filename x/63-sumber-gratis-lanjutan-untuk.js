(()=>{
if(window._xSumber)return;window._xSumber=1;
try{
const XT=window.XT;if(!XT||typeof XT.ilmu!=='function')return;
const off=()=>{try{return localStorage.getItem('xbot_sumber')==='0'}catch(e){return false}};
const enc=encodeURIComponent;
const clip=(x,n)=>String(x==null?'':x).replace(/\s+/g,' ').trim().slice(0,n);
const ENT={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};
const dec=s=>String(s||'').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&(#x?[0-9a-f]+|[a-z]+);/gi,(m,e)=>{
if(e[0]==='#'){try{const n=e[1]==='x'||e[1]==='X'?parseInt(e.slice(2),16):parseInt(e.slice(1),10);return n>0&&n<1114112?String.fromCodePoint(n):''}catch(x){return ''}}
const v=ENT[e.toLowerCase()];return v==null?m:v}).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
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
const arxiv=async q=>{
const x=await getT('https://export.arxiv.org/api/query?max_results=6&sortBy=relevance&search_query=all:'+enc(q),s=>/<entry\b/i.test(s)||/<feed\b/i.test(s));
const it=[],re=/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi;let m;
while((m=re.exec(x))&&it.length<6){const b=m[1];
const au=[];b.replace(/<author>\s*<name>([\s\S]*?)<\/name>/gi,(z,n)=>{au.push(dec(n))});
const id=tag(b,'id');
it.push({title:tag(b,'title'),url:id.replace(/^http:/,'https:'),meta:[au.slice(0,3).join(', '),tag(b,'published').slice(0,4)].filter(Boolean).join(' · '),text:tag(b,'summary')})}
if(!it.length)none('arXiv');return pack(q,'arXiv',it.filter(x=>x.title))};
const pubmed=async q=>{
const s=await getJ('https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&retmax=6&sort=relevance&term='+enc(q));
const ids=(s.esearchresult&&s.esearchresult.idlist)||[];if(!ids.length)none('PubMed');
const j=await getJ('https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id='+ids.join(','));
const it=ids.map(id=>j.result&&j.result[id]).filter(x=>x&&x.title).map(x=>({title:dec(x.title),url:'https://pubmed.ncbi.nlm.nih.gov/'+x.uid+'/',
meta:[(x.authors||[]).slice(0,3).map(a=>a.name).join(', '),x.source,(x.pubdate||'').slice(0,4)].filter(Boolean).join(' · ')}));
if(!it.length)none('PubMed');return pack(q,'PubMed',it)};
const europepmc=async q=>{
const j=await getJ('https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&pageSize=6&resultType=core&query='+enc(q));
const it=((j.resultList&&j.resultList.result)||[]).filter(x=>x.title).map(x=>({title:dec(x.title),
url:x.doi?'https://doi.org/'+x.doi:(x.pmid?'https://europepmc.org/article/MED/'+x.pmid:(x.source&&x.id?'https://europepmc.org/article/'+x.source+'/'+x.id:'')),
meta:[x.authorString,x.journalTitle,x.pubYear,x.citedByCount!=null?'dikutip '+x.citedByCount+'x':'',x.isOpenAccess==='Y'?'akses terbuka':''].filter(Boolean).join(' · '),text:dec(x.abstractText||'')}));
if(!it.length)none('Europe PMC');return pack(q,'Europe PMC',it)};
const semscholar=async q=>{
const j=await getJ('https://api.semanticscholar.org/graph/v1/paper/search?limit=6&fields=title,year,authors,citationCount,abstract,url,externalIds&query='+enc(q));
const it=(j.data||[]).filter(x=>x.title).map(x=>({title:x.title,url:x.externalIds&&x.externalIds.DOI?'https://doi.org/'+x.externalIds.DOI:(x.url||''),
meta:[(x.authors||[]).slice(0,3).map(a=>a.name).join(', '),x.year,x.citationCount!=null?'dikutip '+x.citationCount+'x':''].filter(Boolean).join(' · '),text:x.abstract||''}));
if(!it.length)none('Semantic Scholar');return pack(q,'Semantic Scholar',it)};
const github=async(q,a)=>{
const isu=/isu|issue|pr|pull/i.test(String(a&&a.tipe||''));
if(isu){const j=await getJ('https://api.github.com/search/issues?per_page=6&q='+enc(q));
const it=(j.items||[]).map(x=>({title:x.title,url:x.html_url,meta:[(x.repository_url||'').replace(/^.*\/repos\//,''),x.state,x.comments+' komentar',tgl(x.updated_at)].join(' · '),text:x.body||''}));
if(!it.length)none('GitHub');return pack(q,'GitHub (isu)',it)}
const j=await getJ('https://api.github.com/search/repositories?per_page=6&sort=stars&order=desc&q='+enc(q));
const it=(j.items||[]).map(x=>({title:x.full_name,url:x.html_url,meta:[x.language,'★ '+num(x.stargazers_count),'diperbarui '+tgl(x.pushed_at),x.license&&x.license.spdx_id&&x.license.spdx_id!=='NOASSERTION'?x.license.spdx_id:''].filter(Boolean).join(' · '),text:x.description||''}));
if(!it.length)none('GitHub');return pack(q,'GitHub',it,'Tanpa login GitHub dibatasi sekitar 10 permintaan per menit.')};
const stackex=async(q,a)=>{
const site=String(a&&(a.situs||a.site)||'stackoverflow').toLowerCase().replace(/[^a-z.]/g,'')||'stackoverflow';
const j=await getJ('https://api.stackexchange.com/2.3/search/advanced?order=desc&sort=relevance&pagesize=6&site='+enc(site)+'&q='+enc(q));
const it=(j.items||[]).filter(x=>x.title).map(x=>({title:dec(x.title),url:x.link,meta:[(x.is_answered?'terjawab':'belum terjawab'),x.answer_count+' jawaban','skor '+x.score,(x.tags||[]).slice(0,4).join(', ')].join(' · ')}));
if(!it.length)none('Stack Exchange');return pack(q,'Stack Exchange ('+site+')',it)};
const npm=async q=>{
const j=await getJ('https://registry.npmjs.org/-/v1/search?size=6&text='+enc(q));
const it=(j.objects||[]).map(o=>o.package).filter(Boolean).map(p=>({title:p.name+'@'+p.version,url:(p.links&&p.links.npm)||'https://www.npmjs.com/package/'+p.name,meta:[p.date?tgl(p.date):'',p.publisher&&p.publisher.username].filter(Boolean).join(' · '),text:p.description||''}));
if(!it.length)none('npm');return pack(q,'npm registry',it)};
const pypi=async q=>{
const n=q.trim().split(/\s+/)[0];
try{const j=await getJ('https://pypi.org/pypi/'+enc(n)+'/json');const i=j.info||{};if(!i.name)throw new Error('kosong');
return pack(q,'PyPI',[{title:i.name+' '+i.version,url:i.package_url||'https://pypi.org/project/'+n+'/',meta:[i.requires_python?'Python '+i.requires_python:'',i.license?clip(i.license,40):'',i.author].filter(Boolean).join(' · '),text:[i.summary,(i.project_urls&&i.project_urls.Homepage)||i.home_page||''].filter(Boolean).join(' — ')}])}
catch(e){
const w=window._xCadangan&&window._xCadangan.sDDG;
if(typeof w==='function'){const o=await w('site:pypi.org '+q);o.sumber='PyPI via DuckDuckGo (nama paket persis tidak ketemu)';return o}
throw new Error('PyPI: paket "'+n+'" tidak ditemukan (isi nama paket persis)')}};
const WBI={pdb:'NY.GDP.MKTP.CD',gdp:'NY.GDP.MKTP.CD','pdb per kapita':'NY.GDP.PCAP.CD','gdp per kapita':'NY.GDP.PCAP.CD',penduduk:'SP.POP.TOTL',populasi:'SP.POP.TOTL',inflasi:'FP.CPI.TOTL.ZG',pengangguran:'SL.UEM.TOTL.ZS',kemiskinan:'SI.POV.DDAY','harapan hidup':'SP.DYN.LE00.IN',pertumbuhan:'NY.GDP.MKTP.KD.ZG','pertumbuhan ekonomi':'NY.GDP.MKTP.KD.ZG',ekspor:'NE.EXP.GNFS.CD',impor:'NE.IMP.GNFS.CD',internet:'IT.NET.USER.ZS','pengguna internet':'IT.NET.USER.ZS',co2:'EN.GHG.CO2.PC.CE.AR5',emisi:'EN.GHG.CO2.PC.CE.AR5','angka melek huruf':'SE.ADT.LITR.ZS',literasi:'SE.ADT.LITR.ZS',listrik:'EG.ELC.ACCS.ZS','utang':'GC.DOD.TOTL.GD.ZS'};
let WC=null;
const dataNegara=()=>WC||(WC=first(['https://cdn.jsdelivr.net/npm/world-countries@5.1.0/dist/countries.json','https://unpkg.com/world-countries@5.1.0/dist/countries.json']
.map(u=>fetchT(u,15000).then(t=>{const d=JSON.parse(t);if(!Array.isArray(d)||!d.length)throw new Error('isi tidak valid');return d})))
.catch(e=>{WC=null;throw new Error('data negara gagal dimuat: '+(e&&e.message||e))}));
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const ALN={as:'US',amerika:'US','amerika serikat':'US',usa:'US',inggris:'GB',uk:'GB',belanda:'NL',korea:'KR','korea selatan':'KR',korsel:'KR','korea utara':'KP',korut:'KP',china:'CN',cina:'CN',tiongkok:'CN',uea:'AE','uni emirat arab':'AE','arab saudi':'SA',saudi:'SA',rusia:'RU',ceko:'CZ','timor leste':'TL',palestina:'PS',vatikan:'VA',burma:'MM',turki:'TR'};
const namaID=c=>{try{return new Intl.DisplayNames(['id'],{type:'region'}).of(c.cca2)||c.name.common}catch(e){return c.name.common}};
const cariNegara=async q=>{
const n=norm(q);if(!n)return [];const d=await dataNegara();
const kode=ALN[n]||(/^[a-z]{2,3}$/.test(n)?n.toUpperCase():'');
if(kode){const c=d.filter(x=>x.cca2===kode||x.cca3===kode);if(c.length)return c}
const utama=x=>[namaID(x),x.name.common,x.name.official].map(norm);
let c=d.filter(x=>utama(x).includes(n));
if(!c.length)c=d.filter(x=>(x.altSpellings||[]).some(s=>norm(s)===n));
if(!c.length&&n.length>=4)c=d.filter(x=>utama(x).some(s=>s.includes(n))).sort((x,y)=>(y.unMember?1:0)-(x.unMember?1:0));
return c};
const iso=async n=>{n=String(n||'ID').trim();const a=ALN[norm(n)];if(a)return a;if(/^[A-Za-z]{2,3}$/.test(n))return n.toUpperCase();
const c=await cariNegara(n);if(c[0])return c[0].cca2;throw new Error('negara "'+n+'" tidak dikenal')};
const worldbank=async(q,a)=>{
const key=q.toLowerCase().trim();let ind=/^[A-Za-z]{2}\.[A-Za-z0-9.]+$/.test(q.trim())?q.trim().toUpperCase():WBI[key];
if(!ind){const k=Object.keys(WBI).sort((x,y)=>y.length-x.length).find(k=>key.includes(k));ind=k&&WBI[k]}
if(!ind){const s=await getJ('https://api.worldbank.org/v2/indicator?format=json&per_page=5&source=2&qterm='+enc(q)).catch(()=>null);
const arr=s&&s[1]||[];if(!arr.length)throw new Error('World Bank: indikator "'+q+'" tidak dikenal. Contoh: pdb, penduduk, inflasi, pengangguran, kemiskinan, harapan hidup, atau kode seperti NY.GDP.MKTP.CD');
return pack(q,'World Bank (daftar indikator)',arr.map(x=>({title:x.name+' ['+x.id+']',url:'https://data.worldbank.org/indicator/'+x.id,text:x.sourceNote||''})),'Panggil lagi dengan kode indikator di atas sebagai "q".')}
const c=await iso(a&&(a.negara||a.country)||'ID');
const j=await getJ('https://api.worldbank.org/v2/country/'+c+'/indicator/'+ind+'?format=json&per_page=12&mrv=12');
const rows=((j&&j[1])||[]).filter(r=>r.value!=null);if(!rows.length)none('World Bank');
const nm=rows[0].indicator&&rows[0].indicator.value,cn=rows[0].country&&rows[0].country.value;
return pack(q,'World Bank',[{title:nm+' — '+cn,url:'https://data.worldbank.org/indicator/'+ind+'?locations='+c,meta:ind,text:rows.map(r=>r.date+': '+num(Math.round(r.value*100)/100)).join('; ')}],'Nilai terbaru per tahun (terbaru di depan).')};
const negara=async q=>{
const cs=(await cariNegara(q)).slice(0,4);if(!cs.length)none('Info negara');
const pop=await Promise.all(cs.map(async x=>{try{const j=await getJ('https://api.worldbank.org/v2/country/'+x.cca2+'/indicator/SP.POP.TOTL?format=json&per_page=5&mrv=5');
const r=((j&&j[1])||[]).find(r=>r.value!=null);return r?'Penduduk: '+num(r.value)+' ('+r.date+', World Bank)':''}catch(e){return ''}}));
const it=cs.map((x,i)=>({title:namaID(x)+' — '+x.name.official,url:'https://data.worldbank.org/country/'+x.cca2,
meta:[x.region,x.subregion].filter(Boolean).join(', '),
text:['Ibu kota: '+(x.capital||[]).join(', '),pop[i],'Luas: '+num(x.area)+' km²','Bahasa: '+Object.values(x.languages||{}).join(', '),'Mata uang: '+Object.values(x.currencies||{}).map(c=>c.name+(c.symbol?' ('+c.symbol+')':'')).join(', ')].filter(Boolean).join('. ')}));
return pack(q,'world-countries + World Bank',it,'Profil negara dari dataset statis (bukan data realtime).')};
const POI={apotek:['amenity','pharmacy'],apotik:['amenity','pharmacy'],restoran:['amenity','restaurant'],'rumah makan':['amenity','restaurant'],makan:['amenity','restaurant'],kafe:['amenity','cafe'],cafe:['amenity','cafe'],kopi:['amenity','cafe'],'rumah sakit':['amenity','hospital'],rs:['amenity','hospital'],klinik:['amenity','clinic'],dokter:['amenity','doctors'],atm:['amenity','atm'],bank:['amenity','bank'],spbu:['amenity','fuel'],'pom bensin':['amenity','fuel'],bensin:['amenity','fuel'],masjid:['amenity','place_of_worship'],gereja:['amenity','place_of_worship'],sekolah:['amenity','school'],kampus:['amenity','university'],universitas:['amenity','university'],perpustakaan:['amenity','library'],'kantor polisi':['amenity','police'],polisi:['amenity','police'],parkir:['amenity','parking'],toilet:['amenity','toilets'],hotel:['tourism','hotel'],museum:['tourism','museum'],minimarket:['shop','convenience'],supermarket:['shop','supermarket'],pasar:['amenity','marketplace'],stasiun:['railway','station'],halte:['highway','bus_stop'],taman:['leisure','park'],bandara:['aeroway','aerodrome']};
const jarak=(a,b,c,d)=>{const r=Math.PI/180,x=(c-a)*r,y=(d-b)*r,h=Math.sin(x/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin(y/2)**2;return 12742000*Math.asin(Math.sqrt(h))};
const tempat=async(q,a)=>{
const lok=String(a&&(a.lokasi||a.kota||a.di)||'').trim();let lat=a&&+a.lat,lon=a&&+a.lon;
if(!(isFinite(lat)&&isFinite(lon)&&a&&a.lat!=null&&a.lon!=null)){
if(!lok)throw new Error('Isi "lokasi" (nama kota/daerah), contoh {"jenis":"tempat","q":"apotek","lokasi":"Bandung"}');
const g=await getJ('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+enc(lok));
if(!g[0])throw new Error('lokasi "'+lok+'" tidak ditemukan');lat=+g[0].lat;lon=+g[0].lon}
const rad=Math.min(10000,Math.max(300,+(a&&a.radius)||3000)),k=q.toLowerCase().trim();
const key=POI[k]?k:Object.keys(POI).sort((x,y)=>y.length-x.length).find(z=>new RegExp('\\b'+z.replace(/ /g,'\\s+')+'\\b').test(k));
let flt;
if(key){const [t,v]=POI[key];flt='["'+t+'"="'+v+'"]'+(key==='masjid'?'["religion"="muslim"]':key==='gereja'?'["religion"="christian"]':'')}
else flt='["name"~"'+q.replace(/[\\"^$.|?*+()[\]{}]/g,' ').trim()+'",i]';
const qq='[out:json][timeout:20];nwr'+flt+'(around:'+rad+','+lat+','+lon+');out center 40;';
let j=null,er=null;
for(const ep of ['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']){
try{j=await getJ(ep+'?data='+enc(qq),20000);break}catch(e){er=e}}
if(!j)throw er||new Error('Overpass gagal');
const it=(j.elements||[]).map(e=>{const t=e.tags||{},la=e.lat!=null?e.lat:e.center&&e.center.lat,lo=e.lon!=null?e.lon:e.center&&e.center.lon;
return {title:t.name||t['name:id']||t.brand||t.operator||'(tanpa nama)',d:la!=null?jarak(lat,lon,la,lo):1e9,url:'https://www.openstreetmap.org/'+e.type+'/'+e.id,
text:[[t['addr:street'],t['addr:housenumber']].filter(Boolean).join(' '),t['addr:city'],t.opening_hours?'jam buka: '+t.opening_hours:'',t.phone||t['contact:phone']?'telp: '+(t.phone||t['contact:phone']):''].filter(Boolean).join(', ')}})
.filter(x=>x.title!=='(tanpa nama)'||!key).sort((x,y)=>x.d-y.d).slice(0,8).map(x=>({title:x.title,url:x.url,meta:x.d<1e9?(x.d<1000?Math.round(x.d)+' m':(x.d/1000).toFixed(1)+' km')+' dari titik pusat':'',text:x.text}));
if(!it.length)throw new Error('Overpass: tidak ada "'+q+'" dalam radius '+rad+' m dari '+(lok||lat+','+lon));
return pack(q,'OpenStreetMap (Overpass)',it,'Data sukarelawan OSM; bisa belum lengkap. Cek ulang jam buka sebelum berangkat.')};
const wikivoyage=async q=>{
const out=[];
for(const l of ['id','en']){try{
const j=await getJ('https://'+l+'.wikivoyage.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=extracts&exintro=1&explaintext=1&exlimit=3&exchars=700&generator=search&gsrlimit=3&gsrsearch='+enc(q));
Object.values((j.query&&j.query.pages)||{}).sort((x,y)=>(x.index||0)-(y.index||0)).forEach(p=>{if(p.title&&p.extract&&!out.some(o=>o.title===p.title))out.push({title:p.title+' ['+l+']',url:'https://'+l+'.wikivoyage.org/wiki/'+enc(p.title.replace(/ /g,'_')),text:p.extract})})}catch(e){}
if(out.length>=2)break}
if(!out.length)none('Wikivoyage');return pack(q,'Wikivoyage',out.slice(0,4))};
const gutenberg=async q=>{
const j=await getJ('https://gutendex.com/books/?search='+enc(q));
const it=(j.results||[]).slice(0,6).map(b=>({title:b.title,url:'https://www.gutenberg.org/ebooks/'+b.id,meta:[(b.authors||[]).slice(0,2).map(a=>a.name).join(', '),(b.languages||[]).join('/'),b.download_count!=null?num(b.download_count)+' unduhan':''].filter(Boolean).join(' · '),text:(b.subjects||[]).slice(0,4).join('; ')}));
if(!it.length)none('Project Gutenberg');return pack(q,'Project Gutenberg',it,'Buku domain publik, gratis dibaca/unduh di tautan.')};
const arsip=async(q,a)=>{
const mt=String(a&&a.tipe||'').toLowerCase(),mp={buku:'texts',teks:'texts',audio:'audio',video:'movies',film:'movies',gambar:'image',web:'web',perangkat:'software'};
const qq=(mp[mt]?'('+q+') AND mediatype:'+mp[mt]:q);
const j=await getJ('https://archive.org/advancedsearch.php?output=json&rows=6&sort[]='+enc('downloads desc')+'&fl[]=identifier&fl[]=title&fl[]=creator&fl[]=year&fl[]=mediatype&fl[]=description&q='+enc(qq));
const it=((j.response&&j.response.docs)||[]).filter(x=>x.title).map(x=>({title:x.title,url:'https://archive.org/details/'+x.identifier,meta:[Array.isArray(x.creator)?x.creator[0]:x.creator,x.year,x.mediatype].filter(Boolean).join(' · '),text:dec(Array.isArray(x.description)?x.description[0]:x.description||'')}));
if(!it.length)none('Internet Archive');return pack(q,'Internet Archive',it)};
const GN=(q,dom)=>'https://news.google.com/rss/search?hl=id&gl=ID&ceid=ID:id&q='+enc((q?q+' ':'')+'site:'+dom+' when:14d');
const FEED={
antara:{n:'Antara',d:'antaranews.com',f:{terkini:'https://www.antaranews.com/rss/terkini.xml',nasional:'https://www.antaranews.com/rss/nasional.xml',politik:'https://www.antaranews.com/rss/politik.xml',ekonomi:'https://www.antaranews.com/rss/ekonomi.xml',metro:'https://www.antaranews.com/rss/metro.xml',dunia:'https://www.antaranews.com/rss/dunia.xml',olahraga:'https://www.antaranews.com/rss/olahraga.xml',teknologi:'https://www.antaranews.com/rss/tekno.xml',hiburan:'https://www.antaranews.com/rss/hiburan.xml'}},
detik:{n:'Detik',d:'detik.com',f:{terkini:'https://rss.detik.com/index.php/detikcom',nasional:'https://news.detik.com/berita/rss',ekonomi:'https://finance.detik.com/rss',teknologi:'https://inet.detik.com/rss',olahraga:'https://sport.detik.com/rss',otomotif:'https://oto.detik.com/rss',hiburan:'https://hot.detik.com/rss',kesehatan:'https://health.detik.com/rss'}},
tempo:{n:'Tempo',d:'tempo.co',f:{terkini:'https://rss.tempo.co/',nasional:'https://rss.tempo.co/nasional',ekonomi:'https://rss.tempo.co/bisnis',dunia:'https://rss.tempo.co/dunia',teknologi:'https://rss.tempo.co/tekno',olahraga:'https://rss.tempo.co/olahraga'}},
kompas:{n:'Kompas',d:'kompas.com',f:{}}};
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
const beritaSemua=async q=>{
const rs=await Promise.all(['antara','detik','tempo','kompas'].map(k=>beritaId(k,q).then(o=>({k,o}),()=>null)));
const ok=rs.filter(Boolean);if(!ok.length)throw new Error('Berita Indonesia: semua sumber gagal/kosong');
const parts=ok.map(r=>'['+FEED[r.k].n+']\n'+r.o.hasil.split('\n\n').slice(0,3).join('\n\n'));
const o={q,sumber:'Antara, Detik, Tempo, Kompas',hasil:parts.join('\n\n').slice(0,3800)};
try{Object.defineProperty(o,'_src',{value:ok.reduce((s,r)=>s.concat(r.o._src||[]),[])})}catch(e){}
return o};
const datagovApi=async q=>{
const j=await getJ('https://data.go.id/api/3/action/package_search?rows=6&q='+enc(q));
const it=((j.result&&j.result.results)||[]).filter(x=>x.title).map(x=>({title:x.title,url:'https://data.go.id/dataset/'+(x.name||x.id),
meta:[x.organization&&x.organization.title,x.metadata_modified?tgl(x.metadata_modified):'',(x.resources||[]).map(r=>r.format).filter(Boolean).slice(0,3).join('/')].filter(Boolean).join(' · '),text:dec(x.notes||'')}));
if(!it.length)none('data.go.id');return pack(q,'data.go.id (Satu Data Indonesia)',it)};
const datagov=async q=>{try{return await datagovApi(q)}catch(e){return situsDDG(q,'data.go.id','data.go.id')}};
const situsDDG=async(q,dom,nama)=>{
const w=window._xCadangan&&window._xCadangan.sDDG;
if(typeof w!=='function')throw new Error(nama+': pencarian web cadangan belum aktif');
const o=await w('site:'+dom+' '+q);o.sumber=nama+' via DuckDuckGo (site:'+dom+')';return o};
const bps=async(q)=>{
let key='';try{key=localStorage.getItem('xbot_bps_key')||''}catch(e){}
let gagal=false;
if(key){try{const j=JSON.parse(await fetchT('https://webapi.bps.go.id/v1/api/list/model/statictable/lang/ind/domain/0000/keyword/'+enc(q)+'/key/'+enc(key),10000));
const rows=(j.data&&j.data[1])||[];
if(rows.length)return pack(q,'BPS (WebAPI)',rows.slice(0,6).map(r=>({title:r.title,url:r.excel||r.table_id&&'https://www.bps.go.id/id/statistics-table/2/'+r.table_id||'',meta:r.updt_date||'',text:r.subj||''})))}catch(e){gagal=true}}
const o=await situsDDG(q,'bps.go.id','BPS');
if(gagal)o.catatan='WebAPI BPS tidak bisa diakses langsung; ini hasil pencarian web.';
return o};
const jdih=async q=>situsDDG(q,'jdih.go.id','JDIH')
.catch(()=>situsDDG(q+' peraturan','peraturan.go.id','Peraturan.go.id'));
const J2={
pubmed,
github,stackoverflow:stackex,npm,pypi,
negara,wikivoyage,
arsip,
antara:(q,a)=>beritaId('antara',q,a),beritaid:beritaSemua};
const AL2={'semantic scholar':'semscholar',semanticscholar:'semscholar',s2:'semscholar',europe_pmc:'europepmc',epmc:'europepmc',medis:'pubmed',kedokteran:'pubmed',
stackexchange:'stackoverflow',so:'stackoverflow',tanyajawab:'stackoverflow',npmjs:'npm',paket_python:'pypi',python:'pypi',
wb:'worldbank',bankdunia:'worldbank','bank dunia':'worldbank',countries:'negara',restcountries:'negara',country:'negara',
overpass:'tempat',osm:'tempat',openstreetmap:'tempat',poi:'tempat',peta:'tempat',travel:'wikivoyage',wisata:'wikivoyage',
bukuklasik:'gutenberg',klasik:'gutenberg',archive:'arsip',internetarchive:'arsip',archive_org:'arsip',
beritaindonesia:'beritaid',berita_id:'beritaid',media:'beritaid',antaranews:'antara',detikcom:'detik',tempo_co:'tempo',
dataindonesia:'datagov',data_go_id:'datagov',opendata:'datagov',statistik:'bps',peraturan:'jdih',hukum:'jdih',uu:'jdih'};
const _ilmu=XT.ilmu;
XT.ilmu=async function(a){
a=a||{};
if(off())return _ilmu.apply(this,arguments);
let j=String(a.jenis||'').toLowerCase().trim();j=AL2[j]||j;
const f=J2[j];
if(!f)return _ilmu.apply(this,arguments);
const q=String(a.q||'').trim();
if(!q&&j!=='beritaid'&&!FEED[j])throw new Error('Isi "q"');
return await f(q,a)};
const KW2=/arxiv|pubmed|europe ?pmc|semantic scholar|preprint|\bmedis\b|kedokteran|github|repositori|repo\b|stack ?overflow|stack ?exchange|\bnpm\b|pypi|paket python|library javascript|world ?bank|bank dunia|rest ?countries|data negara|ibu kota|mata uang|\bpdb\b|\bgdp\b|inflasi|pengangguran|harapan hidup|overpass|openstreetmap|terdekat|dekat sini|apotek|spbu|wikivoyage|wisata|tempat wisata|gutenberg|buku klasik|domain publik|internet archive|arsip internet|antara ?news|kantor berita antara|kompas|detik ?com|detik\.com|tempo\.co|koran tempo|berita indonesia|berita nasional|data\.go\.id|satu data|\bbps\b|statistik|jdih|peraturan|undang-undang|perpres|\bpermen\b|\buu\b/i;
const SYS2='\n\n[Alat pengetahuan terbuka: sumber tambahan] Bila relevan, panggil alat dengan satu baris <tool>{"name":"ilmu","args":{"jenis":"...","q":"kata kunci"}}</tool> tanpa teks lain. Jenis tambahan:\n- Ilmiah: pubmed (biomedis)\n- Teknologi: github {"q":"","tipe":"repo|isu"}, stackoverflow {"q":"","situs":"stackoverflow|superuser|askubuntu|..."}, npm (paket JavaScript), pypi (nama paket Python persis)\n- Data umum: negara (info negara), wikivoyage (panduan wisata)\n- Buku: arsip {"q":"","tipe":"buku|audio|video|gambar"} (Internet Archive)\n- Indonesia: antara {"q":"","kategori":"terkini|nasional|ekonomi|teknologi|olahraga"}, beritaid (Antara)\nHanya sebutkan fakta yang ada di hasil alat dan sertakan sumbernya. Data OpenStreetMap dan hasil situs bisa belum lengkap atau tidak terbaru; katakan bila ragu.';
const pg2=window.galeriSysFor;
window.galeriSysFor=function(b){let s='';try{s=pg2?pg2.call(this,b)||'':''}catch(e){}
try{if(off())return s;const ms=Array.isArray(b&&b.messages)?b.messages:[];let u='';
for(let i=ms.length-1;i>=0;i--)if(ms[i]&&ms[i].role==='user'){const c=ms[i].content;u=typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):'';break}
if(KW2.test(u))s+=SYS2}catch(e){}
return s};
window._xSumber={v:1,jenis:Object.keys(J2)};
}catch(e){try{console.warn('Sumber gratis lanjutan tidak aktif:',e)}catch(_){}}
})();