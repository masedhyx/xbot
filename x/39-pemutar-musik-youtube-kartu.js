(()=>{try{
if(window._xMusik)return;window._xMusik=1;
const XT=window.XT;if(!XT)return;
const KEY='xbot_musik',MAXQ=15;
const on=()=>{try{return localStorage.getItem(KEY)!=='0'}catch(e){return true}};
const setOn=v=>{try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}};
const enc=encodeURIComponent;
const SRV=()=>{try{return typeof SERVER_URL==='string'?SERVER_URL.replace(/\/$/,''):''}catch(e){return ''}};
const idOK=s=>/^[\w-]{11}$/.test(String(s||''));
const S={q:[],i:-1,p:null,playing:false,shuffle:false,rep:0,card:null,fails:0,tok:0,err:'',au:null,unl:0};
const pesan=m=>{try{if(typeof toast==='function'){toast(m);return}}catch(e){}try{const t=document.createElement('div');t.textContent=m;t.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#1c1c1e;color:#fff;padding:10px 18px;border-radius:20px;font:14px system-ui;z-index:100001;max-width:86vw';document.body.appendChild(t);setTimeout(()=>t.remove(),3500)}catch(e){}};
async function fj(u,ms){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||8000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw new Error('HTTP '+r.status);return r}finally{clearTimeout(t)}}
async function cari(q,n){
n=Math.max(1,Math.min(MAXQ,parseInt(n,10)||1));const out=[],seen=new Set();
const add=(id,title)=>{if(idOK(id)&&!seen.has(id)){seen.add(id);out.push({id:id,title:title?String(title):''})}};
try{const s=SRV();if(s){const j=await(await fj(s+'/yt-search?q='+enc(q),9000)).json();const a=Array.isArray(j)?j:(j&&j.items)||[];a.forEach(x=>{if(typeof x==='string')add(x);else if(x)add(x.id||x.videoId,x.title)})}}catch(e){}
if(out.length<n){try{const t=await(await fj('https://corsproxy.io/?'+enc('https://www.youtube.com/results?search_query='+enc(q)),10000)).text();const re=/"videoId":"([\w-]{11})"/g;let m;while((m=re.exec(t))&&out.length<n*3)add(m[1])}catch(e){}}
return out.slice(0,n);
}
async function judulDari(id){try{const j=await(await fj('https://www.youtube.com/oembed?format=json&url='+enc('https://www.youtube.com/watch?v='+id),6000)).json();return j.title||''}catch(e){return ''}}
let apiP=null;
function loadAPI(){
if(window.YT&&window.YT.Player)return Promise.resolve();
if(apiP)return apiP;
apiP=new Promise((res,rej)=>{
const prev=window.onYouTubeIframeAPIReady;
window.onYouTubeIframeAPIReady=()=>{try{if(typeof prev==='function')prev()}catch(e){}res()};
const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';
s.onerror=()=>{apiP=null;rej(new Error('Pemutar YouTube tidak bisa dimuat. Cek koneksi internet.'))};
document.head.appendChild(s);
setTimeout(()=>{if(!(window.YT&&window.YT.Player)){apiP=null;rej(new Error('Pemutar YouTube terlalu lama dimuat. Coba lagi.'))}},15000);
});
return apiP;
}
const ICON={
prev:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9.5 12z"/></svg>',
next:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M16 5h2v14h-2zM4 5l10.5 7L4 19z"/></svg>',
play:'<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M7 4.5v15L19 12z"/></svg>',
pause:'<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
shuf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h3c5 0 7 12 12 12h3M3 18h3c1.6 0 2.9-.9 4-2.2M14 8c1.2-1.3 2.4-2 4-2h3M18 3l3 3-3 3M18 15l3 3-3 3"/></svg>',
rep:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3"/></svg>',
list:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
close:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};
const st=document.createElement('style');
st.textContent='#xmu{position:fixed;z-index:9400;right:10px;top:calc(env(safe-area-inset-top,0px) + 60px);width:min(236px,64vw);background:#161618;color:#fff;border:1px solid #2b2b2e;border-radius:16px;padding:8px;box-shadow:0 10px 30px #000a;font:13px/1.35 -apple-system,system-ui,sans-serif}#xmu[hidden]{display:none}.xmu-v{position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:10px;overflow:hidden}.xmu-v iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.xmu-t{margin:8px 2px 0;font-weight:600;font-size:13.5px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}.xmu-s{margin:1px 2px 0;color:#8e8e93;font-size:12px}.xmu-n{margin:6px 2px 0;padding:7px 9px;border-radius:9px;background:#2a2410;color:#f2c96b;font-size:12px}.xmu-c{display:flex;align-items:center;justify-content:space-between;margin-top:6px}.xmu-c button{flex:1 1 0;min-width:0;height:40px;border:0;background:transparent;color:#fff;border-radius:10px;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}.xmu-c button.act{color:#30d158}.xmu-c button:active{background:#2b2b2e}.xmu-c button:focus-visible,.xmu-x a:focus-visible,.xmu-l button:focus-visible{outline:2px solid #0a84ff;outline-offset:1px}.xmu-l{margin-top:6px;max-height:34vh;overflow:auto;border-top:1px solid #2b2b2e;padding-top:4px}.xmu-l button{display:block;width:100%;text-align:left;border:0;background:transparent;color:#d8d8dc;padding:7px 4px;border-radius:8px;font:12.5px/1.3 system-ui;overflow-wrap:anywhere;cursor:pointer}.xmu-l button.cur{color:#30d158;font-weight:600}.xmu-x{display:none;gap:8px;margin-top:6px}.xmu-h{display:block;width:100%;height:18px;margin:-4px 0 2px;padding:0;border:0;background:transparent;cursor:pointer;position:relative}.xmu-h:after{content:"";position:absolute;left:50%;top:7px;width:36px;height:4px;margin-left:-18px;border-radius:2px;background:#5a5a5e}.xmu-m{display:none}#xmu.min{top:max(calc(env(safe-area-inset-top,0px) - 14px),min(calc(env(safe-area-inset-top,0px) + 6px),30px),min(calc((env(safe-area-inset-top,0px) - 54px) * 100),calc(env(safe-area-inset-top,0px) - 10px)));left:50%;right:auto;transform:translateX(-50%);width:auto;max-width:58vw;padding:2px 4px 2px 6px;border-radius:20px;box-shadow:0 4px 14px #0008}#xmu.min>*{display:none}#xmu.min>.xmu-v{display:block;position:absolute;left:0;top:0;width:160px;height:90px;opacity:0;pointer-events:none;z-index:-1;aspect-ratio:auto}#xmu.min>.xmu-m{display:flex;align-items:center;gap:2px}.xmu-m button{flex:none;width:32px;height:32px;border:0;background:transparent;color:#fff;border-radius:16px;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}.xmu-m .xmu-mt{width:auto;max-width:80px;padding:0 6px;font:600 12.5px/1 -apple-system,system-ui,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;line-height:32px;text-align:left}.xmu-m button:active{background:#2b2b2e}.xmu-pip{flex:none;display:flex;align-items:center;justify-content:center;padding:0;border:0;background:transparent;cursor:pointer;z-index:2}.xmu-pip i{display:block;width:9px;height:9px;border-radius:50%;background:transparent;box-shadow:none}.xmu-pip:active i{transform:scale(.8)}#xmu>.xmu-pk{position:absolute;right:8px;top:2px;width:30px;height:22px}.xmu-m .xmu-pip{width:18px;height:32px;border-radius:0}.xmu-bot{flex:none;display:block;width:20px;height:20px;margin-left:2px;transform-origin:50% 100%}#xmu.play .xmu-bot{animation:xmubob .6s ease-in-out infinite}@keyframes xmubob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(1.5px) rotate(9deg)}}.xmu-bot .e{transform-box:fill-box;transform-origin:50% 50%}#xmu.play .xmu-bot .e{animation:xmueye 10s ease-in-out infinite}#xmu.play .xmu-bot .eg{animation:xmulook 10s ease-in-out infinite}@keyframes xmueye{0%,18%{transform:scaleY(1)}20%{transform:scaleY(.1)}22%,40%{transform:scaleY(1)}44%,56%{transform:scaleY(.4)}60%,70%{transform:scaleY(1)}72%{transform:scaleY(.1)}74%{transform:scaleY(1)}76%{transform:scaleY(.1)}78%,88%{transform:scaleY(1)}90%,95%{transform:scaleY(.08)}98%,100%{transform:scaleY(1)}}@keyframes xmulook{0%,24%{transform:translate(0,0)}28%,33%{transform:translate(-1px,0)}38%,42%{transform:translate(1px,0)}46%,56%{transform:translate(0,-.6px)}62%,100%{transform:translate(0,0)}}#xmu.min{animation:xmurgb 12s linear infinite;animation-play-state:paused}#xmu.min.play{animation-play-state:running}@keyframes xmurgb{0%{background-color:hsl(265,70%,38%);border-color:hsl(265,70%,56%);box-shadow:0 0 14px hsla(265,85%,55%,.55)}17%{background-color:hsl(325,70%,38%);border-color:hsl(325,70%,56%);box-shadow:0 0 14px hsla(325,85%,55%,.55)}33%{background-color:hsl(0,70%,38%);border-color:hsl(0,70%,56%);box-shadow:0 0 14px hsla(0,85%,55%,.55)}50%{background-color:hsl(38,85%,38%);border-color:hsl(38,85%,56%);box-shadow:0 0 14px hsla(38,85%,55%,.55)}67%{background-color:hsl(140,60%,30%);border-color:hsl(140,60%,48%);box-shadow:0 0 14px hsla(140,85%,55%,.55)}83%{background-color:hsl(200,70%,38%);border-color:hsl(200,70%,56%);box-shadow:0 0 14px hsla(200,85%,55%,.55)}100%{background-color:hsl(265,70%,38%);border-color:hsl(265,70%,56%);box-shadow:0 0 14px hsla(265,85%,55%,.55)}}@media (prefers-reduced-motion:reduce){#xmu.min,#xmu.play .xmu-bot,#xmu.play .xmu-bot .e,#xmu.play .xmu-bot .eg{animation:none}}.xmu-x a{flex:1;text-align:center;padding:8px 4px;border-radius:9px;background:#2b2b2e;color:#fff;text-decoration:none;font-size:12px}';
document.head.appendChild(st);
function kartu(){
if(S.card&&document.body.contains(S.card))return S.card;
const c=document.createElement('div');c.id='xmu';c.setAttribute('role','region');c.setAttribute('aria-label','Pemutar musik');
c.innerHTML='<button type="button" class="xmu-pip xmu-pk" data-a="pip" aria-label="PiP: buka di YouTube" title="PiP"><i></i></button><button type="button" class="xmu-h" data-a="min" aria-label="Kecilkan pemutar"></button><div class="xmu-v"></div><div class="xmu-t" id="xmu-t"></div><div class="xmu-s" id="xmu-s"></div><div class="xmu-n" id="xmu-n" hidden></div>'
+'<div class="xmu-c"><button type="button" data-a="prev" aria-label="Lagu sebelumnya">'+ICON.prev+'</button><button type="button" data-a="pp" aria-label="Putar atau jeda" id="xmu-pp">'+ICON.play+'</button><button type="button" data-a="next" aria-label="Lagu berikutnya">'+ICON.next+'</button><button type="button" data-a="shuf" aria-label="Acak" id="xmu-sh">'+ICON.shuf+'</button><button type="button" data-a="rep" aria-label="Ulangi" id="xmu-rp">'+ICON.rep+'</button><button type="button" data-a="list" aria-label="Antrean">'+ICON.list+'</button><button type="button" data-a="close" aria-label="Tutup pemutar">'+ICON.close+'</button></div>'
+'<div class="xmu-l" id="xmu-l" hidden></div>'
+'<div class="xmu-m"><span class="xmu-bot" aria-hidden="true"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#fff"/><g class="eg"><rect class="e" x="5.5" y="6.1" width="2.6" height="5.2" rx="1.3" fill="#000"/><rect class="e" x="11.9" y="6.1" width="2.6" height="5.2" rx="1.3" fill="#000"/></g></svg></span><button type="button" class="xmu-mt" id="xmu-mt" data-a="max" aria-label="Perbesar pemutar"></button><span class="xmu-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><button type="button" id="xmu-mpp" data-a="pp" aria-label="Putar atau jeda"></button><button type="button" class="xmu-pip" data-a="pip" aria-label="PiP: buka di YouTube" title="PiP"><i></i></button></div>'
+'<div class="xmu-x"><a id="xmu-ym" target="_blank" rel="noopener noreferrer">Buka di YT Music</a><a id="xmu-yt2" target="_blank" rel="noopener noreferrer">Buka di YouTube</a></div>';
c.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b){if(c.classList.contains('min')){c.classList.remove('min');render()}return}const a=b.dataset.a;
if(!S.q.length&&(a==='prev'||a==='next'||a==='pp')){pesan('Belum ada lagu. Minta lewat chat, misalnya: putarkan lagu ...');return}
if(a==='prev')ctl('sebelumnya');else if(a==='next')ctl('lanjut');else if(a==='pp'){ctl(S.playing?'jeda':'lanjutkan');if(c.classList.contains('min')&&!S.playing&&!itAudio())setTimeout(()=>{if(!S.playing&&S.card===c&&c.classList.contains('min')){c.classList.remove('min');render()}},900)}
else if(a==='shuf'){S.shuffle=!S.shuffle;render()}else if(a==='rep'){S.rep=(S.rep+1)%3;render()}
else if(a==='list'){const l=$('xmu-l');l.hidden=!l.hidden;render()}else if(a==='close')tutup();
else if(a==='min'){c.classList.add('min');render()}else if(a==='max'){c.classList.remove('min');render()}else if(a==='pip'){pipBuka()}
else if(b.dataset.k!=null){go(parseInt(b.dataset.k,10))}});
document.body.appendChild(c);S.card=c;return c;
}
const $=id=>document.getElementById(id);
function render(){
const c=S.card;if(!c)return;const t=S.q[S.i];
$('xmu-t').textContent=t?(t.title||t.q||'Memuat judul…'):'Antrean kosong';
$('xmu-s').textContent=S.q.length?('Lagu '+(S.i+1)+' dari '+S.q.length+(t&&t.src?' · bebas iklan · '+t.sumber:'')):'';
$('xmu-pp').innerHTML=S.playing?ICON.pause:ICON.play;
const mpp=$('xmu-mpp');if(mpp)mpp.innerHTML=S.playing?ICON.pause:ICON.play;
c.classList.toggle('play',!!S.playing);
const mtt=$('xmu-mt');if(mtt){const j=String(t?(t.title||t.q||'Memuat…'):'Pemutar');if(mtt.dataset.j!==j){mtt.dataset.j=j;const w=document.createElement('span');w.className='xmu-jl';w.style.animationDuration=Math.max(6,j.length*.28).toFixed(1)+'s';for(let n=0;n<2;n++){const x=document.createElement('span');x.textContent=j;if(n)x.setAttribute('aria-hidden','true');w.appendChild(x)}mtt.textContent='';mtt.appendChild(w)}}
$('xmu-sh').classList.toggle('act',S.shuffle);
const rp=$('xmu-rp');rp.classList.toggle('act',S.rep>0);rp.setAttribute('aria-label',S.rep===2?'Ulangi satu lagu':S.rep===1?'Ulangi semua':'Ulangi mati');
if(t&&!t.src){$('xmu-ym').href='https://music.youtube.com/watch?v='+t.id;$('xmu-yt2').href='https://www.youtube.com/watch?v='+t.id}
const l=$('xmu-l');
if(!l.hidden){l.textContent='';S.q.forEach((x,k)=>{const b=document.createElement('button');b.type='button';b.dataset.k=String(k);b.className=k===S.i?'cur':'';b.textContent=(k+1)+'. '+(x.title||x.q||x.id);l.appendChild(b)})}
}
function pipBuka(){
const t=S.q[S.i];if(!t){pesan('Belum ada lagu. Minta lewat chat, misalnya: putarkan lagu ...');return}
if(t.src){pesan('Lagu bebas iklan ini tidak ada di YouTube.');return}
try{if(S.p&&S.p.pauseVideo)S.p.pauseVideo()}catch(e){}
const a=document.createElement('a');a.href='https://www.youtube.com/watch?v='+t.id;a.target='_blank';a.rel='noopener';a.style.display='none';
document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);
pesan('Di YouTube: ketuk layar penuh, lalu ikon PiP.');
}
function catatan(m){const n=$('xmu-n');if(!n)return;if(m){n.textContent=m;n.hidden=false}else n.hidden=true}
function ms(){try{
if(!('mediaSession' in navigator)||typeof MediaMetadata==='undefined')return;const t=S.q[S.i];if(!t)return;
navigator.mediaSession.metadata=new MediaMetadata({title:t.title||'YouTube',artist:'EdhyX',artwork:t.src?(t.art?[{src:t.art}]:[]):[{src:'https://i.ytimg.com/vi/'+t.id+'/hqdefault.jpg',sizes:'480x360',type:'image/jpeg'}]});
navigator.mediaSession.setActionHandler('nexttrack',()=>ctl('lanjut'));
navigator.mediaSession.setActionHandler('previoustrack',()=>ctl('sebelumnya'));
}catch(e){}}
function nextIdx(){const n=S.q.length;if(!n)return -1;if(S.rep===2)return S.i;if(S.shuffle&&n>1){let k;do{k=Math.floor(Math.random()*n)}while(k===S.i);return k}if(S.i+1<n)return S.i+1;return S.rep===1?0:-1}
function onState(e){
if(itAudio())return;
const P=window.YT&&window.YT.PlayerState||{ENDED:0,PLAYING:1,PAUSED:2};
if(e.data===P.PLAYING){S.playing=true;S.fails=0;catatan('');
try{const d=S.p.getVideoData&&S.p.getVideoData();const t=S.q[S.i];if(t&&d&&d.title&&t.title!==d.title)t.title=d.title}catch(x){}
render();ms()}
else if(e.data===P.PAUSED){S.playing=false;render()}
else if(e.data===P.ENDED){S.playing=false;const k=nextIdx();if(k<0){render();return}if(k===S.i){try{S.p.seekTo(0);S.p.playVideo()}catch(x){}return}go(k)}
}
function onErr(){
pesan('Lagu dilewati: tidak bisa diputar di sini');S.fails++;
if(S.fails>=Math.max(2,S.q.length)){S.playing=false;catatan('Beberapa lagu gagal diputar berturut-turut. Tawarkan untuk membukanya di YouTube.');render();return}
const k=nextIdx();if(k>=0&&k!==S.i)go(k);
}
async function muat(id){
const my=++S.tok;
await loadAPI();
if(my!==S.tok)return;
if(!S.p){
const host=S.card.querySelector('.xmu-v');host.textContent='';const d=document.createElement('div');d.id='xmu-yt';host.appendChild(d);
await new Promise((res,rej)=>{
const to=setTimeout(()=>rej(new Error('Pemutar tidak siap')),12000);
const pv={playsinline:1,rel:0,modestbranding:1,autoplay:1};
S.p=new window.YT.Player('xmu-yt',{width:'100%',height:'100%',videoId:id,playerVars:pv,events:{onReady:()=>{clearTimeout(to);res()},onStateChange:onState,onError:onErr,onAutoplayBlocked:()=>{if(!document.hidden)catatan('iPhone butuh satu ketukan: ketuk ▶ pada video untuk mulai. Setelah itu lagu berikutnya jalan otomatis.')}}});
});
}else{try{S.p.loadVideoById(id)}catch(e){}}
setTimeout(()=>{if(my===S.tok&&!S.playing&&!document.hidden&&S.card)catatan('iPhone butuh satu ketukan: ketuk ▶ pada video untuk mulai. Setelah itu lagu berikutnya jalan otomatis.')},2600);
}
function go(k){
if(k<0||k>=S.q.length)return Promise.resolve();
S.i=k;S.playing=false;S.err='';render();
if(S.q[k]&&S.q[k].src)return muatAudio(S.q[k]);
hentiAudio();
return muat(S.q[k].id).catch(e=>{S.err=String(e&&e.message||e);catatan(S.err);render()});
}
function tutup(){
S.tok++;try{hentiAudio()}catch(e){}try{if(S.p&&S.p.destroy)S.p.destroy()}catch(e){}
S.p=null;S.playing=false;S.q=[];S.i=-1;S.fails=0;
if(S.card){S.card.remove();S.card=null}
try{if('mediaSession' in navigator)navigator.mediaSession.metadata=null}catch(e){}
}
function ctl(a){
if(!S.card||!S.q.length)throw new Error('Belum ada musik di pemutar. Putar lagu dulu dengan aksi "putar".');
if(a==='lanjut'){const k=S.shuffle?nextIdx():(S.i+1<S.q.length?S.i+1:(S.rep===1?0:-1));if(k<0){pesan('Sudah lagu terakhir');return 'Sudah lagu terakhir.'}go(k);return 'Lagu berikutnya.'}
if(a==='sebelumnya'){const k=S.i>0?S.i-1:(S.rep===1?S.q.length-1:0);go(k);return 'Lagu sebelumnya.'}
if(a==='jeda'){try{if(itAudio())S.au.pause();else S.p.pauseVideo()}catch(e){}return 'Dijeda.'}
if(a==='lanjutkan'){try{if(itAudio())S.au.play();else S.p.playVideo()}catch(e){}return 'Dilanjutkan.'}
return '';
}
async function kumpul(a){
const items=[];
if(Array.isArray(a.lagu)&&a.lagu.length){
const names=a.lagu.map(x=>String(x||'').trim()).filter(Boolean).slice(0,MAXQ);const res=new Array(names.length);let nx=0;
await Promise.all([0,1,2].map(async()=>{while(nx<names.length){const k=nx++;try{res[k]=await cari(names[k],1)}catch(e){res[k]=[]}}}));
res.forEach((r,k)=>{if(r&&r[0])items.push({id:r[0].id,title:'',q:names[k]})});
}else if(a.id&&idOK(a.id)){items.push({id:String(a.id),title:'',q:''})}
else if(a.q){const r=await cari(String(a.q),a.jumlah||5);r.forEach(x=>items.push({id:x.id,title:x.title,q:String(a.q)}))}
return items;
}
const KB='xbot_musik_bebas',KJ='xbot_jamendo',APP='EdhyX';
const bebasOn=()=>{try{return localStorage.getItem(KB)==='1'}catch(e){return false}};
const setBebas=v=>{try{localStorage.setItem(KB,v?'1':'0')}catch(e){}};
const jamKey=()=>{try{return(localStorage.getItem(KJ)||'').trim()}catch(e){return ''}};
const tokK=t=>String(t||'').toLowerCase().replace(/[^a-z0-9\u00c0-\u024f ]+/g,' ').split(/\s+/).filter(w=>w.length>=3);
const cocok=(q,t,min)=>{const a=tokK(q);if(!a.length)return true;const h=' '+tokK(t).join(' ')+' ';let n=0;a.forEach(w=>{if(h.includes(w))n++});return n>=Math.max(1,Math.ceil(a.length*(min||.5)))};
async function sbAudius(q,n){
const j=await(await fj('https://api.audius.co/v1/tracks/search?app_name='+APP+'&limit='+Math.max(5,n*2)+'&query='+enc(q),8000)).json();
return((j&&j.data)||[]).filter(x=>x&&x.id&&x.title&&x.is_streamable!==false).map(x=>({title:x.title,artist:(x.user&&x.user.name)||'',src:'https://api.audius.co/v1/tracks/'+x.id+'/stream?app_name='+APP,sumber:'Audius',art:(x.artwork&&(x.artwork['480x480']||x.artwork['150x150']))||''}));
}
async function sbArsip(q,n){
const sq='('+String(q).replace(/[^\w\s\u00c0-\u024f]/g,' ').replace(/\s+/g,' ').trim()+') AND mediatype:audio';
const j=await(await fj('https://archive.org/advancedsearch.php?q='+enc(sq)+'&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=creator&rows='+Math.max(3,n)+'&page=1&output=json',9000)).json();
const docs=((j&&j.response&&j.response.docs)||[]).slice(0,Math.max(2,n)),res=new Array(docs.length);
await Promise.all(docs.map(async(d,k)=>{try{
const m=await(await fj('https://archive.org/metadata/'+enc(d.identifier),9000)).json();
const L=((m&&m.files)||[]).filter(x=>x&&x.name&&/mp3/i.test(x.format||'')),f=L.find(x=>cocok(q,x.name,.5))||L[0];
if(!f)return;
res[k]={title:(Array.isArray(d.title)?d.title[0]:d.title)||f.name,artist:Array.isArray(d.creator)?d.creator[0]:(d.creator||''),src:'https://archive.org/download/'+enc(d.identifier)+'/'+String(f.name).split('/').map(enc).join('/'),sumber:'Internet Archive',art:''};
}catch(e){}}));
return res.filter(Boolean);
}
async function sbJamendo(q,n){
const k=jamKey();if(!k)return[];
const j=await(await fj('https://api.jamendo.com/v3.0/tracks/?client_id='+enc(k)+'&format=json&audioformat=mp32&limit='+Math.max(5,n*2)+'&search='+enc(q),8000)).json();
return((j&&j.results)||[]).filter(x=>x&&x.audio&&x.name).map(x=>({title:x.name,artist:x.artist_name||'',src:x.audio,sumber:'Jamendo',art:x.image||''}));
}
async function sbItunes(q,n){
const j=await(await fj('https://itunes.apple.com/search?media=music&entity=song&country=ID&limit='+Math.max(5,n*2)+'&term='+enc(q),8000)).json();
return((j&&j.results)||[]).filter(x=>x&&x.previewUrl&&x.trackName).map(x=>({title:x.trackName,artist:x.artistName||'',src:x.previewUrl,sumber:'iTunes (pratinjau 30 dtk)',art:x.artworkUrl100||''}));
}
async function cariBebas(q,n){
n=Math.max(1,Math.min(MAXQ,parseInt(n,10)||1));
const H=await Promise.all([sbAudius,sbArsip,sbJamendo,sbItunes].map(f=>f(q,n).catch(()=>[])));
const out=[],seen=new Set();
const ambil=(L,min)=>L.forEach(x=>{if(out.length<n&&x.src&&!seen.has(x.src)&&cocok(q,x.title+' '+x.artist,min)){seen.add(x.src);out.push(x)}});
ambil(H[0],.5);ambil(H[1],.5);ambil(H[2],.5);
if(out.length<n)ambil(H[3],.34);
return out;
}
async function kumpulBebas(a){
const items=[],mk=(x,q)=>({id:'b:'+x.src,title:x.title+(x.artist?' - '+x.artist:''),q:q,src:x.src,sumber:x.sumber,art:x.art||''});
if(Array.isArray(a.lagu)&&a.lagu.length){
const names=a.lagu.map(x=>String(x||'').trim()).filter(Boolean).slice(0,MAXQ),res=new Array(names.length);let nx=0;
await Promise.all([0,1,2].map(async()=>{while(nx<names.length){const k=nx++;try{res[k]=(await cariBebas(names[k],1))[0]}catch(e){}}}));
res.forEach((r,k)=>{if(r)items.push(mk(r,names[k]))});
}else if(a.q){(await cariBebas(String(a.q),a.jumlah||5)).forEach(x=>items.push(mk(x,String(a.q))))}
return items;
}
const itAudio=()=>!!(S.au&&S.q[S.i]&&S.q[S.i].src);
function au(){
if(S.au)return S.au;
const a=new Audio();a.preload='auto';a.setAttribute('playsinline','');a.dataset.on='0';
a.addEventListener('playing',()=>{if(!itAudio())return;S.playing=true;S.fails=0;catatan('');render();ms()});
a.addEventListener('pause',()=>{if(!itAudio()||a.ended)return;S.playing=false;render()});
a.addEventListener('ended',()=>{if(!itAudio())return;S.playing=false;const k=nextIdx();if(k<0){render();return}if(k===S.i){try{a.currentTime=0;a.play()}catch(x){}return}go(k)});
a.addEventListener('error',()=>{if(a.dataset.on!=='1'||!itAudio())return;pesan('Lagu dilewati: sumber tidak bisa diputar');S.fails++;if(S.fails>=Math.max(2,S.q.length)){S.playing=false;catatan('Beberapa lagu gagal diputar berturut-turut.');render();return}const k=nextIdx();if(k>=0&&k!==S.i)go(k)});
S.au=a;return a;
}
function muatAudio(it){
++S.tok;
try{if(S.p&&S.p.pauseVideo)S.p.pauseVideo()}catch(e){}
const a=au();a.dataset.on='1';a.src=it.src;const my=S.tok;
try{const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{if(my===S.tok&&!S.playing&&S.card)catatan('Ketuk ▶ untuk mulai memutar.')})}catch(e){}
return Promise.resolve();
}
function hentiAudio(){const a=S.au;if(!a)return;try{a.dataset.on='0';a.pause();a.removeAttribute('src');a.load()}catch(e){}}
function isiJudul(items){items.forEach(it=>{if(!it.title)judulDari(it.id).then(t=>{if(t){it.title=t;render()}})})}
XT.musik=async(a={})=>{
if(!on())throw new Error('Fitur "Pemutar Musik" sedang dimatikan. Minta pengguna menyalakannya di Pengaturan (⚙️), bagian "Pemutar Musik".');
const ak=String(a.aksi||'putar').toLowerCase().trim();
if(ak==='putar'||ak==='tambah'){
const bOn=bebasOn(),pBebas=bOn&&/^(bebas|tanpa|noads|no-ads)/i.test(String(a.sumber||''));
let items=pBebas?await kumpulBebas(a):await kumpul(a);
if(!items.length&&bOn&&!pBebas)items=await kumpulBebas(a);
if(!items.length)throw new Error(pBebas?'Tidak ditemukan di sumber bebas iklan (Audius, Internet Archive, Jamendo, iTunes). Lagu populer sering tidak ada di sana. Tawarkan memutar lewat YouTube (mungkin ada iklan).':'Lagu tidak ditemukan. Coba kata kunci lain, atau tulis judul dan nama artis.');
const seen=new Set();let baru=items.filter(x=>!seen.has(x.id)&&seen.add(x.id));
kartu();
if(ak==='tambah'&&S.q.length){
const ada=new Set(S.q.map(x=>x.id));baru=baru.filter(x=>!ada.has(x.id)).slice(0,Math.max(0,MAXQ*2-S.q.length));
S.q.push(...baru);isiJudul(baru);render();
return{ok:true,ditambah:baru.length,total:S.q.length,catatan:'Ditambahkan ke antrean.'};
}
S.q=baru.slice(0,MAXQ);S.fails=0;isiJudul(S.q);S.i=-1;
S.card.hidden=false;S.card.classList.add('min');
await go(0);
if(S.err&&bOn&&!(S.q[0]&&S.q[0].src)){const alt=await kumpulBebas(a).catch(()=>[]);if(alt.length){S.q=alt.slice(0,MAXQ);S.fails=0;S.i=-1;S.err='';isiJudul(S.q);await go(0)}}
if(S.err)return{ok:false,aviso:'Pemutar gagal dimuat: '+S.err+'. Sarankan pengguna memeriksa koneksi atau menawarkan membuka lagunya di YouTube (aksi buka).',antrean:S.q.map(x=>x.title||x.q||x.id)};
window.__musikSembunyi=Date.now();
return{ok:true,memutar:S.q[0].title||S.q[0].q||S.q[0].id,antrean:S.q.map(x=>x.title||x.q||x.id),catatan:(S.q[0]&&S.q[0].src?'Diputar dari sumber bebas iklan ('+S.q[0].sumber+'). ':'')+'Pemutar muncul sebagai pil kecil di atas layar; pengguna mengetuk pil untuk membuka pemutar besar. Teks jawabanmu tidak ditampilkan ke pengguna, jadi cukup satu kalimat sangat singkat.'};
}
if(ak==='lanjut'||ak==='next'||ak==='skip')return{ok:true,catatan:ctl('lanjut')};
if(ak==='sebelumnya'||ak==='prev')return{ok:true,catatan:ctl('sebelumnya')};
if(ak==='jeda'||ak==='pause')return{ok:true,catatan:ctl('jeda')};
if(ak==='lanjutkan'||ak==='resume')return{ok:true,catatan:ctl('lanjutkan')};
if(ak==='berhenti'||ak==='stop'||ak==='tutup'){tutup();return{ok:true,catatan:'Pemutar ditutup.'}}
if(ak==='acak'){S.shuffle=a.nilai==null?!S.shuffle:!!a.nilai;render();return{ok:true,acak:S.shuffle}}
if(ak==='ulang'){const m=String(a.mode||'').toLowerCase();S.rep=m==='satu'?2:(m==='semua'?1:(m==='mati'?0:(S.rep+1)%3));render();return{ok:true,ulang:['mati','semua','satu'][S.rep]}}
if(ak==='buka'||ak==='buka_yt'||ak==='ytmusic'||ak==='youtube'){
const t=S.q[S.i];if(!t)throw new Error('Belum ada lagu yang diputar. Putar lagu dulu.');
if(t.src)throw new Error('Lagu ini dari sumber bebas iklan ('+t.sumber+'), tidak ada di YouTube atau YT Music.');
const tj=String(a.tujuan||(ak==='youtube'?'youtube':'ytmusic')).toLowerCase().replace(/[\s_-]/g,'');
const mus=tj!=='youtube'&&tj!=='yt';
const url=(mus?'https://music.youtube.com/watch?v=':'https://www.youtube.com/watch?v=')+t.id;
const nama=mus?'YT Music':'YouTube';
let w=null;try{w=window.open(url,'_blank');if(w)w.opener=null}catch(e){}
if(!w){
const old=document.getElementById('xmu-go');if(old)old.remove();
const g=document.createElement('a');g.id='xmu-go';g.href=url;g.target='_blank';g.rel='noopener noreferrer';g.textContent='Ketuk untuk buka di '+nama;
g.style.cssText='position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:#0a84ff;color:#fff;padding:12px 22px;border-radius:24px;font:600 15px -apple-system,system-ui,sans-serif;text-decoration:none;z-index:100001;box-shadow:0 8px 24px #000a';
g.onclick=()=>setTimeout(()=>g.remove(),300);
document.body.appendChild(g);setTimeout(()=>{try{g.remove()}catch(e){}},20000);
return{ok:true,dibuka:nama,catatan:'Browser menahan pembukaan otomatis, jadi tombol "Ketuk untuk buka di '+nama+'" muncul di layar. Minta pengguna mengetuknya sekali.'};
}
return{ok:true,dibuka:nama,catatan:'Dibuka di '+nama+'.'};
}
if(ak==='status'){return{ok:true,ada:!!S.card,memutar:S.playing,urutan:S.i+1,total:S.q.length,judul:(S.q[S.i]&&(S.q[S.i].title||S.q[S.i].q))||null,antrean:S.q.map(x=>x.title||x.q||x.id)}}
throw new Error('Aksi tidak dikenal. Pilihan: putar, tambah, lanjut, sebelumnya, jeda, lanjutkan, berhenti, acak, ulang, buka, status');
};
const MK='[Pemutar musik]';
const KW=/\b(putar(kan)?|memutar|lagu|lagunya|musik|playlist|dengar(kan)?|nyanyi|soundtrack|ost|album|dj|nonton klip|klip)\b/i;
const KC=/\b(buka(kan)?\s+(di\s+)?(yt|youtube|ytmusic)|lanjut|next|skip|lewati|berikutnya|sebelumnya|jeda|pause|stop|berhenti|hentikan|ganti lagu|acak|shuffle|ulang(i)?|repeat|tutup pemutar)\b/i;
const HINT=MK+' Kamu punya pemutar musik di dalam aplikasi. Kalau pengguna minta memutar lagu, musik, atau playlist, JANGAN pakai tag [video:]/[audio:]/[lagu:] dan JANGAN pakai alat buka_app. Panggil satu baris <tool>{"name":"musik","args":{...}}</tool> tanpa teks lain. Kartu pemutar muncul di layar dan lagu berikutnya otomatis.\n'
+'- musik {"aksi":"putar","lagu":["Judul - Artis","Judul lain - Artis lain"]} : untuk suasana atau permintaan umum ("lagu santai buat kerja"), pilih sendiri 5-10 lagu nyata yang cocok dan tulis dalam format "Judul - Artis"; antrean lama diganti.\n'
+'- musik {"aksi":"putar","q":"judul lagu artis","jumlah":1} : untuk satu lagu atau artis tertentu (jumlah = banyak hasil yang diantrekan, maksimal 15).\n'
+'- musik {"aksi":"tambah","lagu":["..."]} : tambah ke antrean yang sedang jalan\n'
+'- musik {"aksi":"lanjut|sebelumnya|jeda|lanjutkan|berhenti|status"} | {"aksi":"acak","nilai":true} | {"aksi":"ulang","mode":"mati|semua|satu"}\n'
+'- musik {"aksi":"buka","tujuan":"ytmusic"} atau {"aksi":"buka","tujuan":"youtube"} : kalau pengguna minta membuka lagu yang sedang diputar di YT Music / YouTube. Langsung panggil, jangan tanya ulang.\n'
+'Jangan mengarang lagu yang tidak kamu yakini ada. Setelah alat berhasil, jawab satu atau dua kalimat: sebut lagu pertama dan jumlah lagu. Ingatkan sekali bahwa di iPhone perlu mengetuk ▶ pada video satu kali, dan musik berhenti jika aplikasi ditutup atau layar terkunci; untuk lanjut di latar belakang pengguna cukup minta "buka di YT Music" (butuh YouTube Premium).';
const HINT_B=`\nSaklar "bebas iklan" NYALA. Kalau pengguna minta lagu TANPA IKLAN / bebas iklan, tambahkan "sumber":"bebas" pada aksi putar, mis. {"aksi":"putar","q":"judul artis","jumlah":1,"sumber":"bebas"} (atau dengan "lagu":[...]). Sumbernya Audius, Internet Archive, Jamendo (bila ada key), dan pratinjau iTunes 30 detik; lagu populer sering tidak ada. Bila hasilnya kosong, tawarkan memutar lewat YouTube (mungkin ada iklan). Tanpa permintaan itu, pakai cara biasa.`;
const prevG=window.galeriSysFor;
window.galeriSysFor=function(b){
let s='';
try{s=typeof prevG==='function'?(prevG.apply(this,arguments)||''):''}catch(e){s=''}
try{
if(on()&&b&&!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]')&&!String(s).includes(MK)){
const ms_=Array.isArray(b.messages)?b.messages:[];let u='';
for(let i=ms_.length-1;i>=0;i--)if(ms_[i]&&ms_[i].role==='user'){const c=ms_[i].content;u=typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):'';break}
if(KW.test(u)||(S.card&&KC.test(u)))s=String(s)+'\n\n'+HINT+(bebasOn()?HINT_B:'');
}
}catch(e){}
return s;
};
const st2=document.createElement('style');
st2.textContent='#xmu-wrap{margin:18px 0 8px;padding:14px 16px;border-radius:16px;background:#161618;border:1px solid #2b2b2e}#xmu-wrap>b{display:block;font-size:15px;color:#fff;font-weight:600}#xmu-wrap>span{display:block;font-size:12.5px;color:#8e8e93;margin:2px 0 8px;line-height:1.35}.xmu-r{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:10px 0;border-top:1px solid #2b2b2e}.xmu-r b{display:block;font-size:14px;color:#fff;font-weight:500}.xmu-r span{display:block;font-size:12px;color:#8e8e93;margin-top:2px;line-height:1.35}.xmu-sw{flex:none;width:46px;height:28px;border-radius:14px;border:0;background:#3a3a3c;position:relative;cursor:pointer;padding:0}.xmu-sw::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .18s}.xmu-sw.on{background:#30d158}.xmu-sw.on::after{transform:translateX(18px)}';
document.head.appendChild(st2);
const pasang=()=>{
const sm=document.getElementById('sm');
if(!sm||sm.hidden||sm.querySelector('#xmu-wrap'))return;
const w=document.createElement('div');w.id='xmu-wrap';
const t=document.createElement('b');t.textContent='Pemutar Musik';
const s=document.createElement('span');s.textContent='Bot bisa memutar lagu dari YouTube di dalam aplikasi dengan antrean dan putar otomatis. Musik berhenti saat aplikasi ditutup atau layar terkunci; minta bot "buka di YT Music" untuk melanjutkannya di aplikasi YouTube Music.';
w.append(t,s);
const r=document.createElement('div');r.className='xmu-r';
const d=document.createElement('div');const b=document.createElement('b');b.textContent='Aktifkan alat musik';const sp=document.createElement('span');sp.textContent='Mati: bot tidak diberi tahu alat ini.';d.append(b,sp);
const btn=document.createElement('button');btn.type='button';btn.className='xmu-sw'+(on()?' on':'');btn.setAttribute('aria-label','Pemutar Musik');btn.setAttribute('aria-pressed',on()?'true':'false');
btn.onclick=()=>{const v=!on();setOn(v);btn.classList.toggle('on',v);btn.setAttribute('aria-pressed',v?'true':'false')};
r.append(d,btn);w.appendChild(r);
const r2=document.createElement('div');r2.className='xmu-r';
const d2=document.createElement('div');const b2=document.createElement('b');b2.textContent='Cari lagu bebas iklan (alternatif)';
const sp2=document.createElement('span');sp2.textContent='Nyala: bot bisa memutar lagu tanpa iklan dari Audius, Internet Archive, Jamendo, dan pratinjau iTunes 30 detik; dipakai juga otomatis bila lagu tidak ketemu di YouTube. Lagu populer sering tidak ada. Bawaan mati.';d2.append(b2,sp2);
const btn2=document.createElement('button');btn2.type='button';btn2.className='xmu-sw'+(bebasOn()?' on':'');btn2.setAttribute('aria-label','Cari lagu bebas iklan');btn2.setAttribute('aria-pressed',bebasOn()?'true':'false');
btn2.onclick=()=>{const v=!bebasOn();setBebas(v);btn2.classList.toggle('on',v);btn2.setAttribute('aria-pressed',v?'true':'false')};
r2.append(d2,btn2);w.appendChild(r2);
const jk=document.createElement('input');jk.type='password';jk.id='xmu-jam';jk.placeholder='Jamendo client ID (opsional)';jk.value=jamKey();jk.autocomplete='off';jk.style.cssText='width:100%;margin-top:6px';
jk.onchange=()=>{try{localStorage.setItem(KJ,jk.value.trim())}catch(e){}};w.appendChild(jk);
sm.appendChild(w);
};
const smEl=document.getElementById('sm');
if(smEl)new MutationObserver(pasang).observe(smEl,{attributes:true,attributeFilter:['hidden']});
setTimeout(pasang,800);
try{
const pm=document.getElementById('pm');
if(pm&&!document.getElementById('m_mu')){
const b=document.createElement('button');b.id='m_mu';b.type='button';b.innerHTML='<span>Pemutar Musik</span>';
pm.appendChild(b);
const sync=()=>{b.hidden=!on()};sync();
const pl=document.getElementById('pl');if(pl)pl.addEventListener('click',sync,true);
b.onclick=()=>{
pm.hidden=true;
if(!on()){pesan('Pemutar Musik sedang dimatikan. Nyalakan di Pengaturan, bagian Pemutar Musik.');return}
const c=kartu();c.hidden=false;c.classList.add('min');render();
if(!S.q.length)catatan('Minta lagu lewat chat, misalnya: putarkan lagu Second Civil.')
};
}
}catch(e){}
try{
const SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
const unlock=()=>{try{
if(!bebasOn()||S.unl)return;const tx=document.getElementById('tx');if(!tx||!KW.test(tx.value||''))return;
const a=au();if(a.dataset.on==='1')return;S.unl=1;a.src=SIL;const pr=a.play();
if(pr&&pr.then)pr.then(()=>{if(a.dataset.on!=='1')a.pause()}).catch(()=>{S.unl=0});
}catch(e){S.unl=0}};
const sd=document.getElementById('sd');if(sd){sd.addEventListener('touchend',unlock,{capture:true,passive:true});sd.addEventListener('click',unlock,{capture:true})}
const tx0=document.getElementById('tx');if(tx0)tx0.addEventListener('keydown',e=>{if(e.key==='Enter')unlock()},true);
}catch(e){}
try{
const ms2=document.getElementById('ms');
if(ms2)new MutationObserver(list=>{
for(const m of list)for(const n of m.addedNodes){
if(!n||n.nodeType!==1)continue;
if(n.classList.contains('um')){window.__musikSembunyi=0;continue}
if(n.querySelector&&n.querySelector('.bt.err')){window.__musikSembunyi=0;continue}
if(n.classList.contains('bm')&&window.__musikSembunyi&&Date.now()-window.__musikSembunyi<180000){n.style.cssText+=';height:0;min-height:0;overflow:hidden;margin:0;padding:0;border:0;opacity:0;pointer-events:none';n.setAttribute('aria-hidden','true');n.dataset.musik='1';window.__musikSembunyi=0}
}
}).observe(ms2,{childList:true});
}catch(e){}
window.__MUSIK={S,cari,kumpul,ctl,go,tutup,on,setOn,cariBebas,kumpulBebas,bebasOn,setBebas,tools:['musik']};
}catch(e){try{console.warn('Pemutar Musik tidak aktif:',e)}catch(_){}}
})();