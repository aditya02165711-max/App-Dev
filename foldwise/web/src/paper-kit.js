/* ---------- paper kit: cut-out stickers, hand-drawn arrows and paper boxes on a sketchbook page ---------- */
const PAPER={};
const PC={ink:"#172033",acc:"#e2552b",teal:"#0e7c6b",blue:"#2563eb",sun:"#d9930f",pink:"#d9467a",grey:"#8a8172",
 paper:"#fffdf8",cream:"#f4eee4",peach:"#fde1d3",mint:"#d5eee5",sky:"#dde6fc",butter:"#fcedc4",rose:"#f9d9e5",stone:"#e6e0d4",white:"#ffffff"};
const PXU=112;// canvas pixels per world unit
const HAND='"Caveat",cursive',SANS='"Plus Jakarta Sans",system-ui,sans-serif';
const clamp01=x=>x<0?0:x>1?1:x;
const ss=(a,b,x)=>{const t=clamp01((x-a)/(b-a));return t*t*(3-2*t)};
const lerp=(a,b,k)=>a+(b-a)*k;
/* step helpers: q runs 0..2 between the three steps */
const inS=(q,s)=>s<=0?1:ss(s-.85,s-.1,q);// fades in while moving to step s
const outS=(q,s)=>1-ss(s-.85,s-.1,q);// fades out while moving to step s
const eb=k=>k<=0?0:k>=1?1:1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);// pop with a small overshoot

