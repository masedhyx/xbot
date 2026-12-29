(()=>{try{
if(window._xMake)return;window._xMake=1;
const XT=window.XT;if(!XT)return;
const K_ON='xbot_make_on',K_URL='xbot_make_url';
const on=()=>{try{return localStorage.getItem(K_ON)==='1'}catch(e){return false}};
const setOn=v=>{try{localStorage.setItem(K_ON,v?'1':'0')}catch(e){}};
const getUrl=()=>{try{return localStorage.getItem(K_URL)||''}catch(e){return ''}};
const setUrl=v=>{try{if(v)localStorage.setItem(K_URL,v);else localStorage.removeItem(K_URL)}catch(e){}};
const OKURL=/^https:\/\/hook\.([a-z0-9-]+\.)?(make\.com|integromat\.com)\/[A-Za-z0-9]{10,80}$/;
const clip=(s,n)=>String(s==null?'':s).slice(0,n||1500);
const MAXB=20000;
const pesan=m=>{try{if(typeof toast==='function'){toast(m);return}}catch(e){}try{const t=document.createElement('div');t.textContent=m;t.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#1c1c1e;color:#fff;padding:10px 18px;border-radius:20px;font:14px system-ui;z-index:100001;max-width:86vw';document.body.appendChild(t);setTimeout(()=>t.remove(),3500)}catch(e){}};
function tujuan(){const u=getUrl();const m=/^https:\/\/([^/]+)\/(.*)$/.exec(u);return m?m[1]+'/…'+m[2].slice(-4):'(belum diisi)'}
function rencana(a){
const judul=clip(a.judul,120).trim()||'Data dari XBOT';
let data=a.data!==undefined?a.data:(a.teks!==undefined?a.teks:undefined);
if(data===undefined||data===null||data==='')throw new Error('Isi \"data\" (objek JSON) atau \"teks\" wajib diisi');
if(typeof data!=='object')data={teks:String(data)};
let s;try{s=JSON.stringify(data)}catch(e){throw new Error('\"data\" harus berupa JSON yang valid')}
if(s.length>MAXB)throw new Error('Data terlalu besar (maksimal '+MAXB+' karakter)');
return{judul:'Kirim ke Make',rincian:['Judul: '+judul,'Isi: '+clip(s,600)+(s.length>600?'…':''),'Tujuan: '+tujuan()],payload:{sumber:'XBOT',judul,waktu:new Date().toISOString(),data},catatan:'Data dikirim ke alamat webhook Make milik Anda. Apa yang terjadi setelahnya diatur di skenario Make.'};
}
const tanya=r=>new Promise(res=>{
const d=document.createElement('div');
d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:100000;display:flex;align-items:center;justify-content:center;padding:20px';
const box=document.createElement('div');
box.style.cssText='background:#1c1c1e;color:#fff;border:1px solid #333;border-radius:18px;padding:18px;max-width:360px;width:100%;font:15px/1.45 system-ui,sans-serif;box-shadow:0 10px 36px #000a;max-height:80vh;overflow:auto';
const h=document.createElement('div');h.style.cssText='font-weight:600;font-size:16px;margin-bottom:8px';h.textContent=r.judul+'?';
const ul=document.createElement('div');ul.style.cssText='opacity:.9;margin-bottom:10px;word-break:break-word;white-space:pre-wrap';ul.textContent=r.rincian.join('\n');
box.append(h,ul);
if(r.catatan){const c=document.createElement('div');c.style.cssText='opacity:.6;font-size:12.5px;margin-bottom:12px';c.textContent=r.catatan;box.appendChild(c)}
const row=document.createElement('div');row.style.cssText='display:flex;gap:10px;margin-top:6px';
const bt=(t,p)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.style.cssText='flex:1;padding:12px;border-radius:12px;border:0;font:600 15px system-ui;'+(p?'background:#0a84ff;color:#fff':'background:#3a3a3c;color:#fff');return b};
const bn=bt('Batal',0),by=bt('Kirim',1);row.append(bn,by);box.appendChild(row);d.appendChild(box);
let done=false,tm=0;
const fin=v=>{if(done)return;done=true;clearTimeout(tm);d.remove();res(v)};
bn.onclick=()=>fin(false);by.onclick=()=>fin(true);
d.addEventListener('click',e=>{if(e.target===d)fin(false)});
tm=setTimeout(()=>fin(false),120000);
document.body.appendChild(d);
try{if(document.hidden&&typeof sysNotif==='function')sysNotif('XBOT',r.judul)}catch(e){}
});
async function kirim(payload){
const u=getUrl();
if(!u)throw new Error('Alamat webhook Make belum diisi di Pengaturan (⚙️), bagian \"Konektor Make\".');
if(!OKURL.test(u))throw new Error('Alamat webhook yang tersimpan tidak valid. Minta pengguna memeriksanya di Pengaturan.');
const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),15000);
let r;
try{
r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:ac.signal,credentials:'omit',referrerPolicy:'no-referrer'});
}catch(e){
clearTimeout(tm);
if(e&&e.name==='AbortError')throw new Error('Make tidak membalas dalam 15 detik. Belum pasti terkirim; cek riwayat skenario di Make sebelum mengulang.');
throw new Error('Tidak bisa memastikan pengiriman (jaringan atau pembatasan CORS). Cek riwayat skenario di Make sebelum mengulang.');
}
clearTimeout(tm);
let t='';try{t=clip(await r.text(),200)}catch(e){}
if(!r.ok)throw new Error('Make menolak permintaan (kode '+r.status+')'+(t?': '+t:''));
return{ok:true,status:r.status,balasan:t};
}
XT.make_kirim=async(a={})=>{
if(!on())throw new Error('Fitur \"Konektor Make\" sedang dimatikan. Minta pengguna menyalakannya di Pengaturan (⚙️), bagian \"Konektor Make\".');
const r=rencana(a);
const ok=await tanya(r);
if(!ok)return{dibatalkan:true,catatan:'Pengguna membatalkan. Jangan coba lagi tanpa diminta.'};
const h=await kirim(r.payload);
return{ok:true,terkirim:true,status:h.status,balasan_make:h.balasan||'',catatan:'Data sudah diterima Make. Kamu tidak bisa melihat hasil skenario di Make; jangan mengarang hasilnya.'};
};
const MK='[Konektor Make]';
const KW=/\b(make|webhook|otomasi|automasi|spreadsheet|google sheets?|sheets?|catat(kan)? ke|simpan(kan)? ke|kirim(kan)? ke make|teruskan ke)\b/i;
const HINT=MK+' Kalau pengguna minta mengirim, mencatat, atau meneruskan data ke Make / webhook / otomasi mereka, JANGAN hanya menjawab teks. Panggil satu baris <tool>{\"name\":\"make_kirim\",\"args\":{\"judul\":\"..\",\"data\":{...}}}</tool> tanpa teks lain. \"data\" berupa objek JSON berisi persis apa yang diminta pengguna (kolom dengan nama jelas); boleh juga \"teks\" untuk pesan singkat. Aplikasi akan meminta persetujuan pengguna sebelum mengirim, dan kamu tidak bisa melihat hasil skenario di Make. Jangan memanggil alat ini atas inisiatif sendiri, dan jangan menyertakan kata sandi, kunci API, atau data pribadi yang tidak diminta.\n'
+'Contoh: <tool>{\"name\":\"make_kirim\",\"args\":{\"judul\":\"Catatan pengeluaran\",\"data\":{\"tanggal\":\"2026-12-01\",\"item\":\"Kopi\",\"jumlah\":25000}}}</tool>\n'
+'Setelah alat berhasil, jawab singkat apa yang dikirim.';
const prevG=window.galeriSysFor;
window.galeriSysFor=function(b){
let s='';
try{s=typeof prevG==='function'?(prevG.apply(this,arguments)||''):''}catch(e){s=''}
try{
if(on()&&OKURL.test(getUrl())&&b&&!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]')&&!String(s).includes(MK)){
const ms=Array.isArray(b.messages)?b.messages:[];let u='';
for(let i=ms.length-1;i>=0;i--)if(ms[i]&&ms[i].role==='user'){const c=ms[i].content;u=typeof c==='string'?c:Array.isArray(c)?c.map(x=>(x&&x.text)||'').join(' '):'';break}
if(KW.test(u))s=String(s)+'\n\n'+HINT;
}
}catch(e){}
return s;
};
const st=document.createElement('style');
st.textContent='#xmk-wrap{margin:18px 0 8px;padding:14px 16px;border-radius:16px;background:#161618;border:1px solid #2b2b2e}#xmk-wrap>b{display:block;font-size:15px;color:#fff;font-weight:600}#xmk-wrap>span{display:block;font-size:12.5px;color:#8e8e93;margin:2px 0 8px;line-height:1.35}.xmk-r{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:10px 0;border-top:1px solid #2b2b2e}.xmk-r b{display:block;font-size:14px;color:#fff;font-weight:500}.xmk-r span{display:block;font-size:12px;color:#8e8e93;margin-top:2px;line-height:1.35}.xmk-s{flex:none;width:46px;height:28px;border-radius:14px;border:0;background:#3a3a3c;position:relative;cursor:pointer;padding:0}.xmk-s::after{content:\"\";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .18s}.xmk-s.on{background:#30d158}.xmk-s.on::after{transform:translateX(18px)}.xmk-i{width:100%;box-sizing:border-box;margin-top:8px;padding:10px 12px;border-radius:12px;border:1px solid #3a3a3c;background:#0f0f10;color:#fff;font:13px ui-monospace,Menlo,monospace}.xmk-b{display:flex;gap:8px;margin-top:8px}.xmk-b button{flex:1;padding:10px;border-radius:12px;border:0;background:#3a3a3c;color:#fff;font:600 13.5px system-ui;cursor:pointer}.xmk-b button.p{background:#0a84ff}.xmk-t{display:block;margin-top:6px;font-size:12px;color:#8e8e93;min-height:15px}';
document.head.appendChild(st);
const pasang=()=>{
const sm=document.getElementById('sm');
if(!sm||sm.hidden||sm.querySelector('#xmk-wrap'))return;
const w=document.createElement('div');w.id='xmk-wrap';
const t=document.createElement('b');t.textContent='Konektor Make (webhook)';
const s=document.createElement('span');s.textContent='Bot bisa mengirim data ke skenario Make milik Anda lewat webhook (misalnya ke Google Sheets atau Telegram). Setiap pengiriman minta persetujuan dulu. Alamat webhook berfungsi seperti kunci: jangan dibagikan ke orang lain.';
w.append(t,s);
const r=document.createElement('div');r.className='xmk-r';
const d=document.createElement('div');const b=document.createElement('b');b.textContent='Aktifkan alat make_kirim';const sp=document.createElement('span');sp.textContent='Mati: bot tidak diberi tahu alat ini.';d.append(b,sp);
const btn=document.createElement('button');btn.type='button';btn.className='xmk-s'+(on()?' on':'');btn.setAttribute('aria-label','Konektor Make');btn.setAttribute('aria-pressed',on()?'true':'false');
btn.onclick=()=>{const v=!on();setOn(v);btn.classList.toggle('on',v);btn.setAttribute('aria-pressed',v?'true':'false')};
r.append(d,btn);w.appendChild(r);
const inp=document.createElement('input');inp.type='password';inp.className='xmk-i';inp.placeholder='https://hook.eu1.make.com/…';inp.value=getUrl();
inp.setAttribute('autocomplete','off');inp.setAttribute('autocapitalize','off');inp.setAttribute('spellcheck','false');inp.setAttribute('aria-label','Alamat webhook Make');
const ket=document.createElement('span');ket.className='xmk-t';
const status=()=>{const u=getUrl();ket.textContent=!u?'Alamat belum disimpan.':OKURL.test(u)?'Tersimpan: '+tujuan():'Alamat tersimpan tidak valid.'};
const bar=document.createElement('div');bar.className='xmk-b';
const bL=document.createElement('button');bL.type='button';bL.textContent='Lihat';
bL.onclick=()=>{const h=inp.type==='password';inp.type=h?'text':'password';bL.textContent=h?'Sembunyikan':'Lihat'};
const bS=document.createElement('button');bS.type='button';bS.className='p';bS.textContent='Simpan';
bS.onclick=()=>{
const v=inp.value.trim();
if(v&&!OKURL.test(v)){pesan('Alamat tidak valid. Contoh: https://hook.eu1.make.com/kodeanda');return}
setUrl(v);status();pesan(v?'Alamat webhook disimpan':'Alamat webhook dihapus');
};
const bT=document.createElement('button');bT.type='button';bT.textContent='Tes kirim';
bT.onclick=async()=>{
try{
const v=inp.value.trim();
if(!OKURL.test(v)){pesan('Isi alamat yang valid lebih dulu');return}
setUrl(v);status();
const rr=rencana({judul:'Tes dari XBOT',data:{tes:true,pesan:'Halo dari XBOT'}});
if(!(await tanya(rr)))return;
const h=await kirim(rr.payload);
pesan('Make menerima tes (kode '+h.status+')');
}catch(e){pesan((e&&e.message)||'Gagal mengirim tes')}
};
bar.append(bL,bS,bT);
w.append(inp,bar,ket);status();
sm.appendChild(w);
};
const smEl=document.getElementById('sm');
if(smEl)new MutationObserver(pasang).observe(smEl,{attributes:true,attributeFilter:['hidden']});
setTimeout(pasang,800);
window.__MAKE={on,setOn,rencana,tools:['make_kirim']};
}catch(e){try{console.warn('Konektor Make tidak aktif:',e)}catch(_){}}
})();