(()=>{
if(window._xSatTgl)return;window._xSatTgl=1;
try{
const XT=window.XT;
if(!XT||typeof XT.run!=='function'){console.warn('Satuan/Tanggal: XT tidak ditemukan, blok tidak aktif');return}
const CAT={
panjang:{mm:1e-3,cm:1e-2,m:1,km:1e3,inci:.0254,kaki:.3048,yard:.9144,mil:1609.344,'mil laut':1852},
massa:{mg:1e-6,g:1e-3,kg:1,kuintal:100,ton:1000,ons:.1,oz:.028349523125,lb:.45359237},
volume:{ml:1e-3,l:1,m3:1000,sdt:.005,sdm:.015,tsp:.00492892159375,tbsp:.01478676478125,cup:.2365882365,floz:.0295735295625,galon:3.785411784},
luas:{cm2:1e-4,m2:1,ha:1e4,km2:1e6,ft2:.09290304,acre:4046.8564224},
kecepatan:{'m/s':1,'km/jam':1000/3600,mph:.44704,knot:1852/3600},
waktu:{ms:1e-3,detik:1,menit:60,jam:3600,hari:86400,minggu:604800},
data:{bit:.125,byte:1,kb:1e3,mb:1e6,gb:1e9,tb:1e12,kib:1024,mib:1048576,gib:1073741824,tib:1099511627776},
tekanan:{pa:1,kpa:1e3,bar:1e5,atm:101325,psi:6894.757293168,mmhg:133.322387415},
energi:{j:1,kj:1e3,kal:4.184,kkal:4184,wh:3600,kwh:3.6e6},
daya:{w:1,kw:1e3,hp:745.69987158227,pk:735.49875},
suhu:{c:1,f:1,k:1}
};
const AL={milimeter:'mm',sentimeter:'cm',meter:'m',kilometer:'km',inch:'inci',in:'inci','"':'inci',ft:'kaki',foot:'kaki',feet:'kaki',yd:'yard',mi:'mil',mile:'mil',miles:'mil',nmi:'mil laut',
miligram:'mg',gram:'g',gr:'g',kilogram:'kg',kilo:'kg',tonne:'ton',ounce:'oz',pound:'lb',pounds:'lb',
mililiter:'ml',liter:'l',litre:'l',lt:'l','meter kubik':'m3',gal:'galon',gallon:'galon','fl oz':'floz',
'sendok teh':'sdt','sendok makan':'sdm',teaspoon:'tsp',tablespoon:'tbsp',
'sentimeter persegi':'cm2','meter persegi':'m2','kilometer persegi':'km2',hektar:'ha','kaki persegi':'ft2',
'km/h':'km/jam',kmh:'km/jam',kph:'km/jam','kilometer/jam':'km/jam','meter/detik':'m/s',kn:'knot',
milidetik:'ms',s:'detik',sec:'detik',second:'detik',min:'menit',minute:'menit',h:'jam',hr:'jam',hour:'jam',d:'hari',day:'hari',week:'minggu',
kilobyte:'kb',megabyte:'mb',gigabyte:'gb',terabyte:'tb',
pascal:'pa',kilopascal:'kpa',
joule:'j',kilojoule:'kj',kcal:'kkal',kilokalori:'kkal',cal:'kal',kwj:'kwh',
watt:'w',kilowatt:'kw',horsepower:'hp','tenaga kuda':'hp',
celsius:'c',fahrenheit:'f',kelvin:'k'};
const UNIT={};
for(const k of Object.keys(CAT))for(const u of Object.keys(CAT[k]))UNIT[u]=k;
const normU=u=>String(u==null?'':u).trim().toLowerCase().replace(/°/g,'').replace(/²/g,'2').replace(/³/g,'3').replace(/\s+/g,' ').replace(/^derajat /,'').replace(/\.$/,'');
const findU=u=>{
const k=normU(u);
if(!k)throw new Error('satuan kosong');
const n=UNIT[k]?k:(AL[k]&&UNIT[AL[k]]?AL[k]:null);
if(!n){const ada=Object.keys(CAT).map(c=>c+': '+Object.keys(CAT[c]).join(', ')).join(' | ');throw new Error('Satuan "'+String(u).slice(0,30)+'" tidak dikenal. Yang tersedia -> '+ada)}
return {n,cat:UNIT[n]};
};
const num=v=>{
if(typeof v==='number'){if(!isFinite(v))throw new Error('nilai bukan angka');return v}
let s=String(v==null?'':v).trim().replace(/\s+/g,'');
if(!s)throw new Error('nilai kosong');
if(/^[+-]?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'').replace(',','.');
else if(/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s))s=s.replace(/,/g,'');
else if(/^[+-]?\d*,\d+$/.test(s))s=s.replace(',','.');
const x=Number(s);
if(!isFinite(x)||!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s))throw new Error('nilai "'+String(v).slice(0,30)+'" bukan angka');
return x;
};
const rnd=n=>{if(n===0)return 0;const a=Math.abs(n);return Number(a>=1e15||a<1e-9?n.toExponential(8):n.toPrecision(12))};
const toK=(v,u)=>u==='c'?v+273.15:u==='f'?(v-32)*5/9+273.15:v;
const fromK=(k,u)=>u==='c'?k-273.15:u==='f'?(k-273.15)*9/5+32:k;
const conv=(v,f,t)=>{
if(f.cat==='suhu'){const k=toK(v,f.n);if(k<-1e-9)throw new Error('suhu di bawah nol mutlak');return fromK(k,t.n)}
return v*CAT[f.cat][f.n]/CAT[t.cat][t.n];
};
XT.satuan=async(a={})=>{
a=a||{};
const nil=a.nilai!=null?a.nilai:a.value,dari=a.dari!=null?a.dari:a.from,ke=a.ke!=null?a.ke:a.to;
if(nil==null&&dari==null&&ke==null){
const kat={};for(const c of Object.keys(CAT))kat[c]=Object.keys(CAT[c]);
return {kategori:kat,catatan:'Contoh: {"nilai":5,"dari":"km","ke":"mil"}. kb/mb/gb = 1000 byte; kib/mib/gib = 1024 byte. ons = 100 gram. sdt/sdm = 5/15 ml; tsp/tbsp/cup/galon = ukuran AS.'};
}
if(nil==null||dari==null||ke==null)throw new Error('isi nilai, dari, dan ke. Contoh: {"nilai":5,"dari":"km","ke":"mil"}');
const v=num(nil),f=findU(dari);
const list=Array.isArray(ke)?ke:String(ke).split(/\s*[,;]\s*/).filter(Boolean);
if(!list.length)throw new Error('satuan tujuan kosong');
if(list.length>8)throw new Error('maksimal 8 satuan tujuan');
const out=list.map(x=>{
const t=findU(x);
if(t.cat!==f.cat)throw new Error('Satuan tidak sejenis: '+f.n+' ('+f.cat+') dan '+t.n+' ('+t.cat+')');
const h=rnd(conv(v,f,t));
return {ke:t.n,hasil:h,teks:v+' '+f.n+' = '+h+' '+t.n};
});
if(out.length===1)return {nilai:v,dari:f.n,ke:out[0].ke,hasil:out[0].hasil,teks:out[0].teks};
return {nilai:v,dari:f.n,hasil:out};
};
const DAY=864e5;
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const MA={jan:1,januari:1,january:1,feb:2,februari:2,february:2,mar:3,maret:3,march:3,apr:4,april:4,mei:5,may:5,jun:6,juni:6,june:6,jul:7,juli:7,july:7,agu:8,agt:8,agustus:8,aug:8,august:8,sep:9,sept:9,september:9,okt:10,oktober:10,oct:10,october:10,nov:11,november:11,des:12,desember:12,dec:12,december:12};
const mk=(y,m,d)=>{
if(!(Number.isInteger(y)&&Number.isInteger(m)&&Number.isInteger(d)))return null;
if(y<1||y>9999||m<1||m>12||d<1||d>31)return null;
const t=new Date(0);t.setUTCFullYear(y,m-1,d);t.setUTCHours(0,0,0,0);
return t.getUTCFullYear()===y&&t.getUTCMonth()===m-1&&t.getUTCDate()===d?t.getTime():null;
};
const dim=(y,m)=>{const t=new Date(0);t.setUTCFullYear(y,m,0);return t.getUTCDate()};
const parts=t=>{const d=new Date(t);return {y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate(),w:d.getUTCDay()}};
const iso=t=>{const p=parts(t);return String(p.y).padStart(4,'0')+'-'+String(p.m).padStart(2,'0')+'-'+String(p.d).padStart(2,'0')};
const tampil=t=>{const p=parts(t);return HARI[p.w]+', '+p.d+' '+BLN[p.m-1]+' '+p.y};
const today=()=>{const n=new Date();return mk(n.getFullYear(),n.getMonth()+1,n.getDate())};
const parseD=v=>{
if(v==null||String(v).trim()==='')throw new Error('tanggal kosong');
const s=String(v).trim().toLowerCase().replace(/\s+/g,' ');
let t=null,m;
if(/^(hari ini|today|sekarang|now)$/.test(s))t=today();
else if(/^(besok|tomorrow)$/.test(s))t=today()+DAY;
else if(/^(lusa)$/.test(s))t=today()+2*DAY;
else if(/^(kemarin|yesterday)$/.test(s))t=today()-DAY;
else if((m=/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[t ].*)?$/.exec(s)))t=mk(+m[1],+m[2],+m[3]);
else if((m=/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/.exec(s)))t=mk(+m[3],+m[2],+m[1]);
else if((m=/^(\d{1,2}) ([a-z]+)\.? (\d{4})$/.exec(s))&&MA[m[2]])t=mk(+m[3],MA[m[2]],+m[1]);
else if((m=/^([a-z]+)\.? (\d{1,2}),? (\d{4})$/.exec(s))&&MA[m[1]])t=mk(+m[3],MA[m[1]],+m[2]);
if(t==null||!isFinite(t))throw new Error('Tanggal tidak valid: "'+String(v).slice(0,30)+'". Pakai 2026-12-25, 25-12-2026, 25 Desember 2026, atau "hari ini"');
return t;
};
const addM=(t,n)=>{
const p=parts(t),tot=p.y*12+(p.m-1)+n,y=Math.floor(tot/12),m=((tot%12)+12)%12+1;
if(y<1||y>9999)return null;
return mk(y,m,Math.min(p.d,dim(y,m)));
};
const isoWeek=t=>{
const d=new Date(t),dn=(d.getUTCDay()+6)%7;d.setUTCDate(d.getUTCDate()-dn+3);
const y=d.getUTCFullYear(),j=new Date(0);j.setUTCFullYear(y,0,4);j.setUTCHours(0,0,0,0);
j.setUTCDate(j.getUTCDate()-((j.getUTCDay()+6)%7));
return {minggu:1+Math.round((d.getTime()-j.getTime())/(7*DAY)),tahun:y};
};
const leap=y=>(y%4===0&&y%100!==0)||y%400===0;
const sel=(A,B)=>{
const neg=B<A,lo=neg?B:A,hi=neg?A:B,L=parts(lo),H=parts(hi);
const days=Math.round((hi-lo)/DAY);
let mo=(H.y-L.y)*12+(H.m-L.m);if(addM(lo,mo)>hi)mo--;
const rest=Math.round((hi-addM(lo,mo))/DAY);
return {neg,days,y:Math.floor(mo/12),m:mo%12,d:rest};
};
const rinci=s=>{const o=[];if(s.y)o.push(s.y+' tahun');if(s.m)o.push(s.m+' bulan');if(s.d||!o.length)o.push(s.d+' hari');return o.join(' ')};
const kerja=(lo,hi)=>{const n=Math.round((hi-lo)/DAY)+1,w0=parts(lo).w;let c=Math.floor(n/7)*5;for(let i=0;i<n%7;i++){const w=(w0+i)%7;if(w!==0&&w!==6)c++}return c};
const nn=v=>{
if(v==null||v==='')return 0;
const x=typeof v==='number'?v:Number(String(v).trim().replace(',','.'));
if(!isFinite(x)||!Number.isInteger(x))throw new Error('angka harus bilangan bulat, bukan "'+String(v).slice(0,20)+'"');
return x;
};
const getD=(v,nama,boleh)=>{if(v==null||String(v).trim()===''){if(boleh)return today();throw new Error('isi '+nama)}return parseD(v)};
const dariIni=t=>{const n=Math.round((t-today())/DAY);return n===0?'hari ini':n>0?n+' hari lagi':(-n)+' hari lalu'};
XT.tanggal=async(a={})=>{
a=a||{};
let op=String(a.op||a.aksi||'').trim().toLowerCase();
if(!op){
if(a.lahir!=null)op='umur';
else if(a.dari!=null&&a.ke!=null)op='selisih';
else if(a.tanggal!=null&&['hari','minggu','bulan','tahun'].some(k=>a[k]!=null&&a[k]!==''))op='tambah';
else if(a.tanggal!=null)op='info';
else throw new Error('isi op: selisih (dari, ke) | tambah (tanggal, hari/minggu/bulan/tahun) | info (tanggal) | umur (lahir)');
}
if(/^(selisih|beda|antara)$/.test(op)){
const A=getD(a.dari!=null?a.dari:a.mulai,'dari'),B=getD(a.ke!=null?a.ke:a.sampai,'ke',true),s=sel(A,B),lo=Math.min(A,B),hi=Math.max(A,B);
const r={dari:tampil(A),ke:tampil(B),selisih_hari:Math.round((B-A)/DAY),rinci:rinci(s),minggu:Math.floor(s.days/7)+' minggu '+(s.days%7)+' hari',hari_kerja:kerja(lo,hi),
catatan:'hari_kerja = Senin-Jumat dari tanggal awal sampai akhir, kedua ujung ikut dihitung, tanpa libur nasional. selisih_hari negatif berarti "ke" lebih awal dari "dari".'};
return r;
}
if(/^(tambah|plus|kurang|minus|geser)$/.test(op)){
const T=getD(a.tanggal!=null?a.tanggal:a.dari,'tanggal',true),sg=/^(kurang|minus)$/.test(op)?-1:1;
const th=nn(a.tahun)*sg,bl=nn(a.bulan)*sg,mg=nn(a.minggu)*sg,hr=nn(a.hari)*sg;
if(!th&&!bl&&!mg&&!hr&&a.tahun==null&&a.bulan==null&&a.minggu==null&&a.hari==null)throw new Error('isi salah satu: hari, minggu, bulan, tahun (boleh negatif)');
if(Math.abs(th)>9999||Math.abs(bl)>1e5||Math.abs(mg)>1e6||Math.abs(hr)>4e6)throw new Error('angka terlalu besar');
let r=addM(T,th*12+bl);
if(r==null)throw new Error('hasil di luar jangkauan tahun 1-9999');
r+=(mg*7+hr)*DAY;
const y=new Date(r).getUTCFullYear();
if(!isFinite(r)||y<1||y>9999)throw new Error('hasil di luar jangkauan tahun 1-9999');
return {awal:tampil(T),hasil:iso(r),tampil:tampil(r),catatan:'Bulan/tahun dihitung dulu (tanggal 31 + 1 bulan jatuh ke akhir bulan berikutnya jika tidak ada tanggal 31), lalu minggu dan hari.'};
}
if(/^(hari|info|cek)$/.test(op)){
const T=getD(a.tanggal,'tanggal'),p=parts(T),jan1=mk(p.y,1,1),n=Math.round((T-jan1)/DAY)+1,w=isoWeek(T);
return {tanggal:iso(T),tampil:tampil(T),nama_hari:HARI[p.w],hari_ke_dalam_tahun:n,sisa_hari_tahun:(leap(p.y)?366:365)-n,minggu_iso:w.minggu+' (tahun '+w.tahun+')',tahun_kabisat:leap(p.y),dari_hari_ini:dariIni(T)};
}
if(op==='umur'){
const A=getD(a.lahir,'lahir'),B=getD(a.per!=null?a.per:a.sampai,'per',true);
if(B<A)throw new Error('tanggal lahir lebih baru dari tanggal acuan');
const s=sel(A,B),next=addM(A,12*(s.y+1)),ultah=s.y>0&&s.m===0&&s.d===0;
return {lahir:tampil(A),per:tampil(B),umur:rinci(s),total_hari_hidup:s.days,ulang_tahun_berikutnya:next==null?null:tampil(next),hari_lagi:next==null?null:Math.round((next-B)/DAY),ulang_tahun_hari_ini:ultah,
catatan:'Lahir 29 Februari dianggap bertambah umur pada 28 Februari di tahun biasa.'};
}
throw new Error('op "'+op.slice(0,20)+'" tidak dikenal. Pakai: selisih, tambah, kurang, info, umur');
};
const MK2='[Satuan & tanggal di alat]';
const H2='\n\n'+MK2+' Untuk konversi satuan dan hitungan tanggal JANGAN menghitung sendiri, pakai alat. Satuan: <tool>{"name":"satuan","args":{"nilai":5,"dari":"km","ke":"mil"}}</tool> (panjang, massa, volume, suhu, luas, kecepatan, waktu, data, tekanan, energi, daya; "ke" boleh beberapa, dipisah koma). Tanggal: <tool>{"name":"tanggal","args":{"op":"selisih","dari":"2026-11-22","ke":"2026-12-25"}}</tool>. Op lain: tambah (tanggal, hari/minggu/bulan/tahun, boleh negatif), info (tanggal, hari apa dan minggu ke berapa), umur (lahir). Format tanggal 2026-12-25, 25-12-2026, atau 25 Desember 2026; "hari ini" dan "besok" boleh.';
const prev2=window.galeriSysFor;
window.galeriSysFor=function(b){
let s='';
try{s=typeof prev2==='function'?(prev2.apply(this,arguments)||''):''}catch(e){s=''}
try{
if(b&&!b.image_gen&&typeof b.system==='string'&&b.system.includes('[Info perangkat pengguna]')&&!String(s).includes(MK2))s=String(s)+H2;
}catch(e){}
return s;
};
}catch(e){try{console.warn('Satuan/Tanggal tidak aktif:',e)}catch(_){}}
})();