/* ---- icons, drawn in a 100x100 box centred on 0,0 ---- */
function ICON(x,name,c){
 const L=(...p)=>{x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1])},S=()=>x.stroke(),F=(col)=>{x.fillStyle=col;x.fill()},FS=(col)=>{F(col);S()};
 const R=(a,b,w,h,r=8)=>{x.beginPath();x.roundRect(a,b,w,h,r)},Ci=(a,b,r)=>{x.beginPath();x.arc(a,b,r,0,7)},E=(a,b,rx,ry)=>{x.beginPath();x.ellipse(a,b,rx,ry,0,0,7)};
 x.lineWidth=6;x.lineJoin=x.lineCap="round";x.strokeStyle=PC.ink;const W="#fff";
 const I={
  phone:()=>{R(-24,-44,48,88,10);FS(W);R(-17,-34,34,58,4);FS(c);L(-6,34,6,34);S()},
  laptop:()=>{R(-36,-30,72,46,6);FS(W);R(-29,-23,58,32,3);FS(c);L(-46,24,46,24);x.lineWidth=8;S()},
  server:()=>{for(let i=0;i<3;i++){R(-36,-40+i*28,72,24,5);FS(W);Ci(-22,-28+i*28,4);F(c);L(-6,-28+i*28,26,-28+i*28);S()}},
  db:()=>{E(0,-30,34,12);FS(W);x.beginPath();x.moveTo(-34,-30);x.lineTo(-34,30);x.ellipse(0,30,34,12,0,Math.PI,0,true);x.lineTo(34,-30);FS(c);E(0,-30,34,12);FS(W);x.beginPath();x.ellipse(0,0,34,12,0,0,Math.PI);S()},
  cloud:()=>{x.beginPath();x.moveTo(-30,24);x.arc(-26,6,18,Math.PI*.5,Math.PI*1.5);x.arc(0,-10,24,Math.PI*1.1,Math.PI*1.95);x.arc(26,6,18,Math.PI*1.5,Math.PI*.5);x.closePath();FS(c)},
  person:()=>{Ci(0,-22,16);FS(W);x.beginPath();x.moveTo(-28,40);x.quadraticCurveTo(-28,2,0,2);x.quadraticCurveTo(28,2,28,40);x.closePath();FS(c)},
  people:()=>{[[-20,0],[20,0],[0,8]].forEach(([a,b],i)=>{Ci(a,b-22,13);FS(W);x.beginPath();x.moveTo(a-22,b+36);x.quadraticCurveTo(a-22,b,a,b);x.quadraticCurveTo(a+22,b,a+22,b+36);x.closePath();FS(i===2?c:W)})},
  doc:()=>{L(-28,-42,14,-42,28,-28,28,42,-28,42);x.closePath();FS(W);L(14,-42,14,-28,28,-28);S();x.strokeStyle=c;[-14,0,14,28].forEach(y=>{L(-17,y,y>20?4:17,y);S()})},
  lock:()=>{x.beginPath();x.arc(0,-12,18,Math.PI,0);x.lineWidth=9;S();x.lineWidth=6;R(-30,-12,60,50,8);FS(c);Ci(0,10,6);F(PC.ink);L(0,10,0,24);S()},
  unlock:()=>{x.beginPath();x.arc(-22,-14,18,Math.PI,0);x.lineWidth=9;S();x.lineWidth=6;R(-20,-12,60,50,8);FS(c);Ci(10,10,6);F(PC.ink)},
  key:()=>{Ci(-22,0,16);FS(c);Ci(-22,0,5);F(W);L(-6,0,38,0,38,14);S();L(24,0,24,12);S()},
  gear:()=>{x.beginPath();for(let i=0;i<16;i++){const a=i/16*Math.PI*2,r=i%2?26:38;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();FS(c);Ci(0,0,10);FS(W)},
  chart:()=>{L(-38,-38,-38,38,40,38);S();[[-26,14],[-6,-2],[14,-22]].forEach(([a,h])=>{R(a,h,14,38-h,2);FS(c)})},
  line:()=>{L(-38,-38,-38,38,40,38);S();x.strokeStyle=c;x.lineWidth=7;L(-30,22,-12,6,4,14,30,-24);S()},
  box:()=>{L(-34,-14,0,-30,34,-14,34,26,0,42,-34,26);x.closePath();FS(c);L(-34,-14,0,2,34,-14);S();L(0,2,0,42);S()},
  truck:()=>{R(-44,-20,52,40,4);FS(c);R(8,-6,32,26,4);FS(W);Ci(-26,26,9);FS(W);Ci(24,26,9);FS(W)},
  cart:()=>{L(-44,-30,-30,-30,-18,18,30,18,40,-16,-26,-16);S();Ci(-14,32,6);FS(c);Ci(26,32,6);FS(c)},
  mail:()=>{R(-40,-26,80,52,6);FS(W);L(-40,-24,0,6,40,-24);x.strokeStyle=c;S()},
  bell:()=>{x.beginPath();x.moveTo(-30,20);x.quadraticCurveTo(-26,-34,0,-34);x.quadraticCurveTo(26,-34,30,20);x.closePath();FS(c);L(-38,22,38,22);S();Ci(0,32,7);FS(W)},
  clock:()=>{Ci(0,0,38);FS(W);L(0,-24,0,0,18,10);x.strokeStyle=c;x.lineWidth=7;S()},
  check:()=>{Ci(0,0,38);FS(c);x.strokeStyle=W;x.lineWidth=10;L(-18,0,-4,16,20,-14);S()},
  cross:()=>{Ci(0,0,38);FS(c);x.strokeStyle=W;x.lineWidth=10;L(-14,-14,14,14);S();L(14,-14,-14,14);S()},
  warn:()=>{L(0,-38,40,34,-40,34);x.closePath();FS(c);x.lineWidth=8;L(0,-12,0,12);S();Ci(0,24,3);F(PC.ink)},
  bug:()=>{E(0,6,20,28);FS(c);Ci(0,-26,11);FS(W);[-12,6,22].forEach(y=>{L(-20,y,-36,y-6);S();L(20,y,36,y-6);S()})},
  brain:()=>{x.beginPath();x.moveTo(0,-34);x.bezierCurveTo(-46,-40,-50,30,-6,34);x.lineTo(6,34);x.bezierCurveTo(50,30,46,-40,0,-34);FS(c);L(0,-34,0,34);S();L(-26,-6,-10,0);S();L(26,6,10,0);S()},
  robot:()=>{R(-32,-22,64,50,10);FS(W);L(0,-22,0,-36);S();Ci(0,-38,5);F(c);Ci(-14,0,7);F(c);Ci(14,0,7);F(c);L(-12,16,12,16);S()},
  search:()=>{Ci(-8,-8,26);FS(W);L(12,12,36,36);x.lineWidth=11;S()},
  globe:()=>{Ci(0,0,38);FS(c);E(0,0,16,38);S();L(-38,0,38,0);S()},
  card:()=>{R(-42,-26,84,52,8);FS(c);L(-42,-10,42,-10);x.lineWidth=10;S();x.lineWidth=6;L(-30,12,-6,12);S()},
  shield:()=>{x.beginPath();x.moveTo(0,-40);x.lineTo(34,-28);x.quadraticCurveTo(34,24,0,42);x.quadraticCurveTo(-34,24,-34,-28);x.closePath();FS(c);x.strokeStyle=W;x.lineWidth=8;L(-12,0,-2,10,14,-10);S()},
  branch:()=>{x.strokeStyle=PC.ink;L(-20,-38,-20,38);S();x.beginPath();x.moveTo(-20,10);x.quadraticCurveTo(-20,-8,20,-18);S();[[-20,-38],[-20,38],[20,-20]].forEach(([a,b],i)=>{Ci(a,b,9);FS(i===2?c:W)})},
  flag:()=>{L(-28,42,-28,-40);S();L(-28,-38,32,-24,-28,-8);x.closePath();FS(c)},
  eye:()=>{x.beginPath();x.moveTo(-42,0);x.quadraticCurveTo(0,-38,42,0);x.quadraticCurveTo(0,38,-42,0);FS(W);Ci(0,0,14);FS(c)},
  pencil:()=>{x.save();x.rotate(-.7);R(-10,-40,20,62,3);FS(c);L(-10,22,0,40,10,22);x.closePath();FS(W);x.restore()},
  star:()=>{x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?17:40;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();FS(c)},
  coin:()=>{Ci(0,0,36);FS(c);Ci(0,0,24);S();L(0,-12,0,12);S()},
  chip:()=>{R(-28,-28,56,56,6);FS(c);R(-12,-12,24,24,3);FS(W);for(let i=-1;i<=1;i++){L(i*14,-28,i*14,-40);S();L(i*14,28,i*14,40);S();L(-28,i*14,-40,i*14);S();L(28,i*14,40,i*14);S()}},
  tag:()=>{L(-38,-20,10,-20,38,0,10,20,-38,20);x.closePath();FS(c);Ci(16,0,5);F(W)},
  book:()=>{R(-36,-36,72,72,4);FS(c);L(-24,-36,-24,36);S();R(-12,-20,36,14,3);FS(W)},
  camera:()=>{R(-40,-22,80,52,8);FS(W);R(-16,-32,32,12,3);FS(W);Ci(0,4,16);FS(c)},
  mic:()=>{R(-14,-40,28,48,14);FS(c);x.beginPath();x.arc(0,-2,26,0,Math.PI);S();L(0,24,0,38);S();L(-14,38,14,38);S()},
  image:()=>{R(-40,-32,80,64,6);FS(W);L(-34,26,-8,-4,10,14,20,4,34,20,34,26);x.closePath();F(c);Ci(16,-14,7);F(PC.sun)},
  folder:()=>{L(-40,-26,-12,-26,-4,-16,40,-16,40,30,-40,30);x.closePath();FS(c)},
  calendar:()=>{R(-36,-30,72,66,6);FS(W);R(-36,-30,72,18,6);FS(c);[[-18,6],[0,6],[18,6],[-18,22],[0,22]].forEach(([a,b])=>{x.fillStyle=PC.ink;x.fillRect(a-4,b-4,8,8)})},
  link:()=>{x.save();x.rotate(-.7);R(-40,-12,44,24,12);S();R(-4,-12,44,24,12);x.strokeStyle=c;S();x.restore()},
  hook:()=>{x.beginPath();x.moveTo(10,-40);x.lineTo(10,14);x.arc(-6,14,16,0,Math.PI);x.lineTo(-22,4);x.lineWidth=9;x.strokeStyle=c;S();Ci(10,-40,7);FS(W)},
  filter:()=>{L(-40,-32,40,-32,8,6,8,36,-8,28,-8,6);x.closePath();FS(c)},
  dial:()=>{x.beginPath();x.arc(0,16,40,Math.PI,0);x.closePath();FS(W);x.strokeStyle=c;x.lineWidth=8;L(0,16,22,-14);S()},
  scale:()=>{L(0,-36,0,30);S();L(-26,30,26,30);S();L(-36,-20,36,-20);S();[[-30,-20],[30,-20]].forEach(([a,b])=>{x.beginPath();x.arc(a,b+8,12,0,Math.PI);FS(c)})},
  wrench:()=>{x.save();x.rotate(.8);R(-7,-14,14,54,6);FS(c);Ci(0,-26,16);FS(c);R(-6,-44,12,16,2);F("#fff");x.restore()},
  bolt:()=>{L(8,-42,-22,6,0,6,-8,42,24,-8,2,-8);x.closePath();FS(c)},
  fire:()=>{x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-40,36,-30,-6,-6,-40);x.bezierCurveTo(-4,-14,18,-14,16,-30);x.bezierCurveTo(40,0,36,38,0,40);FS(c)},
  hourglass:()=>{L(-26,-38,26,-38,0,0,26,38,-26,38,0,0);x.closePath();FS(W);L(-12,30,12,30,0,14);x.closePath();F(c)},
  bag:()=>{R(-32,-16,64,54,8);FS(c);x.beginPath();x.arc(0,-16,16,Math.PI,0);S()},
  store:()=>{R(-38,-10,76,48,4);FS(W);L(-44,-10,-34,-36,34,-36,44,-10);x.closePath();FS(c);R(-10,8,20,30,2);FS(c)},
  code:()=>{x.strokeStyle=c;x.lineWidth=9;L(-14,-24,-36,0,-14,24);S();L(14,-24,36,0,14,24);S();x.strokeStyle=PC.ink;L(6,-32,-6,32);S()},
  terminal:()=>{R(-40,-32,80,64,6);FS(PC.ink);x.strokeStyle=c;L(-26,-12,-12,0,-26,12);S();L(-4,14,18,14);S()},
  stamp:()=>{R(-30,6,60,20,4);FS(c);R(-10,-30,20,36,4);FS(W);L(-38,36,38,36);S()},
  pin:()=>{x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-46,-10,-30,-40,0,-40);x.bezierCurveTo(30,-40,46,-10,0,40);FS(c);Ci(0,-12,10);FS(W)},
  map:()=>{L(-40,-30,-14,-38,14,-30,40,-38,40,30,14,38,-14,30,-40,38);x.closePath();FS(W);L(-14,-38,-14,30);S();L(14,-30,14,38);S();Ci(0,0,6);F(c)},
  sun:()=>{Ci(0,0,18);FS(c);for(let i=0;i<8;i++){const a=i*Math.PI/4;L(Math.cos(a)*26,Math.sin(a)*26,Math.cos(a)*38,Math.sin(a)*38);S()}},
  heart:()=>{x.beginPath();x.moveTo(0,34);x.bezierCurveTo(-52,0,-26,-44,0,-16);x.bezierCurveTo(26,-44,52,0,0,34);FS(c)},
  ticket:()=>{R(-40,-26,80,52,6);FS(W);L(-28,-10,28,-10);x.strokeStyle=c;S();L(-28,6,14,6);S()},
  trash:()=>{R(-26,-22,52,62,4);FS(c);L(-36,-26,36,-26);S();L(-10,-36,10,-36);S()},
  plug:()=>{R(-24,-10,48,34,8);FS(c);L(-10,-10,-10,-34);S();L(10,-10,10,-34);S();L(0,24,0,42);S()},
  waiter:()=>{Ci(0,-26,13);FS(W);x.beginPath();x.moveTo(-22,40);x.quadraticCurveTo(-22,-6,0,-6);x.quadraticCurveTo(22,-6,22,40);x.closePath();FS(PC.ink);L(14,0,40,-6);S();E(42,-10,18,5);FS(c)},
  kitchen:()=>{R(-38,-6,76,44,4);FS(W);Ci(-16,-6,10);FS(c);Ci(16,-6,10);FS(c);L(-38,10,38,10);S();x.beginPath();x.moveTo(-14,-24);x.quadraticCurveTo(-10,-34,-14,-44);S()},
  palette:()=>{x.beginPath();x.ellipse(0,0,40,32,0,0,7);FS(W);[[-16,-12,PC.acc],[4,-18,PC.blue],[20,-4,PC.teal]].forEach(([a,b,col])=>{Ci(a,b,7);F(col)});Ci(-10,12,8);FS(c)},
  thumb:()=>{R(-34,-4,18,40,4);FS(W);x.beginPath();x.moveTo(-14,-4);x.lineTo(2,-38);x.quadraticCurveTo(14,-40,12,-24);x.lineTo(8,-8);x.lineTo(34,-8);x.quadraticCurveTo(40,-2,34,6);x.lineTo(30,36);x.lineTo(-14,36);x.closePath();FS(c)},
  ruler:()=>{x.save();x.rotate(-.5);R(-44,-12,88,24,3);FS(c);for(let i=-36;i<=36;i+=12){L(i,-12,i,i%24===0?4:-2);S()}x.restore()},
  coins:()=>{[[-14,14],[10,6],[-2,-14]].forEach(([a,b])=>{E(a,b,22,12);FS(c)})},
  rocket:()=>{x.beginPath();x.moveTo(0,-44);x.quadraticCurveTo(24,-14,16,24);x.lineTo(-16,24);x.quadraticCurveTo(-24,-14,0,-44);FS(W);Ci(0,-8,7);FS(c);L(-16,10,-28,30,-14,26);x.closePath();FS(c);L(16,10,28,30,14,26);x.closePath();FS(c)},
  mask:()=>{x.beginPath();x.moveTo(-36,-20);x.quadraticCurveTo(0,-34,36,-20);x.quadraticCurveTo(36,30,0,38);x.quadraticCurveTo(-36,30,-36,-20);FS(c);E(-14,-4,8,5);F(W);E(14,-4,8,5);F(W)},
  question:()=>{Ci(0,0,38);FS(c);x.fillStyle=W;x.font="bold 52px "+SANS;x.textAlign="center";x.textBaseline="middle";x.fillText("?",0,4)},
 };
 (I[name]||I.question)();
}

