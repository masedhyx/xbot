(()=>{
const IDS=['k_groq','k_gemini','k_tavily','k_exa','k_firecrawl','k_pixabay','k_pexels','k_unsplash','k_parallel','k_serper','pk_gemini','pk_groq','tk_gemini','k_openrouter'];
const TO=10000;
const R=async(u,o)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),TO);try{const r=await fetch(u,{...(o||{}),signal:c.signal});let j=null;try{j=await r.clone().json()}catch(e){}return {st:r.status,j,h:r.headers}}finally{clearTimeout(t)}};
const ok=(m,p)=>({s:'ok',m:m||'Normal',p});
const bad=(m,p)=>({s:'bad',m,p});
const hp=r=>{try{const g=n=>r.h&&r.h.get(n),l=parseFloat(g('x-ratelimit-limit')),m=parseFloat(g('x-ratelimit-remaining'));return l>0&&m>=0?(l-m)/l*100:null}catch(e){return null}};
const unk=m=>({s:'unk',m});
const gen=(st,name)=>{
if(st===401||st===403)return bad(name+': key ditolak ('+st+'). Salin ulang key atau buat key baru.');
if(st===402)return bad(name+': kredit/saldo habis (402). Isi ulang atau ganti key.');
if(st===429)return bad(name+': kuota habis atau terlalu sering dipakai (429). Tunggu reset atau ganti key.');
if(st>=500)return unk(name+': server sedang error ('+st+'). Coba lagi nanti.');
return bad(name+': masalah tidak dikenal (HTTP '+st+').');
};
const CHK={
gemini:async k=>{const r=await R('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1&key='+encodeURIComponent(k));if(r.st===200)return ok();if(r.st===400)return bad('Gemini: key tidak valid (400). Salin ulang key.');return gen(r.st,'Gemini')},
groq:async k=>{const r=await R('https://api.groq.com/openai/v1/models',{headers:{Authorization:'Bearer '+k}});return r.st===200?ok():gen(r.st,'Groq')},
tavily:async k=>{const r=await R('https://api.tavily.com/usage',{headers:{Authorization:'Bearer '+k}});if(r.st!==200)return (r.st===432||r.st===433)?bad('Tavily: batas paket tercapai ('+r.st+'). Tunggu reset atau upgrade.'):gen(r.st,'Tavily');const j=r.j||{},a=j.key||{},b=j.account||{};const u=a.usage??b.plan_usage,l=a.limit??b.plan_limit;const pp=(l&&u!=null)?u/l*100:null;if(l&&u!=null&&u>=l)return bad('Tavily: kredit bulan ini habis ('+u+'/'+l+').',pp);return ok(l?('Normal ('+u+'/'+l+' terpakai)'):'Normal',pp)},
exa:async k=>{const r=await R('https://api.exa.ai/search',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':k},body:'{}'});if(r.st===400||r.st===422)return ok('Key diterima server (dicek tanpa memakai kuota)');return gen(r.st,'Exa')},
firecrawl:async k=>{const r=await R('https://api.firecrawl.dev/v1/team/credit-usage',{headers:{Authorization:'Bearer '+k}});if(r.st!==200)return gen(r.st,'Firecrawl');const d=(r.j&&r.j.data)||{};const pc=d.plan_credits||d.planCredits,pp=(pc>0&&d.remaining_credits!=null)?(pc-d.remaining_credits)/pc*100:null;if(d.remaining_credits!=null&&d.remaining_credits<=0)return bad('Firecrawl: kredit habis.',100);return ok(d.remaining_credits!=null?('Normal (sisa '+d.remaining_credits+' kredit)'):'Normal',pp)},
pixabay:async k=>{const r=await R('https://pixabay.com/api/?per_page=3&q=cat&key='+encodeURIComponent(k));if(r.st===200)return ok(null,hp(r));if(r.st===400)return bad('Pixabay: key tidak valid (400). Salin ulang key.');return gen(r.st,'Pixabay')},
pexels:async k=>{const r=await R('https://api.pexels.com/v1/search?query=cat&per_page=1',{headers:{Authorization:k}});return r.st===200?ok(null,hp(r)):gen(r.st,'Pexels')},
unsplash:async k=>{const r=await R('https://api.unsplash.com/search/photos?query=cat&per_page=1&client_id='+encodeURIComponent(k));if(r.st===200)return ok(null,hp(r));if(r.st===403)return bad('Unsplash: batas per jam habis (403). Tunggu satu jam atau ganti key.');return gen(r.st,'Unsplash')},
parallel:async k=>{const r=await R('https://api.parallel.ai/v1/search',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':k},body:'{}'});if(r.st===400||r.st===422)return ok('Key diterima server (dicek tanpa memakai kuota)');return gen(r.st,'Parallel')},
serper:async k=>{const r=await R('https://google.serper.dev/account',{headers:{'X-API-KEY':k}});if(r.st===200){const b=r.j&&r.j.balance;let pp=null;if(b!=null){try{let h=0;for(const ch of k)h=(h*31+ch.charCodeAt(0))|0;const kk='xku_serper_'+h;let mx=+localStorage.getItem(kk)||0;if(b>mx){mx=b;localStorage.setItem(kk,String(mx))}pp=mx>0?(mx-b)/mx*100:null}catch(e){}}if(b!=null&&b<=0)return bad('Serper: kredit habis (saldo 0). Isi ulang atau ganti key.',100);return ok(b!=null?('Normal (sisa '+b+' kredit)'):'Normal',pp)}if(r.st===404)return unk('Serper: pengecekan saldo tidak tersedia.');return gen(r.st,'Serper')},
openrouter:async k=>{const r=await R('https://openrouter.ai/api/v1/auth/key',{headers:{Authorization:'Bearer '+k}});if(r.st===200){const d=(r.j&&r.j.data)||{};const pp=d.limit>0?(d.usage!=null?d.usage/d.limit*100:(d.limit_remaining!=null?(d.limit-d.limit_remaining)/d.limit*100:null)):null;if(d.limit!=null&&d.limit_remaining!=null&&d.limit_remaining<=0)return bad('OpenRouter: batas kredit key ini habis.',100);return ok(d.limit>0?null:'Normal (key tanpa batas kredit)',pp)}return gen(r.st,'OpenRouter')}
};
const service=id=>id.replace(/^[pt]?k_/,'');
const NAMES={k_:'',pk_:' (bot)',tk_:' (telepon)'},NOTE={pixabay:'Persentase dari batas laju (per menit/jam), bukan kuota total.',pexels:'Persentase dari batas laju (per jam/bulan sesuai header), bukan saldo.',unsplash:'Persentase dari batas laju per jam.',serper:'Perkiraan: dibanding saldo tertinggi yang pernah terlihat di browser ini.',default:'Penyedia ini tidak menyediakan data sisa kuota lewat API, jadi persentase tidak bisa dihitung.'};
const USAGE=new Map(),SVC=id=>(id.match(/^([pt]?k_)/)||[])[1]||'k_';
const uName=id=>{const s=service(id);return s.charAt(0).toUpperCase()+s.slice(1)+(NAMES[SVC(id)]||'')};
const cls=p=>p==null?'na':p>=90?'hi':p>=70?'mid':'lo';
function renderSummary(){
const sm=document.getElementById('sm');if(!sm)return;let box=document.getElementById('xku');
if(!box){const h=[...sm.querySelectorAll('h3')].find(x=>/^API key/i.test(x.textContent));if(!h)return;box=document.createElement('div');box.id='xku';h.parentNode.insertBefore(box,h.nextSibling)}
const rows=IDS.filter(id=>USAGE.has(id)).map(id=>({id,u:USAGE.get(id)}));
if(!rows.length){box.style.display='none';return}
box.style.display='block';
const all=[].concat(...rows.map(r=>r.u.ps)).filter(p=>p!=null);
const avg=all.length?all.reduce((a,b)=>a+b,0)/all.length:null;
box.innerHTML='<b>Pemakaian semua API key</b>'+rows.map(r=>'<div class="r"><span>'+uName(r.id)+'</span><span class="'+cls(r.u.mx)+'">'+r.u.lab.join(' · ')+'</span></div>').join('')+'<div class="r" style="border-top:1px solid #2f3336;margin-top:4px;padding-top:4px"><b>Rata-rata (yang terdata)</b><b class="'+cls(avg)+'">'+(avg==null?'n/a':fmtP(avg))+'</b></div><div class="na" style="font-size:11px;margin-top:4px">n/a = penyedia tidak menyediakan data pemakaian. Ketuk titik status untuk cek ulang.</div>';
}
const fmtP=p=>(p<10&&p>0?p.toFixed(1):Math.round(p))+'%';
function setBadge(inp,res){
const ps=res.map(x=>typeof x.p==='number'&&isFinite(x.p)?Math.max(0,Math.min(100,x.p)):null),lab=ps.map(p=>p==null?'n/a':fmtP(p));
const mx=Math.max(-1,...ps.map(p=>p==null?-1:p)),sv=service(inp.id);
if(inp._bd){inp._bd.textContent=lab.join(' · ');inp._bd.className='kpct '+(mx<0?'':cls(mx));inp._bd.title=NOTE[sv]&&mx>=0?NOTE[sv]:(mx<0?NOTE.default:'Persentase kuota/kredit yang sudah terpakai.')}
USAGE.set(inp.id,{lab,ps,mx:mx<0?null:mx});renderSummary();
}
async function runCheck(inp,dot,msg){
const v=(inp.value||'').trim();
const set=(cls,txt,kind)=>{dot.className='kdot '+cls;dot.title=txt;msg.textContent=(cls==='ok'||!txt)?'':txt;msg.className='kmsg'+(kind==='unk'?' unk':'');msg.style.display=(cls==='ok'||!txt)?'none':'block'};
if(!v){set('', 'Kosong: memakai key bawaan server / cadangan otomatis.','unk');msg.style.display='none';if(inp._bd){inp._bd.textContent='';inp._bd.title=''}USAGE.delete(inp.id);renderSummary();return}
const f=CHK[service(inp.id)];if(!f)return;
const tok=inp._tok=(inp._tok||0)+1;
dot.className='kdot chk';dot.title='Mengecek...';
const keys=v.split(',').map(s=>s.trim()).filter(Boolean);
const res=[];
for(const k of keys){let x;try{x=await f(k)}catch(e){x=unk('Tidak bisa dicek dari browser (jaringan, CORS, atau timeout). Belum tentu key bermasalah.')}res.push(x)}
if(tok!==inp._tok)return;
setBadge(inp,res);
const b=res.map((x,i)=>({x,i})).filter(o=>o.x.s==='bad'),u=res.filter(x=>x.s==='unk');
if(b.length){const t=keys.length>1?(b.length+' dari '+keys.length+' key bermasalah. '+b.map(o=>'#'+(o.i+1)+': '+o.x.m).join(' ')):b[0].x.m;set('bad',t,'bad')}
else if(u.length){set('',u[0].m,'unk')}
else set('ok',res[0].m,'ok');
}
function decorate(){
const sm=document.getElementById('sm');if(!sm)return;
IDS.forEach(id=>{
const inp=sm.querySelector('#'+id);if(!inp||inp.dataset.kd)return;
inp.dataset.kd='1';
const row=document.createElement('div');row.className='krow';
const dot=document.createElement('button');dot.type='button';dot.className='kdot';dot.innerHTML='<i></i>';dot.setAttribute('aria-label','Status key '+service(id));
const msg=document.createElement('div');msg.className='kmsg';msg.style.display='none';
inp.parentNode.insertBefore(row,inp);row.appendChild(inp);row.appendChild(dot);const bd=document.createElement('span');bd.className='kpct';row.appendChild(bd);inp._bd=bd;
row.parentNode.insertBefore(msg,row.nextSibling);
dot.onclick=()=>runCheck(inp,dot,msg);
let t;inp.addEventListener('input',()=>{clearTimeout(t);dot.className='kdot';t=setTimeout(()=>runCheck(inp,dot,msg),800)});
runCheck(inp,dot,msg);
});
}
const sm=document.getElementById('sm');
if(sm){new MutationObserver(()=>{try{decorate()}catch(e){}}).observe(sm,{childList:true});}
})();