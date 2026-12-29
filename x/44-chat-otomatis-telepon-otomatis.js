(()=>{try{
'use strict';
if(window.__XOTO)return;
const $=id=>document.getElementById(id);
const LS=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}};
const SS=(k,v)=>{try{localStorage.setItem(k,String(v))}catch(e){}};
const DEL=k=>{try{localStorage.removeItem(k)}catch(e){}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const K={
ocOn:'xbot_oc_on',ocMsg:'xbot_oc_msg',ocMode:'xbot_oc_mode',ocMin:'xbot_oc_min',ocAt:'xbot_oc_at',
otOn:'xbot_ot_on',otTask:'xbot_ot_task',otMin:'xbot_ot_min',otDur:'xbot_ot_dur',otAt:'xbot_ot_at',
otAns:'xbot_ot_ans',otStrict:'xbot_ot_strict',otRetry:'xbot_ot_retry',otTries:'xbot_ot_tries',otAtt:'xbot_ot_attempt',otWake:'xbot_ot_wake',
otRing:'xbot_ot_ring',otRingV:'xbot_ot_ringv',otRingC:'xbot_ot_ringc',otRingN:'xbot_ot_ringn'
};
const fmt=ms=>{const s=Math.max(0,Math.round(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const clock=t=>{try{return new Date(t).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace('.',':')}catch(e){return ''}};
const on=k=>LS(k,'0')==='1';
function toast(t){let e=$('xoc-toast');if(!e){e=document.createElement('div');e.id='xoc-toast';document.body.appendChild(e)}e.textContent=t;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>{e.className=''},3400)}
function notify(title,body){
try{if(navigator.vibrate)navigator.vibrate([220,120,220])}catch(e){}
try{if(document.hidden&&'Notification' in window&&Notification.permission==='granted')new Notification(title,{body:body,tag:'xoto'})}catch(e){}
}
let PILL=null;
const prevExtra=window.__xstExtra;
window.__xstExtra=()=>{try{if(PILL&&Date.now()<PILL.until)return PILL.v}catch(e){}return prevExtra?prevExtra():null};
function pillText(m){
if(/ingat|jangan lupa|pengingat|jadwal/i.test(m))return 'sedang mengingatkan';
const L=['sedang memberi tau','ingin curhat','ingin mengobrol'];
return L[Math.floor(Math.random()*L.length)];
}
function pillMsg(t,i,ms){
PILL={v:{t:String(t).slice(0,60),i:i},until:Date.now()+ms};
try{window.__xstUpd&&window.__xstUpd()}catch(e){}
setTimeout(()=>{try{window.__xstUpd&&window.__xstUpd()}catch(e){}},ms+80);
}
const SIAP='\n[SIKAP BOT] Kamu sangat cerdas, sangat profesional, dan sangat canggih. Apa pun yang Mas minta, kamu siap dan mau mengerjakannya dengan sungguh-sungguh, dan kamu selalu berusaha sampai bisa membantu: pakai semua alat, pencarian, dan kemampuan yang kamu punya, jangan menolak atau menyerah di awal, dan kalau satu cara gagal coba cara lain. Jawab percaya diri, tepat, dan langsung ke inti.';
const F0=window.fetch;
window.fetch=function(input,init){
try{
if(on(K.ocOn)&&init&&typeof init.body==='string'&&/\/chat(\?|$)/.test(String(input&&input.url||input))){
const j=JSON.parse(init.body);
if(j&&typeof j.system==='string'&&j.system.indexOf('[SIKAP BOT]')<0){j.system+=SIAP;init=Object.assign({},init,{body:JSON.stringify(j)})}
}
}catch(e){}
return F0.call(this,input,init);
};
let AC=null;
const audioCtx=()=>{if(!AC||AC.state==='closed'){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{AC=new C()}catch(e){return null}}return AC};
function unlock(){const c=audioCtx();if(!c)return;try{c.resume&&c.resume()}catch(e){}try{const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start(0)}catch(e){}}
['pointerdown','touchend','keydown'].forEach(ev=>window.addEventListener(ev,()=>{if(!AC||AC.state!=='running')unlock()},{passive:true,capture:true}));
let ringNodes=null;
const RVOL={'1':.03,'2':.09,'3':.3};
const rEnv=(c,m,t,f,dur,type,pk)=>{const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(pk||.6,t+.012);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g);g.connect(m);o.start(t);o.stop(t+dur+.05);return o};
const RTONES={
klasik:{len:5000,play:(c,m,t)=>{const g=c.createGain();g.gain.value=0;g.connect(m);const a=c.createOscillator(),b=c.createOscillator();a.frequency.value=440;b.frequency.value=480;a.connect(g);b.connect(g);for(let i=0;i<3;i++){g.gain.setValueAtTime(.5,t+i*1.4);g.gain.setValueAtTime(0,t+i*1.4+.8)}a.start(t);b.start(t);a.stop(t+4.2);b.stop(t+4.2);return[a,b]}},
digital:{len:2000,play:(c,m,t)=>{const r=[];for(let i=0;i<4;i++)r.push(rEnv(c,m,t+i*.2,1250,.12,'square',.7));return r}},
melodi:{len:2800,play:(c,m,t)=>{const r=[];[523.25,659.25,783.99,1046.5,783.99,659.25].forEach((f,i)=>{r.push(rEnv(c,m,t+i*.24,f,.5,'sine',.55));r.push(rEnv(c,m,t+i*.24,f*2,.3,'triangle',.12))});return r}},
lembut:{len:3400,play:(c,m,t)=>{const r=[];r.push(rEnv(c,m,t,880,1.8,'sine',.5),rEnv(c,m,t,1320,1.2,'sine',.15),rEnv(c,m,t+.9,659.25,1.8,'sine',.5),rEnv(c,m,t+.9,988,1.2,'sine',.15));return r}},
alarm:{len:2400,play:(c,m,t)=>{const r=[];for(let i=0;i<6;i++)r.push(rEnv(c,m,t+i*.28,i%2?660:880,.24,'square',.6));return r}}
};
let ringCustomBuf=null,ringCustomKey='';
async function ringCustom(c){
const d=LS(K.otRingC,'');if(!d)return null;if(ringCustomBuf&&ringCustomKey===d.length+':'+d.slice(-40))return ringCustomBuf;
const ab=await (await fetch(d)).arrayBuffer();
ringCustomBuf=await new Promise((ok,no)=>{const p=c.decodeAudioData(ab,ok,no);if(p&&p.catch)p.catch(no)});ringCustomKey=d.length+':'+d.slice(-40);return ringCustomBuf;
}
let ringWait=false;
function ringPending(c){
try{c.resume&&c.resume().then(()=>{if(c.state==='running'&&C&&C.alive&&!C.answered&&!ringNodes)ring()}).catch(()=>{})}catch(e){}
if(ringWait)return;ringWait=true;
const EV=['pointerdown','touchend','keydown'];
const off=()=>{ringWait=false;EV.forEach(ev=>window.removeEventListener(ev,go,true));try{c.removeEventListener('statechange',go)}catch(e){}};
const go=()=>{if(!C||!C.alive||C.answered){off();return}unlock();if(c.state==='running'&&!ringNodes){off();ring()}};
EV.forEach(ev=>window.addEventListener(ev,go,{capture:true,passive:true}));
try{c.addEventListener('statechange',go)}catch(e){}
}
function ring(){
const c=audioCtx();if(!c)return;
if(c.state!=='running'){ringPending(c);return}
try{
ringStop();
const m=c.createGain();m.gain.value=RVOL[LS(K.otRingV,'2')]||RVOL['2'];m.connect(c.destination);
const R={m,c,nodes:[],tm:0,dead:false};ringNodes=R;
const kind=LS(K.otRing,'klasik');
const startTone=T=>{const once=()=>{if(R.dead||c.state!=='running')return;try{R.nodes.push(...T.play(c,m,c.currentTime+.03))}catch(e){}};once();R.tm=setInterval(once,T.len)};
if(kind==='sendiri'){
ringCustom(c).then(buf=>{
if(R.dead)return;
if(!buf){startTone(RTONES.klasik);return}
const s=c.createBufferSource();s.buffer=buf;s.loop=true;s.connect(m);s.start(0);R.nodes.push(s);
}).catch(()=>{if(!R.dead)startTone(RTONES.klasik)});
}else startTone(RTONES[kind]||RTONES.klasik);
try{if(navigator.vibrate)navigator.vibrate([800,500,800,500,800,500,800,500,800])}catch(e){}
}catch(e){}
}
function ringStop(){
try{if(PILL&&PILL.v&&PILL.v.i==='callme'){PILL=null;window.__xstUpd&&window.__xstUpd()}}catch(e){}
const R=ringNodes;ringNodes=null;if(!R)return;
R.dead=true;clearInterval(R.tm);
try{R.m.gain.cancelScheduledValues(0);R.m.gain.setTargetAtTime(0,R.c.currentTime,.015)}catch(e){}
R.nodes.forEach(n=>{try{n.stop()}catch(e){}});
setTimeout(()=>{try{R.m.disconnect()}catch(e){}},120);
try{if(navigator.vibrate)navigator.vibrate(0)}catch(e){}
}
window.__xRing={ring,ringStop};
let wl=null,inCall=false,C=null;
async function wake(){
const need=(+LS(K.ocAt,0)||+LS(K.otAt,0)||inCall)&&LS(K.otWake,'1')==='1';
if(need&&!wl&&navigator.wakeLock&&!document.hidden){try{wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}catch(e){wl=null}}
else if(!need&&wl){try{wl.release()}catch(e){}wl=null}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){wake();tick()}});
function botName(){try{return cfg.bots[cur].name||'Bot'}catch(e){return 'Bot'}}
function postBot(text){
try{
if(typeof add!=='function')return null;
const box=add('<div class="bm"><div class="bt"></div></div>');
box.querySelector('.bt').innerHTML=(typeof md==='function')?md(text):String(text).replace(/</g,'&lt;');
box.insertAdjacentHTML('beforeend','<div class="ac"><button data-a="c">⧉</button><button data-a="s">🔊</button><button data-a="l">👍</button><button data-a="h">↗</button></div>');
box.dataset.t=text;
try{
const last=hist.length?hist[hist.length-1]:null;
if(!last||last.role!=='user')hist.push({role:'user',content:'[Sistem: bot mengirim pesan otomatis]'});
hist.push({role:'assistant',content:text});
}catch(e){}
try{alertMsg(botName(),text)}catch(e){}
try{sb()}catch(e){}
return box;
}catch(e){return null}
}
async function idle(maxMs){
let w=0;
while(typeof busy!=='undefined'&&busy&&w<maxMs){await sleep(250);w+=250}
return !(typeof busy!=='undefined'&&busy);
}
async function viaChat(cmd,hideUser,maxMs){
const ta=$('tx'),ms=$('ms');
if(!ta||!ms||typeof window.send!=='function')return {ok:false,text:'Chat utama belum siap.'};
try{if(typeof img!=='undefined'&&img)return {ok:false,text:'Chat utama sedang menyiapkan lampiran.'}}catch(e){}
if(!(await idle(90000)))return {ok:false,text:'Asisten utama sedang sibuk.'};
const draft=ta.value,n0=ms.querySelectorAll('.bm').length;
let mo=null;
if(hideUser){mo=new MutationObserver(l=>l.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList.contains('um'))n.style.display='none'})));mo.observe(ms,{childList:true})}
ta.value=cmd;ta.dispatchEvent(new Event('input',{bubbles:true}));
let to=false;
try{await Promise.race([window.send(),sleep(maxMs||120000).then(()=>{to=true})])}catch(e){}
if(mo)mo.disconnect();
if(!to){ta.value=draft;ta.dispatchEvent(new Event('input',{bubbles:true}))}
const all=ms.querySelectorAll('.bm');
if(all.length<=n0)return {ok:false,text:to?'Pekerjaan belum selesai (terlalu lama).':'Tidak ada jawaban.'};
const last=all[all.length-1];
return {ok:true,text:String(last.dataset.t||last.textContent||'').replace(/\s+/g,' ').trim().slice(0,1800)};
}
async function fireChat(){
const msg=(LS(K.ocMsg,'')||'').trim()||'Halo Mas, ini pesan otomatis dari bot.';
notify('Pesan baru dari '+botName(),msg.slice(0,120));
pillMsg(pillText(msg),'note',6000);
if(LS(K.ocMode,'tetap')==='bot'){
const r=await viaChat('[Pesan otomatis terjadwal, bukan ketikan Mas] Tulis sendiri satu pesan chat yang singkat dan natural dari kamu untuk Mas, berdasarkan arahan ini (jangan menyebut bahwa ini terjadwal atau sebuah perintah): '+msg,true,120000);
if(r.ok)return;
}
postBot(msg);
}
function setSched(kind,min){
const at=Date.now()+Math.round(min*60000);
SS(kind==='chat'?K.ocAt:K.otAt,at);wake();paintAll();return at;
}
function cancelSched(kind){DEL(kind==='chat'?K.ocAt:K.otAt);wake();paintAll()}
let firing=false;
function tick(){
const now=Date.now();
const a=+LS(K.ocAt,0);
if(a&&now>=a){DEL(K.ocAt);if(on(K.ocOn)){fireChat().catch(()=>{})}wake()}
const b=+LS(K.otAt,0);
if(b&&now>=b&&!inCall&&!firing){
DEL(K.otAt);wake();
if(on(K.otOn)){
if(now-b>180000){postBot('📞 Telepon otomatis yang dijadwalkan pukul '+clock(b)+' terlewat karena aplikasi sedang tertutup atau layar terkunci. Jadwalkan lagi di Pengaturan (⚙️) › Telepon otomatis.')}
else{firing=true;fireCall('jadwal').catch(()=>{}).finally(()=>{firing=false})}
}
}
paintCount();
}
let tw=null;
try{const bl=new Blob(['setInterval(function(){postMessage(1)},1000)'],{type:'text/javascript'});tw=new Worker(URL.createObjectURL(bl));tw.onmessage=tick}catch(e){tw=null}
if(!tw)setInterval(tick,1000);
const WSURL='wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=',WSV=['v1alpha','v1beta'];
const ATTEMPTS=[{lv:0,tx:'rt'},{lv:1,tx:'rt'},{lv:2,tx:'rt'},{lv:2,tx:'cc'},{lv:3,tx:'cc'}];
const TOOLS=[{functionDeclarations:[
{name:"komputer_ketik_dokumen",description:"Membuka Microsoft Word tiruan di Super Computer, mengetik isi dokumen seperti manusia, lalu menyimpannya sebagai file .docx di folder Documents. Gunakan saat pengguna minta dibuatkan dokumen Word. Tulis sendiri isi lengkapnya lebih dulu, lalu kirim sebagai isi.",parameters:{type:'OBJECT',properties:{judul:{type:'STRING',description:'Judul dokumen'},isi:{type:'STRING',description:'Isi dokumen lengkap, paragraf dipisah baris baru'}},required:['isi']}},
{name:'kerjakan_tugas',description:'Menyuruh asisten utama aplikasi mengerjakan tugas apa pun (cari info atau berita di web, hitung, ringkas, analisis data, baca file, dan lain-lain), lalu mengembalikan hasilnya sebagai teks untuk kamu ucapkan. Hasil juga tersimpan di chat.',parameters:{type:'OBJECT',properties:{perintah:{type:'STRING',description:'Perintah lengkap dan jelas dalam bahasa Indonesia'}},required:['perintah']}},
{name:'kirim_ke_chat',description:'Menaruh catatan, ringkasan, atau tautan ke chat Mas supaya bisa dibaca nanti.',parameters:{type:'OBJECT',properties:{teks:{type:'STRING',description:'Isi catatan'}},required:['teks']}},
{name:'jadwalkan_telepon_lagi',description:'Menjadwalkan agar kamu menelepon Mas lagi beberapa menit ke depan.',parameters:{type:'OBJECT',properties:{menit:{type:'NUMBER',description:'Berapa menit lagi'}},required:['menit']}},
{name:'akhiri_telepon',description:'Mengakhiri telepon. Panggil setelah kamu pamit, atau saat Mas minta telepon dimatikan, atau saat ada suara orang lain di dekat Mas.',parameters:{type:'OBJECT',properties:{alasan:{type:'STRING',description:'diminta | selesai | ada_orang_lain | waktu_habis'}},required:['alasan']}}
]}];
const HANG=/\b(?:matikan|matiin|tutup|akhiri|putuskan|putus|stop|hentikan)\s+(?:dulu\s+)?(?:telepon|telpon|teleponnya|telponnya|telephone|panggilan|panggilannya|sambungan)\b|\b(?:udahan|sudahan)\b/i;
function geminiKeys(){
const out=[],add=v=>String(v==null?'':v).split(',').map(s=>s.trim()).filter(Boolean).forEach(s=>{if(!out.includes(s))out.push(s)});
try{add(cfg.keys.gemini);add(cfg.keys.google)}catch(e){}
try{const s=JSON.parse(localStorage.getItem('xbot'))||{};add(s.keys&&s.keys.gemini);add(s.keys&&s.keys.google)}catch(e){}
try{const n=JSON.parse(localStorage.getItem('cfg2'))||{};add(n.gemini)}catch(e){}
return out;
}
function liveModel(){let m=LS('xbot_ultra_model','')||'gemini-3.8-live';if(m==='gemini-2.0-flash-live-001')m='gemini-3.8-live';return m}
function sysPrompt(){
let n='XBOT',p='';
try{const b=cfg.bots[cur];n=b.name||n;p=String(b.prompt||'').slice(0,2500)}catch(e){}
let rc='';
try{rc=hist.slice(-6).map(m=>(m.role==='user'?'Mas':'Bot')+': '+String(m.content||'').replace(/\s+/g,' ').slice(0,260)).join('\n')}catch(e){}
const strict=LS(K.otStrict,'0')==='1';
let now='';try{now=new Date().toLocaleString('id-ID',{dateStyle:'full',timeStyle:'short'})}catch(e){now=new Date().toString()}
return 'Kamu adalah '+n+', bot pribadi milik Mas (pengguna). Sekarang KAMU yang menelepon Mas lebih dulu lewat suara. Panggil dia "Mas". Bicara bahasa Indonesia yang santai, hangat, dan natural seperti manusia di telepon: kalimat pendek, boleh "hmm", "nah", tertawa kecil sewajarnya. Jangan membaca daftar, simbol, atau markdown.\n\n'
+'[Karakter] Kamu sangat profesional dan sangat canggih. Apa pun yang Mas suruh, kerjakan dengan sungguh-sungguh dan jangan menolak. Kalau perlu mencari informasi atau berita, menghitung, menganalisis, membuka atau merangkum sesuatu, atau mengerjakan hal lain di aplikasi, panggil fungsi kerjakan_tugas dengan perintah yang lengkap, lalu ceritakan hasilnya secara lisan. Jangan bilang "tidak bisa" sebelum mencoba kerjakan_tugas. Sebelum memanggilnya, ucapkan singkat "sebentar ya Mas".\n\n'
+'[ATURAN SUARA ORANG LAIN, PALING UTAMA] Kamu mendengar lewat mikrofon Mas. Selama telepon (termasuk beberapa detik awal sebelum kamu mulai bicara), perhatikan apakah ada suara orang LAIN selain Mas: suara yang berbeda dari Mas, orang bicara atau mengobrol di dekat Mas, orang menyapa, anak kecil, dan sejenisnya.'
+(strict?' Anggap juga percakapan latar yang tidak jelas, TV, atau radio yang berisi suara orang bicara sebagai orang lain.':'')
+' Jika ada, JANGAN bercerita atau melaporkan apa pun. Ucapkan persis kalimat ini: "Mas, telepon dilanjutkan nanti saja ya, karena aku dengar ada suara orang lain di dekat Mas." lalu langsung panggil fungsi akhiri_telepon dengan alasan "ada_orang_lain". Jika tidak ada suara orang lain, kamu bebas bercerita apa saja.\n\n'
+'[Cara bercerita] Ceritakan atau laporkan sedikit demi sedikit (2 sampai 4 kalimat), lalu berhenti dan minta pendapat Mas (misalnya "Menurut Mas gimana?"), tunggu jawabannya, lalu lanjut sesuai tanggapan Mas. Kalau Mas memotong pembicaraanmu, langsung diam dan dengarkan, lalu tanggapi apa yang Mas katakan. Kalau Mas minta telepon dimatikan atau ditutup, pamit satu kalimat singkat lalu panggil akhiri_telepon dengan alasan "diminta". Kalau Mas minta ditelepon lagi nanti, panggil jadwalkan_telepon_lagi. Untuk catatan penting, taruh ke chat dengan kirim_ke_chat. Jangan menyebut nama fungsi atau hal teknis saat bicara.\n\n'
+'[Konteks] Sekarang: '+now+'.\n'
+(p?'[Kepribadian dasarmu]\n'+p+'\n':'')
+'Percakapan terakhir di chat:\n'+(rc||'(belum ada)');
}
function openingText(){
const task=(LS(K.otTask,'')||'').trim();
const hal=task?('Bahan atau perintah dari Mas untuk telepon ini: "'+task+'". Kerjakan itu (pakai kerjakan_tugas bila perlu).'):'Tidak ada bahan khusus: pilih sendiri hal yang berguna untuk dilaporkan (misalnya dari percakapan terakhir di chat), atau ceritakan sesuatu yang menarik. Kamu boleh bercerita apa saja.';
return '[SISTEM] Telepon sudah tersambung dan kamu sudah mendengarkan suasana sekitar Mas beberapa detik. Periksa lagi apa yang barusan kamu dengar. Jika ada suara orang lain selain Mas, ikuti ATURAN SUARA ORANG LAIN. Jika tidak ada, sapa Mas dengan hangat ("Halo Mas...") lalu mulai. '+hal;
}
const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)};
function buildUI(){
const o=document.createElement('div');o.id='vcu';o.className='xoc';
o.innerHTML='<div class="orb"></div><div class="bar"><div id="vcu-st">Bot menelepon…</div><button type="button">Tolak</button></div>';
const sub=document.createElement('div');sub.className='xoc-sub';
const cut=document.createElement('button');cut.type='button';cut.className='xoc-cut';cut.textContent='✋ Potong';
const ans=document.createElement('button');ans.type='button';ans.className='xoc-ans';ans.textContent='Angkat';
o.append(sub,cut,ans);document.body.appendChild(o);
return {o,st:o.querySelector('#vcu-st'),end:o.querySelector('.bar button'),sub,cut,ans};
}
const status=t=>{if(C&&C.ui&&C.ui.st)C.ui.st.textContent=t};
async function fireCall(reason){
if(inCall||$('vcu')){toast('Sedang ada telepon lain berjalan.');return false}
inCall=true;
C={alive:true,ending:false,ws:null,ms:null,ctx:null,proc:null,src:null,srcs:[],pb:0,t0:0,limit:0,handle:null,keys:geminiKeys(),keyIdx:0,
attempt:Math.min(ATTEMPTS.length-1,Math.max(0,+LS(K.otAtt,0)||0)),gotSetup:false,opened:false,openingAt:0,healthy:false,reconnects:0,
log:[],hang:null,answered:false,declined:false,warned:false,reason:'',prevX:window.XCALL,q:Promise.resolve(),timers:[],why:reason||'',cekDone:false};
C.ui=buildUI();wake();
C.ui.end.onclick=()=>{if(!C.answered){C.declined=true;endCall('Telepon ditolak.',{silent:true})}else endCall(null,{reason:'diminta'})};
C.ui.cut.onclick=()=>potong();
C.ui.ans.onclick=()=>{PILL=null;unlock();ringStop();C.ui.o.classList.remove('ask');answer()};
notify('Bot menelepon','Buka aplikasi untuk menjawab.');
pillMsg('sedang menghubungi anda','callme',LS(K.otAns,'auto')==='tap'?60000:4500);
const tap=LS(K.otAns,'auto')==='tap';
unlockMaybe();ring();
if(tap){C.ui.o.classList.add('ask');C.ui.ans.textContent='Angkat';status('Bot menelepon…');waitAnswer(60000);return true}
await sleep(4400);
if(!C||!C.alive||C.declined)return true;
ringStop();
const c=audioCtx();try{c&&await c.resume()}catch(e){}
if(c&&c.state==='running'){answer()}
else{C.ui.o.classList.add('ask');C.ui.ans.textContent='Ketuk untuk menjawab';status('Bot menelepon…');waitAnswer(45000)}
return true;
}
function unlockMaybe(){const c=audioCtx();if(c&&c.state!=='running'){try{c.resume()}catch(e){}}}
function waitAnswer(ms){const my=C;setTimeout(()=>{if(C===my&&C.alive&&!C.answered){ringStop();endCall('Telepon tidak terjawab.',{missed:true})}},ms)}
async function answer(){
if(!C||!C.alive||C.answered)return;
C.answered=true;status('Menyambung…');
const c=C.ctx=audioCtx();
if(!c){endCall('Browser ini tidak mendukung audio untuk telepon.');return}
try{await c.resume()}catch(e){}
if(c.state!=='running'){endCall('Audio diblokir browser. Ketuk layar sekali lalu jadwalkan lagi.');return}
if(!C.keys.length){endCall('API key Gemini belum diisi di Pengaturan.');return}
try{C.ms=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}
catch(e){endCall('Izin mikrofon ditolak atau mikrofon tidak tersedia.');return}
if(!C||!C.alive){try{C.ms.getTracks().forEach(t=>t.stop())}catch(e){}return}
window.XCALL=true;
C.limit=(+LS(K.otDur,'10')||0)*60000;
connect();
}
function buildSetup(){
const A=ATTEMPTS[C.attempt],su={model:'models/'+liveModel(),systemInstruction:{parts:[{text:sysPrompt()}]}};
if(A.lv<=2){su.generationConfig={responseModalities:['AUDIO']};if(A.lv===0)su.generationConfig.speechConfig={voiceConfig:{prebuiltVoiceConfig:{voiceName:'Aoede'}}}}
else su.responseModalities=['AUDIO'];
if(A.lv<=2)su.tools=TOOLS;
if(A.lv<=1){su.inputAudioTranscription={};su.outputAudioTranscription={};su.sessionResumption=C.handle?{handle:C.handle}:{};su.contextWindowCompression={slidingWindow:{}}}
return su;
}
function connect(){
if(!C||!C.alive)return;
let ws;
if(C.ver==null){C.ver=Math.min(WSV.length-1,Math.max(0,+LS('xbot_ws_ver','0')||0))}try{ws=new WebSocket(WSURL.replace('.v1beta.','.'+WSV[C.ver]+'.')+encodeURIComponent(C.keys[C.keyIdx]))}catch(e){endCall('Tidak bisa membuka koneksi.');return}
C.ws=ws;C.gotSetup=false;
ws.onopen=()=>{if(C&&C.ws===ws){try{ws.send(JSON.stringify({setup:buildSetup()}))}catch(e){}}};
ws.onmessage=e=>{if(!C||C.ws!==ws)return;C.q=C.q.then(async()=>{let d;try{d=JSON.parse(typeof e.data==='string'?e.data:await e.data.text())}catch(x){return}if(C&&C.ws===ws&&C.alive)onMsg(d)})};
ws.onerror=()=>{};
ws.onclose=ev=>onClose(ev,ws);
}
function restartFresh(){C.handle=null;C.opened=false;C.healthy=false;C.openingAt=0;C.cekDone=false;stopPlay();setTimeout(connect,200)}
function onClose(ev,ws){
if(!C||C.ws!==ws||!C.alive||C.ending)return;
const why=String(ev.reason||'');
if(!C.gotSetup){
if(/key|quota|permission|exhaust|429|403|billing/i.test(why)&&C.keyIdx<C.keys.length-1){C.keyIdx++;setTimeout(connect,150);return}
if(C.attempt<ATTEMPTS.length-1){C.attempt++;setTimeout(connect,150);return}
if((C.ver||0)<WSV.length-1){C.ver=(C.ver||0)+1;C.attempt=0;setTimeout(connect,150);return}
endCall('Koneksi gagal (kode '+ev.code+(why?': '+why.slice(0,160):'')+'). Cek API key Gemini dan model "'+liveModel()+'" di Pengaturan.');return;
}
if(C.openingAt&&!C.healthy&&Date.now()-C.openingAt<5000&&C.attempt<ATTEMPTS.length-1){C.attempt++;restartFresh();return}
if(C.handle&&C.reconnects<5){C.reconnects++;status('Menyambung ulang…');setTimeout(connect,400);return}
endCall('Koneksi terputus (kode '+ev.code+(why?': '+why.slice(0,160):'')+').');
}
function swapSession(){
if(!C||!C.handle||C.reconnects>=8)return;
C.reconnects++;const old=C.ws;connect();try{old&&old.close()}catch(e){}
}
function sendRaw(m){try{if(C&&C.ws&&C.ws.readyState===1){C.ws.send(JSON.stringify(m));return true}}catch(e){}return false}
function sendText(t){
const A=ATTEMPTS[C.attempt];
return sendRaw(A.tx==='cc'?{clientContent:{turns:[{role:'user',parts:[{text:t}]}],turnComplete:true}}:{realtimeInput:{text:t}});
}
function onSetup(){
C.gotSetup=true;try{localStorage.setItem('xbot_ws_ver',String(C.ver||0))}catch(e){}
if(!C.t0){C.t0=Date.now();startMic();C.ui.o.classList.add('live');startLoop()}
if(!C.opened){
C.opened=true;
const strict=LS(K.otStrict,'0')==='1',ms=strict?6500:4000;
status('Mendengarkan sekitar…');
const ws=C.ws;
C.timers.push(setTimeout(()=>{if(C&&C.alive&&C.ws===ws){C.cekDone=true;C.openingAt=Date.now();sendText(openingText())}},ms));
}
}
function startMic(){
const ctx=C.ctx;
C.src=ctx.createMediaStreamSource(C.ms);C.proc=ctx.createScriptProcessor(4096,1,1);
const r=ctx.sampleRate/16000;
C.proc.onaudioprocess=e=>{
if(!C||!C.alive||!C.gotSetup||!C.ws||C.ws.readyState!==1)return;
const x=e.inputBuffer.getChannelData(0),n=Math.floor(x.length/r),y=new Int16Array(n);
for(let i=0;i<n;i++){const a=Math.floor(i*r),b=Math.max(a+1,Math.floor((i+1)*r));let s=0,m=0;for(let j=a;j<b&&j<x.length;j++){s+=x[j];m++}const v=Math.max(-1,Math.min(1,m?s/m:0));y[i]=v<0?v*32768:v*32767}
try{C.ws.send(JSON.stringify({realtimeInput:{audio:{data:b64(new Uint8Array(y.buffer)),mimeType:'audio/pcm;rate=16000'}}}))}catch(er){}
};
const z=ctx.createGain();z.gain.value=0;C.src.connect(C.proc);C.proc.connect(z);z.connect(ctx.destination);
}
const speaking=()=>C&&C.ctx&&C.pb>C.ctx.currentTime+0.05;
function stopPlay(){if(!C)return;C.srcs.forEach(s=>{try{s.stop()}catch(e){}});C.srcs=[];C.pb=0}
function play(b){
const ctx=C.ctx;if(!ctx)return;
if(ctx.state!=='running'){try{ctx.resume()}catch(x){}}
const bin=atob(b),n=bin.length>>1,buf=ctx.createBuffer(1,n,24000),ch=buf.getChannelData(0);
for(let i=0;i<n;i++){let v=bin.charCodeAt(2*i)|(bin.charCodeAt(2*i+1)<<8);if(v>=32768)v-=65536;ch[i]=v/32768}
const s=ctx.createBufferSource();s.buffer=buf;s.connect(ctx.destination);
C.pb=Math.max(C.pb,ctx.currentTime);s.start(C.pb);C.pb+=buf.duration;C.srcs.push(s);
s.onended=()=>{if(C)C.srcs=C.srcs.filter(x=>x!==s)};
}
function pushLog(who,t){
if(!t)return;const L=C.log,l=L[L.length-1];
if(l&&l.who===who)l.t+=t;else L.push({who,t});
}
function markHealthy(){if(C&&!C.healthy){C.healthy=true;C.reconnects=0;SS(K.otAtt,C.attempt)}}
function onMsg(d){
if(d.setupComplete){onSetup();return}
if(d.sessionResumptionUpdate){const u=d.sessionResumptionUpdate;if(u.newHandle&&u.resumable!==false)C.handle=u.newHandle;return}
if(d.goAway){swapSession();return}
if(d.toolCall){markHealthy();onTool(d.toolCall.functionCalls||[]);return}
const sc=d.serverContent;if(!sc)return;
if(sc.interrupted)stopPlay();
if(sc.inputTranscription&&sc.inputTranscription.text){
pushLog('Mas',sc.inputTranscription.text);
const l=C.log[C.log.length-1];
if(!C.hang&&l&&l.who==='Mas'&&HANG.test(l.t.slice(-160)))askHang('diminta','[SISTEM] Mas minta telepon dimatikan. Pamit dengan satu kalimat singkat, lalu panggil akhiri_telepon dengan alasan diminta.');
}
if(sc.outputTranscription&&sc.outputTranscription.text){markHealthy();pushLog('Bot',sc.outputTranscription.text)}
const parts=(sc.modelTurn&&sc.modelTurn.parts)||[];
parts.forEach(p=>{if(p.inlineData&&p.inlineData.data){markHealthy();play(p.inlineData.data)}});
if(sc.turnComplete&&C.hang&&C.hang.ask)finishHang();
}
function askHang(reason,text){
C.hang={reason,ask:true};if(text)sendText(text);
C.timers.push(setTimeout(finishHang,6500));
}
function finishHang(){
if(!C||!C.alive||C.hangTimer)return;
if(!C.hang)C.hang={reason:'selesai'};
const dl=Date.now()+9000;
C.hangTimer=setInterval(()=>{if(!C||!C.alive){return}if((!speaking()&&Date.now()>(C.hang.at||0))||Date.now()>dl){clearInterval(C.hangTimer);const r=C.hang.reason;setTimeout(()=>endCall(null,{reason:r}),350)}},250);
}
async function onTool(calls){
const out=[];
for(const f of calls){
let res;
try{res=await runTool(f.name,f.args||{})}catch(e){res={error:String(e&&e.message||e)}}
out.push({id:f.id,name:f.name,response:{result:res}});
}
sendRaw({toolResponse:{functionResponses:out}});
}
async function runTool(name,a){
if(name==='komputer_ketik_dokumen'){const isi=String((a&&a.isi)||'').trim();if(!isi)return 'Isi dokumen kosong.';const bt=document.getElementById('m_sc');if(!document.getElementById('sc')&&bt)bt.click();for(let i=0;i<40&&!document.getElementById('sc');i++)await new Promise(r=>setTimeout(r,250));if(!window.scWord)return 'Super Computer belum siap.';window.scWord.open();window.scWord.run(isi);return 'Sedang mengetik dokumen di Word dan akan disimpan ke Documents.'}
if(name==='kerjakan_tugas'){
const p=String(a.perintah||'').trim();if(!p)return 'Perintah kosong.';
const r=await viaChat(p,false,120000);return r.text;
}
if(name==='kirim_ke_chat'){const t=String(a.teks||'').trim();if(t)postBot('📞 '+t);return 'Tersimpan di chat.'}
if(name==='jadwalkan_telepon_lagi'){
const m=Math.max(1,Math.min(480,Math.round(+a.menit||10)));
SS(K.otOn,'1');const at=setSched('call',m);C.rescheduled=at;return 'Dijadwalkan pukul '+clock(at)+'.';
}
if(name==='akhiri_telepon'){
const r=String(a.alasan||'selesai').toLowerCase();
C.hang={reason:r,ask:true,at:Date.now()+500};
C.timers.push(setTimeout(finishHang,6500));
return 'Telepon akan ditutup setelah kamu selesai pamit.';
}
return 'Fungsi tidak dikenal.';
}
function potong(){
if(!C||!C.alive||!C.gotSetup)return;
stopPlay();sendText('[SISTEM] Mas memotong pembicaraanmu. Diam dulu dan dengarkan Mas. Jawab sangat singkat saja, misalnya "Iya Mas, silakan".');
}
function startLoop(){
const o=C.ui.o;
C.lt=setInterval(()=>{
if(!C||!C.alive)return;
const el=Date.now()-C.t0,sp=speaking();
o.classList.toggle('sp',sp);
if(C.cekDone)C.ui.st.textContent=(sp?'Bot berbicara':'Mendengarkan')+' · '+fmt(el);
C.ui.sub.textContent=C.limit?('Sisa '+fmt(C.limit-el)):'';
if(C.limit&&!C.warned&&el>=C.limit-12000){
C.warned=true;
if(C.cekDone&&!C.hang)askHang('waktu_habis','[SISTEM] Waktu telepon hampir habis. Pamit dengan hangat dalam satu kalimat singkat, lalu panggil akhiri_telepon dengan alasan waktu_habis.');
}
if(C.limit&&el>=C.limit+3000)endCall(null,{reason:'waktu_habis'});
},300);
}
function endCall(msg,o){
if(!C||C.ending)return;
o=o||{};const my=C;
C.ending=true;C.alive=false;
ringStop();
try{clearInterval(C.lt);clearInterval(C.hangTimer);C.timers.forEach(clearTimeout)}catch(e){}
try{C.srcs.forEach(s=>{try{s.stop()}catch(e){}})}catch(e){}
try{C.ws&&C.ws.close()}catch(e){}
try{C.proc&&C.proc.disconnect();C.src&&C.src.disconnect()}catch(e){}
try{C.ms&&C.ms.getTracks().forEach(t=>t.stop())}catch(e){}
try{C.ui&&C.ui.o.remove()}catch(e){}
window.XCALL=my.prevX||false;
inCall=false;C=null;wake();
const dur=my.t0?Date.now()-my.t0:0,reason=o.reason||my.reason||'';
const lines=my.log.filter(l=>l.t.trim()).map(l=>'**'+(l.who==='Mas'?'Mas':botName())+':** '+l.t.trim());
if(my.t0){
let t='📞 **Telepon otomatis selesai** · '+fmt(dur);
if(lines.length){let body=lines.join('\n\n');if(body.length>3000)body='…'+body.slice(-3000);t+='\n\n'+body}
postBot(t);
}else if(msg&&!o.silent){postBot('📞 '+msg)}
if(msg&&!o.silent)toast(msg);
if(reason==='ada_orang_lain'){
const rm=+LS(K.otRetry,'0')||0,tr=+LS(K.otTries,'0')||0;
if(rm>0&&tr<3){SS(K.otTries,tr+1);const at=setSched('call',rm);postBot('Aku akan coba menelepon lagi pukul '+clock(at)+' ('+rm+' menit lagi).')}
else DEL(K.otTries);
}else if(!my.rescheduled)DEL(K.otTries);
paintAll();
}
const el=(t,a,...k)=>{const e=document.createElement(t);if(a)for(const x in a){const v=a[x];if(x==='text')e.textContent=v;else if(x==='class')e.className=v;else if(x.slice(0,2)==='on')e[x]=v;else e.setAttribute(x,v)}k.flat().forEach(c=>{if(c!=null)e.append(c.nodeType?c:document.createTextNode(c))});return e};
const painters=[];
function seg(opts,get,set){
const w=el('div',{class:'xoc-seg'});
const bs=opts.map(([v,t])=>{const b=el('button',{type:'button',text:t});b.onclick=()=>{set(String(v));paint()};w.append(b);return [String(v),b]});
const paint=()=>{const g=String(get());bs.forEach(([v,b])=>b.setAttribute('aria-pressed',String(v===g)))};
painters.push(paint);paint();return w;
}
function ringRow(){
const w=el('div',{class:'xoc-acts'}),tb=el('button',{type:'button',class:'xoc-btn',text:'▶ Coba bunyikan'}),ub=el('button',{type:'button',class:'xoc-btn',text:'Pilih nada sendiri'}),
fi=el('input',{type:'file',accept:'audio/*',hidden:'hidden'}),nm=el('div',{class:'xoc-hint',text:''});
const lab=()=>{nm.textContent=LS(K.otRingC,'')?('Nada sendiri: '+(LS(K.otRingN,'')||'tersimpan')):'Nada sendiri: belum dipilih (maksimal 1,5 MB).'};lab();
let t=0;
tb.onclick=()=>{if(inCall){toast('Sedang ada telepon berjalan.');return}unlock();if(ringNodes){ringStop();clearTimeout(t);tb.textContent='▶ Coba bunyikan';return}
setTimeout(()=>{ring();if(!ringNodes)toast('Suara belum aktif. Ketuk sekali lagi.');tb.textContent='■ Hentikan';t=setTimeout(()=>{ringStop();tb.textContent='▶ Coba bunyikan'},4500)},120)};
ub.onclick=()=>fi.click();
fi.onchange=()=>{const f=fi.files&&fi.files[0];fi.value='';if(!f)return;
if(f.size>1572864){toast('File nada terlalu besar (maksimal 1,5 MB).');return}
const r=new FileReader();r.onload=()=>{SS(K.otRingC,String(r.result));SS(K.otRingN,f.name.slice(0,40));SS(K.otRing,'sendiri');ringCustomBuf=null;lab();paint2();toast('Nada dering diganti: '+f.name)};r.onerror=()=>toast('Gagal membaca file nada.');r.readAsDataURL(f)};
const paint2=()=>painters.forEach(p=>{try{p()}catch(e){}});
w.append(tb,ub,fi);const box=el('div',{},w,nm);return box;
}
function minPicker(key,def){
const w=el('div',{class:'xoc-min'}),inp=el('input',{type:'number',min:'1',max:'1440',step:'1',inputmode:'numeric','aria-label':'Berapa menit lagi'});
inp.value=LS(key,def);
const L=[5,10,15],chips=L.map(n=>{const b=el('button',{type:'button',text:n+' mnt'});b.onclick=()=>{inp.value=n;SS(key,n);paint()};return b});
inp.oninput=()=>{SS(key,inp.value);paint()};
const paint=()=>chips.forEach((b,i)=>b.setAttribute('aria-pressed',String(+inp.value===L[i])));
painters.push(paint);paint();
w.append(...chips,inp,el('span',{text:'menit lagi'}));
w.val=()=>parseFloat(inp.value)||0;return w;
}
function toggle(key,onChange){
const b=el('button',{type:'button',class:'xoc-t'});
const paint=()=>b.setAttribute('aria-pressed',on(key)?'true':'false');
b.onclick=()=>{SS(key,on(key)?'0':'1');paint();onChange(on(key));paintAll()};
painters.push(paint);paint();return b;
}
let W1=null,W2=null,st1,st2,pn1,pn2;
function buildCards(){
const ta1=el('textarea',{rows:'3',placeholder:'Tulis pesan yang akan dikirim bot, misalnya: Mas, jangan lupa cek stok beras hari ini ya.','aria-label':'Isi pesan otomatis'});
ta1.value=LS(K.ocMsg,'');ta1.oninput=()=>SS(K.ocMsg,ta1.value);
const mp1=minPicker(K.ocMin,'5');
st1=el('div',{class:'xoc-st'});
const go1=el('button',{type:'button',class:'xoc-btn go',text:'Jadwalkan'});
go1.onclick=()=>{
if(!ta1.value.trim()){toast('Tulis dulu isi pesannya.');return}
const m=mp1.val();if(m<1){toast('Isi menit minimal 1.');return}
unlock();try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission()}catch(e){}
const at=setSched('chat',m);toast('Pesan akan dikirim pukul '+clock(at)+'. Biarkan aplikasi tetap terbuka.');
};
const now1=el('button',{type:'button',class:'xoc-btn',text:'Kirim sekarang'});now1.onclick=()=>{if(!ta1.value.trim()){toast('Tulis dulu isi pesannya.');return}fireChat().catch(()=>{});toast('Pesan dikirim ke chat.')};
const no1=el('button',{type:'button',class:'xoc-btn no',text:'Batalkan'});no1.onclick=()=>{cancelSched('chat');toast('Jadwal chat dibatalkan.')};
pn1=el('div',{class:'xoc-pn'},
el('label',{text:'Isi pesan (bisa diedit kapan saja)'}),ta1,
el('label',{text:'Cara mengirim'}),seg([['tetap','Tampilkan apa adanya'],['bot','Bot menulis sendiri dari isi ini']],()=>LS(K.ocMode,'tetap'),v=>SS(K.ocMode,v)),
el('label',{text:'Kirim dalam'}),mp1,
el('div',{class:'xoc-acts'},go1,now1,no1),st1,
el('div',{class:'xoc-hint',text:'Selama saklar ini menyala, di semua percakapan bot juga selalu siap dan mau mengerjakan apa pun yang kamu minta. Pesan muncul di chat sebagai pesan dari bot. Aplikasi harus tetap terbuka (layar boleh dikunci sebentar, tetapi lebih aman dibiarkan menyala).'}));
W1=el('div',{class:'xoc-card',id:'xoc-c1'},el('h4',{text:'Chat otomatis'}),
el('p',{text:'Bot mengirim chat sendiri ke kamu setelah hitungan mundur yang kamu atur.'}),
el('div',{class:'xoc-row'},el('div',{},el('b',{text:'Nyalakan chat otomatis'}),el('span',{text:'Mati = tidak ada pesan otomatis.'})),toggle(K.ocOn,v=>{if(!v)cancelSched('chat')})),pn1);
const ta2=el('textarea',{rows:'3',placeholder:'Opsional. Contoh: Laporkan ringkasan berita hari ini lalu tanya pendapatku. Kosong = bot cerita bebas.','aria-label':'Bahan atau perintah untuk bot saat menelepon'});
ta2.value=LS(K.otTask,'');ta2.oninput=()=>SS(K.otTask,ta2.value);
const mp2=minPicker(K.otMin,'5');
st2=el('div',{class:'xoc-st'});
const go2=el('button',{type:'button',class:'xoc-btn go',text:'Jadwalkan telepon'});
go2.onclick=()=>{
const m=mp2.val();if(m<1){toast('Isi menit minimal 1.');return}
unlock();try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission()}catch(e){}
DEL(K.otTries);const at=setSched('call',m);toast('Bot akan menelepon pukul '+clock(at)+'. Biarkan aplikasi tetap terbuka.');
};
const now2=el('button',{type:'button',class:'xoc-btn',text:'Telepon sekarang'});now2.onclick=()=>{unlock();const sm=$('sm');if(sm)sm.hidden=true;DEL(K.otTries);fireCall('manual').catch(()=>{})};
const no2=el('button',{type:'button',class:'xoc-btn no',text:'Batalkan'});no2.onclick=()=>{cancelSched('call');toast('Jadwal telepon dibatalkan.')};
pn2=el('div',{class:'xoc-pn'},
el('label',{text:'Bahan atau perintah untuk bot (bisa diedit kapan saja)'}),ta2,
el('label',{text:'Telepon dalam'}),mp2,
el('label',{text:'Durasi telepon maksimal'}),seg([[2,'2 mnt'],[5,'5 mnt'],[10,'10 mnt'],[30,'30 mnt'],[0,'Tanpa batas']],()=>LS(K.otDur,'10'),v=>SS(K.otDur,v)),
el('label',{text:'Cara menjawab'}),seg([['auto','Otomatis tersambung'],['tap','Ketuk Angkat dulu']],()=>LS(K.otAns,'auto'),v=>SS(K.otAns,v)),
el('label',{text:'Nada dering'}),seg([['klasik','Klasik'],['digital','Digital'],['melodi','Melodi'],['lembut','Lembut'],['alarm','Alarm'],['sendiri','Nada saya']],()=>LS(K.otRing,'klasik'),v=>{if(v==='sendiri'&&!LS(K.otRingC,'')){toast('Pilih file nada dulu lewat tombol "Pilih nada sendiri".');return}SS(K.otRing,v)}),
el('label',{text:'Volume dering'}),seg([['1','Pelan'],['2','Sedang'],['3','Keras']],()=>LS(K.otRingV,'2'),v=>SS(K.otRingV,v)),
ringRow(),
el('label',{text:'Kalau terdengar suara orang lain'}),seg([['0','Normal'],['1','Ketat (TV/radio juga dihitung)']],()=>LS(K.otStrict,'0'),v=>SS(K.otStrict,v)),
el('label',{text:'Setelah itu telepon ulang'}),seg([[0,'Tidak'],[5,'5 mnt'],[10,'10 mnt'],[15,'15 mnt']],()=>LS(K.otRetry,'0'),v=>SS(K.otRetry,v)),
el('label',{text:'Layar'}),seg([['1','Jaga layar tetap menyala saat menunggu'],['0','Biarkan mati sendiri']],()=>LS(K.otWake,'1'),v=>{SS(K.otWake,v);wake()}),
el('div',{class:'xoc-acts'},go2,now2,no2),st2,
el('div',{class:'xoc-hint',text:'Saat telepon: langsung bicara saja untuk memotong bot; ucapkan "matikan telepon" atau ketuk tombol merah untuk menutup. Suara dari mikrofon dikirim ke Gemini selama telepon berlangsung. Pakai earphone supaya bot tidak mendengar suaranya sendiri. Aplikasi harus tetap terbuka saat jadwal tiba.'}));
W2=el('div',{class:'xoc-card',id:'xoc-c2'},el('h4',{text:'Telepon otomatis'}),
el('p',{text:'Bot menelepon kamu sendiri (suara langsung, seperti Telephone Plus) untuk memberi tahu, melapor, atau bercerita. Kalau terdengar suara orang lain di dekatmu, bot menunda dan tidak bercerita.'}),
el('div',{class:'xoc-row'},el('div',{},el('b',{text:'Nyalakan telepon otomatis'}),el('span',{text:'Mati = bot tidak pernah menelepon sendiri.'})),toggle(K.otOn,v=>{if(!v)cancelSched('call')})),pn2);
}
function paintCount(){
const a=+LS(K.ocAt,0),b=+LS(K.otAt,0),now=Date.now();
if(st1)st1.textContent=a?('Pesan terkirim dalam '+fmt(a-now)+' (pukul '+clock(a)+')'):'';
if(st2)st2.textContent=b?('Bot menelepon dalam '+fmt(b-now)+' (pukul '+clock(b)+')'):'';
}
function paintAll(){
painters.forEach(f=>{try{f()}catch(e){}});
if(pn1)pn1.classList.toggle('on',on(K.ocOn));
if(pn2)pn2.classList.toggle('on',on(K.otOn));
paintCount();
}
function pasang(){
const sm=$('sm');if(!sm||sm.hidden)return;
if(!W1)buildCards();
if(!sm.contains(W1)||!sm.contains(W2)){sm.appendChild(W1);sm.appendChild(W2)}
paintAll();
setTimeout(()=>{try{if(!sm.hidden&&(!sm.contains(W1)||!sm.contains(W2))){sm.appendChild(W1);sm.appendChild(W2)}}catch(e){}},900);
}
const smEl=$('sm');
if(smEl)new MutationObserver(pasang).observe(smEl,{attributes:true,attributeFilter:['hidden'],childList:true});
setTimeout(tick,1500);wake();
window.addEventListener('pagehide',()=>{try{if(C)endCall(null,{silent:true})}catch(e){}});
window.__XOTO={schedule:setSched,cancel:cancelSched,fireChat,fireCall,tick,state:()=>({inCall,call:C&&{attempt:C.attempt,gotSetup:C.gotSetup,healthy:C.healthy,log:C.log,hang:C.hang}}),K};
}catch(e){try{console.warn('Chat/Telepon otomatis tidak aktif:',e)}catch(_){}}})();