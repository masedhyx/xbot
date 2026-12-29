(function(){
try{
if(window.__XPCAM)return;
var LS={g:function(k){try{return localStorage.getItem(k)}catch(e){return null}},s:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var FEAT=[
{id:'kenali',key:'xplus_cam_kenali',name:'Kenali lewat kamera',menu:'Kamera · Kenali',desc:'Foto tanaman, hewan, barang, atau makanan; AI menyebut nama, ciri, dan tips. Gambar dikirim hanya saat tombol Ambil ditekan.'},
{id:'soal',key:'xplus_cam_soal',name:'Bantu soal lewat kamera',menu:'Kamera · Bantu soal',desc:'Foto soal (matematika, IPA, bahasa, dll). AI membaca soalnya lalu memberi petunjuk atau langkah penyelesaian.'}
];
var F=function(id){return FEAT.filter(function(f){return f.id===id})[0]};
var on=function(id){return LS.g(F(id).key)==='1'};
var setOn=function(id,v){LS.s(F(id).key,v?'1':'0')};
var $=function(s){return document.querySelector(s)};
function h(tag,p){var e=document.createElement(tag);if(p)for(var k in p){var v=p[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k.slice(0,2)==='on'&&typeof v==='function')e[k]=v;else e.setAttribute(k,v===true?'':v)}
for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c!=null)e.append(c)}return e}
function C(){try{if(typeof cfg!=='undefined'&&cfg)return cfg}catch(e){}try{return JSON.parse(LS.g('xbot'))||{}}catch(e){return {}}}
function SRV(){try{return String(C().url||SERVER_URL).replace(/\/$/,'')}catch(e){return ''}}
function plain(t){return String(t||'').replace(/[*`#_>~|]/g,'').replace(/\s+/g,' ').trim()}
function parseJSON(t){t=String(t||'').replace(/```[a-z]*\n?/gi,'');var a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<=a)return null;try{return JSON.parse(t.slice(a,b+1))}catch(e){return null}}
async function ask(system,user,image,signal){
var c=C(),ctl=new AbortController(),to=setTimeout(function(){ctl.abort()},60000);
if(signal)signal.addEventListener('abort',function(){ctl.abort()},{once:true});
try{
var r=await fetch(SRV()+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},signal:ctl.signal,
body:JSON.stringify({messages:[{role:'user',content:user}],image:image||null,image_gen:false,system:system,now:new Date().toISOString(),tz:Intl.DateTimeFormat().resolvedOptions().timeZone,model:c.model,imgModel:c.img,mode:'off',keys:c.keys})});
if(!r.ok)throw new Error('Server membalas '+r.status);
var txt=await r.text(),fin=null,lines=txt.split('\n');
for(var i=0;i<lines.length;i++){if(!lines[i].trim())continue;try{var j=JSON.parse(lines[i]);if(!j.s)fin=j}catch(e){}}
if(!fin)throw new Error('Respons kosong dari server');
if(fin.error)throw new Error(String(fin.error));
return String(fin.text||'').trim();
}catch(e){if(e&&e.name==='AbortError')throw new Error('Waktu habis atau dibatalkan.');throw e}
finally{clearTimeout(to)}
}
var TTS={on:LS.g('xplus_cam_tts')==='1',
say:function(t){if(!TTS.on||!window.speechSynthesis)return;t=plain(t);if(!t)return;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t.slice(0,600));u.lang='id-ID';var v=speechSynthesis.getVoices().filter(function(x){return /^id[-_]/i.test(x.lang)})[0];if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}},
stop:function(){try{speechSynthesis.cancel()}catch(e){}}};
var SYS_ID='Kamu pengenal visual. Lihat foto dan kenali objek utamanya (tanaman, hewan, barang, makanan, atau lainnya). Jawab HANYA JSON valid berbahasa Indonesia tanpa teks lain: {"nama":"nama umum","ilmiah":"nama ilmiah atau merek/model bila ada, kalau tidak ada kosongkan","jenis":"kategori singkat","keyakinan":"tinggi|sedang|rendah","ciri":["2-4 ciri yang terlihat"],"tips":["2-4 tips berguna, mis. perawatan, penggunaan, keamanan"],"mirip":["alternatif lain yang mungkin, maksimal 2"],"catatan":"peringatan bila perlu, mis. jangan konsumsi tumbuhan/jamur tanpa kepastian ahli"}. Bila tidak yakin, katakan jujur dengan keyakinan rendah dan jangan mengarang. Bila gambar tidak jelas, isi "nama" dengan "Tidak terbaca" dan jelaskan di "catatan".';
var SYS_SOAL_H='Kamu guru yang sabar. Baca soal pada foto. Jawab HANYA JSON valid berbahasa Indonesia: {"soal":"soal yang kamu baca, ketik ulang singkat","mapel":"mata pelajaran","petunjuk":["2-4 petunjuk bertahap yang mengarahkan siswa berpikir, JANGAN menyebut jawaban akhir"],"catatan":"opsional"}. Bila foto tidak jelas atau soal terpotong, katakan di "catatan" dan minta foto ulang.';
var SYS_SOAL_F='Kamu guru yang teliti. Baca soal pada foto, lalu selesaikan. Jawab HANYA JSON valid berbahasa Indonesia: {"soal":"soal yang kamu baca, ketik ulang singkat","mapel":"mata pelajaran","langkah":["langkah penyelesaian berurutan, jelas, tiap elemen satu langkah"],"jawaban":"jawaban akhir singkat","catatan":"opsional, mis. asumsi atau bagian foto yang kurang jelas"}. Tulis rumus dengan teks biasa (mis. x^2, sqrt(9)). Jangan mengarang bila soal tidak terbaca; jelaskan di "catatan".';
var st=document.createElement('style');
st.textContent='#xpcm{position:fixed;inset:0;z-index:2147483300;background:#000;color:#fff;display:flex;flex-direction:column;font:15px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif}#xpcm[hidden]{display:none}#xpcm *{box-sizing:border-box}'
+'#xpcm .xp-top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 8px;background:#111}#xpcm .xp-top b{flex:1;visibility:hidden;font-size:0;overflow:hidden}'
+'#xpcm button{font:inherit;font-size:15px;color:#fff;background:#2c2c2e;border:0;border-radius:12px;padding:10px 14px;min-height:44px;cursor:pointer}#xpcm button.pri{background:#0a84ff}#xpcm button.on{background:#30d158;color:#000}#xpcm button:disabled{opacity:.45}'
+'#xpcm .xp-stage{position:relative;flex:1;min-height:110px;background:#000;overflow:hidden}#xpcm video,#xpcm img.xp-shot{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}#xpcm img.xp-shot{display:none}#xpcm img.xp-shot.show{display:block}'
+'#xpcm .xp-bot{background:#111;padding:10px 12px calc(env(safe-area-inset-bottom,0px) + 12px);max-height:56vh;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}'
+'#xpcm .xp-row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}#xpcm .xp-row>*{flex:1 1 auto}'
+'#xpcm .xp-st{font-size:13px;color:#9a9aa1;margin-bottom:6px}#xpcm .xp-card{background:#1c1c1e;border-radius:14px;padding:12px;margin:8px 0}#xpcm .xp-big{font-size:21px;font-weight:700}#xpcm .xp-sub{font-size:13px;color:#a0a0a8;font-style:italic}'
+'#xpcm .xp-b{display:inline-block;border-radius:10px;padding:4px 10px;font-size:13px;font-weight:600;margin:6px 4px 2px 0}#xpcm .g{background:#14452a;color:#7df0a8}#xpcm .a{background:#5a4a14;color:#ffd979}#xpcm .r{background:#5a1d1d;color:#ff9b9b}'
+'#xpcm h5{margin:10px 0 4px;font-size:13px;color:#cfcfd4}#xpcm ul,#xpcm ol{margin:4px 0;padding-left:22px;font-size:15px;color:#e5e5ea}#xpcm li{padding:3px 0;white-space:pre-wrap}#xpcm .xp-warn{color:#ffd979;font-size:13px;margin-top:8px;white-space:pre-wrap}'
+'#xpcm .xp-sel,#xpcm input.xp-in{font:inherit;font-size:16px;color:#fff;background:#1c1c1e;border:1px solid #333;border-radius:12px;padding:10px;min-height:44px;width:100%}'
+'.xps-card{margin:18px 0 8px;padding:14px 16px;border-radius:16px;background:#161618;border:1px solid #2b2b2e}.xps-card h4{margin:0 0 4px;font-size:15px;color:#fff}.xps-card>p{margin:0 0 10px;font-size:12.5px;color:#8e8e93;line-height:1.35}'
+'.xps-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:10px 0;border-top:1px solid #26262a}.xps-row div{min-width:0}.xps-row b{display:block;font-size:14.5px;color:#fff;font-weight:600}.xps-row span{display:block;font-size:12px;color:#8e8e93;margin-top:3px;line-height:1.35}'
+'.xps-t{position:relative;width:58px;height:32px;border-radius:16px;background:#2c2c2e;border:0;padding:0;flex:none;transition:background .25s}.xps-t::after{content:"";position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:transform .25s cubic-bezier(.2,.8,.2,1)}.xps-t.on{background:#30d158}.xps-t.on::after{transform:translateX(26px)}';
document.head.appendChild(st);
var R={el:null,V:null,IMG:null,bot:null,title:null,mode:null,stream:null,facing:'environment',busy:false,ctl:null,shot:null,gen:0};
function camStop(){try{if(R.stream)R.stream.getTracks().forEach(function(t){t.stop()})}catch(e){}R.stream=null;if(R.V)R.V.srcObject=null}
async function camStart(f){
camStop();
var md=navigator.mediaDevices;if(!md||!md.getUserMedia)throw new Error('Kamera tidak didukung browser ini.');
var s;try{s=await md.getUserMedia({video:{facingMode:{ideal:f},width:{ideal:1920},height:{ideal:1080}},audio:false})}
catch(e){throw new Error(e&&e.name==='NotAllowedError'?'Izin kamera ditolak. Aktifkan izin kamera untuk situs ini di pengaturan browser.':'Kamera gagal dibuka: '+((e&&(e.message||e.name))||'tidak diketahui'))}
R.stream=s;R.facing=f;R.V.srcObject=s;try{await R.V.play()}catch(e){}
}
function grab(max,q){var V=R.V;if(!V||!V.videoWidth)return null;var k=Math.min(1,max/Math.max(V.videoWidth,V.videoHeight)),c=document.createElement('canvas');c.width=Math.round(V.videoWidth*k);c.height=Math.round(V.videoHeight*k);c.getContext('2d').drawImage(V,0,0,c.width,c.height);return c.toDataURL('image/jpeg',q||.82)}
function fileToDataURL(file,max){return new Promise(function(res,rej){var fr=new FileReader();fr.onerror=function(){rej(new Error('Gagal membaca gambar.'))};fr.onload=function(){var im=new Image();im.onerror=function(){rej(new Error('Gambar tidak valid.'))};im.onload=function(){var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.82))};im.src=fr.result};fr.readAsDataURL(file)})}
function build(){
if(R.el)return;
var V=h('video',{playsinline:true,autoplay:true});V.muted=true;
var IMG=h('img',{class:'xp-shot',alt:'Foto yang dianalisis'});
var title=h('b',{text:'Kamera'});
var bx=h('button',{text:'✕ Tutup','aria-label':'Tutup kamera',onclick:function(){closeCam()}});
var bf=h('button',{text:'⟲','aria-label':'Balik kamera depan/belakang',onclick:async function(){try{await camStart(R.facing==='environment'?'user':'environment')}catch(e){alert(e.message)}}});
var bot=h('div',{class:'xp-bot'});
var el=h('div',{id:'xpcm',role:'dialog','aria-modal':'true','aria-label':'Kamera XPlus',hidden:true},h('div',{class:'xp-top'},bx,title,bf),h('div',{class:'xp-stage'},V,IMG),bot);
document.body.appendChild(el);
R.el=el;R.V=V;R.IMG=IMG;R.bot=bot;R.title=title;
}
function closeCam(){
R.gen++;if(R.ctl){try{R.ctl.abort()}catch(e){}R.ctl=null}
R.mode=null;R.busy=false;R.shot=null;TTS.stop();camStop();
if(R.el){R.el.hidden=true;R.bot.replaceChildren();R.IMG.classList.remove('show');R.IMG.removeAttribute('src')}
poke();
}
async function openCam(mode,force){
if(!force&&!on(mode))return;
try{if(window.__XCAM&&window.__XCAM.close)await window.__XCAM.close()}catch(e){}
build();if(R.mode)closeCam();
var pm=$('#pm');if(pm)pm.hidden=true;
R.mode=mode;R.el.hidden=false;R.title.textContent=F(mode).name;R.bot.replaceChildren();R.IMG.classList.remove('show');
poke();
UI[mode](await camTry());
}
async function camTry(){try{await camStart('environment');return ''}catch(e){return e.message}}
function ul(items,ordered){var l=h(ordered?'ol':'ul');(items||[]).forEach(function(x){l.append(h('li',{text:String(x)}))});return l}
function section(card,title,items,ordered){if(items&&items.length){card.append(h('h5',{text:title}),ul(items,ordered))}}
function badge(k){var m={tinggi:['g','Keyakinan tinggi'],sedang:['a','Keyakinan sedang'],rendah:['r','Keyakinan rendah']}[String(k||'').toLowerCase()];return m?h('span',{class:'xp-b '+m[0],text:m[1]}):null}
function toArr(x){return Array.isArray(x)?x:(x?[x]:[])}
function showId(box,j,raw){
box.replaceChildren();
if(!j){box.append(h('div',{class:'xp-card',text:raw||'Tidak ada hasil.'}));return}
var c=h('div',{class:'xp-card'});
c.append(h('div',{class:'xp-big',text:j.nama||'Tidak diketahui'}));
if(j.ilmiah)c.append(h('div',{class:'xp-sub',text:String(j.ilmiah)}));
if(j.jenis)c.append(h('span',{class:'xp-b a',text:String(j.jenis)}));
var b=badge(j.keyakinan);if(b)c.append(b);
section(c,'Ciri yang terlihat',toArr(j.ciri));section(c,'Tips',toArr(j.tips));section(c,'Bisa juga',toArr(j.mirip));
if(j.catatan)c.append(h('div',{class:'xp-warn',text:'⚠ '+j.catatan}));
box.append(c);
TTS.say((j.nama||'')+(j.ilmiah?', '+j.ilmiah:'')+'. '+toArr(j.tips).slice(0,2).join('. '));
}
function showSoal(box,j,raw,full){
box.replaceChildren();
if(!j){box.append(h('div',{class:'xp-card',text:raw||'Tidak ada hasil.'}));return}
var c=h('div',{class:'xp-card'});
if(j.mapel)c.append(h('span',{class:'xp-b a',text:String(j.mapel)}));
if(j.soal){c.append(h('h5',{text:'Soal terbaca'}),h('div',{text:String(j.soal),style:'white-space:pre-wrap'}))}
if(full){section(c,'Langkah',toArr(j.langkah),true);if(j.jawaban){c.append(h('h5',{text:'Jawaban'}),h('div',{class:'xp-big',text:String(j.jawaban)}))}}
else section(c,'Petunjuk',toArr(j.petunjuk),true);
if(j.catatan)c.append(h('div',{class:'xp-warn',text:'⚠ '+j.catatan}));
box.append(c);
TTS.say(full?(toArr(j.langkah).slice(0,3).join('. ')+'. Jawaban: '+(j.jawaban||'')):toArr(j.petunjuk).slice(0,2).join('. '));
}
function ttsBtn(){var b=h('button',{class:TTS.on?'on':'',text:'🔊 Suara'});b.onclick=function(){TTS.on=!TTS.on;LS.s('xplus_cam_tts',TTS.on?'1':'0');b.classList.toggle('on',TTS.on);if(!TTS.on)TTS.stop()};return b}
async function run(mode,image,opts,status,out,btns){
if(R.busy)return;R.busy=true;poke();var g=R.gen;btns.forEach(function(b){b.disabled=true});status.textContent='Menganalisis…';
R.ctl=new AbortController();
try{
var sys,usr;
if(mode==='kenali'){sys=SYS_ID;usr='Kenali objek utama pada foto ini.'+(opts.q?' Pertanyaan pengguna: '+opts.q:'')}
else{sys=opts.full?SYS_SOAL_F:SYS_SOAL_H;usr='Bantu soal pada foto ini.'+(opts.q?' Pertanyaan lanjutan pengguna: '+opts.q:'')}
var txt=await ask(sys,usr,image,R.ctl.signal);
if(g!==R.gen)return;
var j=parseJSON(txt);
if(mode==='kenali')showId(out,j,txt);else showSoal(out,j,txt,opts.full);
status.textContent='Selesai.';
}catch(e){if(g!==R.gen)return;status.textContent='⚠ '+(e.message||e)}
finally{if(g===R.gen){R.busy=false;R.ctl=null;btns.forEach(function(b){b.disabled=false});poke()}}
}
function commonUI(mode,err,extra){
var status=h('div',{class:'xp-st',text:err?('⚠ '+err):'Arahkan kamera, lalu tekan Ambil.'}),out=h('div');
var snap=h('button',{class:'pri',text:'📸 Ambil & analisis'});
var file=h('input',{type:'file',accept:'image/*',hidden:true});
var pick=h('button',{text:'🖼 Dari galeri'});
var again=h('button',{text:'↺ Foto ulang',hidden:true});
var btns=[snap,pick,again];
function freeze(url){R.shot=url;R.IMG.src=url;R.IMG.classList.add('show');again.hidden=false;snap.hidden=true}
snap.onclick=function(){var u=grab(1600,.85);if(!u){status.textContent='⚠ Kamera belum siap.';return}freeze(u);run(mode,u,extra.opts(),status,out,btns)};
pick.onclick=function(){file.click()};
file.onchange=async function(){var f=file.files&&file.files[0];file.value='';if(!f)return;try{var u=await fileToDataURL(f,1600);freeze(u);run(mode,u,extra.opts(),status,out,btns)}catch(e){status.textContent='⚠ '+e.message}};
again.onclick=function(){if(R.busy)return;R.shot=null;R.IMG.classList.remove('show');again.hidden=true;snap.hidden=false;out.replaceChildren();status.textContent='Arahkan kamera, lalu tekan Ambil.';if(!R.stream)camTry()};
var follow=h('input',{class:'xp-in',type:'text',placeholder:mode==='kenali'?'Tanya lanjutan tentang foto ini (opsional)':'Tanya lanjutan, mis. "jelaskan langkah 2"'});
var ask2=h('button',{text:'Kirim'});btns.push(ask2);
ask2.onclick=function(){var q=follow.value.trim();if(!q||!R.shot)return;follow.value='';run(mode,R.shot,Object.assign(extra.opts(),{q:q}),status,out,btns)};
follow.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();ask2.click()}};
R.bot.append(status,h('div',{class:'xp-row'},snap,again,pick,ttsBtn()));
if(extra.top)R.bot.append(extra.top);
R.bot.append(h('div',{class:'xp-row'},follow,ask2),out,file);
}
var UI={
kenali:function(err){commonUI('kenali',err,{opts:function(){return {}}});},
soal:function(err){
var full=LS.g('xplus_cam_full')==='1';
var sel=h('select',{class:'xp-sel','aria-label':'Mode bantuan'},h('option',{value:'0',text:'Petunjuk saja (tetap belajar)'}),h('option',{value:'1',text:'Langkah lengkap + jawaban'}));
sel.value=full?'1':'0';sel.onchange=function(){full=sel.value==='1';LS.s('xplus_cam_full',full?'1':'0')};
commonUI('soal',err,{opts:function(){return {full:full}},top:h('div',{class:'xp-row'},sel)});
}
};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&R.el&&!R.el.hidden)closeCam()});
document.addEventListener('visibilitychange',function(){try{if(document.hidden&&R.mode&&!R.busy)camStop();else if(!document.hidden&&R.mode&&!R.shot&&!R.stream)camTry()}catch(e){}});
window.addEventListener('pagehide',function(){camStop()});
function syncMenu(){
var pm=$('#pm');if(!pm)return;
FEAT.forEach(function(f){
var id='m_xp_'+f.id,b=document.getElementById(id);
if(on(f.id)){if(!b){b=h('button',{id:id,type:'button'});b.append(h('span',{text:f.menu}));b.onclick=function(){openCam(f.id)};pm.appendChild(b)}}
else if(b)b.remove();
});
}
var W=null;
function card(){
if(W)return W;
W=h('div',{class:'xps-card',id:'xpsw'},h('h4',{text:'Kamera tambahan (XPlus)'}),h('p',{text:'Semua mati secara bawaan. Kamera hanya menyala saat layar kamera dibuka dari menu (+) dan mati saat ditutup. Foto dikirim ke server AI hanya saat Anda menekan Ambil.'}));
FEAT.forEach(function(f){
var b=h('button',{type:'button',class:'xps-t'+(on(f.id)?' on':''),'aria-label':f.name,'aria-pressed':on(f.id)?'true':'false'});
b.onclick=function(){var v=!on(f.id);setOn(f.id,v);b.classList.toggle('on',v);b.setAttribute('aria-pressed',v?'true':'false');if(!v&&R.mode===f.id)closeCam();syncMenu()};
W.append(h('div',{class:'xps-row'},h('div',null,h('b',{text:f.name}),h('span',{text:f.desc})),b));
});
return W;
}
function pasang(){var sm=document.getElementById('sm');if(!sm||sm.hidden)return;var w=card();sm.appendChild(w);setTimeout(function(){try{if(!sm.hidden&&!sm.contains(w))sm.appendChild(w)}catch(e){}},900)}
var smEl=document.getElementById('sm');
if(smEl)new MutationObserver(pasang).observe(smEl,{attributes:true,attributeFilter:['hidden']});
var pmEl=document.getElementById('pm');
if(pmEl)new MutationObserver(function(){try{syncMenu()}catch(e){}}).observe(pmEl,{attributes:true,attributeFilter:['hidden']});
syncMenu();
function pillState(){return (R.mode&&R.el&&!R.el.hidden)?{t:R.busy?'menganalisis':'sedang melihat',i:'see'}:null}
var XSVG='<svg class="xp-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',eyes='';
function icon(){
try{
var xi=document.querySelector('#xst .xst-i');if(!xi)return;
var has=xi.querySelector('.xp-x');
if(pillState()){if(!has&&xi.dataset.k==='see'){eyes=xi.innerHTML;xi.innerHTML=XSVG}}
else if(has&&eyes){xi.innerHTML=eyes}
}catch(e){}
}
function poke(){try{if(window.__xstUpd)window.__xstUpd()}catch(e){}icon();try{requestAnimationFrame(icon)}catch(e){}}
var prevX=window.__xstExtra;
window.__xstExtra=function(){try{var s=pillState();if(s)return s}catch(e){}return prevX?prevX():null};
var xiEl=document.querySelector('#xst .xst-i');
if(xiEl)new MutationObserver(icon).observe(xiEl,{childList:true});
var st2=document.createElement('style');
st2.textContent='#xst .xst-i svg.xp-x{animation:xpx 2.4s ease-in-out infinite!important}@keyframes xpx{0%,100%{transform:scale(.9) rotate(0)}50%{transform:scale(1.12) rotate(90deg)}}@media (prefers-reduced-motion:reduce){#xst .xst-i svg.xp-x{animation:none!important}}'
+'#xp-toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 90px);transform:translateX(-50%);z-index:2147483400;background:#1c1c1e;color:#fff;border:1px solid #2b2b2e;border-radius:12px;padding:10px 14px;font:13.5px/1.4 system-ui,sans-serif;max-width:86vw;text-align:center}';
document.head.appendChild(st2);
function toast(t){try{var o=document.getElementById('xp-toast');if(o)o.remove();var e=h('div',{id:'xp-toast',text:t});document.body.appendChild(e);setTimeout(function(){try{e.remove()}catch(x){}},3500)}catch(e){}}
function slash(arg){
arg=String(arg||'').toLowerCase();
if(!arg||arg==='kenali'||arg==='kenal')return openCam('kenali',true);
if(arg==='soal')return openCam('soal',true);
if(arg==='tutup'||arg==='off'||arg==='stop')return closeCam();
toast('Pakai: /xplus kenali · /xplus soal · /xplus tutup');
}
function xpCmd(){
try{
var tx=document.getElementById('tx'),raw=String((tx&&tx.value)||'').trim(),m=/^\/xplus(?:\s+(\S+))?$/i.exec(raw);
if(!m)return false;
tx.value='';tx.dispatchEvent(new Event('input',{bubbles:true}));tx.style.height='auto';slash(m[1]);return true;
}catch(e){return false}
}
document.addEventListener('click',function(e){try{if(e.target&&e.target.closest&&e.target.closest('#sd')&&xpCmd()){e.preventDefault();e.stopPropagation()}}catch(x){}},true);
document.addEventListener('keydown',function(e){try{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target&&e.target.id==='tx'&&xpCmd()){e.preventDefault();e.stopPropagation()}}catch(x){}},true);
var prevSend=window.send;
if(typeof prevSend==='function'){
window.send=function(){if(xpCmd())return Promise.resolve();return prevSend.apply(this,arguments)};
}
var slm=document.getElementById('slm');
function palFix(){
try{
var tx=document.getElementById('tx');if(!slm||!tx||!slm.classList.contains('on')||slm.querySelector('.xp-it'))return;
var m=/^\/(\S*)$/.exec(tx.value);if(!m)return;var f=m[1].toLowerCase();
if(f&&'xplus'.indexOf(f)<0)return;
var only=!slm.querySelector('.it[data-i]');
if(only)[].slice.call(slm.children).forEach(function(x){if(!x.dataset.i)x.remove()});
var it=h('div',{class:'it xp-it'+(only?' on':'')},h('b',{text:'/xplus'}),h('span',{text:'Kamera kenali & bantu soal'}));
it.addEventListener('mousedown',function(e){e.preventDefault()});
it.addEventListener('click',function(){tx.value='';tx.dispatchEvent(new Event('input',{bubbles:true}));slash('')});
slm.appendChild(it);
}catch(e){}
}
if(slm)new MutationObserver(palFix).observe(slm,{childList:true,attributes:true,attributeFilter:['class']});
window.__XPCAM={on:on,setOn:setOn,open:openCam,close:closeCam,syncMenu:syncMenu};
}catch(e){try{console.warn('XPlus kamera tidak aktif:',e)}catch(_){}}
})();