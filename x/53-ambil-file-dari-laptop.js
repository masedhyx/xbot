(function(){try{
if(window.__xRtc)return;window.__xRtc=1;
var KEY='edhyx_bridge_token',RELAY='https://ntfy.sh/',enc=encodeURIComponent,te=new TextEncoder(),td=new TextDecoder();
var IS_AGENT=/[?&]agent=1(&|$)/.test(location.search);
var CH=1400,PCK=16384,IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)),MAXMEM=(IOS?300:800)*1024*1024;
function $(i){return document.getElementById(i)}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
function tok(){try{return localStorage.getItem(KEY)||''}catch(e){return ''}}
function ask(){var t=window.prompt('EdhyX: tempel TOKEN jembatan laptop (sama dengan token fitur Laptop):','');t=(t||'').trim();if(t){try{localStorage.setItem(KEY,t)}catch(e){}}return t}
function ice(){try{var j=JSON.parse(localStorage.getItem('edhyx_ice')||'null');if(Array.isArray(j)&&j.length)return j}catch(e){}return [{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}]}
function fmt(n){n=Number(n)||0;return n>=1073741824?(n/1073741824).toFixed(2)+' GB':n>=1048576?(n/1048576).toFixed(1)+' MB':n>=1024?Math.round(n/1024)+' KB':n+' B'}
function b64(u){var s='';for(var i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)}
function unb64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function hex(buf){return Array.prototype.map.call(new Uint8Array(buf),function(x){return('0'+x.toString(16)).slice(-2)}).join('')}
var KC={};
async function keys(t){
if(KC[t])return KC[t];
var base=await crypto.subtle.importKey('raw',te.encode(t),'PBKDF2',false,['deriveKey']);
var k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:te.encode('edhyx-rtc-v1'),iterations:100000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
var h=hex(await crypto.subtle.digest('SHA-256',te.encode('rtc-topic:'+t))).slice(0,32);
return KC[t]={k:k,q:'edhyxrq-'+h,a:'edhyxra-'+h};
}
async function seal(K,u8){var iv=crypto.getRandomValues(new Uint8Array(12));var ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},K.k,u8));var o=new Uint8Array(12+ct.length);o.set(iv,0);o.set(ct,12);return b64(o)}
async function unseal(K,s){var u=unb64(s);return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.subarray(0,12)},K.k,u.subarray(12)))}
async function post(K,topic,id,u8){
var n=Math.max(1,Math.ceil(u8.length/CH));
for(var i=0;i<n;i++){
var m=JSON.stringify({id:id,i:i,n:n,t:Date.now(),d:b64(u8.subarray(i*CH,(i+1)*CH))});
var r=await fetch(RELAY+topic,{method:'POST',body:await seal(K,te.encode(m))});
if(!r.ok)throw new Error('Relay menolak ('+r.status+')');
}
}
function Assembler(){this.m={}}
Assembler.prototype.add=function(p){
var e=this.m[p.id]||(this.m[p.id]={n:p.n,parts:{},c:0});
if(!e.parts[p.i]){e.parts[p.i]=p.d;e.c++}
if(e.c<e.n)return null;
var bufs=[],len=0,i;for(i=0;i<e.n;i++){var u=unb64(e.parts[i]);bufs.push(u);len+=u.length}
var o=new Uint8Array(len),off=0;bufs.forEach(function(u){o.set(u,off);off+=u.length});
delete this.m[p.id];return{id:p.id,data:o};
};
function subscribe(topic,since,onMsg,onOpen,onErr){
var es=new EventSource(RELAY+topic+'/sse?since='+since);
es.addEventListener('message',function(ev){try{var j=JSON.parse(ev.data);if(j&&j.message)onMsg(j.message)}catch(e){}});
if(onOpen)es.addEventListener('open',onOpen);
if(onErr)es.addEventListener('error',onErr);
return es;
}
function gathered(pc,ms){return new Promise(function(res){
if(pc.iceGatheringState==='complete')return res();
var d=false,h=function(){if(pc.iceGatheringState==='complete')f()},f=function(){if(d)return;d=true;pc.removeEventListener('icegatheringstatechange',h);res()};
pc.addEventListener('icegatheringstatechange',h);setTimeout(f,ms);
})}
function safeParts(p){
var parts=String(p||'').replace(/\\/g,'/').split('/').filter(function(x){return x&&x!=='.'});
if(parts.some(function(x){return x==='..'||/[:*?"<>|]/.test(x)}))throw new Error('path tidak valid');
return parts;
}
var ROOT=null,PENDING=null,PCS=[];
function idb(){return new Promise(function(res,rej){var r=indexedDB.open('edhyx_rtc',1);r.onupgradeneeded=function(){r.result.createObjectStore('h')};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}})}
async function idbGet(k){var d=await idb();return new Promise(function(res){var q=d.transaction('h').objectStore('h').get(k);q.onsuccess=function(){res(q.result)};q.onerror=function(){res(null)}})}
async function idbSet(k,v){var d=await idb();return new Promise(function(res,rej){var q=d.transaction('h','readwrite').objectStore('h').put(v,k);q.onsuccess=function(){res()};q.onerror=function(){rej(q.error)}})}
function jsend(dc,o){dc.send(JSON.stringify(o))}
async function dirOf(parts){var d=ROOT;for(var i=0;i<parts.length;i++)d=await d.getDirectoryHandle(parts[i]);return d}
async function serve(dc,ev){
var m;try{m=JSON.parse(ev.data)}catch(e){return}
var id=m.id;
try{
if(!ROOT)throw new Error('Folder laptop belum dibagikan. Di laptop, klik tombol 📁 di tab ?agent=1.');
var parts=safeParts(m.p);
if(m.t==='ls'){
var d=await dirOf(parts),items=[],n=0;
for await(var h of d.values()){
if(++n>400)break;
if(h.kind==='directory')items.push({n:h.name,d:1,s:0});
else{var f=await h.getFile();items.push({n:h.name,d:0,s:f.size})}
}
items.sort(function(a,b){return(b.d-a.d)||a.n.localeCompare(b.n)});
jsend(dc,{id:id,t:'ls',items:items});
}else if(m.t==='get'){
if(!parts.length)throw new Error('nama berkas wajib');
var name=parts.pop(),dd=await dirOf(parts),fh=await dd.getFileHandle(name),f2=await fh.getFile();
if(f2.size>(Number(m.max)||MAXMEM))throw new Error('berkas terlalu besar ('+fmt(f2.size)+')');
jsend(dc,{id:id,t:'meta',name:f2.name,size:f2.size,type:f2.type||''});
for(var o=0;o<f2.size;o+=PCK){
if(dc.readyState!=='open')return;
while(dc.readyState==='open'&&dc.bufferedAmount>1048576)await sleep(15);
dc.send(await f2.slice(o,o+PCK).arrayBuffer());
}
jsend(dc,{id:id,t:'end'});
badge('Agen laptop AKTIF · mengirim '+f2.name+' ('+fmt(f2.size)+') '+new Date().toLocaleTimeString());
}else throw new Error('perintah tidak dikenal');
}catch(e){try{jsend(dc,{id:id,t:'err',m:String((e&&e.message)||e)})}catch(x){}}
}
async function answer(K,sid,off){
var pc=new RTCPeerConnection({iceServers:ice()});
PCS.push(pc);
pc.ondatachannel=function(e){var dc=e.channel;dc.binaryType='arraybuffer';dc.onmessage=function(ev){serve(dc,ev)};badge('Agen laptop AKTIF · HP tersambung P2P')};
pc.onconnectionstatechange=function(){if(pc.connectionState==='closed'||pc.connectionState==='failed'||pc.connectionState==='disconnected'){var i=PCS.indexOf(pc);if(i>=0)PCS.splice(i,1);try{pc.close()}catch(e){}}};
await pc.setRemoteDescription(off);
await pc.setLocalDescription(await pc.createAnswer());
await gathered(pc,4000);
await post(K,K.a,sid,te.encode(JSON.stringify(pc.localDescription)));
}
var badgeEl=null;
function badge(t){try{if(!badgeEl){badgeEl=document.createElement('div');badgeEl.style.cssText='position:fixed;left:8px;bottom:8px;z-index:2147483646;font:11px sans-serif;color:#9cf;background:rgba(0,0,0,.65);padding:3px 8px;border-radius:10px;pointer-events:none';document.body.appendChild(badgeEl)}badgeEl.textContent=t}catch(e){}}
function agentUI(){
var bar=document.createElement('div');bar.id='xrag';
var b1=document.createElement('button');b1.type='button';
var b2=document.createElement('button');b2.type='button';b2.textContent='📁 Ganti folder';
function lbl(){b1.textContent=ROOT?('📁 Dibagikan: '+ROOT.name):PENDING?('📁 Izinkan lagi: '+PENDING.name):'📁 Pilih folder untuk dibagikan';b1.style.display=(ROOT&&!PENDING)?'none':''}
async function pick(){
if(typeof window.showDirectoryPicker!=='function'){alert('Browser ini belum mendukung berbagi folder. Pakai Chrome atau Edge di laptop.');return}
try{ROOT=await window.showDirectoryPicker({mode:'read'});PENDING=null;await idbSet('root',ROOT)}catch(e){}
lbl();
}
b1.onclick=async function(){
if(PENDING){try{if((await PENDING.requestPermission({mode:'read'}))==='granted'){ROOT=PENDING;PENDING=null}}catch(e){}lbl();return}
pick();
};
b2.onclick=pick;
bar.appendChild(b1);bar.appendChild(b2);document.body.appendChild(bar);lbl();
idbGet('root').then(async function(h){
if(!h)return;
try{if((await h.queryPermission({mode:'read'}))==='granted')ROOT=h;else PENDING=h}catch(e){}
lbl();
});
}
async function agentRtc(){
agentUI();
var t=tok()||ask();if(!t){badge('Agen laptop (P2P): token belum diisi');return}
var K=await keys(t),asm=new Assembler(),seen={};
badge('Agen laptop (P2P): menghubungkan…');
subscribe(K.q,Math.floor(Date.now()/1000)-30,async function(msg){
try{
var p=JSON.parse(td.decode(await unseal(K,msg)));
if(Math.abs(Date.now()-p.t)>600000)return;
var r=asm.add(p);if(!r||seen[r.id])return;seen[r.id]=1;
await answer(K,r.id,JSON.parse(td.decode(r.data)));
}catch(e){}
},function(){badge('Agen laptop (P2P) AKTIF')},function(){badge('Agen laptop (P2P): relay putus, mencoba lagi…')});
}
var DC=null,PC=null,CONN=null,CUR=null,QQ=Promise.resolve();
function isOpen(){return DC&&DC.readyState==='open'}
async function connect(){
if(isOpen())return;
if(CONN)return CONN;
CONN=(async function(){
var t=tok()||ask();if(!t)throw new Error('Token belum diisi');
if(typeof RTCPeerConnection!=='function')throw new Error('Browser ini tidak mendukung WebRTC');
var K=await keys(t),sid=hex(crypto.getRandomValues(new Uint8Array(8)));
try{if(PC)PC.close()}catch(e){}
var pc=new RTCPeerConnection({iceServers:ice()}),dc=pc.createDataChannel('f');
PC=pc;DC=dc;dc.binaryType='arraybuffer';dc.onmessage=onMsg;
dc.onclose=function(){if(CUR){var c=CUR;CUR=null;c.fail(new Error('Koneksi ke laptop terputus'))}if(DC===dc)DC=null};
var opened=new Promise(function(res,rej){
dc.onopen=function(){res()};
pc.onconnectionstatechange=function(){if(pc.connectionState==='failed')rej(new Error('Koneksi P2P gagal (jaringan seluler/NAT menolak). Coba Wi-Fi atau isi TURN di localStorage.edhyx_ice.'))};
setTimeout(function(){rej(new Error('Koneksi P2P tidak terbentuk dalam 30 detik'))},30000);
});
opened.catch(function(){});
await pc.setLocalDescription(await pc.createOffer());
await gathered(pc,4000);
var asm=new Assembler(),es=null,to=null;
var ans=new Promise(function(res,rej){
to=setTimeout(function(){rej(new Error('Laptop tidak menjawab. Pastikan laptop menyala, Chrome membuka EdhyX dengan ?agent=1, dan folder sudah dibagikan.'))},25000);
es=subscribe(K.a,Math.floor(Date.now()/1000)-5,async function(m){
try{var p=JSON.parse(td.decode(await unseal(K,m)));if(p.id!==sid)return;var r=asm.add(p);if(r){clearTimeout(to);res(JSON.parse(td.decode(r.data)))}}catch(e){}
});
});
ans.catch(function(){});
try{
await post(K,K.q,sid,te.encode(JSON.stringify(pc.localDescription)));
var a=await ans;
await pc.setRemoteDescription(a);
await opened;
}catch(e){clearTimeout(to);try{pc.close()}catch(x){}if(DC===dc)DC=null;throw e}
finally{try{es&&es.close()}catch(e){}}
})();
try{await CONN}finally{CONN=null}
}
function onMsg(ev){
if(typeof ev.data!=='string'){if(CUR&&CUR.chunks){CUR.chunks.push(ev.data);CUR.got+=ev.data.byteLength;CUR.touch();if(CUR.prog)CUR.prog(CUR.got,CUR.size)}return}
var m;try{m=JSON.parse(ev.data)}catch(e){return}
if(!CUR||m.id!==CUR.id)return;
var c=CUR;
if(m.t==='err'){CUR=null;c.fail(new Error(m.m||'ditolak laptop'))}
else if(m.t==='ls'){CUR=null;c.done(m.items||[])}
else if(m.t==='meta'){c.size=m.size;c.name=m.name;c.type=m.type;c.chunks=[];c.got=0;c.touch();if(c.prog)c.prog(0,c.size)}
else if(m.t==='end'){CUR=null;c.done({blob:new Blob(c.chunks,{type:c.type||'application/octet-stream'}),name:c.name,size:c.size})}
}
function rpc(msg,prog){
var run=function(){return connect().then(function(){return new Promise(function(done,fail){
var id=hex(crypto.getRandomValues(new Uint8Array(6))),tm=null;
var c={id:id,prog:prog,
touch:function(){clearTimeout(tm);tm=setTimeout(function(){if(CUR===c){CUR=null;fail(new Error('Laptop tidak merespons'))}},30000)},
done:function(v){clearTimeout(tm);done(v)},fail:function(e){clearTimeout(tm);fail(e)}};
CUR=c;msg.id=id;c.touch();
try{DC.send(JSON.stringify(msg))}catch(e){CUR=null;c.fail(e)}
})})};
var p=QQ.then(run,run);QQ=p.catch(function(){});return p;
}
function lsRemote(p){return rpc({t:'ls',p:p||''})}
function getRemote(p,prog){return rpc({t:'get',p:p,max:MAXMEM},prog)}
function chatCard(title){
var ms=$('ms');if(!ms)return null;
var wl=$('wl');if(wl)wl.remove();
var w=document.createElement('div');w.className='bm';
var bt=document.createElement('div');bt.className='bt';w.appendChild(bt);
var box=document.createElement('div');box.className='xrf';bt.appendChild(box);
var h=document.createElement('div');var b=document.createElement('b');b.textContent='📄 '+title;h.appendChild(b);box.appendChild(h);
var bar=document.createElement('div');bar.className='xrp';var fill=document.createElement('i');bar.appendChild(fill);box.appendChild(bar);
var st=document.createElement('div');st.textContent='Menyambung ke laptop…';box.appendChild(st);
ms.appendChild(w);try{ms.scrollTop=ms.scrollHeight}catch(e){}
return{
prog:function(g,s){fill.style.width=(s?Math.min(100,g/s*100):0)+'%';st.textContent='Mengunduh '+fmt(g)+(s?' / '+fmt(s):'')},
fail:function(e){bar.remove();st.className='xre';st.textContent='✗ '+((e&&e.message)||e)},
done:function(blob,name){
bar.remove();st.textContent='✓ '+fmt(blob.size)+' diterima dari laptop';
var url=URL.createObjectURL(blob),ty=blob.type||'',nm=String(name||''),el=null;
if(/^image\//.test(ty)){el=document.createElement('img');el.src=url;el.alt=nm}
else if(/^video\//.test(ty)){el=document.createElement('video');el.src=url;el.controls=true;el.playsInline=true;el.preload='metadata'}
else if(/^audio\//.test(ty)){el=document.createElement('audio');el.src=url;el.controls=true}
if(el)box.appendChild(el);
var a=document.createElement('a');a.className='xrb';a.href=url;a.download=nm||'berkas';a.textContent='Simpan';box.appendChild(a);
if(/^application\/pdf$/.test(ty)){var o=document.createElement('a');o.className='xrb';o.href=url;o.target='_blank';o.rel='noopener';o.textContent='Buka';box.appendChild(o)}
try{var fl=new File([blob],nm||'berkas',{type:ty});if(navigator.canShare&&navigator.canShare({files:[fl]})){var s=document.createElement('button');s.type='button';s.textContent='Bagikan';s.onclick=function(){navigator.share({files:[fl]}).catch(function(){})};box.appendChild(s)}}catch(e){}
try{$('ms').scrollTop=$('ms').scrollHeight}catch(e){}
}
};
}
async function pullToChat(p){
var name=String(p||'').split('/').pop()||'berkas',card=chatCard(name);
try{
var r=await getRemote(p,card&&card.prog);
if(card)card.done(r.blob,r.name);
return r;
}catch(e){if(card)card.fail(e);throw e}
}
var OV=null,CWD='';
function build(){
OV=document.createElement('div');OV.id='xrov';
OV.innerHTML='<div class="h"><button type="button" id="xrx">Tutup</button><span id="xrp">Laptop</span><button type="button" id="xru">⬆︎</button></div><div class="l" id="xrl"></div>';
document.body.appendChild(OV);
OV.querySelector('#xrx').onclick=function(){OV.classList.remove('show')};
OV.querySelector('#xru').onclick=function(){var a=CWD.split('/').filter(Boolean);a.pop();load(a.join('/'))};
}
async function load(p){
var l=OV.querySelector('#xrl');l.innerHTML='<div class="m">Menyambung ke laptop…</div>';
try{
var items=await lsRemote(p);CWD=p;
OV.querySelector('#xrp').textContent='Laptop / '+(p||'(folder dibagikan)');
l.innerHTML='';
if(!items.length){l.innerHTML='<div class="m">(kosong)</div>';return}
items.forEach(function(it){
var b=document.createElement('button');b.type='button';
var a=document.createElement('span');a.textContent=(it.d?'📁 ':'📄 ')+it.n;
var s=document.createElement('small');s.textContent=it.d?'':fmt(it.s);
b.appendChild(a);b.appendChild(s);
b.onclick=function(){
var full=(CWD?CWD+'/':'')+it.n;
if(it.d)load(full);
else{OV.classList.remove('show');pullToChat(full).catch(function(){})}
};
l.appendChild(b);
});
}catch(e){l.innerHTML='';var d=document.createElement('div');d.className='m';d.textContent=(e&&e.message)||String(e);l.appendChild(d)}
}
function addMenu(){
var pm=$('pm');if(!pm||$('m_rf'))return;
var b=document.createElement('button');b.id='m_rf';b.type='button';b.innerHTML='<span>Ambil file laptop</span>';
var ref=$('m_lp')||$('m_ad');if(ref&&ref.parentNode===pm)ref.after(b);else pm.appendChild(b);
b.addEventListener('click',function(){pm.hidden=true;if(!OV)build();OV.classList.add('show');load('')});
}
function izin(t){
var s=null;try{s=window.edhyxBridge&&window.edhyxBridge.autoState&&window.edhyxBridge.autoState()}catch(e){}
if(s&&s.on&&s.level==='penuh')return;
if(!window.confirm('EdhyX ingin: '+t+'\n\nIzinkan?'))throw new Error('Ditolak oleh pengguna');
}
function hookTool(){
if(!window.XT||typeof window.XT.laptop!=='function')return;
var prev=window.XT.laptop;
window.XT.laptop=async function(a){
var ak=String((a&&a.aksi)||'').toLowerCase();
if(ak==='daftar_file'){
var items=await lsRemote(String(a.path||''));
return{teks:items.length?items.map(function(x){return(x.d?'[folder] ':'')+x.n+(x.d?'':'  ('+fmt(x.s)+')')}).join('\n'):'(kosong)'};
}
if(ak==='kirim_file'){
var p=String(a.path||'');if(!p)throw new Error('path wajib');
izin('mengambil berkas dari laptop: '+p);
var r=await pullToChat(p);
return{teks:'✓ "'+r.name+'" ('+fmt(r.size)+') sudah diterima dan ditampilkan di chat pengguna. Jangan kirim ulang.'};
}
return prev.apply(this,arguments);
};
}
function hookPrompt(){
var prev=window.galeriSysFor;if(typeof prev!=='function')return;
var MK='[Alat laptop P2P]',KW=/laptop/i;
var TXT='\n\n'+MK+' Selain aksi laptop lain, ada dua aksi untuk mengambil berkas dari folder yang dibagikan di laptop langsung ke chat pengguna (foto, video, PDF, dokumen, dll; tanpa tautan): daftar_file {"path":""} melihat isi folder (path kosong = folder dibagikan; folder dalam ditulis "sub/folder"); kirim_file {"path":"sub/folder/nama.mp4"} mengambil satu berkas dan menampilkannya di chat. Cari dulu dengan daftar_file bila nama belum pasti. Hanya satu berkas per panggilan, jangan menebak nama.';
window.galeriSysFor=function(b){
var s='';try{s=prev.apply(this,arguments)||''}catch(e){s=''}
try{
if(b&&!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]')){
var ms=Array.isArray(b.messages)?b.messages:[],u='';
for(var i=ms.length-1;i>=0;i--)if(ms[i]&&ms[i].role==='user'){var c=ms[i].content;u=typeof c==='string'?c:Array.isArray(c)?c.map(function(x){return(x&&x.text)||''}).join(' '):'';break}
if(KW.test(u)&&!String(s).includes(MK)&&!b.system.includes(MK))s=String(s)+TXT;
}
}catch(e){}
return s;
};
}
window.edhyxRtc={ls:lsRemote,get:getRemote,pull:pullToChat,agent:agentRtc,connect:connect};
if(IS_AGENT){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',agentRtc);else agentRtc()}
else{addMenu();hookTool();hookPrompt()}
}catch(e){try{console.warn('Ambil file laptop (WebRTC) tidak aktif:',e)}catch(_){}}})();