/* ---- canvas helpers ---- */
function shapePath(x,shape,a,b,w,h,r){x.beginPath();
 if(shape==="circle")x.ellipse(a+w/2,b+h/2,w/2,h/2,0,0,7);
 else if(shape==="pill")x.roundRect(a,b,w,h,Math.min(w,h)/2);
 else if(shape==="doc"){const f=Math.min(w,h)*.22;x.moveTo(a,b);x.lineTo(a+w-f,b);x.lineTo(a+w,b+f);x.lineTo(a+w,b+h);x.lineTo(a,b+h);x.closePath()}
 else x.roundRect(a,b,w,h,r)}
function txt(x,str,cx,cy,fs,font,wt,col,halo,maxW){x.save();x.scale(1/PXU,1/PXU);x.font=`${wt} ${fs*PXU}px ${font}`;if(maxW){const tw=x.measureText(str).width/PXU;if(tw>maxW){fs*=maxW/tw;x.font=`${wt} ${fs*PXU}px ${font}`}}x.textAlign="center";x.textBaseline="middle";
 if(halo){x.lineWidth=fs*PXU*.28;x.strokeStyle="#fffdf8";x.lineJoin="round";x.strokeText(str,cx*PXU,cy*PXU)}x.fillStyle=col;x.fillText(str,cx*PXU,cy*PXU);x.restore()}
