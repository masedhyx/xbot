(()=>{try{
if(window.__ondev)return;
const K_FOTO='xbot_ondev_foto';
const TF='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.1.2';
const BG_ID='briaai/RMBG-1.4';
const get=k=>{try{return localStorage.getItem(k)==='1'}catch(e){return false}},set=(k,v)=>{try{localStorage.setItem(k,v?'1':'0')}catch(e){}};
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let tt=0;
function toast(t,ms){try{let d=document.getElementById('ldv-toast');if(!d){d=document.createElement('div');d.id='ldv-toast';document.body.appendChild(d)}d.textContent=t;d.hidden=false;clearTimeout(tt);tt=setTimeout(()=>{d.hidden=true},ms||4000)}catch(e){}}
const toastOff=()=>{try{clearTimeout(tt);const d=document.getElementById('ldv-toast');if(d)d.hidden=true}catch(e){}};
let bgP=null;
function mkProg(cb){const F={};return p=>{try{if(!p||p.status!=='progress'||!p.total)return;F[p.file]={l:p.loaded,t:p.total};let l=0,t=0;for(const k in F){l+=F[k].l;t+=F[k].t}cb(t?Math.min(99,Math.round(l/t*100)):0)}catch(e){}}}
function loadBg(cb){
if(bgP)return bgP;
bgP=(async()=>{
const T=await import(TF);
T.env.allowLocalModels=false;
const pg=mkProg(cb||(()=>{}));
const model=await T.AutoModel.from_pretrained(BG_ID,{config:{model_type:'custom'},dtype:'q8',progress_callback:pg});
const proc=await T.AutoProcessor.from_pretrained(BG_ID,{config:{do_normalize:true,do_pad:false,do_rescale:true,do_resize:true,image_mean:[0.5,0.5,0.5],feature_extractor_type:'ImageFeatureExtractor',image_std:[1,1,1],resample:2,rescale_factor:0.00392156862745098,size:{width:1024,height:1024}}});
return{T,model,proc};
})();
bgP.catch(()=>{bgP=null});
return bgP;
}
const loadImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('Foto tidak bisa dibaca, lampirkan lagi.'));i.src=src});
function toCanvas(im,cap){let w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;const s=Math.min(1,cap/Math.max(w,h));w=Math.max(1,Math.round(w*s));h=Math.max(1,Math.round(h*s));const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);return c}
async function removeBg(c,cb){
const{T,model,proc}=await loadBg(cb);
const blob=await new Promise((r,j)=>c.toBlob(b=>b?r(b):j(new Error('Gagal menyiapkan foto')),'image/png'));
const raw=await T.RawImage.fromBlob(blob);
const{pixel_values}=await proc(raw);
const{output}=await model({input:pixel_values});
const mask=await T.RawImage.fromTensor(output[0].mul(255).to('uint8')).resize(raw.width,raw.height);
const ctx=c.getContext('2d'),d=ctx.getImageData(0,0,c.width,c.height),ch=mask.channels||1,n=c.width*c.height;
for(let i=0;i<n;i++)d.data[4*i+3]=mask.data[i*ch];
ctx.putImageData(d,0,0);
return c;
}
function applyOps(c,ops){
for(const op of ops){
if(op==='rotR'||op==='rotL'){const n=document.createElement('canvas');n.width=c.height;n.height=c.width;const x=n.getContext('2d');x.translate(n.width/2,n.height/2);x.rotate(op==='rotR'?Math.PI/2:-Math.PI/2);x.drawImage(c,-c.width/2,-c.height/2);x.setTransform(1,0,0,1,0,0);c=n;continue}
if(op==='flip'){const n=document.createElement('canvas');n.width=c.width;n.height=c.height;const x=n.getContext('2d');x.translate(n.width,0);x.scale(-1,1);x.drawImage(c,0,0);x.setTransform(1,0,0,1,0,0);c=n;continue}
const x=c.getContext('2d'),d=x.getImageData(0,0,c.width,c.height),p=d.data,L=p.length,cl=v=>v<0?0:v>255?255:v;
for(let i=0;i<L;i+=4){const r=p[i],g=p[i+1],b=p[i+2];
if(op==='gray'){const v=.299*r+.587*g+.114*b;p[i]=p[i+1]=p[i+2]=v}
else if(op==='sepia'){p[i]=cl(.393*r+.769*g+.189*b);p[i+1]=cl(.349*r+.686*g+.168*b);p[i+2]=cl(.272*r+.534*g+.131*b)}
else if(op==='up'){p[i]=cl(r*1.2+8);p[i+1]=cl(g*1.2+8);p[i+2]=cl(b*1.2+8)}
else if(op==='down'){p[i]=r*.8;p[i+1]=g*.8;p[i+2]=b*.8}
else if(op==='contrast'){p[i]=cl((r-128)*1.25+128);p[i+1]=cl((g-128)*1.25+128);p[i+2]=cl((b-128)*1.25+128)}}
x.putImageData(d,0,0);
}
return c;
}
const START=/^\/*\s*(?:tolong\s+|bisa\s+)?(?:edit(?:kan)?|ubah(?:lah)?|jadikan|buat(?:kan)?|bikin(?:kan)?|hapus(?:kan)?|hilangkan|buang|singkirkan|remove|putar(?:kan)?|balik(?:kan)?|cerahkan|terangkan|gelapkan|tambah(?:kan)?|beri(?:kan)?)\b/i;
function parse(t){
t=String(t||'').trim();
if(!t||t.length>120||!START.test(t))return null;
if(t.split(/\s+/).length>8||/puisi|cerita|lagu|musik|video|artikel|tentang|resep|kenapa|mengapa|bagaimana|\?/i.test(t))return null;
const bg=/(?:latar|background|\bbg\b)/i.test(t)&&/(?:hapus|hilangkan|buang|singkirkan|remove|transparan|tanpa)/i.test(t);
const ops=[];
if(/hitam\s*putih|grayscale|monokrom/i.test(t))ops.push('gray');
if(/sepia|vintage/i.test(t))ops.push('sepia');
if(!bg){
if(/terang|cerah/i.test(t)&&!/gelap/i.test(t))ops.push('up');
else if(/gelap/i.test(t))ops.push('down');
}
if(/kontras/i.test(t))ops.push('contrast');
if(/\bputar|rotate/i.test(t))ops.push(/kiri|left/i.test(t)?'rotL':'rotR');
if(/\bbalik|cermin|mirror|flip/i.test(t))ops.push('flip');
if(!bg&&(!ops.length||!(ops.some(o=>o==='gray'||o==='sepia'||o==='contrast')||/\b(?:foto|gambar|ini|itu|nya)\b/i.test(t)||t.split(/\s+/).length<=3)))return null;
return{bg,ops};
}
let busyF=false;
async function runFoto(text,src,plan){
const divUser=add(`<div class="um"><img src="${src}">${E(text)}</div>`);
if(window.anchor)anchor(divUser);
const divBot=add('<div class="bt"><i>🪄 Memproses foto di perangkat...</i></div>');
try{
const im=await loadImg(src);
let c=toCanvas(im,plan.bg?1600:2400),png=false;
if(plan.bg){
c=await removeBg(c,p=>{divBot.innerHTML='<i>⬇️ Mengunduh model hapus latar (sekali saja)... '+p+'%</i>'});
divBot.innerHTML='<i>🪄 Menghapus latar...</i>';
png=true;
}
if(plan.ops.length)c=applyOps(c,plan.ops);
const out=png?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.92);
divBot.innerHTML=`<img class="${png?'ldv-ck':''}" src="${out}" style="max-width:100%;border-radius:14px;display:block;margin-bottom:6px"><a download="foto-${png?'tanpa-latar.png':'edit.jpg'}" href="${out}" style="font-size:13px;color:#8ab4ff">Simpan foto</a><div style="font-size:12px;color:#8e8e93;margin-top:4px">Diproses di perangkat, foto tidak dikirim ke server.</div>`;
hist.push({role:'user',content:'[edit foto di perangkat] '+text});
hist.push({role:'assistant',content:'[gambar hasil edit]'});
}catch(err){
divBot.innerHTML=`<span class="err">⚠️ ${E((err&&err.message)||err)}${plan.bg?'<br><small>Hapus latar butuh internet untuk unduhan pertama. Matikan saklar "Edit foto di perangkat" di Pengaturan untuk memakai Gemini.</small>':''}</span>`;
}
if(window.sb)sb();
}
window.addEventListener('click',e=>{
try{
if(!e.target||!e.target.closest||!e.target.closest('#sd'))return;
if(!get(K_FOTO)||busyF)return;
const sd=document.querySelector('#sd'),tx=document.querySelector('#tx');
if(!sd||!tx||sd.dataset.b)return;
const src=(typeof img!=='undefined')?img:null;
if(!src||!/^data:image\//.test(src))return;
const text=tx.value.trim(),plan=parse(text);
if(!plan)return;
e.preventDefault();e.stopImmediatePropagation();
busyF=true;
tx.value='';tx.style.height='auto';img=null;
const pv=document.querySelector('#pv');if(pv)pv.textContent='';
runFoto(text,src,plan).finally(()=>{busyF=false});
}catch(err){}
},true);
const ITEMS=[
{id:'ldv-foto',k:K_FOTO,t:'Edit foto di perangkat',d:'Hapus latar dan edit foto (hitam putih, sepia, cerah, gelap, kontras, putar, balik) langsung di HP tanpa kirim foto keluar. Ketik misalnya "hapus latar" saat foto terlampir. Model sekitar puluhan MB. Mati: foto diproses Gemini seperti biasa.',prep:'Unduh model hapus latar',kind:'foto'}
];
async function prep(kind,st,btn){
btn.disabled=true;
try{
st.textContent='Memuat library...';
const o=await loadBg(p=>{st.textContent='Mengunduh... '+p+'%'});
try{await o.model.dispose()}catch(e){}
bgP=null;
st.textContent='Siap dipakai ✓ (tersimpan di perangkat)';
}catch(err){st.textContent='Gagal: '+((err&&err.message)||err)}
btn.disabled=false;
}
function pasang(){
const sm=document.getElementById('sm');
if(!sm||sm.hidden)return;
let ref=sm.querySelector('#hemat-wrap');
ITEMS.forEach(it=>{
if(sm.querySelector('#'+it.id))return;
const on=get(it.k),d=document.createElement('div');d.id=it.id;d.className='ldv-wrap';
d.innerHTML='<div class="hm-tx"><b>'+it.t+'</b><span>'+it.d+'</span><button type="button" class="ldv-prep">'+it.prep+'</button><em class="ldv-st"></em></div><button type="button" class="ldv-btn'+(on?' on':'')+'" aria-label="'+it.t+'" aria-pressed="'+(on?'true':'false')+'"></button>';
const b=d.querySelector('.ldv-btn'),pb=d.querySelector('.ldv-prep'),st=d.querySelector('.ldv-st');
b.onclick=()=>{
const v=!get(it.k);
set(it.k,v);b.classList.toggle('on',v);b.setAttribute('aria-pressed',v?'true':'false');
};
pb.onclick=()=>prep(it.kind,st,pb);
const sv=sm.querySelector('#sv');
if(ref&&ref.parentNode){ref.parentNode.insertBefore(d,ref.nextSibling);ref=d}
else if(sv&&sv.parentNode)sv.parentNode.insertBefore(d,sv);
else sm.appendChild(d);
});
}
const sm=document.getElementById('sm');
if(sm){new MutationObserver(pasang).observe(sm,{attributes:true,attributeFilter:['hidden'],childList:true})}
setTimeout(pasang,1100);
window.__ondev={foto:()=>get(K_FOTO),_t:{parse,applyOps}};
}catch(e){try{console.warn('AI di perangkat tidak aktif:',e)}catch(_){}}})();