(()=>{try{
if(window._xVsrc)return;window._xVsrc=1;
const KEY='xbot_vsrc';
const on=()=>{try{return localStorage.getItem(KEY)==='1'}catch(e){return false}};
const setOn=v=>{try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}};
const VIDX=/\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i;
const SBX='allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox allow-forms';
const SBX_STRICT='allow-scripts allow-presentation allow-popups allow-popups-to-escape-sandbox';
const enc=encodeURIComponent;
const classify=raw=>{
let u;try{u=new URL(String(raw))}catch(e){return null}
if(u.protocol!=='https:')return null;
const H=u.hostname.toLowerCase().replace(/^(www|m|mobile|web)\./,''),P=u.pathname,full=u.href;let m;
if(H==='vimeo.com'||H==='player.vimeo.com'){
m=P.match(/\/(\d{5,12})(?:\/([0-9a-f]{8,12}))?(?:\/|$)/);
if(m){const h=m[2]||(u.searchParams.get('h')||'').replace(/[^0-9a-f]/gi,'');return{t:'iframe',src:'https://player.vimeo.com/video/'+m[1]+(h?'?h='+h:''),ar:'16/9'}}
return null}
if(H==='dailymotion.com'||H==='dai.ly'){
m=H==='dai.ly'?P.match(/^\/([A-Za-z0-9]+)/):P.match(/\/video\/([A-Za-z0-9]+)/);
if(m)return{t:'iframe',src:'https://www.dailymotion.com/embed/video/'+m[1],ar:'16/9'};return null}
if(H==='facebook.com'||H==='fb.com'||H==='fb.watch'){
if(H!=='fb.watch'&&/^\/share\/[a-z]\//i.test(P))
return{t:'note',src:full,msg:'🎬 Link "share" Facebook tidak bisa diputar di sini (Facebook hanya membukanya lewat pengalihan di situs mereka). Buka linknya, salin alamat lengkap videonya (…/reel/angka atau …/watch/?v=angka), lalu kirim ulang. Video yang tidak publik juga tidak bisa diputar.'};
if(H==='fb.watch'||/\/(videos?|watch|reels?)(\/|\?|$)|video\.php/i.test(P+u.search)){
const rm=P.match(/^\/reels?\/(\d{5,25})/i),fh=rm?'https://www.facebook.com/reel/'+rm[1]:full;
return{t:'iframe',src:'https://www.facebook.com/plugins/video.php?height=315&show_text=false&t=0&href='+enc(fh),ar:'16/9',big:1}}
return null}
if(H==='instagram.com'){
m=P.match(/\/(p|reels?|tv)\/([\w-]{5,})/i);
if(m){const k=/^reel/i.test(m[1])?'reel':/^tv$/i.test(m[1])?'tv':'p';return{t:'iframe',src:'https://www.instagram.com/'+k+'/'+m[2]+'/embed/',ar:'16/9',big:1}}
return null}
if(H==='twitter.com'||H==='x.com'){
m=P.match(/\/status(?:es)?\/(\d{5,25})/);
if(m)return{t:'iframe',src:'https://platform.twitter.com/embed/Tweet.html?dnt=true&theme=dark&id='+m[1],ar:'',h:'460px'};
return null}
if(H==='vm.tiktok.com'||H==='vt.tiktok.com')return{t:'tiktok-short',src:full};
if(H==='tiktok.com'){
m=P.match(/\/(?:video|embed\/v2|v)\/(\d{8,25})/);
if(m)return{t:'iframe',src:'https://www.tiktok.com/embed/v2/'+m[1],ar:'16/9',big:1};
if(/^\/t\/[\w-]+/.test(P))return{t:'tiktok-short',src:full};
return null}
if(H==='drive.google.com'||H==='docs.google.com'){
m=P.match(/\/file\/d\/([\w-]{10,})/)||(u.searchParams.get('id')||'').match(/^([\w-]{10,})$/);
if(m)return{t:'iframe',src:'https://drive.google.com/file/d/'+m[1]+'/preview',ar:'16/9'};
return null}
if(H==='dropbox.com'||H==='dl.dropboxusercontent.com'){
const d=new URL(full);d.searchParams.delete('dl');d.searchParams.set('raw','1');
return{t:'video',src:d.href}}
if(/\.m3u8$/i.test(P))return{t:'hls',src:full};
if(/\.mpd$/i.test(P))return{t:'dash',src:full};
return null};
const LIBS={
hls:['https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.7/hls.min.js','https://cdn.jsdelivr.net/npm/hls.js@1.5.7/dist/hls.min.js'],
dash:['https://cdnjs.cloudflare.com/ajax/libs/dashjs/4.7.4/dash.all.min.js','https://cdn.jsdelivr.net/npm/dashjs@4.7.4/dist/dash.all.min.js']
};
const LP={};
const loadScript=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=()=>ok();s.onerror=()=>{s.remove();no(new Error('gagal memuat'))};document.head.appendChild(s)});
const lib=(k,chk)=>{if(chk())return Promise.resolve();return LP[k]||(LP[k]=(async()=>{for(const u of LIBS[k]){try{await loadScript(u);if(chk())return}catch(e){}}throw new Error('pustaka tidak bisa dimuat')})().catch(e=>{delete LP[k];throw e}))};
const mk=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const hostOf=s=>{try{return new URL(s).hostname.replace(/^www\./,'')}catch(e){return 'situs lain'}};
const iframeBox=(c)=>{
const w=mk('div','xvs');const f=document.createElement('iframe');
f.src=c.src;f.setAttribute('sandbox',c.strict?SBX_STRICT:SBX);f.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen');
f.setAttribute('allowfullscreen','');f.setAttribute('loading','lazy');f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
if(c.ar){f.style.aspectRatio=c.ar;f.style.maxHeight='80vh'}if(c.h)f.style.height=c.h;
w.appendChild(f);
if(c.big){const x=mk('button','xvx','⤢ Perbesar');x.type='button';x.onclick=()=>{const o=w.classList.toggle('xvfull');x.textContent=o?'✕ Tutup':'⤢ Perbesar'};w.appendChild(x)}
return w};
const card=(el,src,note)=>{
const w=mk('div','xvc');w.appendChild(mk('div','xvt',note||('🎬 Video dari '+hostOf(src)+' tidak bisa diputar langsung')));
const r=mk('div','xvb');
const b=mk('button','xvk','▶ Coba putar di bingkai');b.type='button';
b.onclick=()=>{try{if(new URL(src).origin===location.origin)return;w.replaceWith(iframeBox({src,ar:'16/9',strict:1}))}catch(e){}};
const a=mk('a','xvk','Buka ↗');a.href=src;a.target='_blank';a.rel='noopener noreferrer';
if(note)r.append(a);else r.append(b,a);w.appendChild(r);el.replaceWith(w)};
const newVideo=()=>{const v=document.createElement('video');v.controls=true;v.setAttribute('playsinline','');v.preload='metadata';v.dataset.xvs='1';return v};
const stream=async(v,c,forceLib)=>{
if(c.t==='hls'){
if(!forceLib&&v.canPlayType('application/vnd.apple.mpegurl')){v.dataset.xvn='1';v.src=c.src;return}
await lib('hls',()=>window.Hls);if(!window.Hls||!Hls.isSupported())throw 0;
const h=new Hls();h.loadSource(c.src);h.attachMedia(v);
h.on(Hls.Events.ERROR,(e,d)=>{if(d&&d.fatal){try{h.destroy()}catch(_){}if(v.isConnected)card(v,c.src)}});
}else{
await lib('dash',()=>window.dashjs);if(!window.dashjs)throw 0;
const p=dashjs.MediaPlayer().create();p.initialize(v,c.src,false);
p.on('error',()=>{try{p.reset()}catch(_){}if(v.isConnected)card(v,c.src)});
}};
const render=async(el,c,src)=>{
if(c.t==='iframe'){el.replaceWith(iframeBox(c));return}
if(c.t==='note'){card(el,src,c.msg);return}
if(c.t==='video'){const v=newVideo();v.src=c.src;el.replaceWith(v);return}
if(c.t==='hls'||c.t==='dash'){const v=newVideo();el.replaceWith(v);try{await stream(v,c)}catch(e){if(v.isConnected)card(v,src)}return}
if(c.t==='tiktok-short'){
const ph=mk('div','xvc','⏳ membuka link TikTok...');el.replaceWith(ph);
try{
const ct=new AbortController(),tm=setTimeout(()=>ct.abort(),6000);
const r=await fetch('https://www.tiktok.com/oembed?url='+enc(c.src),{signal:ct.signal});clearTimeout(tm);
const j=await r.json();const id=String(j.embed_product_id||((String(j.html||'').match(/data-video-id="(\d{8,25})"/)||[])[1])||'');
if(/^\d{8,25}$/.test(id)){ph.replaceWith(iframeBox({src:'https://www.tiktok.com/embed/v2/'+id,ar:'16/9',big:1}));return}
}catch(e){}
card(ph,src)}};
window.addEventListener('error',e=>{try{
if(!on())return;
const v=e.target;
if(!v||v.tagName!=='VIDEO'||!v.closest||!v.closest('.mp,.lmv'))return;
const src=String(v.getAttribute('src')||'').replace(/#\.mp4$/,'');
if(!/^https:\/\/[^\s"'<>]+$/.test(src))return;
if(v.dataset.xvs){e.stopImmediatePropagation();
if(v.dataset.xvn){ const nv=newVideo();v.replaceWith(nv);stream(nv,{t:'hls',src},true).catch(()=>{if(nv.isConnected)card(nv,src)});return}
card(v,src);return}
const c=classify(src);
if(c){e.stopImmediatePropagation();render(v,c,src);return}
if(VIDX.test(src))return;
e.stopImmediatePropagation();card(v,src);
}catch(x){}},true);
const MARK='[Sumber video tambahan]';
const HINT=MARK+' Selain YouTube dan file .mp4/.webm, tag [video: https://...] juga bisa memutar link TikTok, Instagram, Facebook, X/Twitter, Vimeo, Dailymotion, Google Drive, Dropbox, stream .m3u8/.mpd, dan link video lain. Pakai hanya URL yang diberikan pengguna atau yang ada di hasil pencarian, jangan mengarang URL, dan hanya bila pengguna memang meminta video itu diputar.';
const prevG=window.galeriSysFor;
window.galeriSysFor=function(b){
let s='';
try{s=typeof prevG==='function'?(prevG.apply(this,arguments)||''):''}catch(e){s=''}
try{if(on()&&b&&!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]')&&!String(s).includes(MARK))s=String(s)+'\n\n'+HINT}catch(e){}
return s;
};
const st=document.createElement('style');
st.textContent='.xvs{width:100%;position:relative}.xvx{position:absolute;top:8px;right:8px;z-index:2;font:inherit;font-size:12px;color:#fff;background:rgba(0,0,0,.6);border:0;border-radius:10px;padding:6px 10px;cursor:pointer}.xvs.xvfull{position:fixed;top:0;left:0;right:0;bottom:0;width:auto!important;z-index:2147483000;background:#000;padding-top:calc(env(safe-area-inset-top,0px) + 52px);box-sizing:border-box}.xvs.xvfull .xvx{position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);right:10px;font-size:14px;padding:9px 14px}.xvs.xvfull iframe{aspect-ratio:auto!important;max-height:none!important;height:100%!important;width:100%!important;max-width:520px;margin:0 auto;border-radius:0}.xvs iframe{width:100%;border:0;border-radius:16px;background:#000;display:block}.xvc{width:100%;padding:12px 14px;border-radius:14px;background:#1c1c1e;color:#cfcfd4;font-size:13px;line-height:1.4;box-sizing:border-box}.xvc .xvb{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.xvk{font:inherit;font-size:12.5px;color:#6ab0ff;background:#2c2c2e;border:0;border-radius:10px;padding:7px 11px;text-decoration:none;cursor:pointer}'
+'#xvsw{margin:18px 0 8px;padding:14px 16px;border-radius:16px;background:#161618;border:1px solid #2b2b2e}#xvsw .xvr{display:flex;align-items:center;justify-content:space-between;gap:14px}#xvsw .xvr div{min-width:0}#xvsw .xvr b{display:block;font-size:15px;color:#fff;font-weight:600}#xvsw .xvr span{display:block;font-size:12.5px;color:#8e8e93;margin-top:3px;line-height:1.35}.xvsw-s{position:relative;width:58px;height:32px;border-radius:16px;background:#2c2c2e;border:0;padding:0;flex:none;transition:background .25s}.xvsw-s::after{content:"";position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:transform .25s cubic-bezier(.2,.8,.2,1)}.xvsw-s.on{background:#30d158}.xvsw-s.on::after{transform:translateX(26px)}.xvsw-s:active{opacity:.8}';
document.head.appendChild(st);
document.addEventListener('keydown',e=>{try{if(e.key==='Escape'){const o=document.querySelector('.xvs.xvfull');if(o){o.classList.remove('xvfull');const b=o.querySelector('.xvx');if(b)b.textContent='⤢ Perbesar'}}}catch(x){}});
const pasang=()=>{
const sm=document.getElementById('sm');
if(!sm||sm.hidden)return;
let w=sm.querySelector('#xvsw');
if(!w){
w=document.createElement('div');w.id='xvsw';
const r=mk('div','xvr');const d=document.createElement('div');
d.append(mk('b',null,'Sumber video tambahan'),mk('span',null,'TikTok, Instagram, Facebook, X/Twitter, Vimeo, Dailymotion, Google Drive, Dropbox, stream .m3u8/.mpd, dan link video lain selain YouTube. Hanya bekerja saat bot memutar link video; kalau tidak dipanggil, tidak ada yang berjalan di latar belakang.'));
const btn=document.createElement('button');btn.type='button';btn.className='xvsw-s'+(on()?' on':'');btn.setAttribute('aria-label','Sumber video tambahan');btn.setAttribute('aria-pressed',on()?'true':'false');
btn.onclick=()=>{const v=!on();setOn(v);btn.classList.toggle('on',v);btn.setAttribute('aria-pressed',v?'true':'false')};
r.append(d,btn);w.appendChild(r);
}
sm.appendChild(w);
setTimeout(()=>{try{if(!sm.hidden&&sm.lastElementChild!==w)sm.appendChild(w)}catch(e){}},700);
};
const smEl=document.getElementById('sm');
if(smEl)new MutationObserver(pasang).observe(smEl,{attributes:true,attributeFilter:['hidden']});
window.__XVS={on,setOn,classify,pasang};
}catch(e){try{console.warn('Sumber video tambahan tidak aktif:',e)}catch(_){}}
})();