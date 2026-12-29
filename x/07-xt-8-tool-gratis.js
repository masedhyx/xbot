(()=>{
const XT={};
const jf=(u,o)=>fetch(u,o).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()});
const jina=u=>fetch('https://r.jina.ai/'+u,{headers:{'X-Return-Format':'markdown'}}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.text()});
XT.weather=async({kota='Jakarta'})=>{
const g=await jf(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(kota)}&count=1&language=id&format=json`);
if(!g.results?.length) throw new Error(`Kota "${kota}" tidak ditemukan`);
const c=g.results[0];
const w=await jf(`https://api.open-meteo.com/v1/forecast?latitude=${c.latitude}&longitude=${c.longitude}&current=temperature_2m,relative_humidity_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=3`);
const codes={0:'Cerah',1:'Cerah sebagian',2:'Berawan',3:'Mendung',45:'Berkabut',51:'Gerimis',61:'Hujan ringan',63:'Hujan sedang',65:'Hujan lebat',80:'Hujan lokal',95:'Badai petir'};
return {kota:`${c.name}, ${c.admin1||c.country||''}`.trim(),
sekarang:`${w.current.temperature_2m}°C, ${codes[w.current.weather_code]||'kode '+w.current.weather_code}, kelembapan ${w.current.relative_humidity_2m}%`,
ramalan:w.daily.time.map((t,i)=>({tanggal:t,kondisi:codes[w.daily.weather_code[i]]||'-',min:w.daily.temperature_2m_min[i],max:w.daily.temperature_2m_max[i],hujan:w.daily.precipitation_probability_max[i]}))};
};
XT.rate=async({dari='USD',ke='IDR',jumlah=1})=>{
dari=String(dari).toUpperCase(); ke=String(ke).toUpperCase();
const r=await jf(`https://api.frankfurter.app/latest?amount=${jumlah}&from=${dari}&to=${ke}`);
if(!r.rates?.[ke]) throw new Error(`Kurs ${dari}→${ke} tidak tersedia`);
return {dari,ke,jumlah,hasil:r.rates[ke],tanggal:r.date,kurs1:`1 ${dari} = ${(r.rates[ke]/jumlah).toFixed(4)} ${ke}`};
};
XT.wiki=async({q,lang='id'})=>{
if(!q) throw new Error('Kata kunci kosong');
const base=lang==='en'?'en.wikipedia.org':'id.wikipedia.org';
const s=await jf(`https://${base}/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&format=json&origin=*&srlimit=1`);
if(!s.query?.search?.length) throw new Error(`Tidak ada artikel untuk "${q}"`);
const t=s.query.search[0].title;
const p=await jf(`https://${base}/w/api.php?action=query&prop=extracts&explaintext=1&exintro=1&titles=${encodeURIComponent(t)}&format=json&origin=*`);
const pg=Object.values(p.query.pages)[0];
return {judul:t,ringkas:(pg.extract||'').slice(0,600),url:`https://${lang}.wikipedia.org/wiki/${encodeURIComponent(t.replace(/ /g,'_'))}`};
};
XT.calc=async({expr})=>{
const clean=String(expr||'').replace(/[^0-9+\-*/().^ ]/g,'').replace(/\^/g,'**');
if(/[a-zA-Z]/.test(String(expr||''))) throw new Error('Ekspresi hanya boleh angka dan + - * / ^ ( )');
if(!clean) throw new Error('Ekspresi kosong');
const v=new Function(`'use strict';return (${clean})`)();
if(typeof v!=='number'||!isFinite(v)) throw new Error('Hasil bukan angka');
return {ekspresi:expr,hasil:v,dibulatkan:Math.round(v*1e6)/1e6};
};
XT.time=async({zona='jakarta'})=>{
const zones={jakarta:'Asia/Jakarta',wib:'Asia/Jakarta',bandung:'Asia/Jakarta',bali:'Asia/Makassar',makassar:'Asia/Makassar',jayapura:'Asia/Jayapura',singapore:'Asia/Singapore',tokyo:'Asia/Tokyo',seoul:'Asia/Seoul',beijing:'Asia/Shanghai',bangkok:'Asia/Bangkok',delhi:'Asia/Kolkata',dubai:'Asia/Dubai',london:'Europe/London',paris:'Europe/Paris',berlin:'Europe/Berlin',moscow:'Europe/Moscow','new york':'America/New_York','los angeles':'America/Los_Angeles',chicago:'America/Chicago',toronto:'America/Toronto',sydney:'Australia/Sydney',melbourne:'Australia/Melbourne',auckland:'Pacific/Auckland'};
const key=String(zona||'jakarta').toLowerCase().trim();
const tz=zones[key]||(key.includes('/')?zona:null);
if(!tz) throw new Error(`Zona "${zona}" tidak dikenal`);
return {zona,waktu:new Intl.DateTimeFormat('id-ID',{timeZone:tz,dateStyle:'full',timeStyle:'long'}).format(new Date())};
};
XT.news=async({topik='teknologi'})=>{
const r=await XT.search({q:`berita ${topik} terbaru hari ini Indonesia`});
return {topik,hasil:r.hasil};
};
XT.read=async({url})=>{
if(!url) throw new Error('URL kosong');
if(!/^https?:\/\//i.test(url)) url='https://'+url;
const t=await jina(url);
if(!t||t.length<60) throw new Error('Halaman kosong');
return {url,teks:t.replace(/!\[[^\]]*\]\([^)]+\)/g,'').replace(/\n{3,}/g,'\n\n').slice(0,4000)};
};
XT.search=async({q})=>{
if(!q) throw new Error('Query kosong');
const __ac=new AbortController(),__to=setTimeout(()=>__ac.abort(),25000);
const r=await origFetch(SERVER_URL.replace(/\/$/,'')+'/chat',{method:'POST',signal:__ac.signal,headers:{'Content-Type':'application/json'},
body:JSON.stringify({messages:[{role:'user',content:q}],image:null,image_gen:false,
system:'Cari informasi terbaru di web untuk pertanyaan ini lalu jawab ringkas dalam bahasa Indonesia.',
now:new Date().toISOString(),tz:Intl.DateTimeFormat().resolvedOptions().timeZone,
model:DEF_MODEL,imgModel:DEF_IMG,mode:'on',keys:(typeof cfg!=='undefined'&&cfg&&cfg.keys)||{}})});
if(!r.ok) throw new Error('Pencarian gagal: HTTP '+r.status);
let fin;try{fin=await readFinal(r)}finally{clearTimeout(__to)}
if(!fin||fin.error||!fin.text) throw new Error(fin?.error||'Tidak ada hasil');
const o={q,hasil:fin.text.slice(0,3000)};try{Object.defineProperty(o,'_src',{value:(Array.isArray(fin.sources)?fin.sources:[]).map(x=>x&&x.url).filter(u=>typeof u==='string')})}catch(e){}return o;
};
{const _s=XT.search;
XT.search=async a=>{let err=null;
try{const r=await _s(a);if(r&&r.hasil)return r}catch(e){err=e}
const pk=((typeof cfg!=='undefined'&&cfg&&cfg.media)||{}).parallel;
if(!pk||!a||!a.q){if(err)throw err;return {q:a&&a.q,hasil:''}}
const c=new AbortController(),to=setTimeout(()=>c.abort(),20000);
try{
const r=await origFetch('https://api.parallel.ai/v1/search',{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json','x-api-key':pk},
body:JSON.stringify({objective:String(a.q).slice(0,500),search_queries:[String(a.q).slice(0,100)],mode:'basic',advanced_settings:{max_results:6,excerpt_settings:{max_chars_per_result:700}}})});
if(!r.ok)throw new Error('Parallel HTTP '+r.status);
const j=await r.json(),L=(j.results||[]).filter(x=>x&&x.url);
if(!L.length)throw new Error('Parallel: tidak ada hasil');
return {q:a.q,sumber:'Parallel',hasil:L.map((x,i)=>(i+1)+'. '+(x.title||x.url)+(x.publish_date?' ('+x.publish_date+')':'')+'\n'+x.url+'\n'+((x.excerpts||[]).join(' ').replace(/\s+/g,' ').slice(0,700))).join('\n\n').slice(0,3000)}
}catch(e){throw new Error((err?err.message+'; ':'')+((e&&e.message)||'Parallel gagal'))}
finally{clearTimeout(to)}}}
{const _p=XT.search;
XT.search=async a=>{let err=null,res=null;
try{res=await _p(a);if(res&&res.hasil)return res}catch(e){err=e}
const sk=((typeof cfg!=='undefined'&&cfg&&cfg.media)||{}).serper;
if(!sk||!a||!a.q){if(err)throw err;return res}
const c=new AbortController(),to=setTimeout(()=>c.abort(),15000);
try{
const r=await origFetch('https://google.serper.dev/search',{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json','X-API-KEY':sk},
body:JSON.stringify({q:String(a.q).slice(0,300),gl:'id',hl:'id',num:6})});
if(!r.ok)throw new Error('Serper HTTP '+r.status);
const j=await r.json(),L=(j.organic||[]).filter(x=>x&&x.link),P=[];
const ab=j.answerBox;if(ab){const t=ab.answer||ab.snippet||ab.title;if(t)P.push('Jawaban cepat: '+String(t).replace(/\s+/g,' ').slice(0,500))}
const kg=j.knowledgeGraph;if(kg&&kg.description)P.push((kg.title?kg.title+': ':'')+String(kg.description).slice(0,400));
if(!L.length&&!P.length)throw new Error('Serper: tidak ada hasil');
L.forEach((x,i)=>P.push((i+1)+'. '+(x.title||x.link)+(x.date?' ('+x.date+')':'')+'\n'+x.link+'\n'+String(x.snippet||'').replace(/\s+/g,' ').slice(0,500)));
return {q:a.q,sumber:'Serper',hasil:P.join('\n\n').slice(0,3000)}
}catch(e){throw new Error((err?err.message+'; ':'')+((e&&e.message)||'Serper gagal'))}
finally{clearTimeout(to)}}}
XT.run=async(name,args)=>{const f=XT[name];if(!f)throw new Error('Alat "'+name+'" tidak dikenal');return f(args||{})};
{const SKIP=/(youtube\.com|youtu\.be|facebook\.com|instagram\.com|tiktok\.com|twitter\.com|\/\/x\.com|google\.[a-z.]+\/(search|url)|\.(jpe?g|png|gif|webp|svg|mp4|mp3|webm|zip)(\?|$))/i;
const on=()=>{try{return localStorage.getItem('xbot_deep')!=='0'}catch(e){return true}};
const wait=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(new Error('timeout')),ms))]);
const deepen=async res=>{try{
if(window.__x9Engine&&window.__x9Engine.on())return res;
if(!on()||!res||typeof res.hasil!=='string'||!res.hasil)return res;
const seen=new Set(),urls=[],add=u=>{u=String(u||'').replace(/[)\].,;]+$/,'');if(!/^https?:\/\//i.test(u)||SKIP.test(u)||seen.has(u))return;seen.add(u);urls.push(u)};
(res._src||[]).forEach(add);(res.hasil.match(/https?:\/\/[^\s)\]>"'<]+/g)||[]).forEach(add);
const HM2=window.__hemat&&window.__hemat(),pick=urls.slice(0,HM2?2:3);if(!pick.length)return res;
const outs=await Promise.all(pick.map(u=>wait(XT.read({url:u}),5000).then(x=>({u,t:String((x&&x.teks)||'').replace(/\s+/g,' ').trim().slice(0,HM2?800:1400)})).catch(()=>null)));
const ok=outs.filter(o=>o&&o.t.length>200);if(!ok.length)return res;
return {...res,sumber_dibaca:ok.length,hasil:res.hasil+'\n\n[ISI HALAMAN SUMBER, dibaca otomatis untuk memperdalam jawaban]\n'+ok.map((o,i)=>(i+1)+'. '+o.u+'\n'+o.t).join('\n\n')};
}catch(e){return res}};
const _r=XT.run;XT.run=async(n,a)=>{const res=await _r(n,a);return n==='search'?await deepen(res):res}}
const CHAT=SERVER_URL.replace(/\/$/,'')+'/chat';
const TOOL_SYS=`

[ALAT TERSEDIA]
- weather {"kota":"Jakarta"} : cuaca sekarang dan ramalan 3 hari
- rate {"dari":"USD","ke":"IDR","jumlah":100} : kurs mata uang
- dokumen {"nama":"laporan.docx","isi":[{"tipe":"judul","teks":"Judul","warna":"biru"},{"tipe":"paragraf","teks":"Isi paragraf","tebal":true},{"tipe":"poin","teks":"Poin"},{"tipe":"tabel","baris":[["Nama","Nilai"],["Kopi","10"]]},{"tipe":"foto","foto":"nama gambar di chat atau URL https","lebar":10}]} : buat dokumen Word (.docx), Word lama (.doc), atau PDF. Format ditentukan dari akhiran nama. Warna teks: merah, biru, hijau, kuning, ungu, oranye, pink, coklat, abu, hitam, atau kode hex. Foto dari chat atau URL https.
- dokumen_edit {"nama":"surat.docx","operasi":[{"aksi":"warnai","cari":"teks penanda","warna":"merah"},{"aksi":"tebal","cari":"teks penanda"},{"aksi":"ganti","cari":"lama","ganti":"baru"},{"aksi":"tambah","setelah":"teks penanda (kosong = akhir)","isi":[]}]} : edit Word (.docx) yang dikirim pengguna atau yang kamu buat sebelumnya. Hasilnya berkas baru berakhiran -edit.docx.
- wiki {"q":"kata kunci","lang":"id"} : ringkasan Wikipedia (lang: id atau en)
- calc {"expr":"15*100000+25000"} : hitung ekspresi matematika
- time {"zona":"tokyo"} : waktu sekarang di kota/zona
- news {"topik":"teknologi"} : berita terbaru (teknologi, umum, bisnis, olahraga)
- read {"url":"https://..."} : isi halaman web
- search {"q":"pertanyaan"} : cari informasi terbaru di web
Untuk menampilkan foto atau video dari link yang kamu temukan di pencarian, tulis di baris terpisah [foto: https://...] atau [video: https://...]. Hanya pakai URL https langsung ke file gambar atau video yang benar-benar ada di hasil pencarian. Jangan membuat URL sendiri dan jangan pakai link YouTube atau halaman web biasa.
Jika butuh data terkini atau hitungan, balas HANYA satu baris berbentuk:
<tool>{"name":"nama_alat","args":{...}}</tool>
Tanpa teks lain di baris itu. Setelah hasil alat diberikan, jawab pengguna dengan bahasa biasa. Jangan panggil alat jika tidak perlu.`;
const TOOL_SYS2=`

[ALAT TAMBAHAN]
- code {"lang":"js","code":"console.log(2**10)"} : jalankan kode JavaScript di browser (tanpa internet, maksimal 6 detik). Tampilkan hasil dengan console.log atau return. Pakai untuk hitungan rumit, olah data, atau menguji logika; untuk hitungan sederhana pakai calc.
- file {"nama":"catatan.md","isi":"..."} : buat berkas yang muncul sebagai tombol Unduh/Bagikan di chat (txt, md, csv, tsv, json, html, css, js, py, xml, svg, sql, sh, yaml, atau xlsx dari isi CSV). Setelah dibuat, jangan menempelkan ulang seluruh isinya; cukup jelaskan singkat.
- remind {"pesan":"minum obat","menit":30} atau {"pesan":"rapat","waktu":"2026-11-12T09:00"} : buat pengingat (waktu = waktu lokal pengguna). Pengingat hanya berbunyi selama aplikasi terbuka atau masih hidup di latar belakang; sampaikan hal ini dengan jujur kepada pengguna.
- reminders {} : daftar pengingat aktif
- unremind {"id":"..."} atau {"semua":true} : hapus pengingat
Untuk code dan file, tulis JSON valid dalam satu baris; baris baru di dalam teks ditulis sebagai \\n dan tanda kutip ganda sebagai \\".`;
const readFinal=async r=>{
const t=await r.text();let fin=null;
for(const l of t.split('\n')){if(!l.trim())continue;let j;try{j=JSON.parse(l)}catch{continue}if(!j.s)fin=j}
return fin;
};
const TOOL_PATTERNS=[/<tool>\s*([\s\S]*?)\s*<\/tool>/,/```(?:tool|json)?\s*(\{[\s\S]*?"name"[\s\S]*?\})\s*```/,/(\{\s*"name"\s*:\s*"[^"]+"[\s\S]*?\})\s*$/];
const jfix=s=>{let o='',q=0,e=0;for(const c of s){if(q){if(e){e=0;o+=c}else if(c==='\\'){e=1;o+=c}else if(c==='"'){q=0;o+=c}else if(c==='\n')o+='\\n';else if(c==='\r')o+='\\r';else if(c==='\t')o+='\\t';else o+=c}else{if(c==='"')q=1;o+=c}}return o};
const jp=s=>{try{return JSON.parse(s)}catch(e){try{return JSON.parse(jfix(s))}catch(e2){return null}}};
const parseTool=t=>{for(const re of TOOL_PATTERNS){const m=re.exec(t||'');if(!m)continue;const c=jp(m[1]);if(c&&c.name)return {call:c,raw:m[0]}}return null};
const stripTool=t=>{let s=String(t||'').replace(/<tool>[\s\S]*?<\/tool>/g,'');for(const re of TOOL_PATTERNS.slice(1)){const m=re.exec(s);if(m){const c=jp(m[1]);if(c&&c.name){s=s.replace(m[0],'');break}}}return s.trim()};
const origFetch=window.fetch.bind(window);
const FO_COOL=new Map(),FO_RE=/\b(401|402|403|408|429|500|502|503|504|529)\b|quota|kuota|rate.?limit|resource.?exhaust|too many|overload|unavailable|capacity|habis|sibuk|busy|exceed|api.?key|unauthori[sz]ed|permission|billing|insufficient|credit/i,FO_AUTH=/\b(401|403)\b|api.?key|unauthori[sz]ed|permission/i;
const foH=s=>{s=String(s||'');let x=0;for(let i=0;i<s.length;i++)x=(x*31+s.charCodeAt(i))|0;return x};
const foCool=id=>(FO_COOL.get(id)||0)>Date.now();
const foLabel=m=>String(m).replace(/^[^:]*:/,'');
let foT=0,foLast='',foLastT=0;
const foToast=t=>{try{if(t===foLast&&Date.now()-foLastT<60000)return;foLast=t;foLastT=Date.now();let e=document.getElementById('xfo');if(!e){e=document.createElement('div');e.id='xfo';e.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 12px);transform:translateX(-50%);max-width:88vw;background:#1c1c1e;color:#fff;border:1px solid #2f3336;border-radius:14px;padding:9px 14px;font-size:13px;z-index:99;opacity:0;transition:opacity .25s;pointer-events:none;text-align:center';document.body.appendChild(e)}e.textContent=t;e.style.opacity='1';clearTimeout(foT);foT=setTimeout(()=>{e.style.opacity='0'},3500)}catch(e){}};
const foPlan=body=>{
const m=String(body.model||''),k0=body.keys||{},pv=m.split(':')[0];
const orig=[{model:body.model,keys:body.keys,id:m+'#all'+foH(k0[pv])}];
if(body.image_gen||m.indexOf(':')<0)return orig;
const out=orig.slice();
const ks=String(k0[pv]||'').split(',').map(s=>s.trim()).filter(Boolean);
if(ks.length>1)ks.slice(0,3).forEach(k=>out.push({model:body.model,keys:{...k0,[pv]:k},id:m+'#'+foH(k)}));
let L=[];try{L=(Array.isArray(MODELS)&&MODELS.length?MODELS:FALLBACK_MODELS).map(x=>x&&x.id)}catch(e){}
L=L.filter(x=>typeof x==='string'&&x.indexOf(':')>0&&x!==m);
if(body.image)L=L.filter(x=>x.startsWith('gemini:'));
const one={};for(const p in k0)one[p]=String(k0[p]||'').split(',')[0].trim();
L.filter(x=>x.startsWith(pv+':')).slice(0,2).forEach(x=>out.push({model:x,keys:k0,id:x+'#all'+foH(k0[pv])}));
L.filter(x=>!x.startsWith(pv+':')).slice(0,1).forEach(x=>out.push({model:x,keys:one,id:x+'#'+foH(one[x.split(':')[0]])}));
const live=out.filter(a=>!foCool(a.id));
return (live.length?live:orig).slice(0,2);
};
async function callChat(input,init,body){
const plan=foPlan(body);let n=0;
for(let i=0;i<plan.length;i++){
const a=plan[i],last=i===plan.length-1,same=a.model===body.model&&a.keys===body.keys,b2=same?body:{...body,model:a.model,keys:a.keys};
const r=await origFetch(input,{...init,body:JSON.stringify(b2)});
let fin=null,err=null;
if(!r.ok)err='HTTP '+r.status;else{fin=await readFinal(r);if(fin&&fin.error)err=String(fin.error)}
if(!err){
if(!same){body.model=a.model;body.keys=a.keys;foToast('Beralih otomatis ke '+foLabel(a.model)+' karena key/model sebelumnya bermasalah')}
return fin}
n++;
if(!FO_RE.test(err)){if(!r.ok)throw new Error(err);return fin}
FO_COOL.set(a.id,Date.now()+(FO_AUTH.test(err)?300000:90000));
if(last){const hint=n>1?' (sudah mencoba '+n+' key/model cadangan; cek titik status API key di Pengaturan)':'';if(!r.ok)throw new Error(err+hint);fin.error=err+hint;return fin}
}
}
const XSEGAR={
RE:/(terbaru|terkini|termutakhir|mutakhir|paling\s+baru|terupdate|up\s?to\s?date|\bupdate(an)?\b|\bberita\b|kabar\s+(terbaru|terkini)|hari\s+ini|saat\s+ini|baru\s+saja|barusan|kemarin|minggu\s+ini|bulan\s+ini|tahun\s+ini|trending|\bviral\b|\blatest\b|\bnewest\b|\bbreaking\b|\bnews\b|\bcurrent(ly)?\b|\btoday\b|this\s+(week|month|year)|\brilis\b|\bdirilis\b|\breleased?\b|klasemen|\bskor\b|hasil\s+pertandingan|harga\s+(saham|emas|bitcoin|btc|kripto|crypto|minyak|bbm|dolar|bensin)|(siapa|apa|berapa|bagaimana|gimana)[^.?!\n]{0,60}\bsekarang\b)/i,
lastUser(b){const ms=Array.isArray(b&&b.messages)?b.messages:[];for(let i=ms.length-1;i>=0;i--){const m=ms[i];if(m&&m.role==='user'){const c=m.content;return typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):''}}return''},
need(b){try{if(!b||b.image_gen||b.image)return false;const u=this.lastUser(b);if(!u||u.length>400)return false;if(u.indexOf('[HASIL ALAT')===0)return false;return ((window.__hemat&&window.__hemat())?XSEGAR.RE2:this.RE).test(u)}catch(e){return false}},
sys(){let tgl='',bt='';try{const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;tgl=new Intl.DateTimeFormat('id-ID',{dateStyle:'full',timeZone:tz}).format(new Date());bt=new Intl.DateTimeFormat('id-ID',{month:'long',year:'numeric',timeZone:tz}).format(new Date())}catch(e){tgl=new Date().toDateString();bt=String(new Date().getFullYear())}
return `\n\n[ATURAN INFO TERBARU]\nHari ini ${tgl}. Pengetahuan bawaanmu sudah usang untuk hal-hal terbaru.\n- Pengguna menanyakan hal terbaru: WAJIB pakai alat search dulu. Jangan menjawab dari ingatan.\n- Cari minimal 2 kali dengan kata kunci berbeda, dan sertakan bulan dan tahun sekarang di kata kunci (contoh: "iPhone terbaru ${bt}").\n- Buka halaman sumber terbaik dengan read, jangan hanya andalkan cuplikan. Utamakan situs resmi dan berita bertanggal paling baru. Untuk berita cukup satu pencarian (pakai news ATAU search, jangan keduanya); isi halaman sumber sudah dibaca otomatis.\n- Cek tanggal tiap sumber. Kalau sumber terbarunya sudah lama (lebih dari 1-2 bulan untuk topik yang cepat berubah), katakan terus terang.\n- Kalau hasil pencarian bertentangan dengan ingatanmu, percayai hasil pencarian.\n- Tulis tanggal sumber di jawaban. Kalau tidak yakin itu yang paling baru, bilang "ini yang terbaru yang saya temukan".\n- Daftar ditulis dengan poin "-" yang konsisten; jangan memakai tanda * untuk huruf miring.`}
};
XSEGAR.RE2=/(terbaru|terkini|mutakhir|paling\s+baru|up\s?to\s?date|\bberita\b|kabar\s+(terbaru|terkini)|trending|\bviral\b|\blatest\b|\bnewest\b|\bbreaking\b|\bnews\b|\brilis\b|\bdirilis\b|\breleased?\b|klasemen|\bskor\b|hasil\s+pertandingan|harga\s+(saham|emas|bitcoin|btc|kripto|crypto|minyak|bbm|dolar|bensin))/i;
window.fetch=async(input,init={})=>{
const url=typeof input==='string'?input:(input&&input.url)||'';
if(url!==CHAT||!init.body) return origFetch(input,init);
let body;try{body=JSON.parse(init.body)}catch{return origFetch(input,init)}
const ANTI_HALU=`

[ATURAN KEJUJURAN]
- Jangan mengarang nama model, angka, tanggal, nama orang, atau kutipan. Jika tidak yakin, katakan tidak yakin.
- Untuk berita, harga, skor, atau kejadian terbaru: hanya sebutkan fakta yang ada di hasil alat atau hasil pencarian. Sebutkan sumber dan tanggalnya.
- Jika hasil pencarian kosong atau tidak relevan, bilang "saya tidak menemukan informasi yang jelas" dan jangan menebak.
- Bedakan dengan jelas antara fakta yang terverifikasi dan dugaan pribadi.`;
const MAINC=!body.image_gen&&String(body.system||'').includes('[Info perangkat pengguna]');
const HM=!!(MAINC&&window.__hemat&&window.__hemat());
let TS=TOOL_SYS;
if(HM){
const u0=XSEGAR.lastUser(body),needDoc=/dokumen|document|docx|\bword\b|surat|laporan|proposal|\bcv\b|resume|makalah|invoice|faktur|berkas|\bfile\b|revisi/i.test(u0),needMed=/foto|gambar|video|image|youtube|tampilkan|putar/i.test(u0);
TS=TOOL_SYS.split('\n').filter(l=>{if(/^- dokumen(_edit)? /.test(l))return needDoc;if(/^Untuk menampilkan foto atau video dari link/.test(l))return needMed;return true}).join('\n');
if(Array.isArray(body.messages)){const n=body.messages.length;body.messages=body.messages.map((m,i)=>(i<n-1&&m&&m.role==='assistant'&&typeof m.content==='string'&&m.content.length>600)?{...m,content:m.content.slice(0,600)+'…'}:m)}
}
body.system=(body.system||'')+TS+(MAINC?TOOL_SYS2:'')+ANTI_HALU;
if(MAINC&&XSEGAR.need(body)){let xs=XSEGAR.sys();if(HM)xs=xs.replace('Cari minimal 2 kali dengan kata kunci berbeda, dan sertakan','Cari 1 kali dengan kata kunci tepat (cari lagi hanya jika hasil belum cukup), dan sertakan').replace('Buka halaman sumber terbaik dengan read, jangan hanya andalkan cuplikan.','Hasil pencarian sudah memuat isi halaman sumber; pakai read hanya jika masih kurang.');body.system+=xs;body.mode='on'}
body.system+=(typeof window.galeriSysFor==='function'?window.galeriSysFor(body):'');
let fin=null;
const MAXSTEP=(()=>{try{const n=parseInt(localStorage.getItem('xbot_maxstep'),10);return n>=1&&n<=12?n:10}catch(e){return 5}})(),SEEN=new Map();
try{
for(let step=0;step<MAXSTEP;step++){
fin=await callChat(input,init,body);
if(!fin||fin.error||!fin.text) break;
const blk=[...String(fin.text).matchAll(/<tool>\s*([\s\S]*?)\s*<\/tool>/g)].map(m=>jp(m[1])).filter(c=>c&&c.name);
const calls=blk.length?blk:(()=>{const pt=parseTool(fin.text);return pt?[pt.call]:[]})();
if(!calls.length) break;
const outs=[];
const __r=await Promise.all(calls.map(async c=>{let res;const key=c.name+'|'+JSON.stringify(c.args||{}),n=(SEEN.get(key)||0)+1;SEEN.set(key,n);if(n>=3){res={error:'Panggilan yang sama sudah diulang '+n+' kali. Jangan ulangi; pakai hasil yang sudah ada dan jawab pengguna.'}}else try{res=await XT.run(c.name,c.args)}catch(e){res={error:e.message||String(e)}}return `[HASIL ALAT ${c.name}]: ${JSON.stringify(res)}`}));
outs.push(...__r);
body.messages=[...body.messages,
{role:'assistant',content:fin.text},
{role:'user',content:outs.join('\n')+'\nSekarang jawab pengguna dengan bahasa biasa.'}];
fin=null;
}
if(!fin){
body.messages=[...body.messages,{role:'user',content:'Jangan panggil alat lagi. Jawab pengguna sekarang dengan bahasa biasa berdasarkan hasil alat di atas.'}];
fin=await callChat(input,init,body);
}
}catch(e){fin={error:'Alat gagal: '+(e.message||e)}}
if(fin&&fin.text) fin.text=stripTool(fin.text);
return new Response(JSON.stringify(fin||{error:'Balasan kosong dari server'})+'\n',{status:200,headers:{'Content-Type':'application/x-ndjson'}});
};
window.XT=XT;
})();