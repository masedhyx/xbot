(function(){try{
if(window.__xLapPill)return;window.__xLapPill=1;
var BASE='http://127.0.0.1:8787',ACT=null,depth=0,tms=[],MINSHOW=2200;
var clip=function(s,n){s=String(s==null?'':s).replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n-1)+'…':s};
var base=function(p){p=String(p||'').split(/[\\\/]/).filter(Boolean);return p.length?p[p.length-1]:''};
var ext=function(n){var m=/\.([a-z0-9]+)$/i.exec(String(n||''));return m?m[1].toLowerCase():''};
function docKind(n){var e=ext(n);
if(/^(docx?|dotx?|rtf|odt)$/.test(e))return{i:'word',w:'dokumen Word'};
if(/^(xlsx?|xlsm|csv|ods)$/.test(e))return{i:'excel',w:'lembar Excel'};
if(/^(pptx?|ppsx|odp)$/.test(e))return{i:'ppt',w:'presentasi PowerPoint'};
if(e==='pdf')return{i:'file',w:'dokumen PDF'};
if(/^(html?|url)$/.test(e))return{i:'browser',w:'halaman web'};
if(/^(jpe?g|png|gif|webp|bmp)$/.test(e))return{i:'image',w:'gambar'};
return{i:'file',w:'dokumen'}}
function appInfo(name,url,file){
var n=String(name||'').toLowerCase().replace(/\.exe$/,''),t,i='app';
if(/word|winword/.test(n)){t='Microsoft Word';i='word'}
else if(/excel/.test(n)){t='Microsoft Excel';i='excel'}
else if(/power ?point|powerpnt|^ppt/.test(n)){t='Microsoft PowerPoint';i='ppt'}
else if(/chrome|edge|firefox|brave|opera|safari|browser|iexplore/.test(n)){t='browser laptop';i='browser'}
else if(/notepad|catatan/.test(n)){t='Notepad';i='note'}
else if(/calc|kalkulator/.test(n)){t='Kalkulator';i='code'}
else if(/cmd|powershell|pwsh|terminal|^wt$|command/.test(n)){t='terminal';i='term'}
else if(/explorer/.test(n)){t='File Explorer';i='folder'}
else if(/paint/.test(n)){t='Paint';i='image'}
else t=clip(name,24)||'aplikasi';
var s='membuka '+t;
if(url){var h='';try{h=new URL(/^https?:/i.test(url)?url:'https://'+url).hostname.replace(/^www\./,'')}catch(e){h=clip(url,24)}s+=' · '+h;if(i==='app')i='browser'}
else if(file)s+=' · '+clip(base(file),26);
return{t:s,i:i}}
function keyDesc(k){var s=String(k||'').trim(),u=s.toUpperCase();
var M={'^S':['menyimpan dokumen (Ctrl+S)','file'],'^C':['menyalin (Ctrl+C)','copy'],'^V':['menempel (Ctrl+V)','copy'],'^X':['memotong (Ctrl+X)','copy'],'^A':['memilih semua (Ctrl+A)','copy'],'^Z':['membatalkan (Ctrl+Z)','write'],'^P':['mencetak dokumen (Ctrl+P)','file'],'^O':['membuka dokumen (Ctrl+O)','file'],'^N':['membuat dokumen baru (Ctrl+N)','file'],'%{F4}':['menutup jendela','app'],'{ENTER}':['menekan Enter','keyboard'],'{TAB}':['menekan Tab','keyboard']};
var h=M[u];return h?{t:h[0],i:h[1],d:1300}:{t:'menekan tombol '+clip(s,12),i:'keyboard',d:1100}}
function stepsOf(text){var out=[];String(text||'').split('\n').forEach(function(l){l=l.trim();if(!l||l[0]==='#')return;
var m=/^(\S+)\s*(.*)$/.exec(l),c=m[1].toLowerCase(),r=m[2]||'',x=null,d=1400;
if(c==='app'){var mm=/^("[^"]+"|\S+)\s*(.*)$/.exec(r)||[],nm=(mm[1]||'').replace(/"/g,''),arg=mm[2]||'',isU=/^(https?:|www\.)/i.test(arg);x=appInfo(nm,isU?arg:'',isU?'':arg);d=2200}
else if(c==='buka'){var kk=docKind(r);x={t:'membuka '+kk.w+' · '+clip(base(r),24),i:kk.i};d=2200}
else if(c==='tunggu'){var sec=Math.min(parseFloat(r)||1,15);x={t:'menunggu '+sec+' detik',i:'wait'};d=sec*1000}
else if(c==='ketik'){x={t:'mengetik · "'+clip(r,22)+'"',i:'keyboard'};d=Math.min(500+r.length*70,5000)}
else if(c==='tombol'){x=keyDesc(r);d=x.d}
else if(/^(klik|klikkanan|dobelklik|pindah)$/.test(c)){x={t:c==='pindah'?'menggerakkan mouse':c==='klikkanan'?'klik kanan di layar laptop':c==='dobelklik'?'klik ganda di layar laptop':'mengklik layar laptop',i:'mouse'}}
else if(c==='gulir'){x={t:'menggulir halaman',i:'mouse'}}
else if(/^(layar|lihatlayar|screenshot|tangkap|tangkaplayar|ss)$/.test(c)){x={t:'melihat layar laptop',i:'screen'};d=1800}
else if(c==='bacalayar'){x={t:'membaca isi layar laptop',i:'screen'};d=2000}
else if(c==='ocr'){x={t:'membaca teks di layar laptop',i:'screen'};d=3000}
else if(c==='klikelemen'){x={t:'mengklik · '+clip(r.replace(/"/g,''),22),i:'mouse'}}
else if(c==='drag'){x={t:'menyeret di layar laptop',i:'mouse'}}
else if(/^(fokus|maksimal|minimal|pulihkan)$/.test(c)){x={t:(c==='fokus'?'berpindah ke ':c==='maksimal'?'memaksimalkan ':c==='minimal'?'meminimalkan ':'memulihkan ')+'jendela · '+clip(r.replace(/"/g,''),20),i:'app'}}
else if(/^(tutup|tutuppaksa)$/.test(c)){x={t:'menutup jendela · '+clip(r.replace(/"/g,''),20),i:'app'}}
else if(c==='salin'||c==='tempel'){x={t:c==='salin'?'menyalin teks':'menempel teks',i:'copy'}}
else if(c==='tunggusampai'){x={t:'menunggu sampai · '+clip(r.replace(/\s+batas\s+\d+\s*$/,''),22),i:'wait'};d=2000}
else if(/^(ulang|selama|jika|lain|akhir|coba|abaikan|keluar|selesai|berhenti|set|tambah|catat)$/.test(c)){x={t:'menjalankan skrip',i:'term'};d=300}
else x={t:'menjalankan perintah · '+clip(l,20),i:'term'};
out.push({t:x.t,i:x.i,d:d})});return out.slice(0,60)}
var qp=function(path){try{return new URLSearchParams(String(path).split('?')[1]||'')}catch(e){return new URLSearchParams('')}};
function descPath(path,opt){
path=String(path||'');var p=path.split('?')[0],q=qp(path);
switch(p){
case '/ping':return null;
case '/screen':case '/screenshot':case '/shot':case '/capture':case '/snap':case '/layar':return{t:'melihat layar laptop',i:'screen'};
case '/roots':return{t:'memeriksa folder dan aplikasi laptop',i:'folder'};
case '/list':return{t:'melihat daftar berkas laptop',i:'folder'};
case '/ls':return{t:'membuka folder · '+clip(base(q.get('path'))||q.get('root'),24),i:'folder'};
case '/read':{var rn=String(q.get('name')||'');
if(rn==='@layar')return{t:'melihat layar laptop',i:'screen'};
if(rn==='@jendela')return{t:'melihat daftar jendela laptop',i:'folder'};
if(rn==='@tutup')return{t:'menutup jendela laptop',i:'app'};
if(rn==='@fokus')return{t:'berpindah jendela laptop',i:'app'};
return{t:'membaca dokumen · '+clip(rn,26),i:'read'}}
case '/screensize':return{t:'melihat layar laptop',i:'screen'};
case '/uia':return{t:'membaca isi layar laptop',i:'screen'};
case '/ocr':return{t:'membaca teks di layar laptop',i:'screen'};
case '/stop':case '/job/stop':return{t:'menghentikan semua tugas laptop',i:'warn'};
case '/job/status':case '/job/list':case '/job/log':case '/job/pause':case '/job/resume':return null;
case '/job/start':return{t:'memulai tugas panjang di laptop',i:'term'};
case '/get':return{t:'membaca dokumen · '+clip(base(q.get('path')),26),i:'read'};
case '/write':return{t:(q.get('append')?'menambah isi':'menulis')+' berkas · '+clip(q.get('name'),26),i:'write'};
case '/open':{var k=docKind(q.get('path'));return{t:'membuka '+k.w+' · '+clip(base(q.get('path')),24),i:k.i}}
case '/app':return appInfo(q.get('name'),q.get('url'),q.get('path'));
case '/type':return{t:'mengetik di laptop · "'+clip(opt&&opt.body,22)+'"',i:'keyboard'};
case '/savedoc':return{t:'membuat dokumen Word · '+clip(q.get('name'),24),i:'word'};
case '/savebin':case '/@fetchsave':return{t:'menyimpan gambar · '+clip(q.get('name'),24),i:'image'};
case '/macro':{var st=stepsOf(opt&&opt.body);return st.length?{steps:st}:{t:'menjalankan skrip di laptop',i:'term'}}
}
return{t:'mengerjakan tugas di laptop',i:'app'}}
function descAct(a){a=a||{};var ak=String(a.aksi||'daftar').toLowerCase(),nm=a.nama==null?'':String(a.nama);
switch(ak){
case 'layar':case 'lihat_layar':case 'screenshot':case 'tangkap_layar':case 'tangkapan_layar':case 'ss':return{t:'melihat layar laptop',i:'screen'};
case 'daftar':return{t:'melihat daftar berkas laptop',i:'folder'};
case 'baca':return{t:'membaca dokumen · '+clip(nm,26),i:'read'};
case 'tulis':return{t:(a.tambah?'menambah isi':'menulis')+' berkas · '+clip(nm,26),i:'write'};
case 'folder':return a.root?{t:'membuka folder · '+clip(base(a.path)||a.root,24),i:'folder'}:{t:'memeriksa folder dan aplikasi laptop',i:'folder'};
case 'ambil':return{t:'membaca dokumen · '+clip(base(a.path),26),i:'read'};
case 'buka':{var k=docKind(a.path);return{t:'membuka '+k.w+' · '+clip(base(a.path),24),i:k.i}}
case 'app':return appInfo(nm,a.url,a.path);
case 'ketik':return{t:'mengetik di laptop · "'+clip(a.teks,22)+'"',i:'keyboard'};
case 'dokumen':return{t:'membuat dokumen Word · '+clip(nm,24),i:'word'};
case 'simpan_gambar':return{t:'menyimpan gambar · '+clip(nm,24),i:'image'};
case 'skrip':return{t:'menjalankan skrip · '+clip(nm,24),i:'term'};
case 'skrip_simpan':return{t:'menyimpan skrip · '+clip(nm,24),i:'write'};
case 'skrip_daftar':return{t:'melihat daftar skrip',i:'folder'};
case 'skrip_jalan':{var st=stepsOf(a.isi);return st.length?{steps:st}:{t:'menjalankan skrip di laptop',i:'term'}}
}
return{t:'mengerjakan tugas di laptop',i:'app'}}
var poke=function(){try{window.__xstUpd&&window.__xstUpd()}catch(e){}};
var say=function(t){return /^gagal/.test(t)?t:'sedang '+t};
function cur(){var a=ACT;if(!a)return null;var now=Date.now();
if(a.until&&now>a.until){return null}
if(a.steps){var el=now-a.t0,acc=0,st=a.steps;for(var k=0;k<st.length;k++){acc+=st[k].d;if(el<acc)return{t:say(st[k].t),i:st[k].i}}var L=st[st.length-1];return{t:say(L.t),i:L.i}}
return{t:say(a.t),i:a.err?'warn':a.i}}
function mirror(){try{var x=cur(),all=document.querySelectorAll('#ms .stt span'),sp=all[all.length-1];if(!sp||!x)return;
if(ACT.sp!==sp){ACT.sp=sp;ACT.old=sp.textContent}
if(sp.textContent!==x.t){sp.textContent=x.t;ACT.shown=x.t}}catch(e){}}
function restore(a){try{if(a&&a.sp&&a.shown&&a.sp.textContent===a.shown)a.sp.textContent=a.old}catch(e){}}
function sched(){tms.forEach(clearTimeout);tms=[];var a=ACT;if(!a)return;var now=Date.now();
if(a.steps){var acc=0;a.steps.forEach(function(s){acc+=s.d;var w=a.t0+acc-now;if(w>0)tms.push(setTimeout(function(){mirror();poke()},w+30))})}
if(a.until)tms.push(setTimeout(function(){if(ACT===a&&Date.now()>=a.until){restore(a);ACT=null;depth=0}poke()},Math.max(0,a.until-now)+80))}
function begin(d){
if(!d)return function(){};
if(ACT&&depth>0&&!ACT.until){depth++;return function(){depth=Math.max(1,depth-1)}}
if(ACT)restore(ACT);
depth=1;var a={t0:Date.now(),t:d.t||'',i:d.i||'app',steps:d.steps||null,until:0,err:false};
if(a.steps){a.dur=a.steps.reduce(function(n,s){return n+s.d},0);a.t=a.steps[0].t}
ACT=a;mirror();sched();poke();var done=false;
return function(bad){if(done)return;done=true;if(ACT!==a)return;var now=Date.now();
if(bad){a.err=true;a.t='gagal: '+(a.steps&&a.steps[0]?a.steps[0].t:(a.t||'aksi laptop'));a.steps=null;if(a.t.length>60)a.t=a.t.slice(0,59)+'…'}
a.until=a.steps?Math.max(now+800,a.t0+a.dur+800):Math.max(now+(bad?2500:800),a.t0+MINSHOW);
mirror();sched();poke()}}
var prev=window.__xstExtra;
window.__xstExtra=function(){try{var x=cur();if(x){mirror();return x}}catch(e){}var pv=prev?prev():null;return pv||JOBX||null};
function track(fn,d){var fin=begin(d),r;try{r=fn()}catch(e){fin(true);throw e}
if(r&&typeof r.then==='function')r.then(function(){fin(false)},function(){fin(true)});else fin(false);return r}
function wrapXT(){var X=window.XT;if(!X||typeof X.laptop!=='function'||X.laptop.__lp)return;var o=X.laptop;
var w=function(a){var self=this,args=arguments;return track(function(){return o.apply(self,args)},descAct(a))};w.__lp=1;X.laptop=w}
function wrapB(){var B=window.edhyxBridge;if(!B||B.__lp)return;B.__lp=1;
if(typeof B.call==='function'){var oc=B.call;B.call=function(p,o){var a=arguments,self=this;var pr=track(function(){return oc.apply(self,a)},descPath(p,o));try{if(jobPath.test(String(p))&&pr&&pr.then)pr.then(function(){jobWatch()},function(){})}catch(e){}return pr}}
if(typeof B.macro==='function'){var om=B.macro;B.macro=function(t,n){var a=arguments,self=this,st=stepsOf(t);var pm=track(function(){return om.apply(self,a)},st.length?{steps:st}:{t:'menjalankan skrip di laptop',i:'term'});try{if(pm&&pm.then)pm.then(function(){jobWatch()},function(){})}catch(e){}return pm}}}
var F=window.fetch;
if(typeof F==='function'&&!F.__lp){var w2=function(input,init){var u='';try{u=typeof input==='string'?input:(input&&input.url)||''}catch(e){}
var fin=null;try{if(u.indexOf(BASE)===0){var d=descPath(u.slice(BASE.length),init);if(d)fin=begin(d)}}catch(e){}
var r;try{r=F.apply(this,arguments)}catch(e){if(fin)fin(true);throw e}
if(fin)r.then(function(x){fin(!!(x&&x.status>=400));try{if(x&&x.status<400&&jobPath.test(u.slice(BASE.length)))jobWatch()}catch(e){}},function(){fin(true)});return r};w2.__lp=1;window.fetch=w2}
var JOBX=null,jobTm=0,jobBusy=false;
function jobStopWatch(){clearInterval(jobTm);jobTm=0;jobBusy=false;JOBX=null;poke()}
function jobPoll(){var B=window.edhyxBridge;if(!B||typeof B.call!=='function'||jobBusy)return;jobBusy=true;
B.call('/job/status').then(function(r){jobBusy=false;var s=null;try{s=JSON.parse(r)}catch(e){}
var a=s&&s.aktif;
if(a&&(a.status==='jalan'||a.status==='jeda')){var d=stepsOf(a.baris||'')[0];
JOBX={t:clip((a.status==='jeda'?'dijeda · ':'')+(a.menunggu&&d?'':'')+(d?d.t:'menjalankan skrip')+' · '+(a.langkah+1)+'/'+a.total,60),i:a.status==='jeda'?'wait':(d?d.i:'term')};poke()}
else if(s&&s.antre>0){JOBX={t:'menunggu antrean tugas',i:'wait'};poke()}
else jobStopWatch()},function(){jobStopWatch()})}
function jobWatch(){if(!jobTm)jobTm=setInterval(jobPoll,3000);jobPoll()}
var jobPath=/^\/(macro|job\/(start|resume))(\?|$)/;
window.__xLapStop=function(){try{restore(ACT)}catch(e){}tms.forEach(clearTimeout);tms=[];ACT=null;depth=0;jobStopWatch();poke()};
wrapXT();wrapB();
}catch(e){try{console.warn('Aktivitas laptop di pil tidak aktif:',e)}catch(_){}}})();