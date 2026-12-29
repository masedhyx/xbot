(function(){
if(!window.XT) return;
var KEY='edhyx_bridge_token', BASE='http://127.0.0.1:8787', RELAY='https://ntfy.sh/', enc=encodeURIComponent;
var CH=2000, MAXB=48000, te=new TextEncoder(), td=new TextDecoder();
var IS_AGENT=/[?&]agent=1(&|$)/.test(location.search);
function tok(){ try{ return localStorage.getItem(KEY)||'' }catch(e){ return '' } }
function ask(){
var t=window.prompt('EdhyX Bridge: tempel TOKEN (dari jendela hitam Jalankan-EdhyX-Bridge di laptop, atau file %APPDATA%\\EdhyX-token.txt):','');
t=(t||'').trim(); if(t){ try{ localStorage.setItem(KEY,t) }catch(e){} } return t;
}
function b64(u){ var s=''; for(var i=0;i<u.length;i+=8192) s+=String.fromCharCode.apply(null,u.subarray(i,i+8192)); return btoa(s) }
function unb64(s){ var b=atob(s),u=new Uint8Array(b.length); for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u }
function hex(buf){ return Array.prototype.map.call(new Uint8Array(buf),function(x){ return ('0'+x.toString(16)).slice(-2) }).join('') }
var KC={};
async function keys(t){
if(KC[t]) return KC[t];
var base=await crypto.subtle.importKey('raw',te.encode(t),'PBKDF2',false,['deriveKey']);
var k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:te.encode('edhyx-relay-v1'),iterations:100000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
var h=hex(await crypto.subtle.digest('SHA-256',te.encode('topic:'+t))).slice(0,32);
return KC[t]={k:k,q:'edhyxq-'+h,a:'edhyxa-'+h};
}
async function seal(K,u8){
var iv=crypto.getRandomValues(new Uint8Array(12));
var ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},K.k,u8));
var o=new Uint8Array(12+ct.length); o.set(iv,0); o.set(ct,12); return b64(o);
}
async function unseal(K,s){
var u=unb64(s);
return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.subarray(0,12)},K.k,u.subarray(12)));
}
async function post(K,topic,id,u8){
if(u8.length>MAXB) throw new Error('Data terlalu besar untuk relay (maks '+MAXB+' byte)');
var n=Math.max(1,Math.ceil(u8.length/CH));
for(var i=0;i<n;i++){
var m=JSON.stringify({id:id,i:i,n:n,t:Date.now(),d:b64(u8.subarray(i*CH,(i+1)*CH))});
var r=await fetch(RELAY+topic,{method:'POST',body:await seal(K,te.encode(m))});
if(!r.ok) throw new Error('Relay menolak ('+r.status+')');
}
}
function Assembler(){ this.m={} }
Assembler.prototype.add=function(p){
var e=this.m[p.id]||(this.m[p.id]={n:p.n,parts:{},c:0});
if(!e.parts[p.i]){ e.parts[p.i]=p.d; e.c++ }
if(e.c<e.n) return null;
var bufs=[],len=0,i; for(i=0;i<e.n;i++){ var u=unb64(e.parts[i]); bufs.push(u); len+=u.length }
var o=new Uint8Array(len),off=0; bufs.forEach(function(u){ o.set(u,off); off+=u.length });
delete this.m[p.id]; return {id:p.id,data:o};
};
function subscribe(topic,since,onMsg,onOpen,onErr){
var es=new EventSource(RELAY+topic+'/sse?since='+since);
es.addEventListener('message',function(ev){ try{ var j=JSON.parse(ev.data); if(j&&j.message) onMsg(j.message) }catch(e){} });
if(onOpen) es.addEventListener('open',onOpen);
if(onErr) es.addEventListener('error',onErr);
return es;
}
var NOREPLY='Laptop tidak menjawab. Pastikan: (1) laptop menyala dan jendela hitam jembatan aktif, (2) di laptop Chrome terbuka dengan alamat EdhyX berakhiran ?agent=1';
async function viaRelay(t,path,opt){
var K=await keys(t), id=hex(crypto.getRandomValues(new Uint8Array(8))), asm=new Assembler();
var req={id:id,path:path,method:(opt&&opt.method)||'GET',body:(opt&&opt.body)||''};
return new Promise(function(resolve,reject){
var done=false, es=null, to=null;
function end(fn,v){ if(done) return; done=true; clearTimeout(to); try{ es.close() }catch(e){} fn(v) }
to=setTimeout(function(){ end(reject,new Error(NOREPLY)) },25000);
es=subscribe(K.a,Math.floor(Date.now()/1000)-5,async function(msg){
try{
var p=JSON.parse(td.decode(await unseal(K,msg))); if(p.id!==id) return;
var r=asm.add(p); if(r) end(resolve,JSON.parse(td.decode(r.data)));
}catch(e){}
});
post(K,K.q,id,te.encode(JSON.stringify(req))).catch(function(e){ end(reject,e) });
});
}
async function direct(t,path,opt){
var ctl=new AbortController(), to=setTimeout(function(){ ctl.abort() },8000);
try{
var o=Object.assign({signal:ctl.signal},opt||{}); o.headers=Object.assign({'X-Token':t},o.headers||{});
var r=await fetch(BASE+path,o); return {s:r.status,x:await r.text()};
}catch(e){ var er=new Error('Jembatan laptop tidak terjangkau. Pastikan Jalankan-EdhyX-Bridge.bat berjalan di laptop.'); er.net=true; throw er }
finally{ clearTimeout(to) }
}
async function call(path,opt){
var t=tok()||ask(); if(!t) throw new Error('Token belum diisi');
var r;
try{ r=await direct(t,path,opt) }
catch(e){ if(e&&e.net&&!IS_AGENT) r=await viaRelay(t,path,opt); else throw e }
if(r.s===401){ try{ localStorage.removeItem(KEY) }catch(e){} throw new Error('Token salah. Panggil lagi lalu isi token yang benar.') }
if(r.s<200||r.s>=300) throw new Error('Jembatan: '+r.x);
return r.x;
}
var OKPATH=/^\/(ping|list|read|write|roots|ls|get|open|app|type|macro|savedoc|savebin|stop|uia|ocr|screensize|job\/(start|status|stop|pause|resume|list|log))(\?[^\s]*)?$/;
async function localCall(req){
if(String(req.path||'').indexOf('/@fetchsave?')===0){
try{ var qq=new URLSearchParams(req.path.slice(12)); return {s:200,x:await fetchSave(qq.get('url'),qq.get('name'))} }catch(e){ return {s:502,x:JSON.stringify({error:String((e&&e.message)||e)})} }
}
if(!OKPATH.test(String(req.path||''))) return {s:400,x:'{"error":"path ditolak"}'};
var m=req.method==='POST'?'POST':'GET';
var r=await fetch(BASE+req.path,{method:m,headers:{'X-Token':tok(),'Content-Type':'text/plain'},body:m==='POST'?String(req.body||''):undefined});
var x=await r.text();
while(te.encode(JSON.stringify({s:r.status,x:x})).length>MAXB-300) x=x.slice(0,Math.floor(x.length*0.8))+'\n…(dipotong)';
return {s:r.status,x:x};
}
var badgeEl=null;
function badge(txt){
try{
if(!badgeEl){ badgeEl=document.createElement('div'); badgeEl.style.cssText='position:fixed;left:8px;bottom:8px;z-index:2147483647;font:11px sans-serif;color:#9f9;background:rgba(0,0,0,.65);padding:3px 8px;border-radius:10px;pointer-events:none'; document.body.appendChild(badgeEl) }
badgeEl.textContent=txt;
}catch(e){}
}
async function agentStart(){
var t=tok()||ask(); if(!t){ badge('Agen laptop: token belum diisi'); return }
var K=await keys(t), asm=new Assembler(), seen={};
badge('Agen laptop: menghubungkan…');
subscribe(K.q,Math.floor(Date.now()/1000)-30,async function(msg){
try{
var p=JSON.parse(td.decode(await unseal(K,msg)));
if(Math.abs(Date.now()-p.t)>600000) return;
var r=asm.add(p); if(!r||seen[r.id]) return; seen[r.id]=1;
var req=JSON.parse(td.decode(r.data)), res;
try{ res=await localCall(req) }catch(e){ res={s:503,x:'{"error":"jembatan tidak terjangkau"}'} }
await post(K,K.a,req.id,te.encode(JSON.stringify(res)));
badge('Agen laptop AKTIF · permintaan terakhir '+new Date().toLocaleTimeString());
}catch(e){}
},function(){ badge('Agen laptop AKTIF') },function(){ badge('Agen laptop: koneksi relay putus, mencoba lagi…') });
}
var AUTO={level:'',until:0}, LOGS=[];
function autoOn(){ return !!AUTO.level&&Date.now()<AUTO.until }
function log(t,bad){ LOGS.push({t:Date.now(),x:String(t),bad:!!bad}); if(LOGS.length>80) LOGS.shift(); try{ if(window.__xlpLog) window.__xlpLog() }catch(e){} }
function setAuto(level,min){ AUTO.level=level||''; AUTO.until=level?Date.now()+(min||30)*60000:0; log(level?('⚡ mode otomatis '+level.toUpperCase()+' aktif '+(min||30)+' menit'):'⏹ mode otomatis dimatikan'); }
function izin(teks,aman){
if(autoOn()&&(AUTO.level==='penuh'||aman)) return;
if(!window.confirm('EdhyX ingin: '+teks+'\n\nIzinkan?')) throw new Error('Ditolak oleh pengguna');
}
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') }
function md2html(t){
var out=[],list=false;
function inl(s){ return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>') }
String(t).split('\n').forEach(function(l){
l=l.replace(/\r/g,''); var m=/^\s*[-*]\s+(.*)$/.exec(l);
if(m){ if(!list){ out.push('<ul>'); list=true } out.push('<li>'+inl(m[1])+'</li>'); return }
if(list){ out.push('</ul>'); list=false }
if((m=/^(#{1,3})\s+(.*)$/.exec(l))){ out.push('<h'+m[1].length+'>'+inl(m[2])+'</h'+m[1].length+'>'); return }
if((m=/^!\[[^\]]*\]\(([\w\-. ]+\.(?:png|jpe?g|gif))\)$/i.exec(l.trim()))){ out.push('<p><img src="'+esc(m[1])+'" width="600"></p>'); return }
if(l.trim()) out.push('<p>'+inl(l)+'</p>');
});
if(list) out.push('</ul>'); return out.join('\n');
}
async function fetchSave(url,nama){
url=String(url||''); nama=String(nama||'');
if(!/^https?:\/\/\S+$/.test(url)) throw new Error('url gambar tidak valid');
if(!/^[\w\-. ]+\.(png|jpe?g|gif)$/i.test(nama)) throw new Error('nama gambar harus berakhiran .png/.jpg/.gif');
var r; try{ r=await fetch(url) }catch(e){ r=null }
if(!r||!r.ok){ try{ r=await fetch('https://corsproxy.io/?'+enc(url)) }catch(e){ r=null } }
if(!r||!r.ok) throw new Error('gambar tidak bisa diunduh (situs menolak atau mati)');
var buf=new Uint8Array(await r.arrayBuffer());
if(buf.length>3500000) throw new Error('gambar terlalu besar (maks 3,5 MB)');
var rr=await fetch(BASE+'/savebin?name='+enc(nama),{method:'POST',headers:{'X-Token':tok(),'Content-Type':'text/plain'},body:b64(buf)});
var tx=await rr.text(); if(!rr.ok) throw new Error('Jembatan: '+tx); return tx;
}
async function saveImage(url,nama){
var t=tok()||ask(); if(!t) throw new Error('Token belum diisi');
var local=false; try{ await direct(t,'/ping'); local=true }catch(e){ if(!(e&&e.net)) throw e }
if(local) return fetchSave(url,nama);
var r=await viaRelay(t,'/@fetchsave?url='+enc(url)+'&name='+enc(nama),{});
if(r.s!==200) throw new Error('Gagal menyimpan gambar: '+r.x);
return r.x;
}
function jx(t){ try{ return JSON.parse(t) }catch(e){ throw new Error('Jawaban jembatan tidak dikenal: '+String(t).slice(0,120)) } }
function qs(o){ var a=[]; for(var k in o){ if(o[k]!=null&&o[k]!=='') a.push(k+'='+enc(String(o[k]))) } return a.join('&') }
function hash(s){ var x=5381; for(var i=0;i<s.length;i++) x=((x<<5)+x+s.charCodeAt(i))|0; return String(x) }
function trusted(){ try{ return JSON.parse(localStorage.getItem('edhyx_trust')||'[]') }catch(e){ return [] } }
function trust(x){ try{ var a=trusted(); if(a.indexOf(x)<0){ a.push(x); localStorage.setItem('edhyx_trust',JSON.stringify(a.slice(-50))) } }catch(e){} }
async function macro(text,title){
text=String(text||'').replace(/\r/g,'').trim(); if(!text) throw new Error('skrip kosong');
if(text.length>30000) throw new Error('skrip terlalu panjang (maks 30000 karakter)');
var x=hash(text);
if(!(autoOn()&&AUTO.level==='penuh')&&trusted().indexOf(x)<0){
var steps=text.split('\n').map(function(l){ return l.trim() }).filter(function(l){ return l&&l[0]!=='#' });
if(!window.confirm('Skrip "'+(title||'tanpa nama')+'" akan berjalan SENDIRI di laptop ('+steps.length+' langkah, tanpa AI):\n\n'+steps.slice(0,25).join('\n')+(steps.length>25?'\n…':'')+'\n\nIzinkan menjalankan?')) throw new Error('Ditolak oleh pengguna');
if(window.confirm('Ingat izin untuk skrip yang PERSIS sama ini, supaya lain kali langsung jalan tanpa bertanya?')) trust(x);
}
var r=jx(await call('/macro',{method:'POST',headers:{'Content-Type':'text/plain'},body:text}));
return r.langkah;
}
function sname(n){ return 'skrip-'+String(n||'').replace(/[^\w\-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40)+'.txt' }
async function act(a){
a=a||{}; var aksi=String(a.aksi||'daftar').toLowerCase(), nama=a.nama==null?'':String(a.nama);
var root=a.root?String(a.root):'', rel=a.path==null?'':String(a.path);
if(aksi==='daftar'){
var j=jx(await call('/list'));
return {teks:j.files.length?j.files.join('\n'):'(folder C:\\EdhyX kosong)',berkas:j.files};
}
if(aksi==='baca'){
if(!nama) throw new Error('nama berkas wajib');
var t=await call('/read?name='+enc(nama));
return {teks:t.length>20000?t.slice(0,20000)+'\n…(dipotong, '+t.length+' karakter)':t};
}
if(aksi==='tulis'){
if(!nama) throw new Error('nama berkas wajib');
var body=String(a.isi==null?'':a.isi);
await call('/write?name='+enc(nama)+(a.tambah?'&append=1':''),{method:'POST',headers:{'Content-Type':'text/plain'},body:body});
return {teks:'✓ tersimpan di laptop: C:\\EdhyX\\'+nama+' ('+body.length+' karakter)'};
}
if(aksi==='folder'){
if(!root){ var r0=jx(await call('/roots')); return {teks:'Folder: '+r0.roots.join(', ')+'\nAplikasi: '+r0.apps.join(', ')} }
var l=jx(await call('/ls?'+qs({root:root,path:rel})));
return {teks:l.items.length?l.items.map(function(x){ return (x.d?'[folder] ':'')+x.n+(x.d?'':'  ('+x.s+' byte)') }).join('\n'):'(kosong)'};
}
if(aksi==='ambil'){
if(!root||!rel) throw new Error('root dan path wajib');
if(root!=='EdhyX') izin('membaca isi dokumen di laptop: '+root+'\\'+rel);
var d=await call('/get?'+qs({root:root,path:rel}));
return {teks:d.length>12000?d.slice(0,12000)+'\n…(dipotong, '+d.length+' karakter)':d};
}
if(aksi==='buka'){
if(!root||!rel) throw new Error('root dan path wajib');
izin('membuka berkas di laptop: '+root+'\\'+rel, root==='EdhyX'&&/^hasil(\\|\/|$)/i.test(rel));
await call('/open?'+qs({root:root,path:rel}));
return {teks:'✓ dibuka di laptop: '+root+'\\'+rel};
}
if(aksi==='app'){
if(!nama) throw new Error('nama aplikasi wajib');
izin('menjalankan aplikasi "'+nama+'" di laptop'+(a.url?' membuka '+a.url:'')+(root?' dengan berkas '+root+'\\'+rel:''));
await call('/app?'+qs({name:nama,url:a.url,root:root,path:rel}));
return {teks:'✓ aplikasi dijalankan di laptop: '+nama};
}
if(aksi==='ketik'){
var tx=String(a.teks==null?'':a.teks); if(!tx) throw new Error('teks wajib');
if(tx.length>500) throw new Error('teks maks 500 karakter');
izin('mengetik di jendela yang sedang aktif di laptop:\n"'+tx.slice(0,200)+(tx.length>200?'…':'')+'"'+(a.enter?' lalu menekan Enter':''));
await call('/type?'+qs({enter:a.enter?1:'',delay:a.tunda?Math.min(Number(a.tunda)||0,5000):1500}),{method:'POST',headers:{'Content-Type':'text/plain'},body:tx});
return {teks:'✓ diketik di laptop ('+tx.length+' karakter)'};
}
if(aksi==='dokumen'){
var isi=String(a.isi||''); if(!isi.trim()) throw new Error('isi dokumen wajib');
var dn=String(a.nama||'dokumen').replace(/[^\w\-. ]+/g,'-').slice(0,60)||'dokumen', jd=String(a.judul||'');
var html='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>'+esc(jd||dn)+'</title><style>body{font-family:Calibri,Arial;font-size:11pt}h1{font-size:20pt}h2{font-size:15pt}h3{font-size:13pt}</style></head><body>'+(jd?'<h1>'+esc(jd)+'</h1>':'')+md2html(isi)+'</body></html>';
izin('membuat dokumen Word "'+dn+'" di C:\\EdhyX\\hasil'+(a.buka===false?'':' dan membukanya'),true);
var rd=jx(await call('/savedoc?name='+enc(dn)+(a.buka===false?'':'&open=1'),{method:'POST',headers:{'Content-Type':'text/plain'},body:html}));
return {teks:'✓ dokumen Word dibuat: '+rd.file+(a.buka===false?'':' (dibuka di laptop)')};
}
if(aksi==='simpan_gambar'){
if(!a.url||!nama) throw new Error('url dan nama wajib');
izin('mengunduh gambar "'+nama+'" ke C:\\EdhyX\\hasil',true);
await saveImage(a.url,nama);
return {teks:'✓ gambar tersimpan: C:\\EdhyX\\hasil\\'+nama+' (pakai ![](nama) di dokumen)'};
}
if(aksi==='skrip_simpan'){
if(!nama||!a.isi) throw new Error('nama dan isi wajib');
var fn=sname(nama); await call('/write?name='+enc(fn),{method:'POST',headers:{'Content-Type':'text/plain'},body:String(a.isi)});
return {teks:'✓ skrip tersimpan: '+fn+' (jalankan lagi gratis dengan aksi skrip)'};
}
if(aksi==='skrip_daftar'){
var sl=jx(await call('/list')).files.filter(function(f){ return f.indexOf('skrip-')===0 });
return {teks:sl.length?sl.join('\n'):'(belum ada skrip tersimpan)'};
}
if(aksi==='skrip'){
if(!nama) throw new Error('nama skrip wajib');
var tx0=await call('/read?name='+enc(sname(nama)));
var n0=await macro(tx0,nama); return {teks:'✓ skrip "'+nama+'" mulai berjalan di laptop ('+n0+' langkah). Pantau di jendela hitam jembatan.'};
}
if(aksi==='skrip_jalan'){
var n1=await macro(a.isi,'(dari bot)'); return {teks:'✓ skrip mulai berjalan di laptop ('+n1+' langkah). Pantau di jendela hitam jembatan.'};
}
throw new Error('aksi harus: daftar | baca | tulis | folder | ambil | buka | app | ketik | dokumen | simpan_gambar | skrip | skrip_simpan | skrip_daftar | skrip_jalan');
}
function desc(a){ a=a||{}; return String(a.aksi||'daftar')+' '+String(a.nama||a.teks||(a.root?a.root+'\\'+(a.path||''):'')||a.url||'').slice(0,60) }
window.XT.laptop=async function(a){
var d=desc(a); log('▶ '+d);
try{ var r=await act(a); log('✓ '+d); return r }catch(e){ log('✗ '+d+' — '+((e&&e.message)||e),true); throw e }
};
window.edhyxBridge={call:call,macro:macro,sname:sname,setAuto:setAuto,autoState:function(){ return {on:autoOn(),level:AUTO.level,left:Math.max(0,AUTO.until-Date.now())} },logs:function(){ return LOGS.slice() },ping:function(){ return call('/ping') },agent:agentStart,
setToken:function(t){ try{ localStorage.setItem(KEY,String(t||'').trim()) }catch(e){} },
reset:function(){ try{ localStorage.removeItem(KEY) }catch(e){} }};
if(IS_AGENT){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',agentStart); else agentStart() }
})();