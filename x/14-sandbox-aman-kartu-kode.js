(()=>{
if(!window.XT||typeof XT.code!=='function')return;
function wk(){
'use strict';
const L=[];let cnt=0,len=0;
const fmt=v=>{try{if(typeof v==='string')return v;if(v===undefined)return'undefined';if(typeof v==='function')return String(v).slice(0,200);if(typeof v==='bigint')return v+'n';if(v instanceof Error)return v.name+': '+v.message;return JSON.stringify(v,(k,x)=>typeof x==='bigint'?x+'n':x instanceof Map?Object.fromEntries(x):x instanceof Set?[...x]:x,1)}catch(e){return String(v)}};
const put=(p,a)=>{if(cnt++<300){const s=p+a.map(fmt).join(' ');len+=s.length;if(len<20000)L.push(s)}};
for(const k of['log','info','debug','table','dir'])console[k]=(...a)=>put('',a);
console.warn=(...a)=>put('[warn] ',a);console.error=(...a)=>put('[error] ',a);
const NET=['fetch','XMLHttpRequest','WebSocket','WebSocketStream','WebTransport','EventSource','importScripts','Worker','SharedWorker','indexedDB','caches','BroadcastChannel','RTCPeerConnection'];
for(let o=self;o;o=Object.getPrototypeOf(o)){for(const k of NET){if(Object.prototype.hasOwnProperty.call(o,k)){try{Object.defineProperty(o,k,{value:undefined,configurable:true,writable:true})}catch(e){}}}}
try{Object.defineProperty(self.navigator,'sendBeacon',{value:undefined,configurable:true})}catch(e){}
const AF=Object.getPrototypeOf(async function(){}).constructor;
self.onmessage=async e=>{
const code=String((e.data&&e.data.code)||''),t0=Date.now();let val,err=null;
try{let fn=null;try{fn=new Function('return ('+code+'\n)')}catch(_){}val=fn?await fn():await new AF(code)()}catch(x){err=x}
let out=L.join('\n');if(out.length>4000)out=out.slice(0,4000)+'\n…(output dipotong)';
const r={ms:Date.now()-t0};if(out)r.output=out;
if(err)r.error=(err&&err.name?err.name+': ':'')+(err&&err.message?err.message:String(err));
else if(val!==undefined){let s=fmt(val);if(s.length>2000)s=s.slice(0,2000)+'…';r.hasil=s}
postMessage(r);
};
}
const WKS='('+wk.toString()+')()';
const CSP="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; connect-src 'none'";
const FR='<!doctype html><meta http-equiv="Content-Security-Policy" content="'+CSP+'"><script>'
+'const WK='+JSON.stringify(WKS)+';'
+'addEventListener("message",function(e){if(e.source!==parent)return;var d=e.data||{};if(typeof d.code!=="string")return;'
+'try{var w=new Worker(URL.createObjectURL(new Blob([WK],{type:"text/javascript"})));'
+'w.onmessage=function(m){parent.postMessage({r:m.data},"*")};'
+'w.onerror=function(m){parent.postMessage({r:{error:"Kesalahan saat menjalankan kode: "+(m.message||"tidak diketahui")}},"*")};'
+'w.postMessage({code:d.code})}catch(x){parent.postMessage({fatal:String(x&&x.message||x)},"*")}});'
+'parent.postMessage({ready:1},"*");<\/script>';
const TMO=ms=>({error:'Waktu habis ('+ms/1000+' detik), kode dihentikan (mungkin loop tak berujung)'});
const clean=r=>{r=r&&typeof r==='object'?r:{};const o={ms:Math.max(0,+r.ms||0)};
if(typeof r.output==='string'&&r.output)o.output=r.output.slice(0,4200);
if(typeof r.error==='string'&&r.error)o.error=r.error.slice(0,1000);
else if(typeof r.hasil==='string')o.hasil=r.hasil.slice(0,2100);
return o};
const runSafe=(code,ms)=>new Promise(res=>{
const fr=document.createElement('iframe');fr.setAttribute('sandbox','allow-scripts');fr.setAttribute('aria-hidden','true');fr.tabIndex=-1;
fr.style.cssText='position:fixed;left:-9999px;top:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none';
let done=false,ready=false,tm,tr;
const fin=r=>{if(done)return;done=true;clearTimeout(tm);clearTimeout(tr);removeEventListener('message',on);try{fr.remove()}catch(e){}res(r)};
const on=e=>{if(e.source!==fr.contentWindow)return;const d=e.data||{};
if(d.ready&&!ready){ready=true;clearTimeout(tr);tm=setTimeout(()=>fin(TMO(ms)),ms);try{fr.contentWindow.postMessage({code},'*')}catch(x){fin({unsupported:1})}}
else if(d.fatal)fin({unsupported:1});
else if(d.r)fin(d.r)};
addEventListener('message',on);tr=setTimeout(()=>fin({unsupported:1}),2500);
try{fr.srcdoc=FR;document.body.appendChild(fr)}catch(e){fin({unsupported:1})}
});
const DENY=/\bimport\b|importScripts|\beval\b|Function|constructor|\bfetch\b|XMLHttpRequest|WebSocket|WebTransport|EventSource|sendBeacon|\bself\b|globalThis|\bwindow\b|\bthis\b|__proto__|prototype|getPrototypeOf|Reflect|Proxy|\bWorker\b|postMessage|navigator|RTCPeer/;
const runLimited=(code,ms)=>new Promise(res=>{
if(DENY.test(code))return res({error:'Sandbox aman tidak tersedia di browser ini. Kode memakai fitur yang dibatasi pada mode terbatas, jadi tidak dijalankan. Coba hitungan sederhana.'});
let w,u,done=false,t;
const fin=r=>{if(done)return;done=true;clearTimeout(t);try{w.terminate()}catch(e){}try{URL.revokeObjectURL(u)}catch(e){}res(r)};
try{u=URL.createObjectURL(new Blob([WKS],{type:'text/javascript'}));w=new Worker(u)}catch(e){return res({error:'Worker tidak tersedia di browser ini: '+(e.message||e)})}
w.onmessage=e=>fin(e.data);w.onerror=e=>fin({error:'Kesalahan saat menjalankan kode: '+(e.message||'tidak diketahui')});
t=setTimeout(()=>fin(TMO(ms)),ms);w.postMessage({code});
});
const mainBusy=()=>{try{return typeof busy!=='undefined'&&busy===true}catch(e){return false}};
const setStatus=txt=>{try{if(!mainBusy())return()=>{};const all=document.querySelectorAll('#ms .stt span'),sp=all[all.length-1];if(!sp)return()=>{};const old=sp.textContent;if(!/^(.*? )?sedang /.test(old))return()=>{};sp.textContent='sedang '+txt+'...';return()=>{if(sp.textContent.indexOf(txt)>-1)sp.textContent=old}}catch(e){return()=>{}}};
const XC={q:[]};
const ICON='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';
const mkCard=rec=>{
const d=document.createElement('div');d.className='xcc';
const h=document.createElement('div');h.className='xch';h.innerHTML=ICON;
const t=document.createElement('span');t.textContent='JavaScript · sandbox';
const ms=document.createElement('span');ms.className='xcm';ms.textContent=rec.r.ms+' ms';
const st=document.createElement('span');st.className='xcs '+(rec.r.error?'bad':'ok');st.textContent=rec.r.error?'✕':'✓';
h.append(t,ms,st);d.appendChild(h);
const c=document.createElement('pre');c.textContent=rec.code.length>3000?rec.code.slice(0,3000)+'\n…':rec.code;d.appendChild(c);
const o=[rec.r.output,rec.r.hasil].filter(Boolean).join('\n');
if(o){const e=document.createElement('pre');e.className='xco';e.textContent=o;d.appendChild(e)}
if(rec.r.error){const e=document.createElement('pre');e.className='xce';e.textContent=rec.r.error;d.appendChild(e)}
const f=document.createElement('div');f.className='xcf'+(rec.mode==='aman'?'':' lim');
f.textContent=(rec.mode==='aman'?'Sandbox aman':'Mode terbatas')+' · tanpa internet · maksimal 6 detik';d.appendChild(f);
return d};
const msEl=document.getElementById('ms');
if(msEl)new MutationObserver(ml=>{for(const m of ml)for(const n of m.addedNodes){
if(n.nodeType!==1||!n.classList.contains('bm')||n.classList.contains('xr')||!XC.q.length)continue;
const now=Date.now(),L=XC.q.filter(x=>now-x.t<90000);XC.q=[];if(!L.length)continue;
const w=document.createElement('div');L.slice(0,3).forEach(x=>w.appendChild(mkCard(x)));n.insertBefore(w,n.firstChild)}}).observe(msEl,{childList:true});
XT.code=async a=>{
const lang=String((a&&a.lang)||'js').toLowerCase(),code=String((a&&a.code)||'');
if(!/^(js|javascript|node|ecmascript)$/.test(lang))throw new Error('Saat ini hanya JavaScript yang didukung (lang:"js")');
if(!code.trim())throw new Error('Kode kosong');
if(code.length>20000)throw new Error('Kode terlalu panjang (maks 20.000 karakter)');
const back=setStatus('menjalankan kode');
try{
let mode='aman',r=await runSafe(code,6000);
if(r&&r.unsupported){mode='terbatas';r=await runLimited(code,6000)}
r=clean(r);
if(mainBusy()){XC.q.push({code,r,mode,t:Date.now()});if(XC.q.length>3)XC.q.shift()}
return r;
}finally{back()}
};
})();