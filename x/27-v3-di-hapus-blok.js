(()=>{
'use strict';
if(window._xV3)return;window._xV3=1;
const xe=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const xfmt=s=>xe(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
const xModel=()=>String((cfg&&cfg.model&&/^gemini:/.test(cfg.model))?cfg.model:DEF_MODEL).replace(/^gemini:/,'');
const xKeys=()=>String((cfg&&cfg.keys&&cfg.keys.gemini)||'').split(/[,\s]+/).filter(Boolean);
async function xGem(parts,max){
const keys=xKeys();
if(!keys.length)throw new Error('isi key Gemini di Pengaturan (⚙️) dulu');
const base='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(xModel())+':generateContent?key=';
let last=null;
for(const k of keys){
try{
const r=await fetch(base+encodeURIComponent(k),{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({contents:[{role:'user',parts}],generationConfig:{temperature:0.2,maxOutputTokens:max||1024}})});
const d=await r.json();
if(d.error)throw new Error(d.error.message||'Gemini error');
return ((d.candidates&&d.candidates[0]&&d.candidates[0].content&&d.candidates[0].content.parts)||[]).map(p=>p.text||'').join('').trim();
}catch(e){last=e}
}
throw last||new Error('gagal menghubungi Gemini');
}
async function xWav(blob){
const A=window.AudioContext||window.webkitAudioContext;
if(!A)throw new Error('browser tidak mendukung pemrosesan audio');
const ac=new A();let buf;
try{buf=await ac.decodeAudioData(await blob.arrayBuffer())}finally{try{ac.close()}catch(e){}}
if(buf.duration>300)throw new Error('voice note maksimal 5 menit');
const oc=new OfflineAudioContext(1,Math.max(1,Math.ceil(buf.duration*16000)),16000);
const src=oc.createBufferSource();src.buffer=buf;src.connect(oc.destination);src.start(0);
const pcm=(await oc.startRendering()).getChannelData(0),n=pcm.length,dv=new DataView(new ArrayBuffer(44+n*2));
const wr=(o,t)=>{for(let i=0;i<t.length;i++)dv.setUint8(o+i,t.charCodeAt(i))};
wr(0,'RIFF');dv.setUint32(4,36+n*2,true);wr(8,'WAVE');wr(12,'fmt ');dv.setUint32(16,16,true);
dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,16000,true);dv.setUint32(28,32000,true);
dv.setUint16(32,2,true);dv.setUint16(34,16,true);wr(36,'data');dv.setUint32(40,n*2,true);
for(let i=0;i<n;i++){const x=Math.max(-1,Math.min(1,pcm[i]));dv.setInt16(44+i*2,x<0?x*32768:x*32767,true)}
return new Uint8Array(dv.buffer);
}
const xB64=u8=>{let s='';for(let i=0;i<u8.length;i+=32768)s+=String.fromCharCode.apply(null,u8.subarray(i,i+32768));return btoa(s)};
const xBlob64=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=()=>rej(new Error('gagal membaca berkas'));r.readAsDataURL(f)});
async function xTranscribe(f){
let b64,mime='audio/wav';
try{b64=xB64(await xWav(f))}
catch(e){
if(!/^audio\/(mpeg|mp3|wav|x-wav|ogg|aac|flac|aiff|x-aiff)$/i.test(f.type||'')||f.size>15728640)throw new Error('format audio tidak didukung ('+(e.message||e)+')');
b64=await xBlob64(f);mime=f.type;
}
const tr=await xGem([{text:'Transkrip rekaman suara ini persis seperti yang diucapkan, dalam bahasa aslinya. Bagian yang tidak jelas tulis [tidak jelas]. Balas hanya teks transkripnya tanpa komentar.'},{inlineData:{mimeType:mime,data:b64}}],2048);
if(!tr)throw new Error('transkrip kosong, audio mungkin tanpa suara');
return tr;
}
window.xVoiceNote=async function(){
const a=att;
if(!a||a.k!=='a'||!a.blob||a.tr)return true;
window.__sendPre=true;
note('🎙️ menerjemahkan pesan suara...');
try{
const tr=await xTranscribe(a.blob);
a.tr=tr;
const tx=$('#tx'),cur=tx.value.trim();
tx.value=[cur,'[Pesan suara] '+tr].filter(Boolean).join('\n');
tx.style.height='auto';tx.style.height=tx.scrollHeight+'px';
note('');
return true;
}catch(e){
att=null;
note('⚠️ pesan suara gagal ditranskrip: '+(e.message||e)+'. Lampiran dibuang, silakan kirim ulang.');
setTimeout(()=>{if($('#pv').textContent.startsWith('⚠️'))note('')},7000);
return false;
}finally{window.__sendPre=false}
};
const XLBL={ocr:'Baca teks',terjemah:'Terjemahan',komentar:'Komentar'};
const XP={
ocr:'Baca semua tulisan yang terlihat di gambar ini, lalu tulis teksnya saja dengan rapi. Jika teksnya bukan bahasa Indonesia, tulis teks aslinya lalu terjemahan singkatnya dalam bahasa Indonesia. Jika tidak ada tulisan yang jelas, balas persis: [DIAM]',
terjemah:'Jika ada tulisan dalam bahasa selain Indonesia di gambar ini, terjemahkan ke bahasa Indonesia: tulis teks aslinya singkat, lalu terjemahannya. Jika tidak ada tulisan asing, balas persis: [DIAM]',
komentar:'Kamu sedang melihat langsung apa yang ada di depanmu. Beri komentar singkat 1-2 kalimat dalam bahasa Indonesia tentang yang terlihat sekarang, dengan gaya santai seperti teman yang ikut melihat. Jangan menyebut kamera, gambar, atau frame. Jika tidak ada yang menarik, balas persis: [DIAM]'
};
let xPrev=null,xNext=0,xRun=false,xArmed=false,xNoted=false;
const xSet=m=>{
window.__xAuto=m||null;xPrev=null;xNext=0;xArmed=false;xNoted=false;
const pm=$('#pm');if(pm)pm.hidden=true;
if(!m){note('');return}
const v=document.getElementById('eyev');
if(!(v&&v.classList.contains('on')))document.getElementById('m_e2').click();
};
document.getElementById('m_a1').addEventListener('click',()=>xSet('ocr'));
document.getElementById('m_a2').addEventListener('click',()=>xSet('terjemah'));
document.getElementById('m_a3').addEventListener('click',()=>xSet('komentar'));
document.getElementById('m_a0').addEventListener('click',()=>xSet(null));
setInterval(async()=>{
const m=window.__xAuto;if(!m)return;
const v=document.getElementById('eyev');
const on=!!(v&&v.classList.contains('on')&&v.videoWidth);
if(!on){if(xArmed){window.__xAuto=null;xArmed=false;note('👁 mata auto dimatikan (kamera mati)')}return}
xArmed=true;
if(!xNoted){xNoted=true;note('👁 Mata auto aktif: '+XLBL[m])}
if(xRun||busy||$('#sd').textContent==='■'||Date.now()<xNext)return;
const SW=48,SH=Math.max(1,Math.round(SW*v.videoHeight/v.videoWidth));
const sc=document.createElement('canvas');sc.width=SW;sc.height=SH;
const sx=sc.getContext('2d',{willReadFrequently:true});sx.drawImage(v,0,0,SW,SH);
const px=sx.getImageData(0,0,SW,SH).data,g=new Uint8Array(SW*SH);
for(let i=0,j=0;i<px.length;i+=4,j++)g[j]=(px[i]*77+px[i+1]*150+px[i+2]*29)>>8;
if(xPrev&&xPrev.length===g.length){let s=0;for(let i=0;i<g.length;i++)s+=Math.abs(g[i]-xPrev[i]);if(s/g.length<12)return}
xPrev=g;xNext=Date.now()+7000;xRun=true;
try{
const k=Math.min(1,896/Math.max(v.videoWidth,v.videoHeight)),jc=document.createElement('canvas');
jc.width=Math.round(v.videoWidth*k);jc.height=Math.round(v.videoHeight*k);
jc.getContext('2d').drawImage(v,0,0,jc.width,jc.height);
const b64=jc.toDataURL('image/jpeg',.7).split(',')[1];
const t=String(await xGem([{text:XP[m]},{inlineData:{mimeType:'image/jpeg',data:b64}}],400)||'').trim();
if(t&&!/\[DIAM\]/.test(t)&&window.__xAuto===m)add('<div class="bt"><div class="xcap">👁 Mata live · '+XLBL[m]+'</div>'+xfmt(t)+'</div>');
}catch(e){
const msg=e.message||String(e);
if(/key/i.test(msg)){window.__xAuto=null;xArmed=false;note('⚠️ '+msg)}
else{note('⚠️ mata auto: '+msg);setTimeout(()=>{if($('#pv').textContent.startsWith('⚠️'))note('')},6000)}
}finally{xRun=false}
},1000);
const XTAB=/\.(csv|xlsx|xlsm|xls|ods)$/i;
let xXlsP=null;
const xNeedXls=()=>{
if(window.XLSX)return Promise.resolve(window.XLSX);
if(!xXlsP)xXlsP=(async()=>{
for(const u of ['https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js','https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js']){
try{await new Promise((o,n)=>{const s=document.createElement('script');s.src=u;s.onload=o;s.onerror=n;document.head.appendChild(s)});if(window.XLSX)return window.XLSX}catch(e){}
}
throw new Error('pustaka Excel gagal dimuat (cek internet)');
})().catch(e=>{xXlsP=null;throw e});
return xXlsP;
};
document.addEventListener('change',async e=>{
const t=e.target;if(!t||t.id!=='fi')return;
const f=t.files&&t.files[0];if(!f||!XTAB.test(f.name))return;
try{
const sheets={};
if(/\.csv$/i.test(f.name)){sheets[f.name.replace(/\.csv$/i,'')]=await f.text()}
else{
const X=await xNeedXls(),wb=X.read(await f.arrayBuffer(),{type:'array'});
wb.SheetNames.slice(0,10).forEach(sn=>{sheets[sn]=X.utils.sheet_to_csv(wb.Sheets[sn])});
}
for(const k in sheets)if(sheets[k].length>600000)sheets[k]=sheets[k].slice(0,600000);
window.__tabData=JSON.stringify(sheets);
window.__tabInfo={name:f.name,sheets:Object.keys(sheets).map(sn=>{const L=sheets[sn].split('\n');return{n:sn,cols:(L[0]||'').split(',').slice(0,30).join(', '),rows:Math.max(0,L.length-1)}})};
setTimeout(()=>note('📊 tabel terlampir: '+f.name+' ('+Object.keys(sheets).length+' sheet). Bot bisa membuat tabel & grafik dengan Python.'),0);
}catch(err){note('⚠️ tabel tidak bisa dibaca: '+(err.message||err))}
},true);
document.getElementById('nw').addEventListener('click',()=>{window.__tabData=null;window.__tabInfo=null});
const xPrevG=window.galeriSysFor;
window.galeriSysFor=function(b){
let s='';try{s=typeof xPrevG==='function'?(xPrevG.apply(this,arguments)||''):''}catch(e){s=''}
try{
const ti=window.__tabInfo;
if(ti&&b&&!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]')){
s+=`\n\n[DATA TABEL TERLAMPIR] Berkas "${ti.name}". Sheet dan kolom: ${ti.sheets.map(x=>`"${x.n}" (kolom: ${x.cols}; ${x.rows} baris)`).join('; ')}.
Untuk tabel, analisis, total/rata-rata/perbandingan, atau grafik: WAJIB pakai alat code dengan lang python. Data ada di variabel DATA (dict: nama sheet -> teks CSV). Contoh satu baris: <tool>{"name":"code","args":{"lang":"python","code":"import pandas as pd, io\\ndf=pd.read_csv(io.StringIO(DATA['NAMA_SHEET']))\\nshow_table(df.head(20))\\nprint(df.describe())"}}</tool>
Tabel tampil di chat lewat show_table(df) (maks 40 baris). Grafik: pakai matplotlib lalu panggil plt.show(); gambar otomatis tampil di chat. Setelah hasil alat diterima, jelaskan temuannya dengan bahasa biasa; jangan menulis ulang seluruh data.`;
}
}catch(e){}
return s;
};
window.__xsPart=function(m){
try{
if(m.kind==='img'){add('<div class="bt"><img alt="grafik" src="data:image/png;base64,'+m.p+'" style="max-width:100%;border-radius:14px;display:block;background:#fff"></div>')}
else if(m.kind==='tbl'){
const T=JSON.parse(m.p);
const th=T.h.map(c=>'<th>'+xe(c)+'</th>').join('');
const tr=T.r.map(r=>'<tr>'+r.map(c=>'<td>'+xe(c)+'</td>').join('')+'</tr>').join('');
add('<div class="bt"><div class="xtb"><table><thead><tr>'+th+'</tr></thead><tbody>'+tr+'</tbody></table></div><div class="xcap">'+T.n+' baris'+(T.n>T.r.length?' (menampilkan '+T.r.length+')':'')+'</div></div>');
}
}catch(e){}
};
})();