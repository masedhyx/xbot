(()=>{try{
const $=i=>document.getElementById(i),LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const CUE=/\b(ini apa|apa ini|lihat|liat|perhatikan|bagus|cocok|warna|baca|tulisan|foto|gambar|kelihatan|kelihatannya|ada apa|di tangan|yang ini|seperti apa|rapi|model|penampilan)\b/i;
window.__vcMode=null;
window.__vcShot=t=>window.__vcMode==='med'||(window.__vcMode==='reg'&&CUE.test(String(t||'')));
window.__vcMax=()=>window.__vcMode&&window.__hemat&&window.__hemat()?640:1280;
const pk=document.createElement('div');pk.id='vcp';pk.hidden=true;
pk.innerHTML='<div class="bx"><h4>Video Call</h4><button class="o" data-m="reg">1. Reguler · hemat<small>Bot melihat hanya saat kalimatmu menyangkut penglihatan.</small></button><button class="o" data-m="med">2. Medium · sedang<small>Bot melihat satu gambar di setiap giliran bicara.</small></button><button class="o" data-m="ultra">3. Ultra · tinggi<small>Suara dan video mengalir terus (Gemini Live). Maks. 5 menit.</small></button><input id="vc-model" aria-label="Model Ultra" placeholder="Model Ultra"><button class="x">Batal</button></div>';
document.body.appendChild(pk);
pk.onclick=e=>{if(e.target===pk||e.target.className==='x'){pk.hidden=true;return}const b=e.target.closest('.o');if(!b)return;pk.hidden=true;const m=b.dataset.m;if(m==='ultra'){try{localStorage.setItem('xbot_ultra_model',$('vc-model').value.trim())}catch(e){}ultra(false)}else basic(m)};
function ins(){const pm=$('pm'),mv=$('m_v');if(!pm||$('m_vc'))return;const b=document.createElement('button');b.id='m_vc';b.textContent='Video Call';b.onclick=()=>{pm.hidden=true;$('vc-model').value=(LS('xbot_ultra_model')&&LS('xbot_ultra_model')!=='gemini-2.0-flash-live-001')?LS('xbot_ultra_model'):'gemini-3.8-live';pk.hidden=false};mv?pm.insertBefore(b,mv):pm.appendChild(b)}
ins();
async function basic(m){
window.__vcMode=m;
const vb=$('xvoice'),xb=$('xvb');if(!vb||!xb){window.__vcMode=null;alert('Panggilan suara tidak tersedia di browser ini.');return}
document.body.classList.add('vcall');
const camP=eyeStart('user',true);
xb.click();
try{await camP}catch(e){}
if(!eyeOn){window.__vcMode=null;document.body.classList.remove('vcall');const xc=$('xv-close');if(xc)xc.click();return}
const v=document.createElement('video');v.id='vc-pip';v.autoplay=true;v.muted=true;v.playsInline=true;v.srcObject=eyeStream;document.body.appendChild(v);v.play().catch(()=>{});
const f=document.createElement('button');f.id='vc-fl';f.textContent='🔄 Kamera';document.body.appendChild(f);
f.onclick=async()=>{const n=eyeFace==='user'?'environment':'user';await eyeStart(n,true);if(eyeStream){v.srcObject=eyeStream;v.style.transform=n==='user'?'scaleX(-1)':'none'}};
const mo=new MutationObserver(()=>{if(!vb.classList.contains('on')){mo.disconnect();window.__vcMode=null;document.body.classList.remove('vcall');v.remove();f.remove();try{eyeStop()}catch(e){}}});
mo.observe(vb,{attributes:true,attributeFilter:['class']});
}
function ultra(au){
const key=(typeof cfg!=='undefined'&&cfg.keys&&(cfg.keys.gemini||cfg.keys.google))||'';
if(!key){alert('API key Gemini belum diisi di Pengaturan.');return}
let model=LS('xbot_ultra_model')||'gemini-3.8-live';if(model==='gemini-2.0-flash-live-001')model='gemini-3.8-live';
const o=document.createElement('div');o.id='vcu';o.innerHTML=(au?'<div class="orb"></div>':'<video autoplay playsinline muted></video>')+'<div class="bar"><div id="vcu-st">Menyambung…</div><button>Akhiri</button></div>';document.body.appendChild(o);
const st=t=>{const e=$('vcu-st');if(e)e.textContent=t};
let ws,ac,ms,pr,vt,lt,alive=true,pb=0,srcs=[],t0=Date.now(),rh='',rn=0,rec=false;
const done=msg=>{if(!alive)return;alive=false;clearInterval(vt);clearInterval(lt);try{ws&&ws.close()}catch(e){}try{pr&&pr.disconnect()}catch(e){}try{ms&&ms.getTracks().forEach(x=>x.stop())}catch(e){}try{ac&&ac.close()}catch(e){}if(msg)alert(msg);o.remove()};
o.querySelector('button').onclick=()=>done();
const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)};
try{ac=new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}
o.addEventListener('click',()=>{try{ac&&ac.state!=='running'&&ac.resume()}catch(e){}});
(async()=>{
try{ms=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:au?false:{facingMode:'user'}})}catch(e){done('Izin kamera/mikrofon ditolak atau tidak tersedia.');return}
const vd=o.querySelector('video');if(vd){vd.srcObject=ms;vd.play().catch(()=>{})}
try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();await ac.resume()}catch(e){done('Audio tidak didukung browser ini.');return}
let fmt=0,ok=false,vi=0,e1='';const VS=['v1alpha','v1beta'];function open(){try{ws=new WebSocket('wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1'+(vi===0?'alpha':'beta')+'.GenerativeService.BidiGenerateContent?key='+encodeURIComponent(key))}catch(e){done('Tidak bisa membuka koneksi.');return}
ws.onopen=()=>{const su={model:'models/'+model,systemInstruction:{parts:[{text:au?'Kamu sedang menelepon pengguna dalam bahasa Indonesia. Bicara santai dan singkat seperti telepon biasa. Berhenti bicara saat pengguna memotong.':'Kamu asisten video call berbahasa Indonesia. Jawab singkat dan santai. Kamu bisa melihat kamera pengguna.'}]}};if(fmt===0||fmt===2)su.generationConfig={responseModalities:['AUDIO']};else su.responseModalities=['AUDIO'];if(au&&fmt<2){su.contextWindowCompression={slidingWindow:{}};su.sessionResumption=rh?{handle:rh}:{}}ws.send(JSON.stringify({setup:su}))};
ws.onerror=()=>{};
ws.onclose=e=>{const er='(kode '+e.code+(e.reason?': '+String(e.reason).slice(0,200):'')+')';if(alive&&!ok){if(!e1)e1=er;if(vi<VS.length-1){vi++;setTimeout(()=>{if(alive)open()},150);return}if(fmt===0){fmt=1;vi=1;setTimeout(()=>{if(alive)open()},150);return}if(au&&fmt===1){fmt=2;vi=1;setTimeout(()=>{if(alive)open()},150);return}done('Koneksi terputus '+e1+'. Cek API key dan nama model "'+model+'".');return}if(au&&alive&&ok&&rn<6){rn++;rec=true;if(rn>3)rh='';window.__xResume=Date.now();setTimeout(()=>{if(alive)open()},rn>1?700:150);return}done(alive?'Koneksi terputus '+er+'.':'')};
ws.onmessage=async e=>{let d;try{d=JSON.parse(typeof e.data==='string'?e.data:await e.data.text())}catch(x){return}
if(d.sessionResumptionUpdate){const u=d.sessionResumptionUpdate;if(u.newHandle&&u.resumable!==false)rh=u.newHandle}if(d.setupComplete){ok=true;rn=0;if(rec){rec=false;return}st('Terhubung. Bicara saja.');start();return}
const sc=d.serverContent;if(!sc)return;
if(sc.interrupted){srcs.forEach(s=>{try{s.stop()}catch(x){}});srcs=[];pb=0}
(sc.modelTurn&&sc.modelTurn.parts||[]).forEach(p=>{if(p.inlineData&&p.inlineData.data)play(p.inlineData.data)})};}open();
function play(b){if(ac.state!=='running'){try{ac.resume()}catch(x){}}const bin=atob(b),n=bin.length>>1,buf=ac.createBuffer(1,n,24000),ch=buf.getChannelData(0);for(let i=0;i<n;i++){let v=bin.charCodeAt(2*i)|(bin.charCodeAt(2*i+1)<<8);if(v>=32768)v-=65536;ch[i]=v/32768}
const s=ac.createBufferSource();s.buffer=buf;s.connect(ac.destination);pb=Math.max(pb,ac.currentTime);s.start(pb);pb+=buf.duration;srcs.push(s);s.onended=()=>{srcs=srcs.filter(x=>x!==s)}}
function start(){
const src=ac.createMediaStreamSource(ms);pr=ac.createScriptProcessor(4096,1,1);const r=ac.sampleRate/16000;
pr.onaudioprocess=e=>{if(!alive||rec||ws.readyState!==1)return;const x=e.inputBuffer.getChannelData(0),n=Math.floor(x.length/r),y=new Int16Array(n);for(let i=0;i<n;i++){const v=Math.max(-1,Math.min(1,x[Math.floor(i*r)]));y[i]=v<0?v*32768:v*32767}
ws.send(JSON.stringify({realtimeInput:{audio:{data:b64(new Uint8Array(y.buffer)),mimeType:'audio/pcm;rate=16000'}}}))};
src.connect(pr);pr.connect(ac.destination);
vt=setInterval(()=>{if(!alive||ws.readyState!==1||!vd||!vd.videoWidth)return;const k=320/Math.max(vd.videoWidth,vd.videoHeight),c=document.createElement('canvas');c.width=Math.round(vd.videoWidth*k);c.height=Math.round(vd.videoHeight*k);c.getContext('2d').drawImage(vd,0,0,c.width,c.height);ws.send(JSON.stringify({realtimeInput:{video:{data:c.toDataURL('image/jpeg',.6).split(',')[1],mimeType:'image/jpeg'}}}))},1000);
lt=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000),lim=au?3600:300,sk=pb>ac.currentTime;if(s>=lim){done('Batas '+lim/60+' menit tercapai. Panggilan ditutup.');return}o.classList.toggle('sp',sk);st((au?(sk?'Bot berbicara':'Mendengarkan'):'Terhubung')+' · '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'))},300)}
})()}
const tp=document.createElement('div');tp.id='vtp';tp.hidden=true;
tp.innerHTML='<div class="bx"><h4>Telephone</h4><button class="o" data-m="reg">Reguler<small>Bergantian: bot menjawab setelah kamu selesai bicara. Hemat.</small></button><button class="o" data-m="plus">Plus<small>Bicara bebas seperti telepon biasa: kamu bisa memotong bot kapan saja. Maks. 60 menit. Disarankan pakai earphone.</small></button><button class="x">Batal</button></div>';
document.body.appendChild(tp);let bypass=false;
tp.onclick=e=>{if(e.target===tp||e.target.className==='x'){tp.hidden=true;return}const b=e.target.closest('.o');if(!b)return;tp.hidden=true;if(b.dataset.m==='plus')ultra(true);else{bypass=true;try{$('m_v').click()}finally{bypass=false}}};
const pm0=$('pm');if(pm0)pm0.addEventListener('click',e=>{if(bypass)return;if(e.target.closest&&e.target.closest('#m_v')){e.stopPropagation();e.preventDefault();pm0.hidden=true;tp.hidden=false}},true);
new MutationObserver(ins).observe(document.body,{childList:true,subtree:true});
}catch(e){}})();