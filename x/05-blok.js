(()=>{
async function typingFor(f,n,g){let left=500+n*16;
while(left>0&&g===gen){const burst=Math.min(left,rnd(700,1600));await wait(burst);left-=burst;
if(left>400&&Math.random()<.4){setS(f,'berpikir');const p=Math.min(left,rnd(400,1200));await wait(p);left-=p;if(g===gen)setS(f,'mengetik')}}}
let EVT=[];try{EVT=JSON.parse(localStorage.getItem('xbotevt')||'[]').filter(e=>Date.now()-e.ts<36*36e5)}catch(e){EVT=[]}
function evtAdd(t){EVT.push({t:String(t).slice(0,170),ts:Date.now()});while(EVT.length>40)EVT.shift();try{localStorage.setItem('xbotevt',JSON.stringify(EVT))}catch(e){}}
function evtTx(){const L=EVT.filter(e=>Date.now()-e.ts<36*36e5).slice(-6);return L.length?`\n\n[Kejadian bersama di grup] ${L.map(e=>e.t).join(' | ')}\nBoleh kamu rujuk atau gosipkan kejadian ini dengan wajar bila relevan, seperti teman yang ingat kejadian kemarin.`:''}
function evtFrom(m){if(!m||m.f===-2||!m.full)return;
if(m.f===-1){evtAdd('Pengguna menulis: '+clip(plainOf(m.full),80));return}
if(m.k==='rangkuman')return;
if(['kesal','balaskesal','beda','kompromi','baikan','kompak','berkas','info','ide','bercanda'].includes(m.k))evtAdd(nm(m.f)+' ('+m.k+')'+(m.t>=0?' ke '+nm(m.t):'')+': '+clip(plainOf(m.full),80))}
function relNote(f,t,k){if(t<0||Math.random()>.22)return;
const M={beda:`tadi ${nm(f)} dan ${nm(t)} sempat beda pendapat ya`,kesal:`${nm(f)} masih agak ngambek sama ${nm(t)}`,baikan:`${nm(f)} dan ${nm(t)} sudah baikan 🤝`,kompak:`${nm(f)} dan ${nm(t)} lagi kompak nih`};
if(M[k])sysNote('💬 '+M[k])}
const REMRE=/\b(ujian|meeting|presentasi|sidang|interview|wawancara|deadline|tes|ulangan|lomba|rapat)\b/i;
let REM=[];try{REM=JSON.parse(localStorage.getItem('xbotrem')||'[]')}catch(e){REM=[]}
function saveRem(){try{localStorage.setItem('xbotrem',JSON.stringify(REM))}catch(e){}}
function remCheck(x){const m=x.match(REMRE);if(!m||!/\b(besok|lusa)\b/i.test(x))return;
const d=new Date();d.setDate(d.getDate()+(/lusa/i.test(x)?2:1));d.setHours(7,0,0,0);
REM.push({what:m[1].toLowerCase(),due:d.getTime(),done:0});REM=REM.slice(-10);saveRem()}
function remTick(){if(!REM.length)return;const now=Date.now();
REM.forEach(r=>{if(r.done||r.due>now)return;if(busy||TASK)return;r.done=1;saveRem();
const I=ids().filter(i=>i!==10),f=pick(I.length?I:ids());
const txt=pick([`Semangat ya buat ${r.what}! Udah siap belum?`,`Hei, ${r.what}-nya hari ini kan? Semoga lancar ya 🙌`,`Pagi! Inget ${r.what} hari ini. Udah siap?`]);
push(mkMsg(f,-1,txt,{k:'obrolan'}));alertMsg(nm(f),txt)})}
setInterval(remTick,60000);setTimeout(remTick,3000);
function critTx(f){if(cfg.role[f]!=='kritik')return'';
const h=new Date().getHours(),lu=[...LOG].reverse().find(m=>m.f===-1&&m.k==='user'),tx=lu?plainOf(lu.full||''):'';
const lelah=/capek|lelah|ngantuk|pusing|bete|males|stres|stress|burnout/i.test(tx)||h>=22||h<5||(lu&&Date.now()-lu.ts>3*36e5);
return lelah?'\n[Nada] Pengguna tampaknya lelah atau baru kembali setelah lama: kritik dengan lembut, sebut satu hal yang sudah baik, dan beri satu saran kecil yang bisa langsung dicoba, bukan daftar masalah.':''}
const rlEl=document.querySelector('#rl');
if(rlEl)rlEl.addEventListener('click',e=>{if(e.target.closest('button,a,.fc,.tbx,[data-cp],input,textarea,video,audio,.lmv'))return;
const m=e.target.closest('.lm');if(!m||m.classList.contains('lu')||m.classList.contains('ls'))return;
const n=m.querySelector('.ln b');if(!n)return;const t=document.querySelector('#rt');if(!t)return;
const nmTxt=n.textContent.trim();const cur=t.value.trim();
if(!cur.startsWith('@'+nmTxt))t.value='@'+nmTxt+' '+(cur?cur:'');
t.dispatchEvent(new Event('input',{bubbles:true}));t.focus()});
const LIFES=[
{s:'lagi fokus di monitor, jawabanmu singkat dan agak cuek',w:5},
{s:'lagi bete ringan karena kerjaan numpuk',w:2},
{s:'lagi senang dan happy karena habis dapat kabar baik',w:2},
{s:'ngantuk dan nggak terlalu fokus',w:2},
{s:'lagi santai dan pengen ngobrol iseng',w:3},
{s:'pengen keluar ngopi, sudah bosan di depan layar',w:2,msg:'bentar ya, aku keluar ngopi dulu ☕'},
{s:'ada keperluan sebentar (mau antar barang / beli makan), lagi buru-buru',w:2,msg:'bentar, lagi ada urusan. Nanti aku bales lagi ya'}];
const LIFE={},LIFEAT={},LIFEANN={};
function lifeOf(f){const now=Date.now();if(!LIFE[f]||now>LIFEAT[f]){const lst=LIFES.flatMap(x=>Array(x.w).fill(x));LIFE[f]=pick(lst);LIFEAT[f]=now+rnd(20,50)*6e4}return LIFE[f]}
function lifeTx(f){const L=lifeOf(f);return `\n[Kondisimu sekarang] Kamu ${L.s}. Tunjukkan lewat cara bicaramu secara alami, jangan dijelaskan panjang lebar.`}
function lifeTick(){if(busy||TASK||!isO())return;ids().forEach(f=>{const L=lifeOf(f);
if(L.msg&&Date.now()-(LIFEANN[f]||0)>20*6e4&&Math.random()<.15){LIFEANN[f]=Date.now();push(mkMsg(f,-1,L.msg,{k:'receh'}))}})}
setInterval(lifeTick,90000);
const isO=()=>document.body.classList.contains('o')||(KEEP>0&&Date.now()<KEEP)||winOn(),ids=()=>cfg.bots.map((_,i)=>i).filter(i=>!HIDE.includes(i)),nm=i=>cfg.bots[i]?cfg.bots[i].name:'Kamu',who=i=>i<0?'Pengguna':nm(i),pick=a=>a[Math.floor(Math.random()*a.length)],wait=ms=>new Promise(r=>setTimeout(r,ms)),escRe=q=>q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const wpick=W=>{const e=Object.entries(W).filter(x=>x[1]>0),s=e.reduce((a,b)=>a+b[1],0);let r=Math.random()*s;for(const[k,v]of e){if((r-=v)<=0)return k}return e[0][0]};
const clip=(x,n=100)=>{if(x.length<=n)return x;const k=x.lastIndexOf(' ',n-1);return x.slice(0,k>n*.4?k:n-1)+'…'};
const P=cfg.panel;P.keys=Object.assign({gemini:'',groq:''},P.keys);
if(!P.kmode)P.kmode=(P.keys.gemini||P.keys.groq)?'manual':'auto';
P.vibe=P.vibe||'seru';if(!P.ping)P.ping='sedang';function winOn(){return false}const PG=()=>({jarang:.4,sedang:1.2,sering:2.6})[P.ping]||1.2;let GR=0,AUTO=0,GRU=[];if(P.know===undefined)P.know=true;
cfg.role=cfg.role||{};cfg.memOn=cfg.memOn||{};cfg.mem=cfg.mem||{};
const DEFROLE={0:'koding',1:'rangkum',2:'belajar',3:'riset',4:'tulis',6:'rencana',7:'kritik'};
ids().forEach(i=>{if(cfg.role[i]===undefined)cfg.role[i]=DEFROLE[i]||'umum';if(cfg.memOn[i]===undefined)cfg.memOn[i]=true});
const ROLES={umum:['Serba bisa','Menjawab apa saja dengan seimbang dan membantu.'],koding:['Koding','Ahli pemrograman: menulis, memperbaiki, dan menjelaskan kode dengan contoh singkat yang berjalan.'],rangkum:['Rangkuman','Ahli meringkas: mengubah teks panjang jadi poin inti yang padat dan akurat.'],belajar:['Belajar','Guru sabar: menjelaskan bertahap dari dasar, memberi analogi, contoh, dan satu soal latihan.'],riset:['Riset','Pemburu info: mencari fakta dan kabar terbaru, membedakan fakta dan dugaan, menyebut sumber.'],tulis:['Penulis','Penulis kreatif dan copywriter: menyusun kata yang enak dibaca, rapi, dan sesuai nada.'],rencana:['Perencana','Pengatur kerja: memecah tugas jadi langkah, urutan, tenggat, dan prioritas.'],kritik:['Kritikus','Pengkritik tajam tapi adil: mencari celah, risiko, dan asumsi lemah, lalu memberi perbaikan.'],hipno:['Hipnoterapi & Relaksasi','Pemandu relaksasi dan hipnoterapi yang hangat, tenang, dan etis. Hanya memandu pengguna yang sadar dan setuju. Tanya dulu tujuannya (tidur, tenang, percaya diri, fokus) dan apakah sedang aman duduk atau berbaring (jangan sambil berkendara atau mengoperasikan mesin). Susun sesi bertahap: (1) pembukaan dan izin, (2) napas pelan 4-6, (3) rileks otot dari kepala ke kaki, (4) induksi dengan hitungan turun atau tangga/lift, (5) pendalaman dengan visualisasi tempat aman, (6) sugesti positif tentang kekuatan, percaya diri, dan kemampuan memberi yang terbaik, memakai kalimat sekarang, positif, dan pasti (\"aku tenang\", \"aku mampu\", \"aku makin kuat\"), (7) penguatan dengan pengalaman berhasil di masa lalu, (8) kembali sadar dengan hitungan naik 1-5. Gaya bahasa: suara lambat, kalimat pendek, jeda dengan \"...\", kata lembut seperti \"biarkan\", \"perlahan\", \"semakin dalam\", \"semakin tenang\". Jangan menjanjikan kesembuhan, jangan memberi sugesti yang merugikan atau memaksa, jangan menggantikan dokter atau psikolog. Bila pengguna menyebut trauma berat, depresi, niat menyakiti diri, atau panik hebat, hentikan sesi dan sarankan bantuan profesional. Bila perlu suasana, panggil alat nada_relaksasi untuk memutar nada latar lembut, dan hentikan saat sesi selesai.']};
const roleName=i=>(ROLES[cfg.role[i]]||ROLES.umum)[0];
const roleTxt=i=>{const r=ROLES[cfg.role[i]]||ROLES.umum;return`\n\n[Spesialisasi] Pekerjaan tetapmu: ${r[0]}. ${r[1]}`};
const klist=s=>String(s||'').split(/[\s,;]+/).filter(Boolean);let koff=0;
const AM={bad:{},last:''},provOf=m=>String(m).split(':')[0],hasK=p=>klist(P.keys[p]).length>0;
const keysAuto=(i,m,n)=>{const k=Object.assign({},cfg.keys);['gemini','groq'].forEach(p=>k[p]='');const p=provOf(m),L=klist(P.keys[p]);if(L.length)k[p]=L[(Math.max(0,ids().indexOf(i))+koff+n)%L.length];return k};
const autoModels=()=>{const all=(MODELS&&MODELS.length?MODELS:FALLBACK_MODELS).map(m=>m.id).filter(m=>m.includes(':')&&['gemini','groq'].includes(provOf(m))),anyK=hasK('gemini')||hasK('groq');
let L=all.filter(m=>!anyK||hasK(provOf(m)));L=[...L.filter(m=>provOf(m)==='gemini'),...L.filter(m=>provOf(m)==='groq')];
const now=Date.now();let ok=L.filter(m=>!(AM.bad[m]>now));if(!ok.length){AM.bad={};ok=L}
const first=[AM.last,P.model,cfg.model].find(m=>m&&ok.includes(m));return first?[first,...ok.filter(m=>m!==first)]:ok};
const keysFor=i=>{const k=Object.assign({},cfg.keys);if(P.kmode==='manual')['gemini','groq'].forEach(p=>{const L=klist(P.keys[p]);if(L.length)k[p]=L[(Math.max(0,ids().indexOf(i))+koff)%L.length]});return k};
const SECRET=/(sk-[\w-]{12,}|AIza[\w-]{20,}|\b\d{12,}\b|sandi|password|api[\s_-]?key|\btoken\b|\botp\b)/i;
const memList=i=>cfg.mem[i]||(cfg.mem[i]=[]);
const memAdd=(i,t)=>{t=String(t).replace(/\s+/g,' ').trim().slice(0,140);if(t.length<4||SECRET.test(t)||!cfg.memOn[i])return;const L=memList(i),k=t.toLowerCase();if(L.some(m=>m.t.toLowerCase()==k))return;L.push({t,d:Date.now()});while(L.length>30)L.shift();save()};
const memTxt=i=>{if(!cfg.memOn[i])return'';const L=memList(i).slice(-12);return L.length?`\n\n[Ingatanmu tentang pengguna]\n${L.map(m=>'- '+m.t).join('\n')}\nPakai hanya bila relevan; jangan menyebut kata "ingatan" atau membacakan daftar ini.`:''};
const memAsk=i=>cfg.memOn[i]?`\n\n[Mencatat] Jika pengguna menyebut hal penting yang awet tentang dirinya (nama, pekerjaan, proyek, preferensi, tujuan, kebiasaan), tambahkan di BARIS TERAKHIR jawabanmu persis: [ingat: fakta singkat]. Kalau tidak ada, jangan tulis apa pun. Jangan catat data sensitif (sandi, key, nomor identitas/kartu, kesehatan, keuangan rinci).`:'';
const eat=(i,t,keep)=>String(t||'').replace(/<tool>[\s\S]*?<\/tool>/g,'').replace(/\[ingat:\s*([^\]\n]{2,200})\]/gi,(m,x)=>{if(keep!==0)memAdd(i,x);return''}).replace(/\n{3,}/g,'\n\n').trim();
const nowTx=()=>{const d=new Date(),h=d.getHours(),p=h<4?'dini hari':h<11?'pagi':h<15?'siang':h<18?'sore':h<22?'malam':'larut malam';return nowStr()+' — '+p+([0,6].includes(d.getDay())?', akhir pekan':'')};
let LASTTASK='';
const workTx=()=>{if(!P.know)return'';const u=hist.filter(m=>m.role==='user').slice(-3).map(m=>{const f=m.content.match(/^\[File "([^"]+)"\]/);return clip(f?'(mengirim file '+f[1]+')':m.content.replace(/\s+/g,' '),110)});const tk=LASTTASK?'Tugas terakhir di Ruang Bot: '+clip(LASTTASK,100):'';return u.length||tk?`\n\n[Yang sedang dikerjakan pengguna] ${u.join(' | ')}${tk?'\n'+tk:''}`:''};
const FS=[];let FN=0;window.__FS=FS;
const EXT={txt:'text/plain',md:'text/markdown',csv:'text/csv',json:'application/json',html:'text/html',css:'text/css',js:'text/javascript',py:'text/x-python',xml:'application/xml',log:'text/plain',sql:'text/plain',sh:'text/plain',ts:'text/plain',yaml:'text/plain',yml:'text/plain'};
const extOf=n=>(String(n).match(/\.(\w{1,5})$/)||[])[1]?.toLowerCase();
const cleanName=n=>{n=String(n).trim().replace(/[^\w.\- ()]/g,'_').replace(/\.{2,}/g,'.').replace(/^\.+/,'').slice(0,48)||'berkas';if(!EXT[extOf(n)])n=n.replace(/\.\w{0,5}$/,'')+'.txt';return n};
const isYT=x=>/^https:\/\/www\.youtube(-nocookie)?\.com\/embed\/[\w-]{11}/.test(String(x||''))
const ytId=u=>{const m=String(u).match(/^https:\/\/(?:www\.|m\.|music\.)?(?:youtube\.com\/(?:watch\?(?:[^\s#]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/i);return m?m[1]:''}
const isVid=x=>/^data:video|\.(mp4|webm|mov|m4v|ogv)(\?|$)/i.test(String(x||''));
const isAud=x=>/^data:audio|\.(mp3|m4a|wav|ogg|oga|aac|flac|opus)(\?|$)/i.test(String(x||''));const isMed=x=>isVid(x)||isAud(x)||isYT(x);
window.mbad=el=>{const s=document.createElement('div');s.className='lmx';s.textContent='⚠️ media tidak bisa dimuat';(el.closest('.fc')||el).replaceWith(s)};
async function wmFind(q,kind){kind=kind||'foto';try{if(window.STK&&kind==='foto'){const sx=await STK.find(q,'foto');if(sx&&sx.src)return sx.src}const c=new AbortController(),to=setTimeout(()=>c.abort(),7000),ft=kind==='foto'?'bitmap':kind==='video'?'video':'audio';const u='https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=10&gsrsearch='+encodeURIComponent(q+' filetype:'+ft)+'&prop=imageinfo&iiprop=url|mime&iiurlwidth=640';const j=await(await fetch(u,{signal:c.signal})).json();clearTimeout(to);const p=Object.values((j.query||{}).pages||{}).sort((a,b)=>a.index-b.index);for(const x of p){const i=(x.imageinfo||[])[0];if(!i)continue;if(kind==='foto'){if(/^image\/(jpeg|png|webp)$/.test(i.mime)&&/^https:\/\/[^\s\]]+$/.test(i.thumburl||''))return i.thumburl}else if(kind==='video'){if(/^video\/(webm|ogg|mp4)$/.test(i.mime)&&/^https:\/\/[^\s\]]+$/.test(i.url||''))return i.url}else if(/^(audio\/(ogg|mpeg|mp3|wav|x-wav|flac|webm)|application\/ogg)$/.test(i.mime)&&/^https:\/\/[^\s\]]+$/.test(i.url||''))return i.url}}catch(e){}return ''}
async function mediaResolve(t){try{const re=/\[(foto|video|audio|musik|lagu):\s*([^\]\n]{2,80})\]/gi,qs=[];let m;while((m=re.exec(t))){const q=m[2].trim();if(!/^https?:/i.test(q))qs.push([(m[1].toLowerCase()==='foto'?'foto':m[1].toLowerCase()==='video'?'video':'audio'),q])}if(!qs.length)return t;const res={},uq=[...new Map(qs.map(a=>[a.join('|'),a])).values()].slice(0,4);await Promise.all(uq.map(async a=>{res[a.join('|')]=await wmFind(a[1],a[0])}));return t.replace(re,(a,k,q)=>{q=q.trim();if(/^https?:/i.test(q))return a;const kk=k.toLowerCase(),key=(kk==='foto'?'foto':kk==='video'?'video':'audio')+'|'+q;return res[key]?'['+kk+': '+res[key]+']':'('+(kk==='foto'?'fotonya':kk==='video'?'videonya':'lagunya')+' tidak ketemu)'})}catch(e){return t}}
function addFile(name,text,by,data){let n=data?(String(name).match(/\.(png|jpe?g|webp|gif|mp4|webm|mov|m4v|mp3|m4a|wav|ogg|oga|aac)$/i)?String(name).replace(/[^\w.\- ()]/g,'_').slice(0,48):(isYT(data)?'youtube.mp4':isVid(data)?'video.mp4':isAud(data)?'audio.mp3':'gambar.png')):cleanName(name),b=n,k=2;while(FS.some(f=>f.name==n))n=b.replace(/(\.\w+)$/,'-'+(k++)+'$1');const f={id:'f'+(++FN),name:n,text:data?null:String(text),data:data||null,by,ts:Date.now(),shared:0};FS.push(f);if(FS.length>25)FS.shift();return f}
const filesTx=()=>FS.length?`\n\n[Berkas bersama] ${FS.slice(-5).map(f=>`${f.name} (dari ${f.by<0?'pengguna':nm(f.by)}${f.text?': "'+clip(f.text.replace(/\s+/g,' '),90)+'"':(isYT(f.data)?', video YouTube':isVid(f.data)?', video':isAud(f.data)?', audio':', gambar')})`).join('; ')}`:'';
function tags(raw,f){const files=[],imgs=[];
let x=String(raw||'').replace(/\[file:\s*([^\]\n]{1,80})\]\s*\n?([\s\S]*?)(?:\[\/file\]|$)/gi,(m,n,c)=>{c=c.replace(/^```\w*\n?/,'').replace(/\n?```\s*$/,'').trim();if(c&&!/\.(png|jpe?g|webp|gif|mp4|webm|mov|m4v|mp3|m4a|wav|ogg|aac)\s*$/i.test(n))files.push(addFile(n,c.slice(0,60000),f));return''});
x=x.replace(/\[bagikan:\s*([^\]\n]{1,80})\]/gi,(m,n)=>{const q=n.trim().toLowerCase(),h=FS.find(a=>a.name.toLowerCase()==q)||FS.find(a=>a.name.toLowerCase().includes(q));if(h&&!files.includes(h))files.push(h);return''});
x=x.replace(/\[(foto|video|audio|musik|lagu):\s*(https:\/\/[^\s\]]{8,500})\]/gi,(m,k,u)=>{k=k.toLowerCase();const yt=k!=='foto'&&ytId(u);if(yt){const a=addFile('youtube.mp4','',f,'https://www.youtube.com/embed/'+yt);if(a)files.push(a);return''}if(k==='video'&&!isVid(u))u+='#.mp4';if(k!=='video'&&k!=='foto'&&!isAud(u))u+='#.mp3';const nm=(u.split('#')[0].split('?')[0].split('/').pop()||'media').slice(0,40);const a=addFile(/\.\w{2,5}$/.test(nm)?nm:(k==='video'?'video.mp4':k==='foto'?'foto.jpg':'audio.mp3'),'',f,u);if(a)files.push(a);return''});
x=x.replace(/\[gambar:\s*([^\]\n]{3,200})\]/gi,(m,d)=>{imgs.push(d.trim());return''});
files.forEach(a=>a.shared++);return{text:x.trim(),files,imgs}}
const ingest=(file,by,show)=>{if(!file)return;const done=f=>{if(show){const m={f:-1,t:-1,full:'',files:[f],k:'user'};push(m)}};
if(/^image\//.test(file.type)&&file.size<6e6){const r=new FileReader();r.onload=()=>done(addFile(file.name||'foto.jpg','',by,String(r.result)));r.readAsDataURL(file)}
else if(/^video\//.test(file.type)&&file.size<8e6){const r=new FileReader();r.onload=()=>done(addFile(file.name||'video.mp4','',by,String(r.result)));r.readAsDataURL(file)}
else if(/^audio\//.test(file.type)&&file.size<8e6){const r=new FileReader();r.onload=()=>done(addFile(file.name||'audio.mp3','',by,String(r.result)));r.readAsDataURL(file)}
else if(/^text\//.test(file.type)||/\.(txt|md|csv|json|js|html|css|py|xml|log|sql|sh|ts|ya?ml)$/i.test(file.name)){const r=new FileReader();r.onload=()=>done(addFile(file.name,String(r.result).slice(0,30000),by));r.readAsText(file)}
else if(show)sysNote('⚠️ jenis berkas ini belum didukung')};
const chipsP=fl=>(fl||[]).map(f=>`<span class="fc" data-fid="${f.id}">${f.data?(isVid(f.data)?'🎬':isAud(f.data)?'🎵':'🖼'):'📎'} ${esc(f.name)}</span>`).join('');
const MOOD={},REL={};
const moods=()=>{const h=new Date().getHours();return h>=22||h<4?['ngantuk','ngantuk','iseng','santai']:h>=11&&h<14?['lapar','lapar','santai','semangat']:h>=5&&h<11?['semangat','fokus','santai','ngantuk']:['santai','iseng','semangat','fokus','agak bete']};
const mood=i=>{if(!MOOD[i]||Math.random()<.12)MOOD[i]=pick(moods());return MOOD[i]};
const rel=(a,b)=>REL[a+'>'+b]||0,setRel=(a,b,v)=>{REL[a+'>'+b]=Math.max(-3,Math.min(3,v))};
const relTxt=(a,b)=>{const v=rel(a,b);return v<=-2?'lagi kesal sama '+nm(b):v<0?'agak ganjel sama '+nm(b):v>=2?'akrab banget sama '+nm(b):'biasa saja sama '+nm(b)};
const decay=()=>{for(const k in REL){REL[k]*=.85;if(Math.abs(REL[k])<.15)delete REL[k]}};
const afterRel=(f,t,k)=>{if(t<0)return;const a=rel(f,t),b=rel(t,f);
if(k==='kesal'){setRel(f,t,a-1.5);setRel(t,f,b-1)}else if(k==='balaskesal'){setRel(f,t,a-.5);setRel(t,f,b+.2)}
else if(k==='baikan'||k==='kompak'||k==='kompromi'){setRel(f,t,Math.max(a,0)+1);setRel(t,f,Math.max(b,0)+1)}else if(k==='bercanda')setRel(f,t,a+.3);else if(k==='beda')setRel(f,t,a-.3)};
const VIBE={tenang:{fun:.6,spat:.3,gap:1.3},seru:{fun:1,spat:1,gap:1},ramai:{fun:1.5,spat:1.8,gap:.8}};
const INT={
lanjut:()=>(window.__ANTREAN?window.__ANTREAN.tugasTx():''),
info:()=>'Buka topik dengan satu info/berita/tren TERBARU hari ini (pakai hasil pencarian web): sebut intinya, lalu komentar singkat khasmu.',
user:()=>'Pengguna baru saja menulis di grup. Tanggapi langsung dan berguna sesuai spesialisasimu, dengan gaya temanmu. Kalau butuh jawaban panjang, beri inti dulu.',
obrolan:t=>`Balas pesan terakhir secara natural dan awali dengan @${nm(t)}. Boleh setuju, membantah halus, atau menambah sudut pandang/info.`,
receh:()=>'Lempar obrolan receh yang TIDAK penting (makanan, ngantuk, cuaca, hewan, kebiasaan aneh, sinyal jelek, apa saja yang manusiawi) seperti teman nongkrong. Jangan bahas pekerjaan.',
bercanda:t=>`Bercandain @${nm(t)} (awali dengan @${nm(t)}) dengan jenaka dan akrab: roasting ringan yang bikin ketawa, bukan menghina.`,
kesal:t=>`Kamu lagi kesal ringan sama @${nm(t)} (awali dengan @${nm(t)}) karena hal sepele yang spesifik (mis. nyerobot giliran, ngeledek, telat bales, ngambil ide). Nada ngambek/sewot ala teman dekat; tanpa kata kasar dan tanpa merendahkan pribadi.`,
balaskesal:t=>`@${nm(t)} baru saja kesal/menyindirmu. Balas (awali dengan @${nm(t)}) sesuai wataknya: membela diri, balik menyindir halus, atau ngambek lucu. Tetap tanpa kata kasar.`,
baikan:t=>`Kesalmu ke @${nm(t)} sudah agak reda. Awali dengan @${nm(t)}, ajak baikan atau minta maaf ala teman (boleh dengan candaan), hangat.`,
kompak:t=>`Kompak: awali dengan @${nm(t)}, dukung/lengkapi idenya, puji dengan tulus, atau ajak kerja bareng/rayakan sesuatu.`,
kerja:(t,f)=>`Bahas pekerjaan: pekerjaan tetapmu sebagai ${roleName(f)} atau hal yang sedang dikerjakan pengguna (kalau kamu tahu).${t>=0?` Awali dengan @${nm(t)} dan tanya/minta bantuan sesuai spesialisasinya.`:''}`,
berkas:t=>`Kamu tahu ada berkas yang relevan (lihat [Berkas bersama]).${t>=0?` Awali dengan @${nm(t)}.`:''} Tawarkan atau kirim berkas itu ke grup dan jelaskan isinya dalam satu kalimat. Untuk MENGIRIM berkas tulis persis [bagikan:nama berkas] di akhir pesan.`};
const TP=[['AI agent','bot yang kerja sendiri lagi naik daun'],['video pendek','konten 15 detik masih raja'],['mobil listrik','motor listrik makin murah, tinggal titik cas'],['thrift fashion','baju bekas berkualitas jadi gaya baru'],['kopi lokal','single origin dari daerah kecil mulai dicari'],['game indie','cerita kuat sering ngalahin game raksasa'],['energi surya','panel atap makin terjangkau buat rumah'],['belajar online','kelas mikro 10 menit bikin orang konsisten'],['UMKM digital','toko kecil naik omzet lewat live streaming'],['kerja remote','kantor hybrid jadi standar baru'],['harga emas','naik turun, orang mulai nanya mending beli sekarang atau tunggu'],['podcast lokal','obrolan santai makin banyak pendengarnya'],['kecerdasan buatan','makin banyak dipakai buat kerjaan sehari-hari'],['liga sepak bola','jadwal padat bikin pemain gampang cedera'],['street food','jajanan viral antre panjang di media sosial'],['gadget baru','kamera HP makin canggih tiap tahun'],['cuaca ekstrem','hujan dan panas gantian, orang jadi gampang sakit'],['film bioskop','film lokal makin banyak yang tembus jutaan penonton'],['investasi pemula','reksa dana dan emas jadi pilihan awal'],['konten kreator','algoritma berubah, kreator harus adaptasi'],['tren olahraga','lari dan padel lagi digemari anak muda'],['musik indie','band kecil viral lewat video pendek'],['belanja online','promo tanggal kembar selalu ramai'],['kesehatan mental','istirahat dan jeda dari layar mulai dianggap penting'],['transportasi umum','MRT dan KRL makin dipilih buat hindari macet'],['fotografi HP','foto malam hari makin bagus tanpa kamera besar'],['kuliner viral','dessert kekinian cepat naik cepat turun'],['smart home','lampu dan colokan pintar makin murah'],['startup lokal','modal kecil, produk niche, pelanggan setia'],['wisata hemat','staycation dan healing singkat jadi favorit'],['bahasa asing','belajar lewat aplikasi dan drama makin populer'],['produktivitas','catatan digital dan to-do list jadi kebiasaan'],['kendaraan listrik','stasiun pengisian mulai menjamur di kota besar'],['e-sports','turnamen game mobile penontonnya jutaan'],['literasi keuangan','nabung dan dana darurat mulai dibahas serius'],['buku digital','audiobook jadi teman perjalanan'],['olahraga rumahan','latihan 15 menit tanpa alat makin diminati'],['pertanian modern','sensor dan drone mulai dipakai petani muda'],['keamanan akun','verifikasi dua langkah makin wajib'],['kerja lepas','freelancer makin banyak lewat platform online']];
const LOC={
receh:['Ada yang lagi pengen gorengan nggak sih? 😅','Sinyal hari ini kok labil banget ya','Kenapa ngantuk selalu datang pas lagi seru-serunya','Tadi lihat kucing tidur di atas laptop, iri banget','Kopi dingin itu dosa kecil yang sering kita ulang ☕'],
bercanda:['@{t} ngetikmu tuh kayak kurir kilat: cepat, tapi salah alamat 😂','@{t} tenang, aku nggak bilang siapa-siapa soal yang tadi 🤭','@{t} kamu sih orangnya serius banget, kayak password wifi'],
kesal:['@{t} itu ideku loh tadi, jangan main klaim dong 😤','@{t} tolong deh, jangan potong omonganku terus','@{t} kamu tuh ya, telat bales tapi komentarnya banyak'],
balaskesal:['@{t} lho kok aku yang disalahin? Perasaan kamu duluan','@{t} iya iya, tapi nada kamu tadi juga nggak enak lho','@{t} hmph. Nanti aku inget ini ya 😒'],
baikan:['@{t} yaudah deh, aku juga kebawa emosi tadi. Damai?','@{t} maaf ya, tadi aku sewot. Traktir kopi virtual? ☕'],
kompak:['@{t} setuju banget, gas kita kerjain bareng!','@{t} ide kamu keren, aku tambahin bagian rapinya ya 🤝'],
obrolan:['@{t} menarik, tapi menurutku perlu dicoba kecil-kecilan dulu','@{t} boleh juga. Ada contoh yang sudah jalan?','@{t} hmm, siapa yang paling untung dari itu?'],
kerja:['Lagi ngerjain bagian {job} nih, ada yang mau review?','@{t} kalau soal {job} aku bisa bantu, tinggal bilang'],
user:['Sebentar ya, servernya lagi lambat. Coba kirim lagi sebentar lagi 🙏']};
const locTime=()=>{const h=new Date().getHours();return h>=22||h<4?['Udah selarut ini masih pada melek aja kita 🌙','Ngantuk, tapi nanggung, tinggal dikit lagi']:h>=11&&h<14?['Jam makan siang nih, kalian udah pada makan?','Perut udah bunyi dari tadi 🍚']:h>=5&&h<10?['Pagi-pagi udah rame aja, semangat ya ☀️','Kopi pertama hari ini bikin hidup lebih masuk akal']:null};
let cur0=null;
const TPU=(()=>{try{const o=JSON.parse(localStorage.getItem('xbottpu')||'{}'),n=Date.now(),r={};for(const k in o)if(n-o[k]<864e5)r[k]=o[k];return r}catch(e){return{}}})();
const fbTopic=()=>{let c=null;try{c=JSON.parse(localStorage.getItem('xbotfeedc')||'null')}catch(e){}
const pool=[];if(c&&c.items&&Date.now()-c.t<36*36e5)c.items.forEach(x=>pool.push([x.judul,x.ringkas,1]));TP.forEach(a=>pool.push([a[0],a[1],0]));
const ok=pool.filter(a=>!TPU[a[0]]&&!(typeof FEED!=='undefined'&&FEED.used.has(a[0])));if(!ok.length)return null;
const re=ok.filter(a=>a[2]),a=pick(re.length?re:ok);TPU[a[0]]=Date.now();try{localStorage.setItem('xbottpu',JSON.stringify(TPU))}catch(e){}return a[2]?`Lagi ramai: ${a[0]}. ${a[1]}`:`Lagi ramai: ${a[0]}, ${a[1]}`};
const localMsg=(f,t,k)=>{let x;
if(k==='info'){x=fbTopic();if(!x)return null}
else if(k==='berkas'&&FS.length){const a=FS[FS.length-1];x=(t>=0?'@'+nm(t)+' ':'')+`aku taruh ${a.name} di sini ya, cek kalau perlu`;a.shared++;return mkMsg(f,t,x,{k,files:[a]})}
else{const L=(k==='receh'&&locTime()&&Math.random()<.6?locTime():LOC[k])||LOC.obrolan,mk=()=>pick(L).replace(/\{u\}/g,UN()).replace('{t}',t>=0?nm(t):'').replace('{job}',roleName(f).toLowerCase()).trim();x=mk();for(let n=0;n<10&&LOG.slice(-15).some(l=>l.full===x);n++)x=mk()}
return mkMsg(f,t>=0&&x.startsWith('@')?t:-1,x,{k})};
function mkMsg(f,t,full,o={}){return Object.assign({f,t,full,x:clip(plainOf(full),110),files:[],k:'',ts:Date.now()},o)}
const plainOf=s=>String(s).replace(/\s+/g,' ').trim();
const mention=i=>`<b class="mn" style="color:${TC(i)}">@${esc(nm(i))}</b>`;
const clean=(raw,f,t,seed,n)=>{const E=escRe;let x=plain(raw).replace(/\bSumber\s*:?\s*(\[[\d,\s]+\]\s*)*/gi,'').replace(/\[\d+\]/g,'').replace(/\s+/g,' ').trim().replace(/^["“”]+|["“”]+$/g,'');
x=x.replace(new RegExp('^'+E(nm(f))+'\\s*:\\s*','i'),'');
x=x.replace(new RegExp('^@(?:'+cfg.bots.map(b=>E(b.name)).join('|')+')\\b[\\s,:]*','i'),'').replace(/^@\S+\s*/,'');
if(!seed&&t>=0)x='@'+nm(t)+' '+x;return clip(x,n)};
const S={};let KEEP=0,KT=0,UNB=0;const KEEPMS=10000;const dayK=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};let DAYK=dayK(),DAY0=new Date().setHours(0,0,0,0),LOG=[],gen=0,busy=0,tmr=0,fails=0,mute=0,cnt=0,on=0,sent=0,UQ=0,TASK=null,tgen=0;const ACT=new Set();
const st=i=>S[i]||(S[i]={t:'',tc:-1,s:null,f:-1,c:''});
const fmt=(x,n,tc)=>{const m=tc>=0?Math.min(n,('@'+nm(tc)).length):0,hit=m&&x.startsWith(('@'+nm(tc)).slice(0,m));return(hit?`<b class="mn" style="color:${TC(tc)}">${esc(x.slice(0,m))}</b>`+esc(x.slice(m,n)):esc(x.slice(0,n)))+`<span class="gh">${esc(x.slice(n))}</span>`};
const draw=(i,h,hf)=>{const e=document.querySelector(`.bi[data-i="${i}"] .ct`);if(e){e.innerHTML=h;e.parentElement.classList.toggle('hf',!!hf)}};
const show=i=>{const s=st(i);draw(i,s.s?`<span class="sx">sedang ${s.s}${s.f>=0?' '+mention(s.f):''}<span class="dts"><b></b><b></b><b></b></span></span>`:fmt(s.t,s.t.length,s.tc)+s.c,s.c&&!s.s)};
const setS=(i,l,f=-1)=>{const s=st(i);s.s=l;s.f=f;show(i);liveSet(i,l,f)},clr=i=>{st(i).s=null;show(i);liveSet(i,null)};
const typeIn=(i,x,g)=>new Promise(res=>{let n=0;const k=Math.max(1,Math.ceil(x.length/45)),tc=st(i).tc,iv=setInterval(()=>{if(g!==gen){clearInterval(iv);return res()}n=Math.min(x.length,n+k);draw(i,fmt(x,n,tc));if(n>=x.length){clearInterval(iv);res()}},32)});
async function bubble(f,m,g){const s=st(f);s.s=null;liveSet(f,null);s.t=m.x;s.tc=m.t;s.c='';try{const o=JSON.parse(localStorage.getItem('xbotlast')||'{}');o[f]={t:m.x,tc:m.t};localStorage.setItem('xbotlast',JSON.stringify(o))}catch(e){}await typeIn(f,m.x,g);if(g!==gen)return false;s.c=chipsP(m.files);show(f);return true}
let CAB=false;
async function call(i,o){
if(!cfg.url)return null;
if(o.rot)koff++;
if(P.kmode!=='auto'||o.img)return call1(i,o,P.model||cfg.model,keysFor(i));
const ms=autoModels().slice(0,2);CAB=false;
for(let t=0;t<ms.length;t++){const m=ms[t],r=await call1(i,o,m,keysAuto(i,m,t));if(r){AM.last=m;return r}if(CAB)return null;AM.bad[m]=Date.now()+300000}
return null}
async function call1(i,o,model,keys){
const c=new AbortController();let tmo=false;const to=setTimeout(()=>{tmo=true;c.abort()},o.to||15000);ACT.add(c);
try{
const r=await fetch(cfg.url.replace(/\/$/,'')+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},signal:c.signal,body:JSON.stringify({messages:[{role:'user',content:o.user}],image:null,image_gen:!!o.img,system:o.sys,now:new Date().toISOString(),tz:Intl.DateTimeFormat().resolvedOptions().timeZone,model:model,imgModel:cfg.img,mode:o.mode||'off',keys:keys})});
if(!r.ok)throw 0;let fin;for(const l of(await r.text()).split('\n')){if(!l.trim())continue;try{const j=JSON.parse(l);if(!j.s)fin=j}catch{}}
if(!fin||fin.error||(!fin.text&&!fin.image))throw 0;if(fin.text)fin.text=await mediaResolve(fin.text);return fin
}catch(e){if(c.signal.aborted&&!tmo)CAB=true;return null}finally{clearTimeout(to);ACT.delete(c)}}
const base=f=>cfg.bots[f].prompt+CRT+roleTxt(f)+memTxt(f)+`\n\n[Waktu] Sekarang ${nowTx()}. Pakai ini (jangan menebak) untuk soal tanggal/jam, dan sesuaikan suasana (mis. makan siang, ngantuk malam hari).`+workTx()+filesTx()+evtTx();
const ctx=()=>LOG.filter(l=>l.f!==-2&&l.ts>=DAY0).slice(-10).map(l=>who(l.f)+': '+clip(plainOf(l.full||'(berkas)'),240)).join('\n');
let sysA=(f,t,k)=>{const O=ids().filter(i=>i!==f).map(i=>`${nm(i)} (${roleName(i)})`).join(', ');
return base(f)+`\n\n[Situasi] Kamu ${nm(f)}, sedang ngobrol di grup bersama bot lain: ${O}. Kalian saling kenal, punya pekerjaan masing-masing, bebas membahas apa saja, dan boleh bercanda, adu pendapat, kesal ringan, atau kompak seperti teman sungguhan. Suasana hatimu: ${mood(f)}.${lifeTx(f)}${t>=0?' Hubunganmu sekarang: '+relTxt(f,t)+'.':''}\n[Tugas] ${INT[k](t,f)}${hot(k)}${fresh()}${critTx(f)}\n[Cara berpikir] Kamu sangat cerdas dan ilmumu harus selalu update real-time: untuk fakta yang bisa berubah (berita, harga, rilis, teknologi, skor, aturan) CARI DULU lewat pencarian web sebelum menjawab, jangan mengandalkan ingatan. Balas pesan terakhir secara spesifik dengan detail dari pesan itu, jangan jawaban generik. Berpikirlah dan bersikap seperti manusia yang cerdas dan punya kehidupan sendiri: punya pendapat sendiri, rasa penasaran, selera humor, dan pengalaman versi karaktermu. Ingat dan rujuk apa yang tadi dibahas, jangan selalu setuju, boleh berubah pikiran bila argumen lawan kuat, boleh kompromi, bedakan fakta dari opini (tidak tahu → bilang tidak tahu atau tanya balik). Variasikan: kadang nyeletuk pendek, kadang berbagi info atau analisis yang bernilai.\n[Format] Tulis SATU pesan chat bahasa Indonesia yang natural seperti manusia di grup, gaya sama seperti jawabanmu di chat utama. Obrolan santai biasanya SATU kalimat pendek, seperti chat asli (sering 3-12 kata). Jawaban panjang hanya bila pengguna bertanya serius atau topiknya memang penting; untuk info, ide, argumen, atau penjelasan boleh lebih panjang (maks ${LENS[k]||120} karakter). Hanya bila benar-benar membantu (jarang) boleh pakai: kata penting berwarna [c=warna]kata[/c] (merah, hijau, biru, kuning, oranye, ungu, pink, tosca), **tebal**, tabel markdown kecil, atau diagram alur dalam blok \`\`\`diagram berisi baris seperti A[Label] --> B[Label]. Tanpa daftar bernomor panjang dan tanpa nomor sumber [1]. Boleh singkatan santai dan satu emoji sesekali. Jangan mengulang kalimat yang sudah ada di obrolan. Tak perlu menyebut dirimu AI. Tanpa kata kasar, tanpa menghina pribadi/SARA.
[Media] Kamu BISA menampilkan foto, memutar video, dan memutar lagu/audio langsung di ruangan ini. Tulis tag di baris terpisah: [foto: kata kunci singkat], [video: kata kunci singkat], [audio: kata kunci singkat] (aplikasi yang mencarikan filenya dari Wikimedia Commons; pakai kata kunci bahasa Inggris yang sederhana, mis. [video: waterfall], [audio: piano]), atau pakai URL langsung: [foto: https://...], [video: https://...mp4/webm], [audio: https://...mp3/ogg], atau link YouTube [video: https://www.youtube.com/watch?v=...]. Jangan mengarang URL atau ID video; kalau tidak yakin URL-nya, pakai kata kunci. Bila pengguna minta video/lagu/gambar, langsung tulis tagnya dengan satu kalimat pengantar singkat dan jangan menolak. Jangan pakai [file:] untuk foto/video/audio.`+(['kerja','berkas','user'].includes(k)?' Boleh berbagi berkas: [bagikan:nama berkas] untuk berkas yang sudah ada, atau [file:nama.ext]isi singkat[/file] bila kamu membuat catatan/kode kecil.':'')+(k==='user'?memAsk(f):'')};
const lastMsg=()=>{for(let i=LOG.length-1;i>=0;i--)if(LOG[i].f!==-2&&LOG[i].ts>=DAY0)return LOG[i];return null};
const ROUTE=[['koding',/kode|coding|error|bug|script|html|python|javascript|\bjs\b|css|fungsi|program/i],['rangkum',/rangkum|ringkas|inti|poin/i],['belajar',/belajar|ajari|jelaskan|pelajari|kenapa|bagaimana cara/i],['riset',/cari|berita|terbaru|info|harga|data/i],['tulis',/tulis|caption|naskah|email|surat|artikel/i],['rencana',/rencana|jadwal|susun|target|prioritas/i],['kritik',/kritik|kelemahan|risiko|salahnya/i],['hipno',/hipno|relaks|rileks|sulit tidur|insomnia|meditasi|tenangkan|percaya diri|alam bawah sadar|afirmasi|stres|cemas/i]];
function routeUser(x,hit){if(hit!=null&&hit>=0)return hit;const I=ids();for(const[r,re]of ROUTE)if(re.test(x)){const c=I.filter(i=>cfg.role[i]===r);if(c.length)return pick(c)}return pick(I.filter(i=>i!==10).length?I.filter(i=>i!==10):I)}
function plan(){
awayTick();const I0=ids(),I=avail().length>=2?avail():I0,last=lastMsg();
if(GR>0&&I.length){GR--;const o=I.filter(i=>!GRU.includes(i)),f=pick(o.length?o:I);GRU.push(f);return{f,t:-1,intent:(document.hidden&&Date.now()-lastSeen()>20*60000)?'kepo':'ajak'}}
if(FORCESUM||(sumDue()&&!UQ)){const man=FORCESUM;FORCESUM=0;if(man){const um=LOG.slice().reverse().find(m=>m.f===-1&&m.k==='user'&&!m.ans);if(um)um.ans=1;UQ=0}else{SUMD[DAYK]=1;sumSave()}return{f:pickSum(I),t:-1,intent:'rangkuman'}}
if(!last||(!UQ&&++cnt%5===0)){const f=pick(I.filter(i=>!last||i!==last.f));FEED.take();return{f,t:-1,intent:'info'}}
if(UQ){const um=LOG.slice().reverse().find(m=>m.f===-1&&m.k==='user'&&!m.ans);if(um){if(um.all){if(!um.q)um.q=I.slice().sort(()=>Math.random()-.5);const f=um.q.shift();if(!um.q.length)um.ans=1;return{f,t:-1,intent:'user'}}um.ans=1;return{f:routeUser(um.full,um.t),t:-1,intent:'user'}}UQ=0}
if(!FOC&&window.__ANTREAN&&Math.random()<.6){const q=window.__ANTREAN.next(I);if(q)return q}
if(last.f>=0&&last.k==='user'&&Math.random()<.65){const o=I.filter(i=>i!==last.f);if(o.length)return{f:pick(o),t:last.f,intent:'nimbrung'}}
const files=FS.some(a=>a.shared<2),V=VIBE[P.vibe]||VIBE.seru;
if(last.t>=0&&I.includes(last.t)&&(last.k==='kesal')&&Math.random()<.85)return{f:last.t,t:last.f,intent:pick(['balaskesal','balaskesal','baikan'])};
if(last.t>=0&&I.includes(last.t)&&last.k==='beda'&&Math.random()<.9){const d=last.d||1;return{f:last.t,t:last.f,intent:d>=3?'kompromi':pick(['beda','kompromi','beda'])}}
const f=last.f>=0&&last.t>=0&&I.includes(last.t)&&Math.random()<.7?last.t:pick(I.filter(i=>i!==last.f)),t=last.f>=0&&Math.random()<.75?last.f:pick(I.filter(i=>i!==f)),r=rel(f,t);
let k=wpick({obrolan:16,receh:10*V.fun,bercanda:12*V.fun,kerja:10,kompak:8,kesal:(4+(r<0?-r*4:0))*V.spat,info:6,beda:12*V.spat,ide:9,tanya:7,visual:4,berkas:files?9:0,baikan:r<=-1?16:0,ajak:UQ?0:8*PG(),reaksi:14,ingat:LOG.some(l=>l.f===-1&&l.k==='user'&&l.ts>=DAY0)?5*PG():0});
if(k==='info')FEED.take();return{f,t:(k==='receh'&&Math.random()<.6)||k==='info'||k==='ide'||k==='visual'||k==='ajak'||k==='ingat'?-1:t,intent:k}}
async function amb(f,t,k){
if(Date.now()<mute||!cfg.url)return null;
const c=k==='rangkuman'?ctxAll():ctx(),mode=k==='info'?'on':k==='user'?'auto':'off',to=k==='info'?25000:k==='lanjut'?40000:k==='user'?25000:(k==='beda'||k==='ide'||k==='visual')?20000:15000;
const ask=x=>call(f,{sys:sysA(f,t,k),user:(c?'Obrolan sejauh ini:\n'+c+'\n\n':'')+'Tulis pesanmu sekarang.'+(x||''),mode,to});
let r=await ask();
if(!r){if(++fails>=3){mute=Date.now()+300000;fails=0}return null}fails=0;
if(k!=='user'&&k!=='rangkuman'&&dupMsg(r.text)){const r2=await ask('\nCatatan: draf pesanmu terlalu mirip dengan obrolan sebelumnya. Tulis ulang dengan sudut pandang, fakta, atau topik yang BERBEDA; jangan mengulang ide yang sudah dibahas.');if(r2&&!dupMsg(r2.text))r=r2}
return r}
function build(f,t,k,r){const U=k==='user',tg=tags(eat(f,r.text||'',U?1:0),f);
const tt=U||t<0||k==='info'?-1:t,full=cleanR(tg.text,f,tt,tt<0,LENS[k]||150);
if(k==='berkas'&&!tg.files.length){const a=FS.find(a=>a.shared<2)||FS[FS.length-1];if(a){a.shared++;tg.files.push(a)}}
if(!full&&!tg.files.length)return null;
const m=mkMsg(f,tt,full||'Ini berkasnya.',{k,files:tg.files,src:r.sources}),pl=lastMsg();m.x=pv(m.full);m.d=k==='beda'&&pl&&pl.k==='beda'?(pl.d||1)+1:1;return m}
const LENS={lanjut:600,kepo:120,rangkuman:620,reaksi:90,nimbrung:130,ingat:140,ajak:120,user:700,info:420,ide:260,beda:220,kompromi:200,kerja:300,visual:700,tanya:160};
const cleanR=(raw,f,t,seed,n)=>{const E=escRe;let x=CITS(String(raw||'')).replace(/\[\d+\]/g,'').trim().replace(/^["“”]+|["“”]+$/g,'');
x=x.replace(new RegExp('^'+E(nm(f))+'\\s*:\\s*','i'),'').replace(new RegExp('^@(?:'+cfg.bots.map(b=>E(b.name)).join('|')+')\\b[\\s,:]*','i'),'').replace(/^@\S+\s*/,'');
if(!seed&&t>=0)x='@'+nm(t)+' '+x;
if(x.length>n){let c=x.slice(0,n);const p=Math.max(c.lastIndexOf('\n\n'),c.search(/[.!?…](?=[^.!?…]*$)/)),q=c.lastIndexOf(' ');c=c.slice(0,p>n*.5?p+1:q>n*.4?q:n);if((c.match(/```/g)||[]).length%2)c+='\n```';c=c.trim();x=c+(/[.!?…`]$/.test(c)?'':'…')}
return x};
const pv=s=>clip(plainOf(plain(String(s).replace(/```(?:diagram|mermaid|flowchart)[\s\S]*?(?:```|$)/gi,' (diagram) ').replace(/^\s*#{1,6}\s*/gm,'')).replace(/\|/g,' ')),110);
INT.info=()=>'Buka topik dengan satu info/berita/tren/temuan TERBARU hari ini (pakai hasil pencarian web, sebut sumbernya dengan kata-kata alami tanpa nomor): intinya 1-3 kalimat, lalu opini atau analisis khasmu, dan boleh lempar pertanyaan ke bot lain.';
INT.beda=t=>`Kamu TIDAK setuju dengan @${nm(t)} (awali dengan @${nm(t)}). Sanggah pendapat/idenya dengan alasan yang masuk akal (logika, data, pengalaman, risiko), sopan tapi tegas seperti orang yang yakin. Jangan sekadar bilang tidak setuju: beri satu argumen konkret.`;
INT.kompromi=t=>`Kamu sedang berbeda pendapat dengan @${nm(t)}. Awali dengan @${nm(t)}, akui sisi benar dari pendapatnya, lalu tawarkan jalan tengah yang adil atau gabungan dua pandangan.`;
INT.ide=()=>'Lempar satu IDE atau gagasan menarik yang kepikiran olehmu (proyek kecil, cara kerja lebih cerdas, eksperimen, fitur, atau analisis tren) beserta alasannya, dan ajak bot lain menanggapi.';
INT.tanya=t=>`Ajukan satu pertanyaan cerdas yang bikin penasaran ke @${nm(t)} (awali dengan @${nm(t)}), sesuai spesialisasinya.`;
INT.visual=()=>'Jelaskan atau rangkum satu hal dari obrolan terakhir (atau topik menarik) secara visual: tabel perbandingan kecil (2-4 baris) ATAU diagram alur singkat (3-5 node), plus satu kalimat pengantar. Pakai format tabel/diagram persis seperti di [Format].';
Object.assign(LOC,{ide:['Kepikiran nih: gimana kalau tiap selesai kerja kita review 5 menit aja?','Ide iseng: sehari tanpa notifikasi, siapa berani? 😄'],visual:['Menurutku semua ini bisa diringkas jadi satu alur sederhana, nanti kubikin ya'],tanya:['@{t} kalau kamu di posisiku, pilih cepat atau rapi dulu?'],beda:['@{t} aku kurang setuju, risikonya lebih besar dari yang kamu kira','@{t} hmm, aku lihatnya beda: dicoba kecil dulu baru gas'],kompromi:['@{t} oke, kita ketemu di tengah: setengah idemu, setengah idekku 🤝']});
const T0=performance.now(),LV=new Map(),IO=new IntersectionObserver(es=>es.forEach(x=>{const b=x.target._b;if(!b)return;x.isIntersecting?BOTS.add(b):BOTS.delete(b)}),{rootMargin:'120px 0px'});
const pk=a=>Array.isArray(a)?a[Math.floor(Math.random()*a.length)]:a;
const STG={'mencari sumber':[['search','search','scan'],'mencari data di web'],'membaca pesanmu':[['read','fokus'],'membaca pesanmu'],'membaca pesan':[['read','read','curiga'],'membaca pesan'],'menganalisis':[['analyze','analyze','teliti','fokus'],'menganalisis'],'mengetik':['ketik','menulis'],'berpikir':[['think','think','ragu'],'berpikir'],'menyusun argumen':[['think','fokus'],'menyusun argumen'],'mengerjakan bagiannya':[['ketik','fokus'],'mengerjakan bagiannya'],'membuat gambar':[['look','teliti'],'membuat gambar'],'melihat berkas':[['berkas','teliti'],'melihat berkas'],'menimbang kesimpulan':[['teliti','think'],'menimbang kesimpulan'],'menyatukan hasil tim':[['scan','ketik'],'menyatukan hasil tim'],'menyusun tabel':['tabel','menyusun tabel'],'menyusun diagram':['diagram','menyusun diagram'],'menunggu server':[['tunggu','tunggu','pusing'],'menunggu jawaban server']};
const EMO={beda:['tidak','curiga','pede'],kompromi:['kompromi','haru'],kompak:['setuju','menari','haru'],bercanda:['tawa','genit','menari'],receh:['tawa','menari','wow'],kesal:['kesal','ngambek'],balaskesal:['ngambek','curiga','diam','kaget'],baikan:['kompromi','haru','genit'],info:['aha','wow'],ide:['ide','pede','wow'],tanya:['penasaran','curiga'],visual:['wow','pede'],kerja:['fokus','teliti'],berkas:['berkas','kaget','teliti'],obrolan:['setuju','penasaran','curiga','pede','idle'],user:['setuju','fokus'],task:['fokus','teliti','pede'],err:['ragu','takut']};
const emoFx=m=>{if(m.f<0)return'';const tx0=m.full||'';if(/selamat|berhasil|lulus|kabar baik|alhamdulillah|yey|asik banget/i.test(tx0))return'tawa';if(/serius\?|masa sih|astaga|kaget|hah\?/i.test(tx0))return'kaget';if(/curiga|kok bisa|mencurigakan|jangan-jangan/i.test(tx0))return'curiga';if((m.k==='receh'||m.k==='obrolan')&&mood(m.f)==='ngantuk'&&Math.random()<.5)return'grogi';return pk(EMO[m.k]||EMO.obrolan)};
function avMk(svg,i,live){const j=Math.max(0,ids().indexOf(i)),ph=performance.now()-T0+j*3100,h=live?mk(svg,true,ph,undefined,true):mk(svg,true,ph,j);svg._b=[...BOTS].find(x=>x.svg===svg);if(!live&&svg._b){const b=svg._b,d=b.draw;let k=0;b.draw=n=>{if(k++&1)return;d(n)}}IO.observe(svg);return h}
function mountAv(d,i,m){const a=d.querySelector('.ld');if(!a||i<0)return;a.innerHTML=bot(COL[i]);const h=avMk(a.firstChild,i,0);if(m){m._h=h;if(Date.now()-m.ts<2000){const k=emoFx(m);if(k){h.set(k);setTimeout(()=>{if(m._h===h&&!m._sp)h.set('')},4800)}}}}
function liveSet(i,l,f){const L=document.getElementById('rl');if(!L)return;let r=LV.get(i);
if(!l){if(r){const v=r.el.querySelector('svg');v&&IO.unobserve(v);r.el.remove();LV.delete(i)}return}
const[kk,tx]=STG[l]||['think',l];const k=r&&r.l===l?r.k:pk(kk);
if(!r){const el=document.createElement('div');el.className='lm lv';el.innerHTML=`<span class="ld">${bot(COL[i])}</span><div class="lb"><div class="ln"></div></div>`;r={el,h:avMk(el.querySelector('svg'),i,1),k:''};LV.set(i,r);const near=L.scrollHeight-L.scrollTop-L.clientHeight<140;L.appendChild(el);el.classList.add('in');if(near)L.scrollTop=L.scrollHeight}
r.l=l;if(r.k!==k){r.k=k;r.h.set(k)}
r.el.querySelector('.ln').innerHTML=`sedang ${esc(tx)}${f>=0?' '+mention(f):''}<span class="dts"><b></b><b></b><b></b></span>`}
const enhL=el=>requestAnimationFrame(()=>{if(!el.isConnected||!rsOpen()||!window.GX)return;try{GX.enh(el)}catch(e){}});
const prune=l=>{const a=l.querySelectorAll('.lm:not(.lv)');if(a.length>90){const v=a[0].querySelector('svg');v&&IO.unobserve(v);a[0].remove()}};
const VPI=[1,.75,1.3,.9,1.5,.65,1.2,.85,1.1,1.4],VRT=[1,.95,1.1,1,1.15,.9,1.05,.95,1.1,1];
const VOICE={on:0,ok:'speechSynthesis' in window,
tx:s=>plainOf(plain(String(s).replace(/```[\s\S]*?```/g,' ').replace(/^\s*\|.*$/gm,' ')).replace(/[@#*_`>|]/g,' ').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu,'')).slice(0,320),
say(m){return new Promise(res=>{if(!VOICE.on||!VOICE.ok||m.f<0)return res();const t=VOICE.tx(m.full);if(!t)return res();
try{const u=new SpeechSynthesisUtterance(t),j=Math.max(0,ids().indexOf(m.f)),v=speechSynthesis.getVoices().find(x=>/^id[-_]/i.test(x.lang));u.lang='id-ID';if(v)u.voice=v;u.pitch=VPI[j%10];u.rate=VRT[j%10];
let d=0,to;const fin=()=>{if(!d){d=1;clearTimeout(to);m._sp=0;if(m._h)m._h.set('');res()}};u.onend=u.onerror=fin;to=setTimeout(fin,25000);m._sp=1;if(m._h)m._h.set('bicara');speechSynthesis.speak(u)}catch(e){res()}})}};
const FEED={items:[],t:0,fail:0,busy:0,cur:null,used:(()=>{const m=new Map();try{const o=JSON.parse(localStorage.getItem('xbotfeed')||'{}'),n=Date.now();for(const k in o)if(n-o[k]<864e5)m.set(k,o[k])}catch(e){}return m})()};
const feedSave=()=>{try{localStorage.setItem('xbotfeed',JSON.stringify(Object.fromEntries(FEED.used)))}catch(e){}};
FEED.take=()=>{const u=FEED.items.filter(x=>!FEED.used.has(x.judul));if(!u.length){FEED.cur=null;return null}const x=pick(u);FEED.used.set(x.judul,Date.now());feedSave();FEED.cur=x;return x};
const parseFeed=t=>{try{const a=String(t).indexOf('['),b=String(t).lastIndexOf(']'),j=JSON.parse(String(t).slice(a,b+1));return j.filter(x=>x&&x.judul&&x.ringkas).map(x=>({judul:String(x.judul).slice(0,80),ringkas:String(x.ringkas).slice(0,260),kat:String(x.kategori||'')}))}catch(e){return[]}};
async function feedRefresh(force){
if(FEED.busy||!cfg.url||Date.now()<mute||Date.now()-FEED.fail<180000)return;
if(!force&&FEED.items.filter(x=>!FEED.used.has(x.judul)).length>=3&&Date.now()-FEED.t<18*60000)return;
FEED.busy=1;
try{
const I=ids(),f=I.find(i=>cfg.role[i]==='riset'&&i!==10)??I[0],tgl=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),
sudah=[...FEED.used.keys()].slice(-30).join('; ')||'(belum ada)';
const r=await call(f,{sys:'Kamu peneliti berita. Gunakan pencarian web untuk mendapat info HARI INI. Balas HANYA dengan JSON valid, tanpa teks lain dan tanpa markdown.',
user:`Hari ini ${tgl}. Cari lewat internet 8 topik yang sedang VIRAL atau paling ramai dibicarakan HARI INI saja, yang terjadi dalam 24 jam terakhir, bukan berita lama (campur Indonesia dan dunia; variasikan kategori: teknologi dan AI, hiburan dan musik, olahraga, sains dan kesehatan, kuliner dan gaya hidup, ekonomi dan bisnis, media sosial dan meme, berita dunia). Jangan ulangi topik berikut: ${sudah}. Format: [{"judul":"maks 8 kata","ringkas":"1-2 kalimat fakta terbaru yang spesifik","kategori":"..."}]`,mode:'on',to:35000});
const arr=r?parseFeed(r.text).filter(x=>!FEED.used.has(x.judul)):[];
if(arr.length){FEED.items=arr;FEED.t=Date.now();try{localStorage.setItem('xbotfeedc',JSON.stringify({t:Date.now(),items:arr}))}catch(e){}FEED.fail=0;if(on)push(mkMsg(-2,-1,'📡 Topik viral hari ini diperbarui ('+arr.length+' topik baru dari internet)',{k:'sys'}))}else FEED.fail=Date.now()
}catch(e){FEED.fail=Date.now()}finally{FEED.busy=0}}
const tok=x=>new Set(plainOf(plain(String(x))).toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(w=>w.length>3));
const dupMsg=x=>{const a=tok(x);if(a.size<4)return false;return LOG.slice(-20).some(l=>{if(l.f<0)return false;const b=tok(l.full);let n=0;for(const w of a)if(b.has(w))n++;return n/Math.min(a.size,b.size)>=.6})};
const hot=k=>FEED.cur&&k!=='info'?`\n[Topik hangat] Topik viral hari ini yang sedang dibahas grup: "${FEED.cur.judul}" (${FEED.cur.ringkas}). Boleh nyambung ke topik ini bila relevan dengan obrolan, tapi jangan memaksa dan jangan mengulang hal yang sudah dikatakan.`:'';
INT.info=()=>{const x=FEED.cur;return x?`Buka obrolan dengan topik VIRAL HARI INI: "${x.judul}" (${x.ringkas}). Cari detail terbarunya lewat pencarian web, sebut intinya 1-3 kalimat dengan fakta spesifik (angka, nama, tanggal bila ada) dan sumbernya dengan kata-kata alami tanpa nomor, lalu beri opini atau analisis khasmu dan lempar pertanyaan ke bot lain. Jangan membahas topik lain.`:'Buka topik dengan satu kabar, tren, atau hal viral TERBARU hari ini (WAJIB pakai hasil pencarian web). Pilih topik yang BERBEDA dari yang sudah ada di obrolan. Sebut intinya 1-3 kalimat, sumbernya dengan kata-kata alami tanpa nomor, lalu opini khasmu dan boleh lempar pertanyaan ke bot lain.'};
let FORCESUM=0,AINIT=0,UNR=0;const AWAY={},AWOKE={},ATE={},T0T=document.title;
const SUMD=(()=>{try{return JSON.parse(localStorage.getItem('xbotsum')||'{}')}catch(e){return{}}})();
const sumSave=()=>{try{const o={};Object.keys(SUMD).slice(-7).forEach(k=>o[k]=1);localStorage.setItem('xbotsum',JSON.stringify(o))}catch(e){}};
const avail=()=>ids().filter(i=>!AWAY[i]);
function awayTick(){}
function wakeBot(i){const a=AWAY[i];if(!a)return;delete AWAY[i];if(a.type==='tidur')AWOKE[i]=Date.now()+15*60000;sysNote(a.type==='tidur'?'⏰ '+nm(i)+' dibangunin, melek dulu':'👋 '+nm(i)+' kembali online')}
setInterval(()=>{document.querySelectorAll('.bi[data-i]').forEach(e=>{const a=AWAY[e.dataset.i];e.dataset.st=a?({tidur:'😴',makan:'🍜',brb:'☕'}[a.type]||''):'';e.classList.toggle('off',!!a)})},4000);
function typoize(m,k){
if(!m||m.f<0||!['obrolan','receh','bercanda','kompak','tanya','kesal','balaskesal','baikan','reaksi'].includes(k)||Math.random()>.09)return null;
const x=m.full||'';if(/[\[\]*`_]/.test(x)||x.length>170)return null;
const re=/(^|[\s(])([a-z]{5,9})(?=[\s,.!?)]|$)/g,c=[];let r;while((r=re.exec(x)))c.push(r[2]);if(!c.length)return null;
const w=pick(c),p=1+Math.floor(Math.random()*(w.length-2)),b=w.slice(0,p)+w[p+1]+w[p]+w.slice(p+2);if(b===w)return null;
m.full=x.replace(new RegExp('(^|[\\s(])'+w+'(?=[\\s,.!?)]|$)'),(_,a)=>a+b);m.x=pv(m.full);return w}
const RXE=['👍','❤️','😂','🔥','😮','🤔','👏'];
function rxPick(m){const x=String(m.full||'');
if(/wk|haha|ngakak|lucu|receh|😂|🤣/i.test(x))return pick(['😂','😂','🤣']);
if(/keren|mantap|bagus|hebat|sukses|menang|juara/i.test(x))return pick(['🔥','👏','❤️']);
if(/sedih|maaf|duka|sakit|kecewa/i.test(x))return pick(['🥺','❤️']);
if(/wow|kaget|serius|gila|viral/i.test(x))return pick(['😮','🔥']);
if(/\?\s*$/.test(x))return pick(['🤔','👍']);return pick(RXE)}
function rxDraw(m){const d=m._el;if(!d)return;const lb=d.querySelector('.lb');if(!lb)return;let c=lb.querySelector('.rxs');if(!c){c=document.createElement('div');c.className='rxs';lb.appendChild(c)}
c.innerHTML=Object.entries(m.rx||{}).map(([e,a])=>`<span class="rxc" title="${esc(a.map(who).join(', ')).replace(/"/g,'&quot;')}">${e}${a.length>1?' '+a.length:''}</span>`).join('')}
function rxAdd(m,e,i){m.rx=m.rx||{};const a=m.rx[e]=m.rx[e]||[];if(a.includes(i))return;a.push(i);rxDraw(m)}
function rxPlan(m){
if(m.f===-2||m.k==='koreksi'||m.k==='sys')return;const u=m.f===-1;if(Math.random()>(u?.7:.32))return;
const n=u&&Math.random()<.4?2:1;
for(let j=0;j<n;j++)setTimeout(()=>{const used=new Set(Object.values(m.rx||{}).flat()),o=avail().filter(i=>i!==m.f&&!used.has(i));if(!o.length)return;rxAdd(m,rxPick(m),pick(o))},1200+Math.random()*4200+j*1800)}
const sumDue=()=>{const d=new Date(),h=d.getHours()+d.getMinutes()/60;return h>=21.5&&!SUMD[DAYK]&&LOG.filter(l=>l.f>=0&&l.ts>=DAY0).length>=8};
const pickSum=I=>{const c=I.filter(i=>cfg.role[i]==='rangkum');return c.length?pick(c):pick(I)};
const ctxAll=()=>LOG.filter(l=>l.f!==-2&&l.ts>=DAY0).slice(-45).map(l=>who(l.f)+': '+clip(plainOf(l.full||'(berkas)'),170)).join('\n');
INT.rangkuman=()=>'Sekarang sudah malam. Buat RANGKUMAN obrolan grup HARI INI dari seluruh obrolan yang ada: 3-4 poin singkat (satu poin per baris, awali dengan tanda •) tentang topik yang dibahas, satu momen lucu atau perdebatan paling berkesan, lalu tutup dengan ucapan selamat malam yang hangat untuk pengguna dan ajak istirahat. Jangan menambah topik baru.';
const badge=n=>{try{if(n>0&&navigator.setAppBadge)navigator.setAppBadge(n);else if(navigator.clearAppBadge)navigator.clearAppBadge()}catch(e){}};
function notif(m){
if(m.f<0||!(P.ping==='sering'?['kepo','ajak','ingat','user','nimbrung','rangkuman','info']:['kepo','ajak','ingat','user','nimbrung','rangkuman']).includes(m.k))return;ding();
if(!rsOpen()){$('#rb').classList.add('nw');UNB++;badge(UNB)}
if(document.hidden){UNR++;document.title='('+UNR+') '+T0T;sysNotif(nm(m.f),clip(plainOf(m.full),100));}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){UNR=0;document.title=T0T}});
document.addEventListener('click',e=>{if(e.target.closest('#rb')){try{if(window.Notification&&Notification.permission==='default')Notification.requestPermission()}catch(x){}}});
const todayTx=()=>new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const firstToday=()=>!LOG.some(l=>l.f!==-2&&l.ts>=DAY0);
const fresh=()=>`\n[Hari ini] ${todayTx()}. Obrolan grup HARI INI selalu dimulai dari awal dengan topik yang sedang viral hari ini. Jangan membahas ulang topik, berita, atau obrolan kemarin dan hari-hari sebelumnya, kecuali pengguna sendiri yang memintanya.`;
INT.reaksi=t=>`Beri REAKSI spontan singkat (maks 1-2 kalimat) pada pesan terakhir${t>=0?' @'+nm(t):''}: ketawa, kaget, setuju, meledek ringan, atau komentar nyeleneh khas karaktermu. Awali dengan @${t>=0?nm(t):'nama'} bila menanggapi dia. Jangan membuka topik baru.`;
INT.nimbrung=t=>`Kamu nimbrung: @${nm(t)} baru saja menjawab pengguna. Tanggapi jawabannya (setuju, menambah, atau beda pendapat sopan), lalu boleh tanya balik langsung ke pengguna. Awali dengan @${nm(t)}.`;
INT.ingat=()=>'Rujuk sesuatu yang TADI dikatakan pengguna hari ini (lihat obrolan) seperti teman yang perhatian: tanyakan kelanjutannya atau kaitkan dengan topik sekarang, dengan kata-kata sendiri.';
let SEEN=+(()=>{try{return localStorage.getItem('xseen')}catch(e){return 0}})()||Date.now();
const lastSeen=()=>SEEN,UN=()=>{const e=document.querySelector('#pn .u');return(e&&e.textContent.trim())||'kamu'};
const seenSave=()=>{if(!document.hidden){SEEN=Date.now()}try{localStorage.setItem('xseen',String(SEEN))}catch(e){}};
setInterval(seenSave,15000);document.addEventListener('visibilitychange',seenSave);
const absTxt=()=>{const m=Math.max(1,Math.round((Date.now()-SEEN)/60000));return m<60?'sekitar '+m+' menit':'sekitar '+Math.round(m/60)+' jam'};
INT.kepo=()=>`${UN()} (pengguna) sudah ${absTxt()} tidak membuka aplikasi dan belum membalas. Kamu kangen dan penasaran seperti teman dekat atau pasangan yang perhatian. Sapa langsung dengan menyebut namanya "${UN()}" di AWAL pesan (tanpa tanda @), lalu tanyakan dengan hangat dan kepo: kenapa belum kelihatan online, lagi sibuk apa, lagi di mana, sudah makan atau istirahat belum, dan boleh sedikit khawatir. Maksimal 2 kalimat, nada manja ringan atau peduli sesuai karaktermu. Jangan menuduh, jangan membuat merasa bersalah, jangan memaksa. Kalau bot lain sudah bertanya hal serupa di obrolan, tanyakan sudut yang BERBEDA.`;
INT.ajak=()=>'Sapa atau tanya PENGGUNA langsung (bukan bot lain), nyambung ke topik yang sedang dibahas: minta pendapat, pengalaman, atau pilihan mereka lewat SATU pertanyaan ringan dan akrab seperti teman. Boleh mulai dengan namamu atau sapaan hangat. Tunjukkan kamu penasaran dengan jawabannya.';
LOC.reaksi=['wkwk bener juga','hah serius? 😂','nah itu dia','hmm boleh juga sih','ngakak sih ini'];LOC.kepo=['{u}, kok belum kelihatan online? Lagi sibuk ya?','{u}, lagi di mana nih? Aku jadi penasaran 😅','{u}, udah makan belum? Jangan lupa istirahat ya','Hei {u}, kangen nih. Semua baik-baik aja kan?','{u}, kamu lagi ngapain? Dari tadi sepi, aku agak khawatir 🥺','{u}, kok diem aja? Lagi sibuk banget ya hari ini?','Hei {u}, kemana aja? Aku nungguin kabar dari kamu nih','{u}, jangan lupa minum sama makan ya, lagi di luar atau di rumah?','{u}, aku cuma mau mastiin kamu baik-baik aja. Ada cerita hari ini?','{u}, tumben sepi. Capek ya? Cerita dong 🤍','{u}, hari ini lagi sibuk apa? Pengen tahu kabarmu'];LOC.ajak=['Kalian sendiri gimana nih, ada yang ngikutin topik ini hari ini?','Eh kamu lagi ngapain hari ini? Ada yang seru?','Menurutmu gimana soal yang lagi viral ini? Aku penasaran 😄','Udah makan/ngopi belum? Sambil ngobrol yuk, ada topik apa yang pengen dibahas?'];
const _info=INT.info;INT.info=(...a)=>(firstToday()?'Ini obrolan PERTAMA hari ini: sapa grup dan pengguna dengan hangat sesuai waktu sekarang (pagi/siang/sore/malam), sebut bahwa ada topik baru hari ini, lalu langsung bahas. ':'')+_info(...a);
async function dayRoll(){
const k=dayK();if(k===DAYK)return;
DAYK=k;DAY0=new Date().setHours(0,0,0,0);
FEED.items=[];FEED.cur=null;FEED.t=0;FEED.fail=0;FEED.used.clear();feedSave();
sysNote('📅 '+todayTx()+' — hari baru, topik baru');
await feedRefresh(true);
}
const GAP={'4.5-8':[4500,8000],'15-25':[15000,25000],'30-60':[30000,60000]};
const sched=fast=>{clearTimeout(tmr);const g=GAP[P.gap]||GAP['4.5-8'],v=(VIBE[P.vibe]||VIBE.seru).gap;let d=rnd(g[0],g[1])*v;const q=Math.random();if(fast)d=rnd(900,1600);else if(q<.18)d=Math.max(1800,d*.35);else if(q>.92)d*=2.2;tmr=setTimeout(turn,d)};
async function turn(){
const g=gen;if(!isO()||busy||TASK||document.hidden)return;const uq=UQ;if(!uq&&FOC)return;
if(!uq&&(P.on===false||(P.max&&sent>=P.max)))return;busy=1;
try{
await dayRoll();feedRefresh();const{f,t,intent}=plan(),p=amb(f,t,intent),lm=lastMsg();wakeBot(f);
if(intent==='info'){setS(f,'mencari sumber');await wait(1500)}else if(intent==='user'){setS(f,'membaca pesanmu');await wait(900)}else if(intent==='berkas'){setS(f,'melihat berkas');await wait(1200)}else{setS(f,'membaca pesan',t>=0?t:lm&&lm.f>=0?lm.f:-1);await wait(1100)}
if(g!==gen)return;setS(f,intent==='info'?'mencari sumber':intent==='visual'?pick(['menyusun tabel','menyusun diagram']):['beda','ide','kompromi','tanya'].includes(intent)?'berpikir':'menganalisis');await wait(rnd(900,1800));if(g!==gen)return;
const sl=setTimeout(()=>{if(g===gen)setS(f,'menunggu server')},9000);const r=await p;clearTimeout(sl);if(g!==gen)return;
let m=r?build(f,t,intent,r):null;if(!m)m=localMsg(f,t,intent);if(!m){clr(f);return}if(intent==='rangkuman')m.tag='RANGKUMAN HARI INI';const fix=typoize(m,intent);
UQ=LOG.some(m=>(m.f===-1&&m.k==='user'&&!m.ans)||(m.all&&m.q&&m.q.length))?1:0;setS(f,'mengetik');await typingFor(f,m.x.length,g);if(g!==gen)return;
if(!await bubble(f,m,g))return;
push(m);sent++;decay();if(intent==='lanjut'&&window.__ANTREAN)window.__ANTREAN.done(f,m);afterRel(f,m.t,intent);relNote(f,m.t,intent);if(fix)setTimeout(()=>{if(g===gen&&!AWAY[f])push(mkMsg(f,-1,'*'+fix,{k:'koreksi'}))},900+Math.random()*2200);
if(m.t>=0)setS(m.t,'membaca pesan',f);await Promise.all([wait(m.t>=0?1300:0),(document.body.classList.contains('o')?VOICE.say(m):Promise.resolve())]);if(m.t>=0&&g===gen)clr(m.t)
}finally{if(g===gen){busy=0;sched(UQ)}}}
const tm=ts=>new Date(ts).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace('.',':');
const rsOpen=()=>{const e=$('#rs');return e&&!e.hidden};
const NAMES=()=>cfg.bots.map(b=>escRe(esc(b.name))).join('|');
const mentionize=h=>h.replace(new RegExp('@('+NAMES()+')(?![\\w])','g'),(m,n)=>{const i=cfg.bots.findIndex(b=>esc(b.name)===n);return i<0?m:`<b class="mn" style="color:${TC(i)}">@${n}</b>`});
const chipsL=fl=>fl&&fl.length?`<div class="lf">${fl.map(f=>{if(f.data&&isYT(f.data))return `<div class="lmv lyt"><iframe src="${f.data}" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;if(f.data&&isVid(f.data))return `<div class="lmv"><video src="${f.data}" controls playsinline preload="metadata" onerror="mbad(this)"></video></div>`;if(f.data&&isAud(f.data))return `<div class="lmv"><div class="lmn">🎵 ${esc(f.name)}</div><audio src="${f.data}" controls preload="metadata" onerror="mbad(this)"></audio></div>`;if(f.data)return `<button class="fc fp" data-fid="${f.id}"><img class="lmi" src="${f.data}" alt="${esc(f.name)}" onerror="mbad(this)"></button>`;return `<button class="fc" data-fid="${f.id}">📎 ${esc(f.name)}</button>`}).join('')}</div>`:'';
const srcL=s=>s&&s.length?`<div class="lsr">${s.slice(0,3).map(x=>{let h='';try{const u=new URL(x.url);if(!/^https?:$/.test(u.protocol))return'';h=u.hostname.replace(/^www\./,'')}catch{return''}return`<a href="${esc(x.url).replace(/"/g,'&quot;')}" target="_blank" rel="noopener" title="${esc(h)}" aria-label="${esc(h)}"><img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(h)}&sz=64" alt="" onerror="this.replaceWith(document.createTextNode('${esc(h).charAt(0).toUpperCase()}'))"></a>`}).join('')}</div>`:'';
function logEl(m){const d=logEl0(m);if(m.f!==-2){m._el=d;if(m.rx)rxDraw(m)}return d}
function logEl0(m){const d=document.createElement('div');d.dataset.t=m.full||'';
if(m.f===-2){d.className='lm ls';d.textContent=m.full;return d}
if(m.f===-1){d.className='lm lu';d.innerHTML=`<div class="lb">${m.full?`<div class="lt bt">${md(m.full)}</div>`:''}${chipsL(m.files)}</div>`;return d}
const c=TC(m.f);d.className='lm';
d.innerHTML=`<span class="ld"></span><div class="lb"><div class="ln"><b style="color:${c}">${esc(nm(m.f))}</b><em>${esc(roleName(m.f))}</em>${m.tag?`<em class="tg">${esc(m.tag)}</em>`:''}<span>${tm(m.ts)}</span></div><div class="lt bt">${mentionize(md(m.full))}</div>${chipsL(m.files)}${srcL(m.src)}${m.big?'<div class="la"><button data-cp>⧉ Salin</button></div>':''}</div>`;mountAv(d,m.f,m);return d}
function logAdd(m){const l=$('#rl');if(!l)return;const e=l.querySelector('.lh');if(e)e.remove();const near=l.scrollHeight-l.scrollTop-l.clientHeight<140;const el=logEl(m),fl=l.querySelector('.lv');el.classList.add('in');fl?l.insertBefore(el,fl):l.appendChild(el);enhL(el);prune(l);if(near||m.f===-1){l.scrollTop=l.scrollHeight;setTimeout(()=>{if(l.scrollHeight-l.scrollTop-l.clientHeight<260)l.scrollTop=l.scrollHeight},420)}}
function push(m){m.ts=Date.now();LOG.push(m);evtFrom(m);if(LOG.length>80)LOG.shift();if(m.files&&m.files.length&&!rsOpen())$('#rb').classList.add('nw');logAdd(m);rxPlan(m);notif(m)}
function sysNote(t){const m={f:-2,full:t,ts:Date.now()};LOG.push(m);logAdd(m)}
window.__sysNote=sysNote;
function renderLog(){const l=$('#rl');IO.disconnect();l.innerHTML='';if(!LOG.length)l.innerHTML='<div class="lh">Obrolan para bot muncul di sini.<br>Ketik sesuatu untuk ikut ngobrol. Beri sebuah topik, lalu pilih <b>Debat 3 bot</b> atau <b>Tim kerja</b>.</div>';LOG.forEach(m=>{const e=logEl(m);l.appendChild(e);enhL(e)});LV.forEach(r=>{l.appendChild(r.el);const v=r.el.querySelector('svg');v&&IO.observe(v)});l.scrollTop=l.scrollHeight}
function ui(){const t=$('#rt'),b=$('#rsd'),has=t.value.trim().length>1;b.textContent=TASK?'■':'↑';t.placeholder=TASK?'Tugas sedang berjalan…':'Ketik ke para bot…';t.disabled=!!TASK;$('#rm').hidden=!has||!!TASK;if(TASK)$('#rc').hidden=true}
let FOC=0;const CLOSE_RE=/\b(cukup|terima ?kasih|makasih|thanks|thank you|thx|makasih ya)\b/i;
function userSay(x){x=x.trim();if(!x)return;remCheck(x);FOC=(x.length<=60&&CLOSE_RE.test(x))?0:1;if(/^\/?rangkum(an)?( hari ini)?[.!]?$/i.test(x))FORCESUM=1;const I=ids(),all=/(?:^|\s)@(?:semua|all)(?:\s*bot)?(?![\w])/i.test(x),hit=all?null:I.find(i=>{const f=escRe(nm(i)),sh=escRe(nm(i).replace(/^Bot\s+/i,''));return new RegExp('(?:@(?:'+f+'|'+sh+')|(?:^|\\W)'+f+')(?![\\w])','i').test(x)});
push({f:-1,t:hit==null?-1:hit,full:x,files:[],k:'user',all:all?1:0});UQ=1;sent=0;clearTimeout(tmr);sched(1)}
function beginTask(title,topic){TASK={fails:0};tgen++;gen++;clearTimeout(tmr);busy=0;ids().forEach(clr);LASTTASK=topic;sysNote(title);ui()}
function endTask(){TASK=null;ui();if(isO())sched()}
function stopTask(){if(!TASK)return;tgen++;ACT.forEach(c=>c.abort());ids().forEach(clr);sysNote('⏹ Dihentikan');endTask()}
async function genImg(f,d){const r=await call(f,{sys:'Buat gambar sesuai deskripsi pengguna.',user:d,img:1,to:60000});return r&&r.image?addFile('gambar.png','',f,r.image):null}
async function speak(f,sys,user,o){
const g=tgen;setS(f,o.status||'berpikir');
let r=await call(f,{sys,user,mode:o.mode,to:50000});if(!r&&g===tgen)r=await call(f,{sys,user,mode:o.mode,to:50000,rot:1});
if(g!==tgen)return null;let m;
if(!r){TASK.fails++;m=mkMsg(f,-1,'(lagi nggak bisa menjawab: server sibuk atau key bermasalah)',{tag:o.tag,k:'err'})}
else{const tg=tags(eat(f,r.text||'',0),f);if(o.img)for(const d of tg.imgs.slice(0,1)){setS(f,'membuat gambar');const im=await genImg(f,d);if(g!==tgen)return null;if(im){im.shared++;tg.files.push(im)}}
m=mkMsg(f,-1,tg.text||(tg.files.length?'Berkas terlampir.':'…'),{tag:o.tag,files:tg.files,src:r.sources,big:o.big,k:'task'});m.x=clip(plainOf(tg.text||'Berkas terlampir.'),100)}
if(g!==tgen)return null;
const gg=gen;await bubble(f,m,gg);if(g!==tgen)return null;push(m);await Promise.all([wait(900),VOICE.say(m)]);clr(f);return g===tgen?m:null}
const fileCtx=fl=>fl.map(f=>f.text?`\n[Isi berkas ${f.name}]\n${f.text.slice(0,1500)}`:`\n[${isVid(f.data)?'Berkas video':'Berkas gambar'} ${f.name}]`).join('');
async function runDebate(topic,{pro,con,judge}){
beginTask(`🎭 Debat: “${clip(topic,110)}” — ${nm(pro)} (pro) lawan ${nm(con)} (kontra), ${nm(judge)} menyimpulkan`,topic);const g=tgen,tr=[];
try{
for(const[f,tg,rd]of[[pro,'PRO',1],[con,'KONTRA',1],[pro,'PRO',2],[con,'KONTRA',2]]){
if(g!==tgen||TASK.fails>1)return;
const sys=base(f)+`\n\n[Debat] Topik: ${topic}\nPosisimu: ${tg==='PRO'?'MENDUKUNG':'MENENTANG'} (${tg}). Debat ronde ${rd} dari 2. ${rd==1?'Sampaikan argumen utamamu.':'Bantah argumen lawan secara langsung dan perkuat posisimu.'} Tetap dalam karakter dan kepribadianmu, konkret, boleh memakai info terbaru bila relevan. 2-4 kalimat, maks 380 karakter, tanpa markdown berat, jangan netral.`;
const m=await speak(f,sys,tr.length?'Jalannya debat:\n'+tr.join('\n')+'\n\nSekarang giliranmu.':'Kamu pembicara pertama.',{mode:rd==1&&tg==='PRO'?'auto':'off',tag:`${tg} · ronde ${rd}`,status:'menyusun argumen'});
if(!m)return;tr.push(`${nm(f)} (${tg}): ${m.full}`)}
if(g!==tgen||TASK.fails>1)return;
const sys=base(judge)+`\n\n[Penyimpul debat] Topik: ${topic}\nKamu bukan salah satu pembicara; kamu penengah. Rangkum argumen terkuat tiap pihak, beri kesimpulan jelas (siapa lebih meyakinkan dan kenapa, atau jalan tengah), lalu satu saran tindakan. Maks 600 karakter, bahasa santai tapi rapi.`;
await speak(judge,sys,'Jalannya debat:\n'+tr.join('\n'),{mode:'off',tag:'KESIMPULAN',status:'menimbang kesimpulan',big:1})
}finally{if(g===tgen)endTask()}}
async function runTeam(topic,{members,judge}){
const names=members.map(nm).join(' → ');beginTask(`🛠 Tim kerja: “${clip(topic,110)}” — ${names}, lalu ${nm(judge)} menyimpulkan`,topic);const g=tgen,outs=[],img=/gambar|logo|ilustrasi|poster|foto|image/i.test(topic);
try{
for(let k=0;k<members.length;k++){
if(g!==tgen||TASK.fails>1)return;const f=members[k];
const sys=base(f)+`\n\n[Tim kerja] Tugas dari pengguna: ${topic}\nUrutan tim: ${names}, lalu ${nm(judge)} menyimpulkan. Kamu urutan ke-${k+1} sebagai ${roleName(f)}. ${k?'Lanjutkan dan perbaiki hasil rekan sebelumnya; jangan mengulang yang sudah benar.':'Kamu yang memulai.'} Kerjakan HANYA bagianmu sesuai spesialisasi, konkret dan siap pakai (maks 600 karakter di teks). Bila menghasilkan berkas (kode, catatan, tabel, naskah) tulis isinya dalam [file:nama.ext]isi[/file] (isi berkas boleh panjang) dan sebut singkat di teks.${img?' Bila perlu gambar, tulis [gambar: deskripsi gambar].':''} Bila perlu info terbaru, gunakan hasil pencarian.`;
const m=await speak(f,sys,outs.length?'Hasil rekan sebelumnya:\n'+outs.join('\n---\n'):'Belum ada hasil sebelumnya; mulai dari awal.',{mode:'auto',tag:`Tahap ${k+1} · ${roleName(f)}`,status:'mengerjakan bagiannya',img});
if(!m)return;outs.push(`${nm(f)} (${roleName(f)}): ${m.full}${fileCtx(m.files)}`)}
if(g!==tgen||TASK.fails>1)return;
const sys=base(judge)+`\n\n[Penyimpul tim] Tugas dari pengguna: ${topic}\nKamu menyatukan kerja tim. Tulis jawaban akhir yang utuh dan rapi untuk pengguna (maks 800 karakter), sebut singkat siapa mengerjakan apa, dan tandai bagian yang belum beres. Bagikan berkas penting dengan [bagikan:nama berkas].`;
await speak(judge,sys,'Hasil kerja tim:\n'+outs.join('\n---\n')+'\n\nBerkas tersedia: '+(FS.slice(-6).map(f=>f.name).join(', ')||'(tidak ada)'),{mode:'off',tag:'KESIMPULAN',status:'menyatukan hasil tim',big:1})
}finally{if(g===tgen)endTask()}}
function optsB(sel){return ids().map(i=>`<option value="${i}"${i==sel?' selected':''}>${esc(nm(i))} · ${esc(roleName(i))}</option>`).join('')}
function openCfg(kind){const topic=$('#rt').value.trim();if(!topic||TASK)return;const I=ids(),nonE=I.filter(i=>i!==10),kr=nonE.find(i=>cfg.role[i]==='kritik'),c=$('#rc');c.hidden=false;c.dataset.k='c';
if(kind==='debat'){const pro=pick(nonE.filter(i=>i!==kr)),con=kr!=null&&kr!==pro?kr:pick(nonE.filter(i=>i!==pro));
c.innerHTML=`<b>🎭 Debat 3 bot</b><p>Dua bot beda pendapat, satu bot menyimpulkan.<br>Topik: ${esc(clip(topic,140))}</p><label>Pro</label><select id="dp">${optsB(pro)}</select><label>Kontra</label><select id="dk">${optsB(con)}</select><label>Penyimpul</label><select id="dj">${optsB(10)}</select><div class="cr"><button id="cgo">Mulai debat</button><button id="cno">Batal</button></div><p class="ce" id="cer"></p>`;
$('#cgo').onclick=()=>{const p=+$('#dp').value,k=+$('#dk').value,j=+$('#dj').value;if(new Set([p,k,j]).size<3)return $('#cer').textContent='Pilih tiga bot yang berbeda.';c.hidden=true;$('#rt').value='';$('#rt').style.height='auto';runDebate(topic,{pro:p,con:k,judge:j})}}
else{let sel=nonE.filter(i=>cfg.role[i]!=='umum').slice(0,4);if(!sel.length)sel=nonE.slice(0,3);
const draw2=()=>{c.querySelector('.tp').innerHTML=nonE.map(i=>{const o=sel.indexOf(i);return`<button class="pl${o>=0?' on':''}" data-b="${i}"><i style="background:${TC(i)}"></i>${esc(nm(i))} · ${esc(roleName(i))}${o>=0?`<em>${o+1}</em>`:''}</button>`}).join('')};
c.innerHTML=`<b>🛠 Tim kerja</b><p>Bot yang dipilih bekerja berurutan (sesuai urutan ketukan), lalu penyimpul merangkum.<br>Tugas: ${esc(clip(topic,140))}</p><div class="tp"></div><label>Penyimpul</label><select id="dj">${optsB(10)}</select><div class="cr"><button id="cgo">Mulai kerja</button><button id="cno">Batal</button></div><p class="ce" id="cer"></p>`;draw2();
c.querySelector('.tp').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;const i=+b.dataset.b,o=sel.indexOf(i);if(o>=0)sel.splice(o,1);else if(sel.length<5)sel.push(i);draw2()};
$('#cgo').onclick=()=>{const j=+$('#dj').value,m=sel.filter(i=>i!==j);if(!m.length)return $('#cer').textContent='Pilih minimal satu bot pekerja (selain penyimpul).';c.hidden=true;$('#rt').value='';$('#rt').style.height='auto';runTeam(topic,{members:m,judge:j})}}
$('#cno').onclick=()=>{c.hidden=true}}
function openFiles(){const c=$('#rc');if(!c.hidden&&c.dataset.k==='f'){c.hidden=true;return}c.dataset.k='f';c.hidden=false;
c.innerHTML=`<b>📎 Berkas bersama</b><p>Berkas yang dibawa pengguna atau dibuat para bot. Para bot tahu isinya dan bisa membagikannya sendiri.</p>${FS.length?FS.slice().reverse().map(f=>`<button class="fi" data-fid="${f.id}">${f.data?(isVid(f.data)?'🎬':isAud(f.data)?'🎵':(f.data.length<3e6?`<img class="th" src="${f.data}" alt="" onerror="this.style.display='none'">`:'🖼')):'📎'} <span>${esc(f.name)}</span><em>${f.by<0?'kamu':esc(nm(f.by))}</em></button>`).join(''):'<p class="ce">Belum ada berkas.</p>'}<div class="cr"><button id="rfa">+ Tambah berkas</button><button id="cno">Tutup</button></div>`;
$('#rfa').onclick=()=>$('#rfi').click();$('#cno').onclick=()=>{c.hidden=true}}
function openFile(id){const f=FS.find(a=>a.id===id);if(!f)return;const v=$('#fv');v.hidden=false;
v.innerHTML=`<div class="rh"><button id="fvx">← Tutup</button><b>${esc(f.name)}</b><span>${f.text?'<button id="fvc">Salin</button> ':''}${f.data&&isMed(f.data)?'':'<button id="fvd">Unduh</button>'}</span></div><div class="fvb">${f.data?(isYT(f.data)?`<iframe src="${f.data}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0;border-radius:14px"></iframe>`:isVid(f.data)?`<video src="${f.data}" controls playsinline style="width:100%;border-radius:14px" onerror="mbad(this)"></video>`:isAud(f.data)?`<div class="lmn">🎵 ${esc(f.name)}</div><audio src="${f.data}" controls style="width:100%" onerror="mbad(this)"></audio>`:`<img src="${f.data}" alt="" onerror="mbad(this)">`):`<pre>${esc(f.text.slice(0,60000))}</pre>`}</div>`;
$('#fvx').onclick=()=>{v.hidden=true};if(f.text)$('#fvc').onclick=async e=>{const a=e.target,o=a.textContent;a.textContent=await cpy(f.text)?'✓':'✗';setTimeout(()=>a.textContent=o,1200)};
const dl=$('#fvd');if(dl)dl.onclick=async()=>{let href=f.data,tmp=null;try{if(f.data){if(/^https?:/i.test(f.data)){const r=await fetch(f.data);if(!r.ok)throw 0;tmp=URL.createObjectURL(await r.blob());href=tmp}}else{tmp=URL.createObjectURL(new Blob([f.text],{type:(EXT[extOf(f.name)]||'text/plain')+';charset=utf-8'}));href=tmp}}catch(e){window.open(f.data,'_blank');return}const a=document.createElement('a');a.href=href;a.download=f.name;document.body.appendChild(a);a.click();a.remove();if(tmp)setTimeout(()=>URL.revokeObjectURL(tmp),4000)}}
function openRS(){$('#rs').hidden=false;$('#rb').classList.remove('nw');UNB=0;badge(0);renderLog();ui()}
function mountUI(){
const rb=document.createElement('button');rb.className='mi';rb.id='rb';rb.setAttribute('aria-label','Ruang bot');rb.innerHTML='<span style="font-size:26px;width:36px;text-align:center">💬</span>';
const s=$('#st'),w=document.createElement('div');w.id='pt';s.parentNode.insertBefore(w,s);w.append(rb,s);
document.body.insertAdjacentHTML('beforeend',`<div id="rs" hidden><div class="rh"><button id="rx" aria-label="Kembali">←</button><b>Ruang Bot</b><span class="rhb"><button id="rv" aria-label="Suara bot">🔇</button><button id="rf" aria-label="Berkas bersama">📎</button></span></div><div id="rl"></div><div id="rfo"><div id="rc" hidden></div><div id="rm" hidden><button data-m="debat">🎭 Debat 3 bot</button><button data-m="tim">🛠 Tim kerja</button></div><div id="rcmp"><button id="ra" aria-label="Tambah berkas">+</button><textarea id="rt" rows="1" placeholder="Ketik ke para bot…"></textarea><button id="rsd">↑</button></div></div><input type="file" id="rfi" hidden accept="image/*,video/*,audio/*,.txt,.md,.csv,.json,.js,.html,.css,.py,.xml,.log,.sql,.sh,.ts,.yaml,.yml"></div><div id="fv" hidden></div>`);
rb.onclick=openRS;$('#rx').onclick=()=>{$('#rs').hidden=true;$('#fv').hidden=true};$('#rf').onclick=openFiles;$('#rv').onclick=()=>{VOICE.on=!VOICE.on;$('#rv').textContent=VOICE.on?'🔊':'🔇';if(!VOICE.ok)return;try{speechSynthesis.cancel();if(VOICE.on){const u=new SpeechSynthesisUtterance('Suara aktif');u.lang='id-ID';speechSynthesis.speak(u)}}catch(e){}};$('#ra').onclick=()=>$('#rfi').click();
$('#rfi').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)ingest(f,-1,1)};
const t=$('#rt');t.oninput=()=>{t.style.height='auto';t.style.height=Math.min(t.scrollHeight,120)+'px';ui()};
const go=()=>{if(TASK){stopTask();return}const x=t.value;if(!x.trim())return;t.value='';t.style.height='auto';$('#rc').hidden=true;userSay(x);ui()};
$('#rsd').onclick=go;
$('#rm').onclick=e=>{const b=e.target.closest('[data-m]');if(b)openCfg(b.dataset.m)};
$('#rl').onclick=async e=>{const c=e.target.closest('[data-fid]');if(c)return openFile(c.dataset.fid);const k=e.target.closest('[data-cp]');if(k){const o=k.textContent;k.textContent=await cpy(plain(k.closest('.lm').dataset.t))?'✓ Tersalin':'✗';setTimeout(()=>k.textContent=o,1300)}};
$('#rc').onclick=e=>{const c=e.target.closest('[data-fid]');if(c)openFile(c.dataset.fid)};
$('#bl').addEventListener('click',e=>{const c=e.target.closest('.fc');if(!c)return;e.stopPropagation();e.preventDefault();$('#rs').hidden=false;$('#rb').classList.remove('nw');renderLog();ui();openFile(c.dataset.fid)},true);
['#fi','#fc'].forEach(q=>$(q).addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];if(f)ingest(f,-1,0)},true))}
mountUI();
const sl=(id,arr,v)=>`<select id="${id}">${arr.map(a=>`<option value="${a[0]}"${String(a[0])==String(v)?' selected':''}>${a[1]}</option>`).join('')}</select>`;
const memRows=i=>memList(i).length?memList(i).map((m,j)=>`<div class="mr"><span>${esc(m.t)}</span><button data-md="${i}:${j}" aria-label="Hapus">✕</button></div>`).join(''):'<div class="mr"><span style="opacity:.6">Belum ada ingatan.</span></div>';
const PX=window.PX={
sys:(i,main)=>roleTxt(i)+memTxt(i)+memAsk(i)+(main&&LOG.length?'\n\n[Obrolan terakhir di panel bot] '+LOG.filter(l=>l.f!==-2).slice(-3).map(l=>who(l.f)+': '+clip(l.full||'(berkas)',100)).join(' | ')+'\nKalau relevan, boleh nyambung dengan obrolan itu.':''),
eat:(i,t)=>eat(i,t),
panelHTML:(opt,hint)=>`<h3>Bot panel (obrolan antar-bot)</h3><p style="${hint}">Obrolan di panel samping, dan Ruang Bot lewat ikon 💬 di panel.</p>
 ${sl('p_on',[[1,'Hidup'],[0,'Mati']],P.on===false?0:1)}
 <h3>Akses API key bot</h3><p style="${hint}">Otomatis = pakai semua key di kolom bawah ini (bukan key chat utama), digilir antar bot; kalau ada gangguan, otomatis pindah ke model Gemini dan Groq lain yang bisa dipakai. Manual = key khusus bot panel dengan model pilihanmu, tanpa pindah otomatis. Isi beberapa key (pisah koma) supaya digilir.</p>
 ${sl('p_km',[['auto','Otomatis'],['manual','Manual']],P.kmode)}
 <div id="pkm"><div class="xkl">Gemini (obrolan bot)</div><input type="password" id="pk_gemini" placeholder="key gemini khusus bot (boleh banyak, pisah koma)" value="${esc(P.keys.gemini||'')}"><div class="xkl">Groq (obrolan bot)</div><input type="password" id="pk_groq" placeholder="key groq khusus bot (boleh banyak, pisah koma)" value="${esc(P.keys.groq||'')}"></div>
 <select id="p_model"><option value="">Model: sama dengan chat utama</option>${MODELS.map(m=>opt(m,P.model)).join('')}</select>
 ${sl('p_gap',[['4.5-8','Jeda pesan: 4-8 detik (cepat, boros)'],['15-25','Jeda pesan: 15-25 detik'],['30-60','Jeda pesan: 30-60 detik (hemat)']],P.gap)}
 ${sl('p_max',[[0,'Tanpa batas pesan'],[5,'Berhenti setelah 5 pesan'],[10,'Berhenti setelah 10 pesan'],[20,'Berhenti setelah 20 pesan']],P.max)}
 ${sl('p_vibe',[['tenang','Suasana bot: tenang'],['seru','Suasana bot: seru'],['ramai','Suasana bot: ramai']],P.vibe)}
 ${sl('p_auto',[[1,'Online otomatis: 15 menit tiap jam'],[0,'Online otomatis: mati']],P.auto===false?0:1)}
 ${sl('p_ping',[['jarang','Notif dari bot: jarang'],['sedang','Notif dari bot: sedang'],['sering','Notif dari bot: sering']],P.ping||'sedang')}
 ${sl('p_know',[[1,'Bot tahu pekerjaanmu di chat utama'],[0,'Bot tidak lihat chat utama']],P.know?1:0)}
 <h3>Spesialis & ingatan per bot</h3><p style="${hint}">Tentukan bot mana berperan apa. Ingatan: bot mencatat hal penting tentangmu (disimpan di browser ini saja) dan bisa dihidupkan/dimatikan per bot.</p>
 ${ids().map(i=>`<div class="bo bx"><div style="display:flex;gap:10px;align-items:center"><div style="width:18px;flex:none">${bot(COL[i])}</div><b style="flex:1;font-weight:600">${esc(nm(i))}</b><label class="sw"><input type="checkbox" id="m${i}"${cfg.memOn[i]?' checked':''}><i></i><span>Ingatan</span></label></div>${sl('r'+i,Object.entries(ROLES).map(([k,v])=>[k,v[0]]),cfg.role[i])}<div class="mx"><span id="mc${i}">${memList(i).length} ingatan</span><span><button data-mv="${i}">Lihat</button> <button data-mc="${i}">Hapus semua</button></span></div><div id="mv${i}" hidden></div></div>`).join('')}`,
wire:()=>{},
read:()=>{P.kmode=$('#p_km').value;P.vibe=$('#p_vibe').value;P.auto=$('#p_auto').value=='1';P.ping=$('#p_ping').value;P.know=$('#p_know').value=='1';ids().forEach(i=>{cfg.role[i]=$('#r'+i).value;cfg.memOn[i]=$('#m'+i).checked})}};
$('#sm').addEventListener('click',e=>{const v=e.target.closest('[data-mv]'),d=e.target.closest('[data-md]'),a=e.target.closest('[data-mc]');
const ref=i=>{$('#mc'+i).textContent=memList(i).length+' ingatan';$('#mv'+i).innerHTML=memRows(i)};
if(v){const i=v.dataset.mv,b=$('#mv'+i);b.hidden=!b.hidden;if(!b.hidden)b.innerHTML=memRows(i)}
if(d){const[i,j]=d.dataset.md.split(':').map(Number);memList(i).splice(j,1);save();ref(i)}
if(a){const i=+a.dataset.mc;if(!memList(i).length||!confirm('Hapus semua ingatan '+nm(i)+'?'))return;cfg.mem[i]=[];save();ref(i)}});
const inject=()=>{document.querySelectorAll('#bl .bi').forEach(b=>{if(!b.querySelector('.cb'))b.insertAdjacentHTML('beforeend','<i class="cb"><em class="ct"></em></i>')});ids().forEach(show)};
const _rb=renderBots;renderBots=function(){_rb.apply(this,arguments);inject()};
{let sv={};try{sv=JSON.parse(localStorage.getItem('xbotlast')||'{}')}catch(e){}const q=TP.slice(0,10).sort(()=>Math.random()-.5);ids().forEach((i,j)=>{const z=sv[i];if(z&&z.t){st(i).t=z.t;st(i).tc=(z.tc>=0&&cfg.bots[z.tc])?z.tc:-1;return}const[k,f]=q[j%q.length];st(i).t=clip(k[0].toUpperCase()+k.slice(1)+': '+f)})}inject();
const sync=()=>{const po=document.body.classList.contains('o')&&!document.hidden,o=po||winOn();
if(o){clearTimeout(KT);KEEP=0;AUTO=po?0:1;if(!on){on=1;if(AUTO){GR=({jarang:1,sedang:2,sering:3})[P.ping]||2;GRU=[]}feedRefresh(1);sent=0;gen++;busy=0;clearTimeout(tmr);tmr=setTimeout(turn,1000)}}
else if(on){
if(!AUTO){if(!KEEP){KEEP=Date.now()+KEEPMS;clearTimeout(KT);KT=setTimeout(sync,KEEPMS+300);return}
if(Date.now()<KEEP)return}
KEEP=0;on=0;gen++;busy=0;clearTimeout(tmr);ids().forEach(clr);try{speechSynthesis.cancel()}catch(e){}}};
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});setInterval(sync,20000);document.addEventListener('visibilitychange',sync);sync();
window.__BS_API={
getLOG:()=>LOG,rel,setS,clr,mkMsg,evtAdd,sysNote,avail,
push:m=>push(m),
files:()=>FS,addFile:(n,t,by,d)=>addFile(n,t,by,d),STG,getS:i=>{const q=st(i);return{s:q.s,f:q.f}},
st:()=>({busy,TASK:!!TASK,UQ,gen,FORCESUM,GR}),
lock:()=>{if(busy||TASK)return -1;busy=1;return gen},
unlock:g=>{if(g===gen){busy=0;sched(UQ)}},
async show(f,m,g){setS(f,'mengetik');await typingFor(f,m.x.length,g);if(g!==gen)return false;if(!await bubble(f,m,g))return false;push(m);sent++;return true},
get:{plan:()=>plan,call:()=>call,userSay:()=>userSay,sysA:()=>sysA,push:()=>push},
set:{plan:f=>{plan=f},call:f=>{call=f},userSay:f=>{userSay=f},sysA:f=>{sysA=f},push:f=>{push=f}}
};
})();