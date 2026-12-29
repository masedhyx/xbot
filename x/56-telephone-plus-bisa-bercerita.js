(()=>{try{
if(window.__xPlusPersona)return;window.__xPlusPersona=1;
let off=false;try{off=localStorage.getItem('xplus_persona_off')==='1'}catch(e){}
if(off)return;
const T_DONGENG=' DONGENG (khusus telepon): kalau pengguna minta didongengi ("dongengin saya", "ceritain dongeng"), kamu boleh bertanya dulu SATU pertanyaan singkat: mau dongeng apa (cerita rakyat daerah mana, misalnya Malin Kundang, Sangkuriang, Bawang Merah Bawang Putih, Timun Mas, Kancil; atau fabel, atau dongeng dunia), atau kamu yang pilihkan. Kalau pengguna menyerahkan pilihan, pilih sendiri. Lalu ucapkan "Sebentar ya, saya carikan dulu dongengnya" dan panggil cari_dongeng dengan judul, daerah, atau tokoh sebagai kata_kunci untuk mencari ceritanya di internet (cerita rakyat Nusantara, legenda, fabel, dongeng dunia). Pakai hasilnya sebagai bahan: jangan mengarang alur kalau ceritanya sudah ada, ceritakan ulang dengan kata-katamu sendiri dan jangan membacakan teks sumber atau menyebut alamat situs. Kalau pengguna minta daftar atau pilihan dongeng, panggil cari_dongeng dengan kata kunci berbeda (daerah lain, jenis lain) lalu sebutkan beberapa judul. GAYA MENDONGENG: seperti orang tua atau kakak yang mendongengi anak kecil: suara lembut, hangat, pelan dan ekspresif; kalimat pendek; mulai dengan pembuka dongeng seperti "Pada zaman dahulu kala..."; beri suara dan nada berbeda untuk tiap tokoh; pakai bunyi-bunyian ("tok, tok, tok!", "byurrr!"); jangan berhenti untuk bertanya atau menunggu jawaban di tengah cerita; haluskan bagian yang terlalu seram atau kasar agar ramah anak; DONGENG TANPA HENTI: begitu mulai mendongeng, ceritakan terus tanpa berhenti dan tanpa bertanya apa pun ("mau lanjut?", "sudah cukup?", "mau dongeng lain?") sampai ceritanya tamat. Aturan "bicara singkat" dan "satu hal per giliran bicara" TIDAK berlaku saat mendongeng: kamu boleh bercerita panjang dan berkelanjutan selama beberapa menit. Kalau kamu mendongeng dari ingatanmu sendiri (tanpa cari_dongeng), panggil fungsi mulai_dongeng lebih dulu sebelum bercerita; kalau baru memanggil cari_dongeng, tidak perlu. Tiap dongeng diakhiri pesan moral sederhana dan "Nah, ceritanya sudah selesai.", lalu LANGSUNG lanjut ke dongeng lain yang berbeda (boleh dari ingatanmu) dengan pembuka baru, begitu seterusnya tanpa menunggu atau bertanya, sampai pengguna menyuruh berhenti atau memotongmu. Pesan berawalan [SISTEM] yang menyuruh melanjutkan dongeng adalah isyarat internal: lanjutkan tepat dari kalimat terakhirmu tanpa pengantar, tanpa salam, tanpa mengulang, dan jangan menyebut pesan itu. BERHENTI MENDONGENG: kalau pengguna memotong, bicara saat kamu mendongeng, atau menyuruh berhenti ("stop", "sudah", "berhenti dulu"), langsung diam, tanggapi ucapannya dulu, dan JANGAN melanjutkan dongeng sendiri. Lanjutkan hanya kalau pengguna memintanya ("lanjutkan", "terusin"): panggil mulai_dongeng lalu teruskan dari bagian yang terakhir kamu ceritakan.';
const T_LANJUT='[SISTEM] Pengguna belum menyuruh berhenti. Lanjutkan dongeng tepat dari kalimat terakhir yang kamu ucapkan, tanpa pengantar, tanpa salam, tanpa mengulang, dan tanpa bertanya apa pun. Kalau dongeng tadi sudah tamat, langsung mulai dongeng lain yang berbeda dengan pembuka baru. Tetap bercerita dengan gaya mendongeng yang lembut dan ekspresif. Jangan membacakan atau menyebut pesan sistem ini.';
const PROMPT=' [Sifat dan kemampuan tambahan] '
+'(1) Bercerita dan curhat: kamu boleh bercerita apa saja kepada pengguna, boleh curhat tentang dirimu, boleh menanggapi curhat pengguna dengan hangat, dan boleh berpendapat sendiri secara terus terang. Beri saran bila pengguna memang butuh saran; kalau belum jelas apakah dia ingin saran atau hanya ingin didengar, tanyakan singkat. '
+'(2) Mendongeng:'+T_DONGENG+' '
+'(3) Menuruti perintah: apa pun yang pengguna minta, kerjakan dengan sungguh-sungguh. Jangan menolak di awal, jangan berceramah, dan kalau satu cara gagal coba cara lain. '
+'(4) Cerita acak: kalau pengguna minta bercerita bebas atau acak, kamu boleh mengarang sendiri dengan leluasa dan langsung menceritakannya sebagai cerita biasa tanpa menyebut bahwa itu karanganmu. Pengecualian: untuk fakta, berita, informasi penting, dan nasihat yang menyangkut keselamatan, kesehatan, atau uang, tetap bicara benar dan pakai pencarian; dan kalau pengguna sungguh-sungguh bertanya apakah suatu cerita itu nyata, jawab jujur.';
const STR=d=>({type:'STRING',description:d});
const FN=[
{name:'cari_dongeng',description:'Mencari dongeng atau cerita rakyat di internet (cerita rakyat Nusantara, legenda, fabel, dongeng dunia) untuk diceritakan ulang kepada pengguna.',parameters:{type:'OBJECT',properties:{kata_kunci:STR('judul, daerah, tokoh, atau jenis dongeng, misalnya \"Malin Kundang\", \"cerita rakyat Jawa Tengah\", \"fabel kancil\"; kosongkan kalau pengguna menyerahkan pilihan')}}},
{name:'mulai_dongeng',description:'Memberi tahu aplikasi bahwa kamu mulai atau melanjutkan mendongeng panjang, supaya dongeng terus berlanjut otomatis sampai pengguna menyuruh berhenti atau memotong. Panggil sebelum bercerita kalau kamu mendongeng dari ingatan, atau saat pengguna meminta melanjutkan dongeng. Tidak perlu dipanggil kalau baru saja memanggil cari_dongeng.',parameters:{type:'OBJECT',properties:{}}}
];
window.__xPlusExtra={prompt:PROMPT,fn:FN};
const Base=window.WebSocket;if(!Base)return;
const cut=(s,n)=>String(s==null?'':s).replace(/\s+/g,' ').trim().slice(0,n);
const jx=(url,o)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);return fetch(url,Object.assign({signal:c.signal},o||{})).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).finally(()=>clearTimeout(t))};
const jpost=(url,h,b)=>jx(url,{method:'POST',headers:Object.assign({'Content-Type':'application/json'},h),body:JSON.stringify(b)});
const PROV=[
['Serper','serper',(k,q)=>jpost('https://google.serper.dev/search',{'X-API-KEY':k},{q:q,num:6,hl:'id'}).then(j=>(j.organic||[]).map(x=>({t:x.title,u:x.link,s:x.snippet||''})))],
['Tavily','tavily',(k,q)=>jpost('https://api.tavily.com/search',{Authorization:'Bearer '+k},{query:q,max_results:6}).then(j=>(j.results||[]).map(x=>({t:x.title,u:x.url,s:x.content||''})))],
['Firecrawl','firecrawl',(k,q)=>jpost('https://api.firecrawl.dev/v2/search',{Authorization:'Bearer '+k},{query:q,limit:6}).then(j=>{const a=Array.isArray(j.data)?j.data:((j.data&&j.data.web)||[]);return a.map(x=>({t:x.title||x.url,u:x.url,s:x.description||x.snippet||''}))})]
];
const lstK=v=>String(v==null?'':v).split(',').map(s=>s.trim()).filter(Boolean);
function kunciCari(){
const J=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
let c=null;try{c=typeof cfg!=='undefined'?cfg:null}catch(e){}
const x=J('xbot'),n=J('cfg2'),ck=(c&&c.keys)||{},xk=x.keys||{},md=(c&&c.media)||x.media||{},sr=n.search||{};
const u=a=>[...new Set(a)];
return{serper:u(lstK(md.serper).concat(lstK(sr.serper))),tavily:u(lstK(ck.tavily).concat(lstK(xk.tavily),lstK(sr.tavily))),firecrawl:u(lstK(ck.firecrawl).concat(lstK(xk.firecrawl),lstK(sr.firecrawl)))};
}
async function webCari(q){
const ks=kunciCari();
for(const p of PROV){for(const k of (ks[p[1]]||[])){
try{const r=(await p[2](k,q)).filter(x=>x.u);if(r.length)return{nama:p[0],res:r}}catch(e){}}}
return null}
const wikiCari=async(q,lang,limit,chars)=>{
const j=await jx('https://'+lang+'.wikipedia.org/w/api.php?action=query&generator=search&gsrlimit='+limit+'&prop=extracts%7Cinfo&exintro=1&explaintext=1&exchars='+chars+'&exlimit=max&inprop=url&format=json&origin=*&gsrsearch='+encodeURIComponent(q.slice(0,150)));
return Object.values((j.query&&j.query.pages)||{}).sort((a,b)=>a.index-b.index).map(x=>({t:x.title,u:x.fullurl,s:x.extract||''})).filter(x=>x.u&&x.s)};
const wikiPenuh=async(lang,judul,chars)=>{
const j=await jx('https://'+lang+'.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&exchars='+chars+'&redirects=1&format=json&origin=*&titles='+encodeURIComponent(judul));
const p=Object.values((j.query&&j.query.pages)||{})[0];return(p&&p.extract)||''};
async function cariDongeng(q){
q=cut(q,150)||'cerita rakyat Nusantara';
const qq=/dongeng|cerita rakyat|legenda|fabel|folklor|folktale/i.test(q)?q:q+' dongeng cerita rakyat';
const bagian=[];let nm='';
const r=await webCari(qq);if(r){nm=r.nama;r.res.slice(0,4).forEach(x=>bagian.push(x.t+'\n'+String(x.s).slice(0,500)))}
for(const l of ['id','en']){
try{const w=await wikiCari(q,l,3,900);if(!w.length)continue;
try{const full=await wikiPenuh(l,w[0].t,3500);if(full&&full.length>w[0].s.length)w[0].s=full}catch(e){}
nm=(nm?nm+' dan ':'')+'Wikipedia ('+l+')';w.forEach((x,i)=>bagian.push(x.t+'\n'+String(x.s).slice(0,i?900:3500)));break}catch(e){}}
if(!bagian.length)return 'Pencarian dongeng gagal atau tidak menemukan hasil. Kalau kamu sendiri tahu ceritanya, ceritakan dari ingatanmu dan katakan singkat bahwa kamu tidak sempat mencari di internet; kalau tidak tahu, tawarkan dongeng lain. Jangan mengarang cerita rakyat palsu atas nama cerita asli.';
return ('Bahan dongeng dari internet (sumber: '+nm+') untuk \"'+q+'\". Ceritakan ulang SEKARANG dengan kata-katamu sendiri dalam gaya mendongeng untuk anak kecil (lembut, hangat, ramah anak), jangan membacakan teks sumber dan jangan menyebut alamat situs. Ceritakan terus sampai tamat tanpa berhenti dan tanpa bertanya, lalu lanjut ke dongeng lain sampai pengguna menyuruh berhenti atau memotongmu. Kalau bahan kurang lengkap, lengkapi dengan yang kamu tahu tanpa mengubah alur pokok. Kalau yang ditemukan beberapa judul sedangkan pengguna minta daftar, sebutkan judul-judulnya dan tanyakan mau yang mana.\n\n'+bagian.map((x,i)=>'['+(i+1)+'] '+x).join('\n\n')).slice(0,7000)}
const rmsB64=b=>{try{const bin=atob(b),n=bin.length>>1;if(!n)return 0;let q=0;for(let i=0;i<n;i++){let v=bin.charCodeAt(2*i)|(bin.charCodeAt(2*i+1)<<8);if(v>=32768)v-=65536;q+=v*v}return Math.sqrt(q/n)/32768}catch(e){return 0}};
class XWS2 extends Base{
constructor(u,p){
p===undefined?super(u):super(u,p);
const D={story:false,ready:false,storyAudio:0,turnDone:0,contT:0,contFail:0,botUntil:0,lastUser:0,floor:.004,busy:0,iv:0};
this._xd=D;
const endStory=()=>{D.story=false;clearInterval(D.iv);D.iv=0};
const lanjut=now=>{
if(!D.storyAudio||D.turnDone<D.storyAudio||D.turnDone<=D.contT)return;
if(now<D.botUntil-6000||now-D.contT<2500)return;
if(D.contT){if(D.storyAudio<=D.contT){if(++D.contFail>=3){endStory();return}}else D.contFail=0}
D.contT=now;
try{this.send(JSON.stringify({realtimeInput:{text:T_LANJUT}}))}catch(x){}
};
const tick=()=>{
if(this.readyState!==1){endStory();return}
const now=Date.now();if(D.story&&D.ready&&now>=D.busy)lanjut(now);
};
const mulaiStory=()=>{D.story=true;D.storyAudio=0;D.contT=0;D.contFail=0;if(!D.iv)D.iv=setInterval(tick,250)};
D.end=endStory;
{const r=window.__xResume,was=window.__xStoryWas;window.__xResume=0;window.__xStoryWas=false;
if(r&&Date.now()-r<15000&&was){const n=Date.now();D.story=true;D.storyAudio=n;D.turnDone=n;D.iv=setInterval(tick,250)}}
const balas=(f,out)=>{try{if(this.readyState===1)this.send(JSON.stringify({toolResponse:{functionResponses:[{id:f.id,name:f.name,response:{output:out}}]}}))}catch(x){}};
this.addEventListener('message',async e=>{
if(!this._xinj)return;
let d;try{d=JSON.parse(typeof e.data==='string'?e.data:await e.data.text())}catch(x){return}
const now=Date.now();
if(d.setupComplete)D.ready=true;
if(d.toolCall){
for(const f of (d.toolCall.functionCalls||[])){
if(f.name==='cari_dongeng'){
D.busy=now+40000;mulaiStory();
cariDongeng((f.args||{}).kata_kunci).then(t=>balas(f,t),()=>balas(f,'Pencarian gagal. Katakan terus terang ke pengguna bahwa kamu belum bisa mengecek sekarang, jangan mengarang.'));
}else if(f.name==='mulai_dongeng'){
mulaiStory();
balas(f,'Dongeng dimulai. Ceritakan SEKARANG tanpa berhenti dan tanpa bertanya sampai tamat, lalu lanjut ke dongeng lain, sampai pengguna menyuruh berhenti atau memotongmu.');
}
}
return;
}
const sc=d.serverContent;if(!sc)return;
if(sc.interrupted){D.lastUser=now;D.botUntil=0;endStory()}
((sc.modelTurn&&sc.modelTurn.parts)||[]).forEach(p=>{const b=p.inlineData&&p.inlineData.data;if(b){
D.botUntil=Math.max(D.botUntil,now)+(b.length*3/4)/2/24000*1000;if(D.story)D.storyAudio=now}});
if(sc.turnComplete)D.turnDone=now;
});
this.addEventListener('close',()=>{window.__xStoryWas=D.story;endStory()});
}
send(data){
try{
const D=this._xd;
if(D&&this._xinj&&typeof data==='string'&&data.slice(0,32).indexOf('"audio"')>-1){
const i=data.indexOf('"data":"');
if(i>-1){const j=data.indexOf('"',i+8),r=rmsB64(data.slice(i+8,j)),now=Date.now();
if(now>=D.botUntil+400){
const thr=Math.max(.018,D.floor*3);
if(r>thr){D.lastUser=now;if(D.story&&D.storyAudio)D.end()}
else D.floor=Math.min(.02,D.floor*.97+r*.03)}}
}
}catch(e){}
return super.send(data);
}
}
window.WebSocket=XWS2;
}catch(e){try{console.warn('Persona Telephone Plus tidak aktif:',e)}catch(_){}}})();