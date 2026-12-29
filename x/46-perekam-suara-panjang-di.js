(()=>{
if(window._xRec)return;
window._xRec=1;
try{
const ib=document.getElementById('ib'),sd=document.getElementById('sd'),tx=document.getElementById('tx'),fi=document.getElementById('fi');
const foot=ib&&ib.parentNode;
if(!ib||!sd||!fi||!foot)return;
if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder)return;
const btn=document.createElement('button');
btn.id='xrbtn';btn.type='button';
btn.setAttribute('aria-label','Rekam suara (berjalan terus sampai dihentikan)');btn.title='Rekam suara sampai dihentikan';
btn.setAttribute('aria-pressed','false');
btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle class="dot" cx="12" cy="12" r="3.6"/></svg>';
const mc=document.getElementById('mc');
ib.insertBefore(btn,mc||sd);
btn.addEventListener('mousedown',e=>e.preventDefault());
const bar=document.createElement('div');bar.id='xrbar';bar.hidden=true;bar.setAttribute('role','group');bar.setAttribute('aria-label','Perekam suara');
foot.insertBefore(bar,ib);
const toast=document.createElement('div');toast.id='xrtoast';toast.setAttribute('role','status');document.body.appendChild(toast);
let tt=0;
const say=m=>{toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),4200)};
let db=null;
const idb=()=>new Promise(res=>{
if(db)return res(db);
try{
const q=indexedDB.open('xbot_rekam',1);
q.onupgradeneeded=()=>{const d=q.result;if(!d.objectStoreNames.contains('ch'))d.createObjectStore('ch');if(!d.objectStoreNames.contains('meta'))d.createObjectStore('meta')};
q.onsuccess=()=>{db=q.result;res(db)};
q.onerror=()=>res(null);q.onblocked=()=>res(null);
}catch(e){res(null)}
});
const tx1=(store,mode,fn)=>idb().then(d=>new Promise(res=>{
if(!d)return res(null);
try{const t=d.transaction(store,mode),s=t.objectStore(store);let out=null;const r=fn(s);if(r)r.onsuccess=()=>{out=r.result};t.oncomplete=()=>res(out);t.onerror=t.onabort=()=>res(null)}catch(e){res(null)}
}));
const putCh=(sid,i,b)=>tx1('ch','readwrite',s=>s.put(b,sid+':'+String(i).padStart(7,'0')));
const putMeta=m=>tx1('meta','readwrite',s=>s.put(m,'cur'));
const getMeta=()=>tx1('meta','readonly',s=>s.get('cur'));
const getChs=sid=>tx1('ch','readonly',s=>s.getAll(IDBKeyRange.bound(sid+':',sid+':￿')));
const wipe=()=>Promise.all([tx1('ch','readwrite',s=>s.clear()),tx1('meta','readwrite',s=>s.clear())]);
const S={st:'idle',rec:null,stream:null,chunks:[],n:0,sid:'',mime:'',t0:0,acc:0,seg:0,tk:0,wl:null,ac:null,an:null,raf:0,blob:null,url:'',dur:0,ui:{}};
const fmtT=ms=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,p=n=>String(n).padStart(2,'0');return (h?h+':':'')+p(m)+':'+p(x)};
const fmtB=n=>n<1024?n+' B':n<1048576?Math.round(n/1024)+' KB':(n/1048576).toFixed(1)+' MB';
const elapsed=()=>S.acc+(S.seg?Date.now()-S.seg:0);
const pickMime=()=>{
const c=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'];
for(const m of c){try{if(MediaRecorder.isTypeSupported(m))return m}catch(e){}}
return '';
};
const extOf=t=>/webm/.test(t)?'webm':/ogg/.test(t)?'ogg':/mp4|m4a|aac/.test(t)?'m4a':'webm';
const stamp=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+p(d.getHours())+p(d.getMinutes())+p(d.getSeconds())};
const mkB=(t,cls,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(cls)b.className=cls;b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();fn()});return b};
const render=()=>{
bar.textContent='';bar.classList.remove('pz','dn');S.ui={};
if(S.st==='idle'){bar.hidden=true;btn.classList.remove('on');btn.setAttribute('aria-pressed','false');return}
bar.hidden=false;
const r1=document.createElement('div');r1.className='xr1';
const dot=document.createElement('span');dot.className='xrd';
r1.appendChild(dot);
if(S.st==='rec'||S.st==='pause'){
btn.classList.add('on');btn.setAttribute('aria-pressed','true');
if(S.st==='pause')bar.classList.add('pz');
const t=document.createElement('span');t.className='xrt';t.textContent=fmtT(elapsed());
const lv=document.createElement('span');lv.className='xrl';const li=document.createElement('i');lv.appendChild(li);
r1.append(t,lv);S.ui.t=t;S.ui.lv=li;
const r2=document.createElement('div');r2.className='xrr';
r2.append(
mkB(S.st==='rec'?'Jeda':'Lanjut','',()=>S.st==='rec'?pause():resume()),
mkB('■ Berhenti','stp',stop)
);
bar.append(r1,r2);
}else if(S.st==='done'||S.st==='recover'){
bar.classList.add('dn');
btn.classList.remove('on');btn.setAttribute('aria-pressed','false');
const t=document.createElement('span');t.className='xrt';t.textContent=fmtT(S.dur);
const s=document.createElement('span');s.className='xrs';s.textContent=(S.st==='recover'?'Rekaman terputus dipulihkan · ':'Rekaman siap · ')+fmtB(S.blob?S.blob.size:0);
r1.append(t,s);
bar.appendChild(r1);
const au=document.createElement('audio');au.controls=true;au.preload='metadata';au.src=S.url;bar.appendChild(au);
const r2=document.createElement('div');r2.className='xrr';
const go=mkB('Kirim ke bot','go',send);
r2.append(go,mkB('Unduh','',download),mkB('Buang','',discard));
bar.appendChild(r2);
}
};
const tickUI=()=>{if(S.ui.t)S.ui.t.textContent=fmtT(elapsed())};
const wake=async()=>{try{if(navigator.wakeLock&&!S.wl&&S.st==='rec'&&!document.hidden){S.wl=await navigator.wakeLock.request('screen');S.wl.addEventListener('release',()=>{S.wl=null})}}catch(e){S.wl=null}};
const unwake=()=>{try{if(S.wl)S.wl.release()}catch(e){}S.wl=null};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.st==='rec')wake()});
const guard=e=>{if(S.st==='rec'||S.st==='pause'){e.preventDefault();e.returnValue=''}};
const meter=()=>{
cancelAnimationFrame(S.raf);
if(!S.an||S.st!=='rec'){if(S.ui.lv)S.ui.lv.style.width='0';return}
const d=new Uint8Array(S.an.fftSize);
const f=()=>{
if(S.st!=='rec'||!S.an)return;
try{S.an.getByteTimeDomainData(d);let m=0;for(let i=0;i<d.length;i++){const v=Math.abs(d[i]-128);if(v>m)m=v}
if(S.ui.lv)S.ui.lv.style.width=Math.min(100,Math.round(m/128*160))+'%'}catch(e){}
S.raf=requestAnimationFrame(f);
};
S.raf=requestAnimationFrame(f);
};
const closeAudio=()=>{
cancelAnimationFrame(S.raf);
try{if(S.ac)S.ac.close()}catch(e){}S.ac=null;S.an=null;
};
const freeStream=()=>{
try{if(S.stream)S.stream.getTracks().forEach(t=>{try{t.stop()}catch(e){}})}catch(e){}
S.stream=null;
};
const stopDictation=()=>{
const m=document.getElementById('mc');
if(m&&m.classList.contains('on')){try{m.click()}catch(e){}}
};
const start=async()=>{
if(S.st==='rec'||S.st==='pause')return;
if(S.st==='done'||S.st==='recover'){say('Rekaman sebelumnya belum dibuang. Kirim, unduh, atau tekan Buang dulu supaya tidak hilang.');return}
stopDictation();
try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(_){}
let stream;
try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}
catch(e){
say(e&&e.name==='NotAllowedError'?'Izin mikrofon ditolak. Aktifkan izin mikrofon untuk aplikasi/browser ini di pengaturan HP.':'Mikrofon tidak bisa dipakai: '+((e&&e.message)||e));
return;
}
if(S.url){try{URL.revokeObjectURL(S.url)}catch(e){}S.url=''}
await wipe();
S.stream=stream;S.chunks=[];S.n=0;S.acc=0;S.blob=null;S.dur=0;
S.sid='r'+Date.now();S.mime=pickMime();
let mr;
try{mr=S.mime?new MediaRecorder(stream,{mimeType:S.mime}):new MediaRecorder(stream)}
catch(e){freeStream();say('Perekaman tidak bisa dimulai di browser ini.');return}
S.mime=mr.mimeType||S.mime||'audio/webm';
S.rec=mr;
mr.ondataavailable=e=>{
if(e.data&&e.data.size){
S.chunks.push(e.data);
putCh(S.sid,S.n++,e.data);
putMeta({sid:S.sid,mime:S.mime,state:'rec',ms:elapsed(),t:Date.now()});
}
};
mr.onerror=()=>{say('Perekaman terganggu. Rekaman sebelumnya diselamatkan.');finish()};
stream.getAudioTracks().forEach(t=>{t.onended=()=>{if(S.st==='rec'||S.st==='pause'){say('Mikrofon terputus (dipakai aplikasi lain?). Rekaman dihentikan dan disimpan.');stop()}}});
try{
const AC=window.AudioContext||window.webkitAudioContext;
if(AC){S.ac=new AC();const src=S.ac.createMediaStreamSource(stream);S.an=S.ac.createAnalyser();S.an.fftSize=512;src.connect(S.an)}
}catch(e){S.ac=null;S.an=null}
try{mr.start(2000)}catch(e){freeStream();closeAudio();say('Perekaman tidak bisa dimulai.');return}
S.seg=Date.now();S.st='rec';
await putMeta({sid:S.sid,mime:S.mime,state:'rec',ms:0,t:Date.now()});
render();meter();wake();
clearInterval(S.tk);S.tk=setInterval(tickUI,500);
window.addEventListener('beforeunload',guard);
say('Merekam… tekan ■ Berhenti kalau sudah selesai.');
};
const pause=()=>{
if(S.st!=='rec'||!S.rec)return;
try{S.rec.pause()}catch(e){return}
S.acc=elapsed();S.seg=0;S.st='pause';render();meter();unwake();
};
const resume=()=>{
if(S.st!=='pause'||!S.rec)return;
try{S.rec.resume()}catch(e){return}
S.seg=Date.now();S.st='rec';render();meter();wake();
};
let fin=false;
const finish=async()=>{
if(fin)return;fin=true;
clearInterval(S.tk);closeAudio();unwake();freeStream();
window.removeEventListener('beforeunload',guard);
S.dur=elapsed();S.seg=0;
if(!S.chunks.length){S.st='idle';S.rec=null;fin=false;await wipe();render();say('Tidak ada suara yang terekam.');return}
S.blob=new Blob(S.chunks,{type:S.mime.split(';')[0]||'audio/webm'});
S.url=URL.createObjectURL(S.blob);
S.st='done';S.rec=null;
await putMeta({sid:S.sid,mime:S.mime,state:'done',ms:S.dur,t:Date.now()});
fin=false;render();
say('Rekaman tersimpan ('+fmtT(S.dur)+'). Putar, kirim ke bot, atau unduh.');
};
const stop=()=>{
if(S.st!=='rec'&&S.st!=='pause')return;
const mr=S.rec;
if(S.st==='rec')S.acc=elapsed();
S.seg=0;
if(!mr||mr.state==='inactive'){finish();return}
mr.onstop=()=>setTimeout(finish,50);
try{mr.requestData()}catch(e){}
try{mr.stop()}catch(e){finish()}
};
const fileOf=()=>new File([S.blob],'rekaman-'+stamp()+'.'+extOf(S.blob.type||S.mime),{type:S.blob.type||S.mime});
const download=()=>{
if(!S.blob)return;
const f=fileOf(),a=document.createElement('a'),u=URL.createObjectURL(f);
a.href=u;a.download=f.name;document.body.appendChild(a);a.click();
setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},8000);
};
const send=()=>{
if(!S.blob)return;
if(S.dur>300000){say('Pesan suara ke bot maksimal 5 menit. Rekaman ini '+fmtT(S.dur)+', jadi unduh saja dulu (tetap tersimpan di sini).');return}
try{
const dt=new DataTransfer();dt.items.add(fileOf());
fi.files=dt.files;fi.dispatchEvent(new Event('change',{bubbles:true}));
say('Rekaman dilampirkan. Tulis pesan (opsional) lalu tekan kirim.');
try{tx&&tx.focus()}catch(e){}
}catch(e){say('Rekaman tidak bisa dilampirkan: '+((e&&e.message)||e))}
};
const discard=async()=>{
if(S.url){try{URL.revokeObjectURL(S.url)}catch(e){}S.url=''}
S.blob=null;S.chunks=[];S.dur=0;S.st='idle';
await wipe();render();
};
btn.addEventListener('click',e=>{
e.preventDefault();e.stopPropagation();
if(S.st==='rec'||S.st==='pause'){stop();return}
start();
});
if(mc)mc.addEventListener('click',e=>{
if(S.st==='rec'||S.st==='pause'){e.preventDefault();e.stopImmediatePropagation();say('Sedang merekam. Berhentikan rekaman dulu untuk memakai input suara ke teks.')}
},true);
(async()=>{
try{
const m=await getMeta();
if(!m||!m.sid)return;
const chs=await getChs(m.sid);
if(!chs||!chs.length){await wipe();return}
S.sid=m.sid;S.mime=m.mime||'audio/webm';S.chunks=chs;S.n=chs.length;
S.blob=new Blob(chs,{type:S.mime.split(';')[0]});
S.dur=m.ms||0;S.url=URL.createObjectURL(S.blob);
S.st=m.state==='done'?'done':'recover';
render();
if(S.st==='recover')say('Ada rekaman yang terputus. Sudah dipulihkan, silakan putar atau unduh.');
}catch(e){}
})();
window.XREC={mulai:start,berhenti:stop,status:()=>S.st,blob:()=>S.blob,dur:()=>S.dur,buang:()=>discard(),waktu:()=>elapsed()};
}catch(e){try{console.warn('Perekam suara tidak aktif:',e)}catch(_){}}
})();