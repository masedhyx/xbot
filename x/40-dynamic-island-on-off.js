(()=>{try{
if(window._xIsland)return;window._xIsland=1;
const K='xbot_island',H=document.documentElement;
const on=()=>{try{return localStorage.getItem(K)!=='0'}catch(e){return true}};
const setOn=v=>{try{localStorage.setItem(K,v?'1':'0')}catch(e){}};
const BOT='<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#fff"/><g><rect class="e" x="5.5" y="6.1" width="2.6" height="5.2" rx="1.3" fill="#000"/><rect class="e" x="11.9" y="6.1" width="2.6" height="5.2" rx="1.3" fill="#000"/></g></svg>';
const p=document.createElement('div');p.id='xdi';p.setAttribute('role','button');p.setAttribute('aria-label','Dynamic Island');p.innerHTML=BOT;p.hidden=true;
document.body.appendChild(p);
let co=null;
const jaga=()=>{const c=document.getElementById('xmu');if(c&&!on()&&c.classList.contains('min'))c.classList.remove('min')};
const sync=()=>{
const c=document.getElementById('xmu');
if(c&&c!==co){co=c;new MutationObserver(()=>{jaga();sync()}).observe(c,{attributes:true,attributeFilter:['class','hidden']})}
if(!c)co=null;
jaga();
p.hidden=!on();
};
let refresh=()=>{};
const terap=()=>{H.classList.toggle('xdi-off',!on());sync();try{refresh()}catch(e){}};
new MutationObserver(sync).observe(document.body,{childList:true});
p.addEventListener('click',()=>{
try{const b=document.getElementById('m_mu');if(b&&typeof b.onclick==='function'){b.onclick();const c=document.getElementById('xmu');if(c)c.classList.remove('min')}}catch(e){}
sync();
});
const xo=document.createElement('div');xo.id='xst';xo.hidden=true;xo.setAttribute('aria-hidden','true');
xo.innerHTML='<svg viewBox="114.4 21.35 411.4 411.4" aria-hidden="true"><clipPath id="xst-k"><circle class="cc" cx="320.1" cy="227.05" r="205.7"/></clipPath><circle class="bd" cx="320.1" cy="227.05" r="205.7" fill="#fff"/><g clip-path="url(#xst-k)"><path class="e"/><path class="e"/></g></svg><div class="xst-t"></div><div class="xst-i" aria-hidden="true"></div>';
document.body.appendChild(xo);
const xI=xo.querySelector('.xst-i'),xT=xo.querySelector('.xst-t'),xB=xo.querySelector('.bd'),xC=xo.querySelector('.cc'),xE=xo.querySelectorAll('.e');
let xs='',xf=null,act=null,so=null,raf=0;
const setText=(t,fit)=>{if(t===xs&&fit===xf)return;xs=t;xf=fit;xT.textContent='';const w=document.createElement('span');
if(fit){w.className='xst-jl st';const x=document.createElement('span');x.textContent=t;w.appendChild(x)}
else{w.className='xst-jl';w.style.animationDuration=Math.max(6,t.length*.28).toFixed(1)+'s';for(let n=0;n<2;n++){const x=document.createElement('span');x.textContent=t;if(n)x.setAttribute('aria-hidden','true');w.appendChild(x)}}
xT.appendChild(w)};
const mir=()=>{raf=0;if(!act||!act.isConnected)return;
try{const sv=act.querySelector('svg');if(sv){
for(const[s,d]of[[sv.querySelector('.bd'),xB],[sv.querySelector('.cc'),xC]])if(s)for(const a of['cx','cy','r']){const v=s.getAttribute(a);if(v!==null&&d.getAttribute(a)!==v)d.setAttribute(a,v)}
const se=sv.querySelectorAll('.e');
for(let k=0;k<2;k++){if(!se[k])continue;const dd=se[k].getAttribute('d')||'';if(xE[k].getAttribute('d')!==dd)xE[k].setAttribute('d',dd);const cs=se[k].style.cssText;if(xE[k].style.cssText!==cs)xE[k].style.cssText=cs}}}catch(e){}
raf=requestAnimationFrame(mir)};
const SV=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const IC={
think:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 3v4M17 5h4"/>',
search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/>',
read:'<path d="M12 6v14M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/>',
see:'<ellipse cx="8" cy="12" rx="2.6" ry="3.6" fill="currentColor" stroke="none"/><ellipse cx="16" cy="12" rx="2.6" ry="3.6" fill="currentColor" stroke="none"/>',
talk:'<path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w1" d="M16.5 8.5a5 5 0 0 1 0 7"/><path class="w2" d="M19 6a8.5 8.5 0 0 1 0 12"/>',
write:'<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14 7l3 3"/>',
code:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
phone:'<path fill="currentColor" stroke="none" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>',
note:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>',
cctv:'<g transform="rotate(14 12 9)"><rect x="3" y="5.5" width="15" height="7" rx="2"/><circle cx="14" cy="9" r="2"/></g><path d="M7 14.5v4M4 20h6"/>'
};
let xk='';
IC.callbot='<g/>';
IC.callme=IC.phone;
IC.word='<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M8.5 12l1.2 5 1.8-4.5 1.8 4.5 1.2-5"/>';
IC.excel='<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9.5 12l5 6M14.5 12l-5 6"/>';
IC.ppt='<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9.5 18v-6h2.4a1.8 1.8 0 0 1 0 3.6H9.5"/>';
IC.browser='<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.4 4 5.5 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.5-4-9s1.4-6.6 4-9z"/>';
IC.keyboard='<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M7 14h10"/>';
IC.term='<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>';
IC.folder='<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>';
IC.copy='<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>';
IC.mouse='<path d="M5 3l14 7-6 2-2 6z"/>';
IC.wait='<path d="M6 3h12M6 21h12M7 3v4l5 5-5 5v4M17 3v4l-5 5 5 5v4"/>';
IC.app='<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 12h6M12 9v6"/>';
IC.warn='<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>';
IC.image='<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 9"/>';
IC.screen='<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M7 10h10"/>';
const isDark=c=>{try{const m=/^#([0-9a-f]{6})$/i.exec(c);if(!m)return false;const n=parseInt(m[1],16),r=n>>16,g=(n>>8)&255,b=n&255;return (0.299*r+0.587*g+0.114*b)<90}catch(e){return false}};
const CB=c=>{const e=isDark(c)?'#fff':'#000';return '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="'+c+'"/><rect x="7.2" y="7.6" width="3.2" height="7.2" rx="1.6" fill="'+e+'"/><rect x="13.6" y="7.6" width="3.2" height="7.2" rx="1.6" fill="'+e+'"/></svg>'};
const setIc=(k,col)=>{if(!IC[k])k='think';const kk=k+(col||'');if(kk===xk)return;xk=kk;xI.dataset.k=k;xI.innerHTML=(k==='callbot'&&col)?CB(col):SV(IC[k])};
let pc='';
const paint=col=>{col=col||window.__botColor||'#ffffff';if(col===pc)return;pc=col;const d=isDark(col),ey=d?'#fff':'#000';
try{xB.setAttribute('fill',col);xo.style.setProperty('--ey',ey);const cr=p.querySelector('circle');if(cr)cr.setAttribute('fill',col);p.style.setProperty('--ey',ey)}catch(e){}
try{document.querySelectorAll('.xmu-bot').forEach(m=>{m.style.setProperty('--ey',ey);const c=m.querySelector('circle');if(c)c.setAttribute('fill',col)})}catch(e){}};
const icFor=t=>{t=String(t||'').toLowerCase();
if(/telepon|telpon|menelpon|panggilan/.test(t))return'phone';
if(/pengingat/.test(t))return'note';
if(/lokasi|gps|peta|rute|navigasi|posisi/.test(t))return'pin';
if(/berbicara|bicara|suara/.test(t))return'talk';
if(/layar laptop/.test(t))return'screen';
if(/melihat|memahami foto|foto|gambar/.test(t))return'see';
if(/mencari|cari/.test(t))return'search';
if(/membaca|baca/.test(t))return'read';
if(/kode|menghitung|terminal|perintah/.test(t))return'code';
if(/berkas|menyimpan|dokumen|file/.test(t))return'file';
if(/menulis|mengetik|menyusun|membuat|menerjemah/.test(t))return'write';
if(/mengevaluasi|memeriksa|menimbang|menilai|selesai|cukup/.test(t))return'check';
return'think'};
let NT=null,nTm=0;
const notify=(t,i,ms)=>{NT={t:String(t).slice(0,90),i,until:Date.now()+ms};clearTimeout(nTm);nTm=setTimeout(()=>{NT=null;upd()},ms+40);upd()};
const vpl=()=>!!document.querySelector('#ms .vc.on');
const cur=()=>{
try{const x=window.__xstExtra&&window.__xstExtra();if(x)return x}catch(e){}
const v=document.getElementById('xvoice');
if(v&&v.classList.contains('on')){if(window.__vcMode)return{t:window.__vcLook==='sekeliling'?'melihat sekeliling':(eyeFace==='environment'?'melihat ke belakang':'melihat ke depan'),i:'see'};return{t:'menelpon · '+(v.classList.contains('s-speak')?'berbicara':v.classList.contains('s-think')?'berpikir':'mendengarkan'),i:'phone'}}
const u=document.getElementById('vcu');
if(u){if(u.querySelector('.orb'))return{t:'menelpon · '+(u.classList.contains('sp')?'berbicara':'mendengarkan'),i:'phone'};return{t:'sedang melihat',i:'see'}}
if(NT&&NT.until>Date.now())return NT;
if(window.__eiReading&&window.__eiReading())return{t:'Membaca Al-Qur\u2019an',i:'read'};
if(window.__cctvLive&&window.__cctvLive())return{t:'sedang melihat lokasi',i:'cctv'};
if(act){const sp=act.querySelector('span'),t=((sp&&sp.textContent)||'').trim()||'sedang bekerja...';return{t,i:icFor(t),s:1}}
if(vpl())return{t:'sedang berbicara',i:'talk'};
const g=document.getElementById('gp');
if(g&&/mencari lokasi/i.test(g.textContent||''))return{t:'mencari lokasi...',i:'pin'};
return null};
let pillB=null,pillH=null;
const initPill=()=>{
if(pillH)return;
try{
if(typeof mk!=='function'||typeof BOTS==='undefined')return;
const sv=xo.querySelector('svg'),bd=sv.querySelector('.bd'),cc=sv.querySelector('.cc'),E=sv.querySelectorAll('.e');
pillH=mk(sv,false,0,undefined,true);
pillB=[...BOTS].find(b=>b.svg===sv);
if(!pillB){pillH=null;return}
const d0=pillB.draw,hasPS=(()=>{try{return Array.isArray(PS)||PS.length>2}catch(e){return false}})();
pillB.draw=n=>{d0(n);
for(const el of[bd,cc]){el.setAttribute('cx','320.1');el.setAttribute('cy','227.05');el.setAttribute('r','205.7')}
let t='';if(hasPS){try{t='translate('+(320.1-PS[0]).toFixed(1)+' '+(227.05-PS[1]).toFixed(1)+')'}catch(e){t=''}}
E.forEach(e=>{if(t)e.setAttribute('transform',t);else e.removeAttribute('transform')})};
}catch(e){pillH=null;pillB=null}
};
const FXM=[
[/^sedang menghubungi anda/,['takut','ragu','takut']],
[/^memanggil/,['look','scan','penasaran']],
[/^sedang melihat lokasi$/,['look','scan']],
[/^sedang melihat$|^melihat (?:ke |sekeliling)/,['look','scan']],
[/menelpon · mendengarkan/,['fokus','penasaran','setuju']],
[/menelpon · berpikir/,['think','ragu','curiga']],
[/menelpon · berbicara/,['bicara','pede','tawa']],
[/pengingat/,['aha','wow','ide','tawa','kaget']],
[/lokasi|gps|peta|rute|navigasi/,['scan','search','look','penasaran']],
[/menunggu/,['tunggu','pusing','ragu']],
[/berbicara|bicara/,['bicara']],
[/sekitar/,['look','scan']],
[/memahami foto|melihat/,['look','teliti','berkas','curiga']],
[/mencari/,['search','search','scan']],
[/membaca/,['read','fokus','teliti']],
[/tabel/,['tabel','teliti']],
[/diagram/,['diagram','teliti']],
[/menyatukan/,['scan','ketik','fokus']],
[/menimbang|mengevaluasi|memeriksa|menilai/,['teliti','think','kompromi']],
[/menyusun|mengerjakan/,['think','fokus','ketik']],
[/menghitung|kode|terminal|perintah/,['analyze','teliti','fokus']],
[/berkas|dokumen|menyimpan/,['berkas','teliti','fokus']],
[/menulis|mengetik|membuat|menerjemah/,['ketik','write','fokus']],
[/menganalisis/,['analyze','teliti','fokus']],
[/berpikir/,['think','ragu','analyze']]
];
const fxList=t=>{t=String(t||'').toLowerCase();{const em=/ \u00b7 @([a-z_]+)$/.exec(t);if(em&&typeof SFX!=='undefined'&&SFX[em[1]])return[em[1]]} for(const[re,L]of FXM)if(re.test(t))return L;return['think','ragu']};
let fxT='',fxCur='',fxTm=0;
const fxPick=L=>{const o=L.filter(x=>x!==fxCur),a=o.length?o:L;return a[Math.floor(Math.random()*a.length)]};
const fxApply=L=>{const k=fxPick(L);fxCur=k;try{pillH&&pillH.set(k)}catch(e){}};
const fxGo=t=>{
if(!pillH)return;
if(t===fxT)return;
fxT=t;fxApply(fxList(t));
clearInterval(fxTm);fxTm=setInterval(()=>{if(xo.hidden){clearInterval(fxTm);fxTm=0;return}fxApply(fxList(fxT))},3200);
};
const fxStop=()=>{clearInterval(fxTm);fxTm=0;fxT='';fxCur='';try{pillH&&pillH.set('')}catch(e){}};
const SK=140,SD=17,sp={w:150,v:0,t:150,raf:0,last:0,done:null};
const sput=()=>{xo.style.width=Math.max(110,sp.w).toFixed(2)+'px'};
const sstep=now=>{const dt=Math.min(.032,(now-sp.last)/1000);sp.last=now;const n=8,h=dt/n;
for(let i=0;i<n;i++){sp.v+=(SK*(sp.t-sp.w)-SD*sp.v)*h;sp.w+=sp.v*h}
if(Math.abs(sp.v)<.5&&Math.abs(sp.t-sp.w)<.3){sp.w=sp.t;sp.v=0;sput();sp.raf=0;const d=sp.done;sp.done=null;if(d)d();return}
sput();sp.raf=requestAnimationFrame(sstep)};
const sgo=(t,done)=>{sp.t=t;sp.done=done||null;
let rm=false;try{rm=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
if(rm){sp.w=t;sp.v=0;sput();const d=sp.done;sp.done=null;if(d)d();return}
if(!sp.raf){sp.last=performance.now();sp.raf=requestAnimationFrame(sstep)}};
const cx=document.createElement('canvas').getContext('2d');cx.font='600 12.5px -apple-system,system-ui,sans-serif';
const tw=s=>{try{return cx.measureText(s).width}catch(e){return String(s).length*7}};
const wantW=s=>Math.max(190,Math.min(Math.max(190,Math.min(300,innerWidth-24)),Math.ceil(tw(s))+96));
const f2=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
let callT0=0,callTi=0;
const upd=()=>{
const c=on()?cur():null;
try{paint(c&&c.i!=='callbot'?c.col:null);xo.classList.toggle('xcall',!!(c&&c.i==='callbot'));if(c&&c.col)xo.style.setProperty('--cb',c.col)}catch(e){}
if(c){
initPill();
let disp=c.t,meas=c.t;
if(c.i==='phone'){if(!callT0)callT0=Date.now();disp='menelpon \u00b7 '+f2(Math.floor((Date.now()-callT0)/1000));meas='menelpon \u00b7 00:00';if(!callTi)callTi=setInterval(()=>{try{upd()}catch(e){}},1000)}
else if(c.tm){callT0=0;disp=c.t+' \u00b7 '+c.tm();meas=c.t+' \u00b7 00:00';if(!callTi)callTi=setInterval(()=>{try{upd()}catch(e){}},1000)}
else{callT0=0;if(callTi){clearInterval(callTi);callTi=0}}
const grow=!c.s||/web|halaman|situs|wikipedia|berita|sumber|link|pengingat|^sedang mencari:/i.test(c.t),w=grow?wantW(meas):150,re=sp.t<=150||Math.abs(w-sp.t)>12,tg=re?w:sp.t;
setText(disp,tw(meas)+8<=tg-66);setIc(c.i,c.col);
if(xo.hidden){sp.w=150;sp.v=0;sput();if(grow){xo.classList.add('xnew');xo.hidden=false;void xo.offsetWidth;xo.classList.remove('xnew')}else xo.hidden=false}
xo.classList.remove('xcol');
if(re)sgo(w);
if(pillB)pillB.always=true;fxGo(c.t)}
else{
callT0=0;if(callTi){clearInterval(callTi);callTi=0}
fxStop();
if(!xo.hidden&&!xo.classList.contains('xcol')){if(sp.w<=152&&sp.t<=150){sp.w=150;sp.v=0;sput();xo.hidden=true;if(pillB)pillB.always=false}else{xo.classList.add('xcol');sgo(150,()=>{xo.hidden=true;xo.classList.remove('xcol');if(pillB)pillB.always=false})}}
else if(xo.hidden&&pillB)pillB.always=false}
};
window.__xstUpd=()=>{try{upd()}catch(e){}};
refresh=()=>{
const all=document.querySelectorAll('#ms .stt');let s=all.length?all[all.length-1]:null;
if(s&&s.style.opacity==='0')s=null;
if(s!==act){
if(so){so.disconnect();so=null}
act=s;
if(s){so=new MutationObserver(refresh);const sp=s.querySelector('span');if(sp)so.observe(sp,{childList:true,characterData:true,subtree:true});so.observe(s,{attributes:true,attributeFilter:['style']})}
}
upd();
};
const msEl=document.getElementById('ms');
if(msEl)new MutationObserver(refresh).observe(msEl,{childList:true});
let vLast=false;
if(msEl)new MutationObserver(()=>{const n=vpl();if(n!==vLast){vLast=n;upd()}}).observe(msEl,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
refresh();
terap();
setInterval(()=>{try{if(window.__vcMode)upd()}catch(e){}},400);
try{
const v=document.getElementById('xvoice');if(v)new MutationObserver(()=>upd()).observe(v,{attributes:true,attributeFilter:['class']});
new MutationObserver(()=>{const u=document.getElementById('vcu');if(u&&!u.__xo){u.__xo=1;new MutationObserver(()=>upd()).observe(u,{attributes:true,attributeFilter:['class']})}upd()}).observe(document.body,{childList:true});
const g=document.getElementById('gp');if(g)new MutationObserver(()=>upd()).observe(g,{childList:true,characterData:true,subtree:true});
if(msEl)new MutationObserver(ml=>{for(const m of ml)for(const n of m.addedNodes){
if(n.nodeType===1&&n.classList.contains('bm')&&n.classList.contains('xr')&&!n.classList.contains('xrk')){
const t=((n.querySelector('.bt')||n).textContent||'').replace(/^\s*⏰?\s*Pengingat\s*/i,'').trim();
notify('pengingat: '+(t||'waktunya!'),'note',7000)}}}).observe(msEl,{childList:true});
if(window.XT&&typeof XT.remind==='function'){const r0=XT.remind;XT.remind=async function(){const r=await r0.apply(this,arguments);try{notify('pengingat dibuat','note',3500)}catch(e){}return r}}
}catch(e){}
const pasang=()=>{
const sm=document.getElementById('sm');
if(!sm||sm.hidden||sm.querySelector('#xdi-wrap'))return;
const w=document.createElement('div');w.id='xdi-wrap';
const t=document.createElement('b');t.textContent='Dynamic Island';
const s=document.createElement('span');s.textContent='Pil hitam kecil di atas layar dengan bot di dalamnya. Status chat dan status proses (sedang berpikir, mencari di web, dst.) tampil di pil dengan efek warna-warni. Saat lagu diputar, pil menampilkan judul dan equalizer; ketuk pil untuk membuka pemutar besar.';
w.append(t,s);
const r=document.createElement('div');r.className='xdi-r';
const d=document.createElement('div');const b=document.createElement('b');const sp=document.createElement('span');
const label=()=>{b.textContent='Dynamic Island ('+(on()?'ON':'OFF')+')';sp.textContent=on()?'ON: pil tampil di atas layar dan memuat status.':'OFF: pil disembunyikan, status tetap di chat, pemutar musik tampil sebagai kartu biasa.'};
label();d.append(b,sp);
const btn=document.createElement('button');btn.type='button';btn.className='xdi-sw'+(on()?' on':'');btn.setAttribute('aria-label','Dynamic Island');btn.setAttribute('aria-pressed',on()?'true':'false');
btn.onclick=()=>{const v=!on();setOn(v);btn.classList.toggle('on',v);btn.setAttribute('aria-pressed',v?'true':'false');label();terap()};
r.append(d,btn);w.appendChild(r);
const ref=sm.querySelector('#xmu-wrap');
if(ref)ref.after(w);else sm.appendChild(w);
};
const sm0=document.getElementById('sm');
if(sm0){new MutationObserver(pasang).observe(sm0,{attributes:true,attributeFilter:['hidden'],childList:true});pasang()}
window.__ISLAND={on,setOn,terap,paint:()=>{pc='';try{upd()}catch(e){}}};
}catch(e){try{console.warn('Dynamic Island tidak aktif:',e)}catch(_){}}})();