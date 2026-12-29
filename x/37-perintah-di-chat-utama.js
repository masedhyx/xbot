(function(){try{
var CMD=[
['file','Lampirkan file','click','m_f'],
['foto','Ambil foto','click','m_c'],
['gps','Bagikan GPS','click','m_g'],
['web','Cari di web (3x/hari)','click','m_w'],
['gambar','Buat gambar','prefix','/gambar '],
['agen','Mode agen','click','m_a'],
['laporan','Laporan tersimpan','click','m_r'],
['telepon','Panggilan suara/video','click','m_v'],
['cepat','Pencarian cepat','qs','[data-d="cepat"]'],
['seimbang','Pencarian seimbang','qs','[data-d="std"]'],
['mendalam','Pencarian mendalam','qs','[data-d="dalam"]'],
['depan','Mata live depan','click','m_e1'],
['belakang','Mata live belakang','click','m_e2'],
['sekitar','Lihat sekitar','prefix','lihat sekitar '],
['mata-auto','Mata otomatis','click','m_am'],
['baca','Baca teks','click','m_a1'],
['terjemah','Terjemahkan','click','m_a2'],
['komentar','Beri komentar','click','m_a3'],
['mata-mati','Matikan mata otomatis','click','m_a0'],
['terminal','Terminal Linux','click','m_t'],
['python','Python di browser','prefix','jalankan python: '],
['sql','Query SQLite','prefix','jalankan sql: '],
['grafik','Buat grafik dari CSV/tabel','prefix','buatkan grafik dari data berikut: '],
['satuan','Konversi satuan','prefix','konversi satuan: '],
['tanggal','Hitung tanggal','prefix','hitung tanggal: '],
['artefak','Halaman HTML/React di chat','prefix','buatkan artefak: '],
['memori','Kelola memori','prefix','tampilkan memori saya'],
['pustaka','Pustaka dokumen','prefix','cari di pustaka: '],
['ruang-kerja','Ruang kerja berkas','prefix','ruang kerja: '],
['bot','Panel bot','prefix','panel bot: '],
['musik','Pemutar musik','click','m_mu'],
['palet','Palet warna','open'],
['dengarkan','Mulai merekam percakapan','rec'],
['berhenti','Berhenti merekam (kartu rekaman muncul di chat)','rec'],
['jeda','Jeda rekaman','rec'],
['lanjut','Lanjutkan rekaman','rec'],
['bantuan','Daftar semua perintah','help']
];
var tx=document.getElementById('tx'), ib=document.getElementById('ib'), pl=document.getElementById('pl'), pm=document.getElementById('pm');
if(!tx||!ib||!pl)return;
var box=document.createElement('div');box.id='slm';document.body.appendChild(box);
var cur=[],sel=0;
function on(){return box.classList.contains('on')}
function hide(){box.classList.remove('on')}
function paint(){box.querySelectorAll('.it').forEach(function(e,i){e.classList.toggle('on',i===sel)})}
function place(){var r=tx.getBoundingClientRect(),w=ib.getBoundingClientRect().width||300;
box.style.width=Math.min(window.innerWidth-16,Math.max(260,w))+'px';
box.style.left=Math.max(8,Math.min(r.left-8,window.innerWidth-16-box.offsetWidth))+'px';
box.style.bottom=(window.innerHeight-r.top+8)+'px'}
function render(f){f=(f||'').toLowerCase();
cur=CMD.filter(function(c){return !f||c[0].indexOf(f)>-1||c[1].toLowerCase().indexOf(f)>-1});
if(sel>=cur.length)sel=0;
box.innerHTML=cur.length?cur.map(function(c,i){return '<div class="it" data-i="'+i+'"><b>/'+c[0]+'</b><span>'+c[1]+'</span></div>'}).join(''):'<div class="it"><span>Tidak ada perintah yang cocok</span></div>';
paint()}
function sync(){var m=/^\/(\S*)$/.exec(tx.value);
if(!m){hide();return}
sel=0;render(m[1]);box.classList.add('on');place()}
function run(c){if(!c)return;hide();
if(c[2]==='rec'){tx.value='/'+c[0];tx.dispatchEvent(new Event('input'));try{if(window.__xrecCmd&&window.__xrecCmd())return}catch(e){}tx.value='';tx.dispatchEvent(new Event('input'));try{tx.focus()}catch(e){}return}
if(c[2]==='open'){tx.value='';tx.dispatchEvent(new Event('input'));openPal();return}
if(c[2]==='help'){tx.value='/';sync();tx.focus();return}
if(c[2]==='prefix'){tx.value=c[3];tx.dispatchEvent(new Event('input'));tx.focus();return}
tx.value='';tx.dispatchEvent(new Event('input'));
if(pm)pm.hidden=true;
var el=c[2]==='qs'?document.querySelector(c[3]):document.getElementById(c[3]);
if(el)el.click();}
tx.addEventListener('input',sync);
tx.addEventListener('keydown',function(e){if(!on())return;
if(e.key==='ArrowDown'&&cur.length){sel=(sel+1)%cur.length;paint();e.preventDefault();e.stopImmediatePropagation()}
else if(e.key==='ArrowUp'&&cur.length){sel=(sel-1+cur.length)%cur.length;paint();e.preventDefault();e.stopImmediatePropagation()}
else if(e.key==='Enter'&&cur.length){e.preventDefault();e.stopImmediatePropagation();run(cur[sel])}
else if(e.key==='Escape'){hide();e.stopImmediatePropagation()}},true);
box.addEventListener('mousedown',function(e){e.preventDefault()});
box.addEventListener('click',function(e){var it=e.target.closest&&e.target.closest('.it');if(it&&it.dataset.i!=null)run(cur[+it.dataset.i])});
document.addEventListener('pointerdown',function(e){if(on()&&!box.contains(e.target)&&e.target!==tx)hide()},true);
window.addEventListener('resize',function(){if(on())place()});
function xpHex(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function xpToHex(r,g,b){return[r,g,b].map(function(v){return Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')}).join('')}
function xpRgbToHsl(r,g,b){r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2;if(mx!==mn){var d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4);h*=60}return[h,s*100,l*100]}
function xpHslToRgb(h,s,l){h=((h%360)+360)%360;s/=100;l/=100;var c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,r=0,g=0,b=0;if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}return[(r+m)*255,(g+m)*255,(b+m)*255]}
function xpPalette(hex,mode){var p=xpHex(hex),hsl=xpRgbToHsl(p[0],p[1],p[2]),h=hsl[0],s=hsl[1],l=hsl[2],out;
if(mode==='mono'){out=[-30,-15,0,15,30].map(function(d){return Math.max(5,Math.min(95,l+d))}).map(function(L){return xpHslToRgb(h,s,L)})}
else{var hues=mode==='analog'?[h-30,h,h+30,h+60]:mode==='komp'?[h,h+180,h+30,h+150]:[h,h+120,h+240,h+60];
out=hues.map(function(x){return xpHslToRgb(x,s,l)})}
return out.map(function(c){return '#'+xpToHex(c[0],c[1],c[2])})}
var xp=null,xpMode='analog';
function xpIsDark(hex){var p=xpHex(hex);return (0.299*p[0]+0.587*p[1]+0.114*p[2])<140}
function xpRender(){if(!xp)return;var hex=xp.querySelector('#xpc').value;var cols=xpPalette(hex,xpMode);var box=xp.querySelector('#xps');box.textContent='';
cols.forEach(function(h){var d=document.createElement('div');d.className='xps-s';d.style.background=h;d.style.color=xpIsDark(h)?'#fff':'#000';d.textContent=h;d.setAttribute('data-h',h);box.appendChild(d)});
xp.querySelectorAll('.xpm button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-m')===xpMode)})}
function xpCopy(h){var n=xp.querySelector('#xpn');n.textContent=h+' (ketuk untuk salin)';
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(h).then(function(){n.textContent='Disalin: '+h},function(){})}}
function xpClose(){if(xp)xp.style.display='none'}
function openPal(){
if(!xp){xp=document.createElement('div');xp.id='xpal';
xp.innerHTML='<div class="xpb"><div class="xph"><b>Palet warna</b><button type="button" id="xpx" aria-label="Tutup">×</button></div><label>Warna dasar <input type="color" id="xpc" value="#3b82f6"></label><div class="xpm"><button type="button" data-m="mono">Monokrom</button><button type="button" data-m="analog">Analog</button><button type="button" data-m="komp">Komplementer</button><button type="button" data-m="triad">Triadik</button></div><div id="xps"></div><div id="xpn"></div></div>';
document.body.appendChild(xp);
xp.addEventListener('click',function(e){if(e.target===xp)xpClose()});
xp.querySelector('#xpx').addEventListener('click',xpClose);
xp.querySelector('#xpc').addEventListener('input',xpRender);
xp.querySelectorAll('.xpm button').forEach(function(b){b.addEventListener('click',function(){xpMode=b.getAttribute('data-m');xpRender()})});
xp.querySelector('#xps').addEventListener('click',function(e){var s=e.target.closest&&e.target.closest('.xps-s');if(s)xpCopy(s.getAttribute('data-h'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&xp&&xp.style.display==='flex')xpClose()});
}
xp.style.display='flex';xpRender();
}
}catch(e){try{console.warn('Perintah / tidak aktif:',e)}catch(_){}}})();