function wrapLines(x,text,maxW){const out=[];String(text).split("\n").forEach(par=>{let line="";par.split(" ").forEach(wd=>{const t=line?line+" "+wd:wd;if(x.measureText(t).width>maxW&&line){out.push(line);line=wd}else line=t});out.push(line)});return out}

/* ---- the kit, one per scene ---- */
let paperLive=[];
function paperKit(o){
 const K={o,items:[],redraws:[],root:o.root};
 const texOf=(w,h,draw)=>{const cv=document.createElement("canvas");cv.width=Math.max(8,Math.round(w*PXU));cv.height=Math.max(8,Math.round(h*PXU));const x=cv.getContext("2d");
  const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
  const paint=()=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.scale(PXU,PXU);draw(x);tex.needsUpdate=true};paint();K.redraws.push(paint);paperLive.push(tex);return {tex,paint}};
 const matOf=tex=>{const m=new THREE.MeshLambertMaterial({map:tex,alphaTest:.45,side:THREE.DoubleSide});return m};
 const depthOf=tex=>new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tex,alphaTest:.45});
 /* sticker: a die-cut piece of paper with an optional icon and text */
 K.st=(p={})=>{const s={p:Object.assign({fill:PC.paper,shape:"rect",fs:.24,up:true,ink:PC.ink,ic:PC.acc,font:SANS,wt:800,mg:.07},p)};
  const P=s.p;const mx=document.createElement("canvas").getContext("2d");
  const lines=()=>{mx.font=`${P.wt} ${P.fs*PXU}px ${P.font}`;return P.text!=null&&P.text!==""?(P.shape==="pill"?String(P.text).split("\n"):wrapLines(mx,P.text,(P.w?P.w-P.mg*2-.16:99)*PXU)):[]};
  let ls=lines();const lh=P.fs*1.18;const isz=P.icon?(P.isz||.62):0;
  if(P.lines&&!P.w){mx.font=`${P.wt} ${P.fs*PXU}px ${P.font}`;P.w=Math.max(...P.lines.map(l=>mx.measureText(Array.isArray(l)?l[0]:l).width))/PXU+.4}
  if(P.lines&&!P.h)P.h=P.lines.length*P.fs*1.45+.24;
  if(!P.w){mx.font=`${P.wt} ${P.fs*PXU}px ${P.font}`;const tw=Math.max(0,...ls.map(l=>mx.measureText(l).width))/PXU;P.w=Math.max(tw+.34,isz+.3,.5)}
  {const need=Math.max(.42,(P.icon?isz+.2:0)+ls.length*lh+(ls.length?.2:0)+(P.icon&&ls.length?.02:0));if(P.h&&P.h<need&&!P.rows&&!P.lines&&!P.draw)P.h=need}
  if(!P.h)P.h=Math.max(.42,(P.icon?isz+.2:0)+ls.length*lh+(ls.length?.2:0)+(P.icon&&ls.length?.02:0));
  const W=P.w,H=P.h;
  const draw=x=>{const m=P.mg,r=Math.min(.14,W/4,H/4);ls=lines();
   if(P.shape!=="none"){shapePath(x,P.shape,m*.2,m*.2,W-m*.4,H-m*.4,r+m*.6);x.fillStyle="#fffdf8";x.fill();
    shapePath(x,P.shape,m,m,W-2*m,H-2*m,r);x.fillStyle=P.fill;x.fill();
    x.save();x.clip();x.globalAlpha=.05;x.fillStyle=PC.ink;for(let i=0;i<W*H*30;i++){x.fillRect(((i*0.6180339)%1)*W,((i*0.4142135)%1)*H,.012,.012)}x.restore();
    x.lineWidth=.028;x.strokeStyle=P.ink;x.lineJoin="round";shapePath(x,P.shape,m,m,W-2*m,H-2*m,r);x.stroke();
    x.globalAlpha=.35;x.lineWidth=.014;shapePath(x,P.shape,m+.012,m+.008,W-2*m-.01,H-2*m-.012,r);x.stroke();x.globalAlpha=1;
    if(P.shape==="doc"){const f=Math.min(W-2*m,H-2*m)*.22;x.beginPath();x.moveTo(W-m-f,m);x.lineTo(W-m-f,m+f);x.lineTo(W-m,m+f);x.stroke()}}
   if(P.draw){P.draw(x,W,H,m);return}
   if(P.rows){const R=P.rows,nr=R.length,nc=R[0].length,cw=P.cw||R[0].map(()=>(W-2*m-.1)/nc),rh=(H-2*m-.1)/nr;let yy=m+.05;
    R.forEach((row,i)=>{let xx=m+.05;const hi=P.hi&&P.hi[i];if(hi){x.fillStyle=hi;x.fillRect(xx,yy,W-2*m-.1,rh)}
     row.forEach((cell,j)=>{if(P.hc&&P.hc[j]){x.fillStyle=P.hc[j];x.globalAlpha=.55;x.fillRect(xx,yy,cw[j],rh);x.globalAlpha=1}
      txt(x,String(cell),xx+cw[j]/2,yy+rh/2+.01,P.fs,i===0&&P.head!==false?SANS:P.font,i===0&&P.head!==false?800:600,P.ink);xx+=cw[j]});
     yy+=rh;if(i<nr-1){x.globalAlpha=i===0?.8:.25;x.lineWidth=i===0?.02:.01;x.beginPath();x.moveTo(m+.05,yy);x.lineTo(W-m-.05,yy);x.stroke();x.globalAlpha=1}});return}
   if(P.lines){const n=P.lines.length,lh2=P.fs*1.45,y1=(H-n*lh2)/2;P.lines.forEach((l,i)=>{const [t,c,bg]=Array.isArray(l)?l:[l];const yy=y1+lh2*(i+.5);
     if(bg){x.fillStyle=bg;x.fillRect(m+.05,yy-lh2/2+.02,W-2*m-.1,lh2-.04)}
     x.save();x.scale(1/PXU,1/PXU);x.font=`${P.wt} ${P.fs*PXU}px ${P.font}`;x.textAlign="left";x.textBaseline="middle";x.fillStyle=c||P.ink;x.fillText(t,(m+.14)*PXU,yy*PXU);x.restore()});return}
   const th=ls.length*lh;let y0=(H-(P.icon?isz+(ls.length?.06:0):0)-th)/2;
   if(P.icon){x.save();x.translate(W/2,y0+isz/2);x.scale(isz/100,isz/100);ICON(x,P.icon,P.ic);x.restore();y0+=isz+.06}
   ls.forEach((l,i)=>txt(x,l,W/2,y0+lh*(i+.55),P.fs,P.font,P.wt,P.tc||P.ink,P.shape==="none",W-2*m-.12))};
  const T=texOf(W,H,draw);
  const geo=new THREE.PlaneGeometry(W,H);geo.translate(0,H/2,0);
  const m=new THREE.Mesh(geo,matOf(T.tex));m.castShadow=true;m.receiveShadow=false;m.customDepthMaterial=depthOf(T.tex);
  const piv=new THREE.Group();piv.add(m);const g=new THREE.Group();g.add(piv);K.root.add(g);
  s.g=g;s.m=m;s.piv=piv;s.k=1;s.seed=Math.random()*6;
  if(!P.up){m.rotation.x=-Math.PI/2;m.position.z=H/2;m.geometry.translate(0,-H/2,0);m.position.z=0}
  s.at=(x,z,y)=>{g.position.set(x,y||0,z);return s};
  s.show=k=>{s.k=k;const e=eb(k);g.visible=k>.002;if(P.up){const kk=clamp01(k*1.15);piv.rotation.x=-Math.PI/2*(1-kk)-(P.lean??.3)*kk;piv.scale.setScalar(.35+.65*e)}else{piv.scale.setScalar(e);piv.position.y=(1-k)*.6}return s};
  s.set=(k,v)=>{if(P[k]===v)return s;P[k]=v;T.paint();return s};
  s.text=t=>{if(P.text===t)return s;P.text=t;T.paint();return s};
  s.fillc=c=>{if(P.fill===c)return s;P.fill=c;T.paint();return s};
  s.icon=(i,c)=>{if(P.icon===i&&(!c||P.ic===c))return s;P.icon=i;if(c)P.ic=c;T.paint();return s};
  s.y=y=>{piv.position.y=y;return s};
  s.at(P.x||0,P.z||0,P.y||0);if(P.ry)g.rotation.y=P.ry;if(!P.up)m.position.y=.014+(P.lay||0)*.01;
  if(P.ry==null&&P.up)g.rotation.y=0;
  K.items.push(s);return s};
 /* flat handwriting on the page */
 K.chip=(text,p={})=>K.st(Object.assign({text,shape:"pill",fs:.2,fill:PC.paper,mg:.05},p));
 K.hl=(x,z,w,h,col,op)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col||PC.sun,transparent:true,opacity:op??.35,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.008,z);K.root.add(m);
  const H={m,show:k=>{m.visible=k>.002;m.material.opacity=(op??.35)*k;return H},at:(a,b)=>{m.position.x=a;m.position.z=b;return H}};return H};
 K.mono='ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace';
 K.note=(text,x,z,p={})=>K.st(Object.assign({text,x,z,up:false,shape:"none",font:HAND,wt:700,fs:.44,tc:p.col||PC.ink},p));
 /* ribbon: a hand-drawn ink line lying on the page */
 K.line=(pts,p={})=>{const w=p.w||.085,col=p.col||PC.ink,y=p.y??.02,dash=p.dash;
  const pos=[];let segs=0;const lens=[0];for(let i=1;i<pts.length;i++)lens.push(lens[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  for(let i=0;i<pts.length-1;i++){const [ax,az]=pts[i],[bx,bz]=pts[i+1];if(dash&&Math.floor(lens[i]/dash)%2)continue;
   const dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l,j=1+Math.sin(i*.45)*.07,wa=w/2*j,wb=w/2*(1+Math.sin((i+1)*.45)*.07);
   pos.push(ax+nx*wa,y,az+nz*wa, ax-nx*wa,y,az-nz*wa, bx+nx*wb,y,bz+nz*wb, ax-nx*wa,y,az-nz*wa, bx-nx*wb,y,bz-nz*wb, bx+nx*wb,y,bz+nz*wb);segs++}
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide,transparent:true}));K.root.add(m);
  const L={m,pts,lens,total:lens[lens.length-1],segs,col};
  L.p=k=>{k=clamp01(k);m.visible=k>.002;g.setDrawRange(0,Math.ceil(segs*k)*6);L.k=k;return L};
  L.pt=f=>{f=clamp01(f);const d=f*L.total;let i=1;while(i<lens.length-1&&lens[i]<d)i++;const a=pts[i-1],b=pts[i],u=(d-lens[i-1])/((lens[i]-lens[i-1])||1);return [lerp(a[0],b[0],u),lerp(a[1],b[1],u),Math.atan2(b[0]-a[0],b[1]-a[1])]};
  L.op=a=>{m.material.opacity=a;return L};L.color=c=>{m.material.color.set(c);return L};
  L.p(p.p??1);return L};
 const bez=(a,b,bend,n=36)=>{const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,cx=mx-dz/l*bend*l,cz=mz+dx/l*bend*l;const out=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;out.push([u*u*a[0]+2*u*t*cx+t*t*b[0],u*u*a[1]+2*u*t*cz+t*t*b[1]])}return out};
 K.bez=bez;
 /* arrow from a to b ([x,z] pairs), optional bend (fraction of length), drawn on with .p(k) */
 K.arrow=(a,b,p={})=>{const pts=p.pts||bez(a,b,p.bend||0);const L=K.line(pts,p);const hs=p.hs||.2;
  const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(-hs*.55,-hs);sh.lineTo(hs*.55,-hs);sh.closePath();
  const hg=new THREE.ShapeGeometry(sh);hg.rotateX(-Math.PI/2);hg.rotateY(Math.PI);const head=new THREE.Mesh(hg,L.m.material);K.root.add(head);
  const base=L.p;L.p=k=>{base(k);const [x,z,ang]=L.pt(Math.max(.02,k));head.position.set(x,(p.y??.02)+.001,z);head.rotation.y=ang;head.visible=k>.04&&p.head!==false;return L};L.p(p.p??1);L.head=head;return L};
 K.ring=(x,z,rx,rz,p={})=>{const pts=[];const n=60,a0=p.a0??-2.2;for(let i=0;i<=n;i++){const a=a0+i/n*Math.PI*2*(p.turn||1.08);pts.push([x+Math.cos(a)*rx*(1+Math.sin(i*.5)*.015),z+Math.sin(a)*rz])}return K.line(pts,Object.assign({w:.05},p))};
 /* paper box with ink edges; optional face text/icon */
 const ink=new THREE.LineBasicMaterial({color:PC.ink,transparent:true,opacity:.85});
 K.box=(p={})=>{const w=p.w||1,h=p.h||1,d=p.d||1;const geo=new THREE.BoxGeometry(w,h,d);geo.translate(0,h/2,0);
  const fm=new THREE.MeshLambertMaterial({color:p.fill||PC.cream});let mats=fm;
  if(p.text||p.icon){const st={};const fw=w,fh=h;const T=texOf(fw,fh,x=>{x.fillStyle=p.fill||PC.cream;x.fillRect(0,0,fw,fh);const isz=p.icon?Math.min(fw,fh)*(p.text?.46:.7):0,fs=p.fs||Math.min(.26,fh*.28);
    let y=fh/2-(isz+(p.text?fs*1.2:0))/2;if(p.icon){x.save();x.translate(fw/2,y+isz/2);x.scale(isz/100,isz/100);ICON(x,p.icon,p.ic||PC.acc);x.restore();y+=isz}
    if(st.text??p.text)txt(x,st.text??p.text,fw/2,y+fs*.66,fs,SANS,800,PC.ink)});
   const front=new THREE.MeshLambertMaterial({map:T.tex});mats=[fm,fm,fm,fm,front,fm];fm.userData.st=st;fm.userData.T=T}
  const m=new THREE.Mesh(geo,mats);m.castShadow=true;m.receiveShadow=true;const e=new THREE.LineSegments(new THREE.EdgesGeometry(geo),ink);m.add(e);
  const g=new THREE.Group();g.add(m);g.position.set(p.x||0,p.y||0,p.z||0);K.root.add(g);
  const B={g,m,fm};B.at=(x,z,y)=>{g.position.set(x,y||0,z);return B};B.show=k=>{g.visible=k>.002;m.scale.setScalar(Math.max(.001,eb(k)));return B};
  B.hgt=v=>{m.scale.y=Math.max(.001,v/h);return B};B.fill=c=>{fm.color.set(c);return B};
  B.text=t=>{const st=fm.userData.st;if(st&&st.text!==t){st.text=t;fm.userData.T.paint()}return B};K.items.push(B);return B};
 K.can=(p={})=>{const r=p.r||.6,h=p.h||1;const geo=new THREE.CylinderGeometry(r,r,h,40);geo.translate(0,h/2,0);const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:p.fill||PC.sky}));m.castShadow=true;
  m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo,30),ink));const g=new THREE.Group();g.add(m);g.position.set(p.x||0,p.y||0,p.z||0);K.root.add(g);
  const B={g,m};B.show=k=>{g.visible=k>.002;m.scale.setScalar(Math.max(.001,eb(k)));return B};B.at=(x,z,y)=>{g.position.set(x,y||0,z);return B};return B};
 K.ball=(p={})=>{const m=new THREE.Mesh(new THREE.SphereGeometry(p.r||.12,20,14),new THREE.MeshLambertMaterial({color:p.fill||PC.acc}));m.castShadow=true;m.position.set(p.x||0,p.y??(p.r||.12),p.z||0);K.root.add(m);return m};
 /* simple index helpers */
 K.row=(n,gap,c=0)=>[...Array(n)].map((_,i)=>c+(i-(n-1)/2)*gap);
 K.redraw=()=>K.redraws.forEach(f=>f());
 return K;
}
let paperFonts=null;
function paperScene(o,def){
 paperLive.forEach(t=>t.dispose());paperLive=[];
 if(!o.paper){o.paper=true;o.r.toneMapping=THREE.NoToneMapping;o.ground.visible=false;
  o.scene.traverse(l=>{if(l.isHemisphereLight)l.intensity=2.1;if(l.isDirectionalLight&&l.castShadow){l.intensity=1.6;l.shadow.mapSize.set(2048,2048);l.position.set(3,10,7)}});
  const cv=document.createElement("canvas");cv.width=cv.height=256;const x=cv.getContext("2d");x.fillStyle="#f7f2e9";x.fillRect(0,0,256,256);x.fillStyle="#17203322";for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.beginPath();x.arc(16+i*32,16+j*32,2.2,0,7);x.fill()}
  x.globalAlpha=.04;for(let i=0;i<1800;i++){x.fillStyle=i%2?"#000":"#fff";x.fillRect(Math.random()*256,Math.random()*256,1,1)}
  const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(30,30);tex.anisotropy=8;
  const sheet=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshLambertMaterial({map:tex}));sheet.rotation.x=-Math.PI/2;sheet.receiveShadow=true;o.scene.add(sheet);o.sheet=sheet;
  o.scene.fog=new THREE.Fog(0xf3ede3,30,60);o.cam.fov=24;o.cam.updateProjectionMatrix();
  /* frame the whole scene: every corner of its box (at steps 1-3) inside the view */
  o.fit=()=>{const bx=new THREE.Box3();[0,1,2].forEach(s=>{o.upd(o.t,s);o.root.updateMatrixWorld(true);o.root.traverse(m=>{if(m.isMesh&&m.visible&&m.parent.visible&&m.parent.parent&&m.parent.parent.visible){m.geometry.computeBoundingBox();bx.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld))}})});o.upd(o.t,o.qs);
   const ctr=bx.getCenter(new THREE.Vector3());o.look.copy(ctr);o.dir=o.base.clone().sub(o.look0).normalize();const cs=[];for(let i=0;i<8;i++)cs.push(new THREE.Vector3(i&1?bx.max.x:bx.min.x,i&2?bx.max.y:bx.min.y,i&4?bx.max.z:bx.min.z));
   const v=new THREE.Vector3();let lo=1,hi=200;for(let k=0;k<26;k++){const d=(lo+hi)/2;o.cam.position.copy(ctr).addScaledVector(o.dir,d);o.cam.lookAt(ctr);o.cam.updateMatrixWorld();let mx=0,my=0;cs.forEach(c=>{v.copy(c).project(o.cam);mx=Math.max(mx,Math.abs(v.x));my=Math.max(my,Math.abs(v.y-.06))});if(mx<.94/(o.pad||1)&&my<.8/(o.pad||1))hi=d;else lo=d}
   o.dist=hi};
  const dr=o.draw;o.draw=()=>{if(o.dist){if(o.upd)o.upd(o.t,o.qs);o.cam.position.copy(o.look).addScaledVector(o.dir,o.dist);o.cam.lookAt(o.look);o.r.render(o.scene,o.cam)}else dr()};
  const sz=()=>{if(o.dist&&o.upd)o.fit()};new ResizeObserver(()=>setTimeout(sz,30)).observe(o.host)}
 o.dist=0;
 if(!paperFonts){paperFonts=Promise.all([document.fonts.load('700 40px "Caveat"'),document.fonts.load('800 40px "Plus Jakarta Sans"')]).catch(()=>{})}
 const K=paperKit(o);
 const c=def.cam||[0,7.4,6.6,0,0,.3];o.view(...c);o.pad=def.pad||1;
 const upd=def.b(K)||(()=>{});
 let warned=0;o.upd=(t,q)=>{try{upd(t,q)}catch(e){if(!warned++)console.error("paper scene",def.out[0],e.message)}};
 let fresh=true;paperFonts.then(()=>{if(fresh&&o.upd)K.redraw()});setTimeout(()=>fresh=false,8000);
 return K;
}
