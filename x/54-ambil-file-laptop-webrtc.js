(function(G){
const W=800,H=560;
const TAU=Math.PI*2;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
const lerp=(a,b,t)=>a+(b-a)*t;
function rg(c,x,y,r0,x2,y2,r1,stops){const g=c.createRadialGradient(x,y,r0,x2,y2,r1);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g}
function lg(c,x0,y0,x1,y1,stops){const g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g}
function ell(c,x,y,rx,ry,rot){c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,TAU)}
function groundShadow(c,x,y,rx,ry,a){c.save();c.translate(x,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba(10,40,10,'+a+')');g.addColorStop(.6,'rgba(10,40,10,'+a*.55+')');g.addColorStop(1,'rgba(10,40,10,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,TAU);c.fill();c.restore()}
function fur(c,path,box,col,n,len,ang,alpha,sd){c.save();c.clip(path);c.strokeStyle=col;c.lineWidth=1;c.globalAlpha=alpha;const s0=seed;seed=sd||11;
for(let i=0;i<n;i++){const x=box.x+rnd()*box.w,y=box.y+rnd()*box.h,a=ang+(rnd()-.5)*.9,l=len*(.5+rnd());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+rnd()*2,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
seed=s0;c.restore()}
const sky=c=>{c.fillStyle=lg(c,0,0,0,330,[[0,'#4aa8ff'],[.55,'#8fd0ff'],[1,'#d8f1ff']]);c.fillRect(0,0,W,H)};
const sun=c=>{const x=665,y=88;c.fillStyle=rg(c,x,y,10,x,y,150,[[0,'rgba(255,248,200,.95)'],[.25,'rgba(255,240,170,.45)'],[1,'rgba(255,240,170,0)']]);c.fillRect(x-160,y-160,320,320);
c.fillStyle=rg(c,x-6,y-6,4,x,y,34,[[0,'#fffbe0'],[.6,'#ffe66a'],[1,'#ffc928']]);ell(c,x,y,32,32);c.fill()};
function cloud(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);
const bl=[[0,0,34,24],[34,-12,40,30],[76,0,34,24],[40,8,60,22],[8,10,30,16]];
c.fillStyle='rgba(120,160,200,.25)';bl.forEach(b=>{ell(c,b[0]+4,b[1]+9,b[2],b[3]);c.fill()});
c.fillStyle=lg(c,0,-40,0,28,[[0,'#ffffff'],[1,'#e4f1fb']]);bl.forEach(b=>{ell(c,b[0],b[1],b[2],b[3]);c.fill()});c.restore()}
const clouds=c=>{cloud(c,120,86,1);cloud(c,430,56,.8);cloud(c,330,130,.55)};
function hill(c,pts,col1,col2,top,bot){c.beginPath();c.moveTo(0,bot);c.lineTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p0=pts[i-1],p1=pts[i],mx=(p0[0]+p1[0])/2;c.bezierCurveTo(mx,p0[1],mx,p1[1],p1[0],p1[1])}c.lineTo(W,bot);c.closePath();c.fillStyle=lg(c,0,top,0,bot,[[0,col1],[1,col2]]);c.fill()}
const hills=c=>{
hill(c,[[0,300],[160,268],[320,300],[480,262],[640,296],[800,270]],'#8cc3a8','#a5d3b4',250,340);
hill(c,[[0,335],[200,306],[400,336],[600,300],[800,330]],'#5fae52','#74be5d',290,380);
};
const grass=c=>{
c.fillStyle=lg(c,0,330,0,H,[[0,'#6fcb4a'],[.35,'#4fb43a'],[1,'#2f8f2a']]);
c.beginPath();c.moveTo(0,352);for(let x=0;x<=W;x+=40)c.lineTo(x,352+Math.sin(x*.02)*6);c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill();
c.save();c.globalAlpha=.16;for(let i=0;i<8;i++){c.fillStyle=i%2?'#fff':'#0b4a10';c.beginPath();c.moveTo(0,380+i*24);c.quadraticCurveTo(W/2,370+i*24+(i%2?8:-8),W,380+i*24);c.lineTo(W,392+i*24);c.quadraticCurveTo(W/2,386+i*24,0,392+i*24);c.fill()}c.restore();
const s0=seed;seed=99;
for(let i=0;i<520;i++){const x=rnd()*W,y=356+Math.pow(rnd(),.8)*(H-356),sc=.5+(y-350)/210*1.3,h=(8+rnd()*14)*sc,b=(rnd()-.5)*8*sc;
const l=40+rnd()*18+(y-350)/16;c.strokeStyle='hsl('+(98+rnd()*28)+',60%,'+l+'%)';c.lineWidth=1.1*sc;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+b*.4,y-h*.55,x+b,y-h);c.stroke()}
seed=s0};
const fg=c=>{const s0=seed;seed=5;
for(let i=0;i<150;i++){const x=rnd()*W,y=H-rnd()*34+4,h=22+rnd()*34,b=(rnd()-.5)*22;
c.strokeStyle='hsl('+(100+rnd()*24)+',62%,'+(26+rnd()*20)+'%)';c.lineWidth=2.2+rnd()*1.6;c.lineCap='round';c.beginPath();c.moveTo(x,y+10);c.quadraticCurveTo(x+b*.3,y-h*.6,x+b,y-h);c.stroke()}
[[70,520,'#ff6fa5'],[330,533,'#ffd84a'],[455,527,'#ffffff'],[760,526,'#ff8a3d'],[190,538,'#c98cff']].forEach(f=>{const[x,y,col]=f;
c.strokeStyle='#2d7d2a';c.lineWidth=2.4;c.beginPath();c.moveTo(x,y+26);c.quadraticCurveTo(x+2,y+12,x,y);c.stroke();
for(let k=0;k<5;k++){const a=k/5*TAU;c.fillStyle=col;ell(c,x+Math.cos(a)*6,y+Math.sin(a)*6,5,3.4,a);c.fill()}
c.fillStyle='#ffb300';ell(c,x,y,3.4,3.4);c.fill()});
seed=s0};
const PAL={
hb:{fur:'#262629',furL:'#4a4a52',furD:'#0c0c0f',white:'#fbfbfb',whiteD:'#cfd2d8',ear:'#f2a1b0',eye:'#8fe05a',eyeD:'#2d7a14',nose:'#f08aa0'},
or:{fur:'#f19a3e',furL:'#ffc476',furD:'#b85d12',white:'#fffaf2',whiteD:'#dccfbd',ear:'#f4a6a0',eye:'#ffcd3c',eyeD:'#a06a00',nose:'#e9788a',patch:'#1d1a1a',patchL:'#3d3838'}
};
function bodyPath(c,o){const{cx,gy,s}=o;c.beginPath();
c.moveTo(cx-46*s,gy-8*s);
c.bezierCurveTo(cx-84*s,gy-30*s,cx-82*s,gy-118*s,cx-40*s,gy-150*s);
c.bezierCurveTo(cx-18*s,gy-166*s,cx+18*s,gy-166*s,cx+40*s,gy-150*s);
c.bezierCurveTo(cx+82*s,gy-118*s,cx+84*s,gy-30*s,cx+46*s,gy-8*s);
c.bezierCurveTo(cx+24*s,gy+4*s,cx-24*s,gy+4*s,cx-46*s,gy-8*s);c.closePath()}
function headPath(c,o){const{cx,gy,s}=o,hx=cx,hy=gy-190*s;c.beginPath();
c.moveTo(hx-52*s,hy-4*s);
c.bezierCurveTo(hx-60*s,hy-44*s,hx-30*s,hy-62*s,hx,hy-62*s);
c.bezierCurveTo(hx+30*s,hy-62*s,hx+60*s,hy-44*s,hx+52*s,hy-4*s);
c.bezierCurveTo(hx+52*s,hy+30*s,hx+26*s,hy+50*s,hx,hy+50*s);
c.bezierCurveTo(hx-26*s,hy+50*s,hx-52*s,hy+30*s,hx-52*s,hy-4*s);c.closePath()}
function earPath(c,o,side){const{cx,gy,s}=o,hx=cx,hy=gy-190*s,d=side;c.beginPath();
c.moveTo(hx+d*18*s,hy-58*s);c.bezierCurveTo(hx+d*28*s,hy-84*s,hx+d*44*s,hy-104*s,hx+d*58*s,hy-112*s);
c.bezierCurveTo(hx+d*64*s,hy-90*s,hx+d*64*s,hy-58*s,hx+d*54*s,hy-30*s);c.closePath()}
function earIn(c,o,side){const{cx,gy,s}=o,hx=cx,hy=gy-190*s,d=side;c.beginPath();
c.moveTo(hx+d*26*s,hy-58*s);c.bezierCurveTo(hx+d*34*s,hy-76*s,hx+d*44*s,hy-90*s,hx+d*53*s,hy-98*s);
c.bezierCurveTo(hx+d*57*s,hy-82*s,hx+d*56*s,hy-62*s,hx+d*50*s,hy-44*s);c.closePath()}
function tailPath(c,o,w){const{cx,gy,s}=o,d=o.tailDir||1;c.beginPath();
const x0=cx+d*58*s,y0=gy-20*s;
c.moveTo(x0,y0+6*s);
c.bezierCurveTo(x0+d*70*s,y0+22*s,x0+d*112*s,y0-20*s,x0+d*96*s,y0-84*s);
c.bezierCurveTo(x0+d*90*s,y0-104*s,x0+d*70*s,y0-100*s,x0+d*74*s,y0-84*s);
c.bezierCurveTo(x0+d*84*s,y0-40*s,x0+d*70*s,y0-8*s,x0,y0-12*s);c.closePath()}
function pawPath(c,o,side){const{cx,gy,s}=o,x=cx+side*26*s,y=gy-4*s;c.beginPath();
c.moveTo(x-16*s,y-70*s);c.bezierCurveTo(x-24*s,y-30*s,x-26*s,y-4*s,x-18*s,y+2*s);
c.bezierCurveTo(x-6*s,y+10*s,x+10*s,y+10*s,x+18*s,y+2*s);c.bezierCurveTo(x+26*s,y-4*s,x+22*s,y-30*s,x+16*s,y-70*s);c.closePath()}
function haunchPath(c,o,side){const{cx,gy,s}=o,x=cx+side*54*s,y=gy-24*s;c.beginPath();ell(c,x,y,34*s,28*s,side*.2)}
const PART={
shadow:(c,o)=>{groundShadow(c,o.cx+10*o.s,o.gy+4*o.s,110*o.s,22*o.s,.55);groundShadow(c,o.cx,o.gy,70*o.s,12*o.s,.55)},
tail:(c,o)=>{const P=PAL[o.k];tailPath(c,o);const d=o.tailDir||1;
c.fillStyle=lg(c,o.cx+d*60*o.s,o.gy-120*o.s,o.cx+d*180*o.s,o.gy,[[0,P.furL],[.5,P.fur],[1,P.furD]]);c.fill();
c.save();tailPath(c,o);c.clip();
if(o.k==='hb'){c.fillStyle=lg(c,0,o.gy-130*o.s,0,o.gy-92*o.s,[[0,'#fff'],[1,'#e1e4ea']]);c.fillRect(o.cx-300,o.gy-150*o.s,900,60*o.s)}
else{for(let i=0;i<4;i++){c.fillStyle=i%2?P.furD:P.patch;c.globalAlpha=.9;const t=i*.2;c.beginPath();c.ellipse(o.cx+d*(110+t*20)*o.s,o.gy-(26+i*22)*o.s,20*o.s,7*o.s,d*.9,0,TAU);c.fill()}c.globalAlpha=1;c.fillStyle=P.white;c.fillRect(o.cx-300,o.gy-150*o.s,900,32*o.s)}
c.globalCompositeOperation='multiply';c.fillStyle=lg(c,o.cx+d*60*o.s,0,o.cx+d*190*o.s,0,[[0,'rgba(0,0,0,.0)'],[.5,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.35)']]);c.fillRect(0,0,W,H);c.restore();
},
body:(c,o)=>{const P=PAL[o.k],{cx,gy,s}=o;
bodyPath(c,o);c.fillStyle=rg(c,cx-28*s,gy-110*s,10*s,cx,gy-80*s,120*s,[[0,P.furL],[.45,P.fur],[1,P.furD]]);c.fill();
c.save();bodyPath(c,o);c.clip();
c.fillStyle=lg(c,0,gy-40*s,0,gy+6*s,[[0,'rgba(60,140,50,0)'],[1,'rgba(60,160,50,.28)']]);c.fillRect(cx-120*s,gy-60*s,240*s,80*s);
const chest=()=>{c.beginPath();c.moveTo(cx,gy-148*s);c.bezierCurveTo(cx-40*s,gy-130*s,cx-46*s,gy-60*s,cx-30*s,gy-6*s);c.lineTo(cx+30*s,gy-6*s);c.bezierCurveTo(cx+46*s,gy-60*s,cx+40*s,gy-130*s,cx,gy-148*s);c.closePath()};
chest();c.fillStyle=rg(c,cx-10*s,gy-100*s,6*s,cx,gy-70*s,80*s,[[0,'#ffffff'],[.7,P.white],[1,P.whiteD]]);c.fill();
if(o.k==='or'){
c.fillStyle=rg(c,cx-62*s,gy-96*s,4*s,cx-62*s,gy-96*s,40*s,[[0,P.patchL],[1,P.patch]]);ell(c,cx-62*s,gy-96*s,30*s,44*s,.25);c.fill();
c.fillStyle=rg(c,cx+60*s,gy-58*s,4*s,cx+60*s,gy-58*s,34*s,[[0,P.patchL],[1,P.patch]]);ell(c,cx+60*s,gy-58*s,24*s,34*s,-.3);c.fill();}
c.restore();
c.save();bodyPath(c,o);c.clip();c.lineCap='round';const s0=seed;seed=(o.cx|0)+3;
for(let i=0;i<420;i++){const x=cx-84*s+rnd()*168*s,y=gy-166*s+rnd()*170*s,a=1.45+(x<cx?.35:-.35)*(rnd()),l=(5+rnd()*8)*s,lit=rnd()>.55;
c.strokeStyle=lit?(o.k==='hb'?'rgba(255,255,255,.07)':'rgba(255,230,170,.22)'):'rgba(0,0,0,.14)';c.lineWidth=1.1;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
seed=s0;
c.globalCompositeOperation='multiply';c.fillStyle=lg(c,cx-70*s,0,cx+90*s,0,[[0,'rgba(255,255,255,1)'],[.55,'rgba(255,255,255,1)'],[1,'rgba(120,110,140,1)']]);c.fillRect(0,0,W,H);c.restore();
if(o.k==='hb'){c.save();bodyPath(c,o);c.clip();c.fillStyle=rg(c,cx-34*s,gy-132*s,2*s,cx-34*s,gy-132*s,46*s,[[0,'rgba(255,255,255,.30)'],[1,'rgba(255,255,255,0)']]);c.fillRect(cx-100*s,gy-180*s,200*s,120*s);c.restore()}
c.save();bodyPath(c,o);c.clip();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;bodyPath(c,o);c.stroke();c.restore()},
haunch:(c,o)=>{const P=PAL[o.k],{cx,gy,s}=o;
[-1,1].forEach(sd=>{const x=cx+sd*58*s,y=gy-26*s;
ell(c,x,y,36*s,30*s,sd*.25);c.fillStyle=rg(c,x-10*s,y-14*s,4*s,x,y,44*s,[[0,P.furL],[.5,P.fur],[1,P.furD]]);c.fill();
c.save();ell(c,x,y,36*s,30*s,sd*.25);c.clip();
if(o.k==='or'&&sd>0){c.fillStyle=P.patch;ell(c,x+10*s,y-8*s,22*s,18*s,0);c.fill()}
c.globalCompositeOperation='multiply';c.fillStyle=lg(c,x-36*s,0,x+36*s,0,[[0,'#fff'],[.5,'#fff'],[1,'#a8a0b6']]);c.fillRect(x-60*s,y-50*s,120*s,100*s);c.restore()})},
paws:(c,o)=>{const P=PAL[o.k],{cx,gy,s}=o;
[-1,1].forEach(sd=>{pawPath(c,o,sd);
const x=cx+sd*26*s;c.fillStyle=lg(c,x-24*s,0,x+24*s,0,[[0,'#ffffff'],[.6,P.white],[1,P.whiteD]]);c.fill();
c.save();pawPath(c,o,sd);c.clip();
c.fillStyle=lg(c,0,gy-80*s,0,gy-40*s,[[0,'rgba(0,0,0,.28)'],[1,'rgba(0,0,0,0)']]);c.fillRect(x-40*s,gy-90*s,80*s,60*s);c.restore();
c.strokeStyle='rgba(90,80,100,.55)';c.lineWidth=1.4*s+.4;c.lineCap='round';
[-7,0,7].forEach(dx=>{c.beginPath();c.moveTo(x+dx*s,gy+1*s);c.lineTo(x+dx*s,gy-8*s);c.stroke()})})},
head:(c,o)=>{const P=PAL[o.k],{cx,gy,s}=o,hx=cx,hy=gy-190*s;
[-1,1].forEach(sd=>{earPath(c,o,sd);c.fillStyle=lg(c,hx+sd*20*s,hy-110*s,hx+sd*60*s,hy-30*s,[[0,P.furL],[.55,P.fur],[1,P.furD]]);c.fill();
earIn(c,o,sd);c.fillStyle=rg(c,hx+sd*46*s,hy-80*s,2*s,hx+sd*46*s,hy-72*s,30*s,[[0,'#ffc9d3'],[.6,P.ear],[1,'#c76a82']]);c.fill();
c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=1.2;earPath(c,o,sd);c.stroke();
if(o.k==='or'&&sd<0){c.save();earPath(c,o,sd);c.clip();c.fillStyle=P.patch;c.globalAlpha=.9;c.fillRect(hx-80*s,hy-120*s,60*s,100*s);c.restore();earIn(c,o,sd);c.fillStyle=rg(c,hx+sd*46*s,hy-80*s,2*s,hx+sd*46*s,hy-72*s,30*s,[[0,'#ffc9d3'],[.6,P.ear],[1,'#c76a82']]);c.globalAlpha=.55;c.fill();c.globalAlpha=1}});
headPath(c,o);c.fillStyle=rg(c,hx-20*s,hy-30*s,6*s,hx,hy,76*s,[[0,P.furL],[.45,P.fur],[1,P.furD]]);c.fill();
c.save();headPath(c,o);c.clip();
if(o.k==='hb'){
c.beginPath();c.moveTo(hx,hy-30*s);c.bezierCurveTo(hx-22*s,hy-4*s,hx-44*s,hy+4*s,hx-48*s,hy+30*s);c.lineTo(hx-48*s,hy+60*s);c.lineTo(hx+48*s,hy+60*s);c.lineTo(hx+48*s,hy+30*s);c.bezierCurveTo(hx+44*s,hy+4*s,hx+22*s,hy-4*s,hx,hy-30*s);c.closePath();
c.fillStyle=rg(c,hx-8*s,hy+10*s,4*s,hx,hy+22*s,60*s,[[0,'#ffffff'],[.7,P.white],[1,P.whiteD]]);c.fill()}
else{
c.fillStyle=rg(c,hx-34*s,hy-34*s,4*s,hx-34*s,hy-34*s,42*s,[[0,P.patchL],[1,P.patch]]);c.beginPath();c.ellipse(hx-34*s,hy-30*s,34*s,38*s,-.4,0,TAU);c.fill();
c.beginPath();c.moveTo(hx+4*s,hy-62*s);c.lineTo(hx+14*s,hy-24*s);c.lineTo(hx-4*s,hy-18*s);c.closePath();c.fillStyle='#fff';c.globalAlpha=.95;c.fill();c.globalAlpha=1;
c.beginPath();c.moveTo(hx,hy-8*s);c.bezierCurveTo(hx-26*s,hy+4*s,hx-48*s,hy+10*s,hx-50*s,hy+34*s);c.lineTo(hx-50*s,hy+60*s);c.lineTo(hx+50*s,hy+60*s);c.lineTo(hx+50*s,hy+34*s);c.bezierCurveTo(hx+48*s,hy+10*s,hx+26*s,hy+4*s,hx,hy-8*s);c.closePath();
c.fillStyle=rg(c,hx-8*s,hy+10*s,4*s,hx,hy+22*s,60*s,[[0,'#ffffff'],[.75,P.white],[1,P.whiteD]]);c.fill();
c.strokeStyle=P.furD;c.globalAlpha=.55;c.lineWidth=3*s;c.lineCap='round';[[-14,-54,-10,-40],[0,-58,0,-42],[14,-54,10,-40]].forEach(l=>{c.beginPath();c.moveTo(hx+l[0]*s,hy+l[1]*s);c.lineTo(hx+l[2]*s,hy+l[3]*s);c.stroke()});c.globalAlpha=1}
c.lineCap='round';const s0=seed;seed=(o.cx|0)+9;
for(let i=0;i<260;i++){const a0=rnd()*TAU,r=rnd()*52*s,x=hx+Math.cos(a0)*r,y=hy-6*s+Math.sin(a0)*r*.95,an=Math.atan2(y-hy,x-hx),l=(4+rnd()*6)*s,lit=rnd()>.5;
c.strokeStyle=lit?(o.k==='hb'?'rgba(255,255,255,.07)':'rgba(255,230,170,.22)'):'rgba(0,0,0,.14)';c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(an)*l,y+Math.sin(an)*l);c.stroke()}
seed=s0;
c.globalCompositeOperation='multiply';c.fillStyle=lg(c,hx-52*s,0,hx+56*s,0,[[0,'#fff'],[.55,'#fff'],[1,'#a49cb6']]);c.fillRect(hx-70*s,hy-80*s,140*s,140*s);
c.globalCompositeOperation='source-over';
c.fillStyle=lg(c,0,hy+34*s,0,hy+52*s,[[0,'rgba(0,0,0,0)'],[1,'rgba(40,30,50,.32)']]);c.fillRect(hx-70*s,hy+30*s,140*s,30*s);
c.restore();
if(o.k==='hb'){c.save();headPath(c,o);c.clip();c.fillStyle=rg(c,hx-26*s,hy-44*s,2*s,hx-26*s,hy-44*s,34*s,[[0,'rgba(255,255,255,.34)'],[1,'rgba(255,255,255,0)']]);c.fillRect(hx-70*s,hy-80*s,140*s,70*s);c.restore()}
c.save();headPath(c,o);c.clip();c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=2;headPath(c,o);c.stroke();c.restore()},
face:(c,o)=>{const P=PAL[o.k],{cx,gy,s}=o,hx=cx,hy=gy-190*s;
[-1,1].forEach(sd=>{const ex=hx+sd*22*s,ey=hy-6*s;
c.fillStyle='rgba(0,0,0,.22)';ell(c,ex,ey+1.5*s,15*s,12*s,sd*.12);c.fill();
c.fillStyle=rg(c,ex-3*s,ey-4*s,1*s,ex,ey,14*s,[[0,P.eye],[.65,P.eye],[1,P.eyeD]]);ell(c,ex,ey,12.5*s,11*s,sd*.12);c.fill();
c.save();ell(c,ex,ey,12.5*s,11*s,sd*.12);c.clip();
c.fillStyle=lg(c,0,ey-12*s,0,ey+2*s,[[0,'rgba(0,0,0,.45)'],[1,'rgba(0,0,0,0)']]);c.fillRect(ex-20*s,ey-14*s,40*s,20*s);c.restore();
c.fillStyle='#0a0a0c';ell(c,ex,ey,3.6*s,9*s,0);c.fill();
c.fillStyle='rgba(255,255,255,.95)';ell(c,ex-4*s,ey-4*s,3.2*s,3.2*s);c.fill();ell(c,ex+3.5*s,ey+4*s,1.6*s,1.6*s);c.fillStyle='rgba(255,255,255,.7)';c.fill();
c.strokeStyle='rgba(10,10,12,.9)';c.lineWidth=2.4*s;c.lineCap='round';c.beginPath();c.ellipse(ex,ey,12.8*s,11.4*s,sd*.12,Math.PI*1.05,Math.PI*1.98);c.stroke()});
const ny=hy+14*s;c.beginPath();c.moveTo(hx-7*s,ny-3*s);c.quadraticCurveTo(hx,ny-6*s,hx+7*s,ny-3*s);c.quadraticCurveTo(hx+5*s,ny+5*s,hx,ny+7*s);c.quadraticCurveTo(hx-5*s,ny+5*s,hx-7*s,ny-3*s);c.closePath();
c.fillStyle=rg(c,hx-2*s,ny-3*s,1*s,hx,ny,10*s,[[0,'#ffc2cf'],[.6,P.nose],[1,'#b94d68']]);c.fill();c.fillStyle='rgba(255,255,255,.6)';ell(c,hx-2*s,ny-3*s,2.2*s,1.2*s);c.fill();
c.strokeStyle='#4a3340';c.lineWidth=1.8*s;c.lineCap='round';c.beginPath();c.moveTo(hx,ny+7*s);c.lineTo(hx,ny+12*s);c.stroke();
c.beginPath();c.moveTo(hx,ny+12*s);c.quadraticCurveTo(hx-8*s,ny+20*s,hx-17*s,ny+13*s);c.stroke();c.beginPath();c.moveTo(hx,ny+12*s);c.quadraticCurveTo(hx+8*s,ny+20*s,hx+17*s,ny+13*s);c.stroke();
c.fillStyle='rgba(60,50,70,.45)';[[-20,18],[-26,23],[-14,24],[20,18],[26,23],[14,24]].forEach(p=>{ell(c,hx+p[0]*s,hy+p[1]*s,1.3*s,1.3*s);c.fill()});
c.strokeStyle='rgba(255,255,255,.92)';c.lineWidth=1.3*s+.2;c.lineCap='round';
[[-1,0,-2],[-1,7,6],[-1,14,16],[1,0,-2],[1,7,6],[1,14,16]].forEach(w=>{const sd=w[0],y0=hy+(14+w[1]*.5)*s;c.beginPath();c.moveTo(hx+sd*22*s,y0+6*s);c.quadraticCurveTo(hx+sd*56*s,y0+(w[2]-6)*s,hx+sd*86*s,y0+(w[2]+4)*s);c.stroke()});
c.strokeStyle='rgba(30,30,40,.35)';c.lineWidth=.8;[[-1,0,-2],[1,0,-2]].forEach(w=>{const sd=w[0],y0=hy+14*s;c.beginPath();c.moveTo(hx+sd*22*s,y0+7*s);c.quadraticCurveTo(hx+sd*56*s,y0+(w[2]-5)*s,hx+sd*86*s,y0+(w[2]+5)*s);c.stroke()});
c.fillStyle='rgba(255,150,170,.18)';ell(c,hx-34*s,hy+20*s,10*s,6*s);c.fill();ell(c,hx+34*s,hy+20*s,10*s,6*s);c.fill()},
collar:(c,o)=>{const{cx,gy,s}=o,hx=cx,hy=gy-190*s;
c.beginPath();c.moveTo(hx-38*s,hy+40*s);c.bezierCurveTo(hx-20*s,hy+58*s,hx+20*s,hy+58*s,hx+38*s,hy+40*s);c.lineTo(hx+36*s,hy+50*s);c.bezierCurveTo(hx+20*s,hy+68*s,hx-20*s,hy+68*s,hx-36*s,hy+50*s);c.closePath();
c.fillStyle=lg(c,0,hy+40*s,0,hy+66*s,[[0,o.k==='hb'?'#ff4d6d':'#2f9bff'],[1,o.k==='hb'?'#b0123a':'#0a4fb0']]);c.fill();
c.fillStyle=rg(c,hx-2*s,hy+64*s,1*s,hx,hy+66*s,9*s,[[0,'#fff3b0'],[.5,'#ffcf33'],[1,'#b57a00']]);ell(c,hx,hy+65*s,7*s,7*s);c.fill()}
};
const ORDER=['shadow','tail','body','haunch','paws','head','face','collar'];
function drawCat(c,o,upto){ORDER.forEach((k,i)=>{if(upto==null||i<=upto)PART[k](c,o)})}
const CATS=[
{k:'hb',cx:250,gy:480,s:1.12,tailDir:1},
{k:'or',cx:570,gy:490,s:1.04,tailDir:-1}
];
function Rec(){const P=[];let cur=null;return{P,
beginPath(){cur=null},moveTo(x,y){cur=[[x,y]];P.push(cur)},lineTo(x,y){cur.push([x,y])},
bezierCurveTo(a,b,c,d,x,y){const p=cur[cur.length-1];for(let i=1;i<=16;i++){const t=i/16,u=1-t;cur.push([u*u*u*p[0]+3*u*u*t*a+3*u*t*t*c+t*t*t*x,u*u*u*p[1]+3*u*u*t*b+3*u*t*t*d+t*t*t*y])}},
quadraticCurveTo(a,b,x,y){const p=cur[cur.length-1];for(let i=1;i<=10;i++){const t=i/10,u=1-t;cur.push([u*u*p[0]+2*u*t*a+t*t*x,u*u*p[1]+2*u*t*b+t*t*y])}},
closePath(){cur.push(cur[0].slice())}}}
const rec=fn=>{const r=Rec();fn(r);return r.P};
const eli=(x,y,rx,ry,rot,n)=>{n=n||40;rot=rot||0;const o=[];for(let i=0;i<=n;i++){const a=i/n*TAU,px=Math.cos(a)*rx,py=Math.sin(a)*ry;o.push([x+px*Math.cos(rot)-py*Math.sin(rot),y+px*Math.sin(rot)+py*Math.cos(rot)])}return o};
const arcp=(x,y,rx,ry,a0,a1,n)=>{n=n||20;const o=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push([x+Math.cos(a)*rx,y+Math.sin(a)*ry])}return o};
function plan(){const out=[];
const sc=[];
const hl=pts=>{const r=Rec();r.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p0=pts[i-1],p1=pts[i],mx=(p0[0]+p1[0])/2;r.bezierCurveTo(mx,p0[1],mx,p1[1],p1[0],p1[1])}return r.P[0]};
sc.push({p:hl([[0,300],[160,268],[320,300],[480,262],[640,296],[800,270]]),a:.6,w:1.6});
sc.push({p:hl([[0,335],[200,306],[400,336],[600,300],[800,330]]),a:.6,w:1.6});
sc.push({p:eli(665,88,32,32,0,30),a:.7,w:1.6});
for(let i=0;i<10;i++){const a=i/10*TAU+.2;sc.push({p:[[665+Math.cos(a)*42,88+Math.sin(a)*42],[665+Math.cos(a)*60,88+Math.sin(a)*60]],a:.55,w:1.5})}
[[120,86,1],[430,56,.8],[330,130,.55]].forEach(c=>{const[x,y,s]=c;sc.push({p:[[x-34*s,y+14*s]].concat(arcp(x+40*s,y-4*s,50*s,30*s,Math.PI*.95,Math.PI*2.05,14)).concat(arcp(x+74*s,y+4*s,38*s,26*s,Math.PI*1.4,Math.PI*2.6,12)).concat([[x+100*s,y+24*s],[x-20*s,y+28*s]]),a:.6,w:1.6})});
{const p=[];for(let x=0;x<=800;x+=20)p.push([x,352+Math.sin(x*.02)*6]);sc.push({p,a:.55,w:1.6})}
[[60,420],[170,470],[330,400],[470,440],[640,410],[740,470],[110,520],[390,520],[700,520]].forEach(t=>{const[x,y]=t;[[-6,-16],[0,-22],[7,-15]].forEach(d=>sc.push({p:[[x,y],[x+d[0]*.5,y+d[1]*.6],[x+d[0],y+d[1]]],a:.5,w:1.5}))});
out.push({key:'scene',label:'pemandangan',strokes:sc});
CATS.forEach((o,ci)=>{const{cx,gy,s}=o,hx=cx,hy=gy-190*s,L=[];
L.push({p:eli(cx,gy+2*s,100*s,15*s,0,34),a:.4,w:1.2,g:1});
L.push({p:eli(cx,gy-86*s,84*s,82*s,0,44),a:.4,w:1.2,g:1});
{const v=[],h=[];for(let i=-10;i<=10;i++){const t=i/10;v.push([cx+10*s*(1-t*t),gy-86*s+82*s*t]);h.push([cx+84*s*t,gy-80*s+12*s*(1-t*t)])}L.push({p:v,a:.35,w:1.1,g:1},{p:h,a:.35,w:1.1,g:1})}
L.push({p:eli(hx,hy-6*s,56*s,55*s,0,36),a:.4,w:1.2,g:1});
{const v=[],h=[];for(let i=-10;i<=10;i++){const t=i/10;v.push([hx+8*s*(1-t*t),hy-6*s+55*s*t]);h.push([hx+56*s*t,hy+2*s+9*s*(1-t*t)])}L.push({p:v,a:.45,w:1.2,g:1},{p:h,a:.45,w:1.2,g:1})}
const add=(fn,w)=>rec(fn).forEach(p=>L.push({p,a:.85,w:w||1.8}));
add(c=>bodyPath(c,o));
[-1,1].forEach(sd=>L.push({p:eli(cx+sd*58*s,gy-26*s,36*s,30*s,sd*.25,26),a:.8,w:1.7}));
[-1,1].forEach(sd=>add(c=>pawPath(c,o,sd),1.7));
add(c=>tailPath(c,o));
add(c=>headPath(c,o));
[-1,1].forEach(sd=>add(c=>earPath(c,o,sd)));
out.push({key:'cat'+ci,label:ci?'kucing oranye':'kucing hitam putih',strokes:L})});
return out}
function bbox(k,o){const{cx,gy,s}=o,hy=gy-190*s,d=o.tailDir||1,r=(x,y,w,h)=>({x:Math.max(0,Math.floor(x)),y:Math.max(0,Math.floor(y)),w:Math.min(W,Math.ceil(x+w))-Math.max(0,Math.floor(x)),h:Math.min(H,Math.ceil(y+h))-Math.max(0,Math.floor(y))});
switch(k){case'shadow':return r(cx-125*s,gy-14*s,260*s,44*s);
case'tail':{const x0=cx+d*50*s,x1=cx+d*190*s;return r(Math.min(x0,x1),gy-135*s,Math.abs(x1-x0),150*s)}
case'body':return r(cx-92*s,gy-172*s,184*s,184*s);
case'haunch':return r(cx-104*s,gy-62*s,208*s,66*s);
case'paws':return r(cx-52*s,gy-80*s,104*s,90*s);
case'head':return r(cx-72*s,hy-116*s,144*s,172*s);
case'face':return r(cx-92*s,hy-26*s,184*s,82*s);
case'collar':return r(cx-42*s,hy+36*s,84*s,36*s)}}
const SCENE=[
{k:'langit',label:'langit',fn:c=>sky(c),bb:{x:0,y:0,w:800,h:352}},
{k:'matahari',label:'matahari',fn:c=>sun(c),bb:{x:500,y:0,w:300,h:250}},
{k:'awan',label:'awan',fn:c=>clouds(c),bb:{x:60,y:30,w:430,h:130}},
{k:'bukit',label:'bukit',fn:c=>hills(c),bb:{x:0,y:240,w:800,h:150}},
{k:'rumput',label:'rumput',fn:c=>grass(c),bb:{x:0,y:340,w:800,h:220}}
];
const FG={k:'fg',label:'rumput depan',fn:c=>fg(c),bb:{x:0,y:470,w:800,h:90}};
G.CAT3D={W,H,PART,ORDER,CATS,drawCat,sky,sun,clouds,hills,grass,fg,groundShadow,plan,bbox,SCENE,FG};
})(window);