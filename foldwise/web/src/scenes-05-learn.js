/* ===== How machines learn ===== */
PAPER.ml={out:["Clues about a customer","A pattern learnt from examples","A prediction"],b(K){
 const clues=["orders last month: 1","days since order: 21","complaints: 3"].map((t,i)=>K.chip(t,{x:-2.7,z:-1+i*.7,fs:.17,up:false,fill:PC.sky,w:2}));
 const model=K.box({w:1.4,h:1.1,d:1.1,fill:PC.butter,icon:"brain",x:0,z:-.3});K.note("model",0,.75);
 const ex=[...Array(8)].map((_,i)=>K.st({icon:"person",x:-.6+(i%4)*.4,z:-1.9-Math.floor(i/4)*.4,w:.38,h:.4,shape:"none",ic:i%3?PC.teal:PC.acc}));const en=K.note("1000s of past customers: stayed / left",0,-3.05,{fs:.3});
 const rb=K.st({icon:"book",text:"no rulebook",x:2.7,z:-1.7,w:1,h:1,fill:PC.paper,fs:.15}),xx=K.line([[2.3,-1.4],[3.1,-2]],{col:PC.acc,w:.1});
 const ga=K.arrow([-1.6,-.3],[-.8,-.3]),gb=K.arrow([.8,-.3],[1.6,-.3]);const out=K.st({text:"82% likely to cancel",x:2.6,z:.1,w:1.6,h:.9,fill:PC.peach,fs:.2});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);clues.forEach((c,i)=>c.show(ss(i*.15,.3+i*.15,q+.4)));ga.p(s1);ex.forEach((e,i)=>e.show(s1).y(Math.abs(Math.sin(t*2+i))*.05));en.show(s1);rb.show(s1);xx.p(s1);gb.p(s2);out.show(s2)}}};

PAPER.training={out:["Random guesses at first","Each round, fewer mistakes","Trained: quick, cheap answers"],b(K){
 K.note("training (slow, at school)",-1.6,-1.9,{fs:.34});K.note("inference (fast, on the job)",2.4,-1.9,{fs:.34,col:PC.teal});K.line([[.6,-2],[.6,2]],{dash:.15,col:PC.grey,w:.04});
 const err=[...Array(6)].map((_,i)=>K.box({w:.35,h:1,d:.35,fill:PC.acc,x:-2.9+i*.5,z:.4}));K.note("mistakes per round",-1.65,1.1,{fs:.3});
 const scrib=K.line([...Array(30)].map((_,i)=>[-2.6+((i*.37)%1)*2.2,-1.2+((i*.61)%1)*.9]),{col:PC.grey,w:.04});const neat=K.line([[-2.8,-.75],[-1.6,-1],[-.4,-.7]],{col:PC.teal,w:.08});
 const nw=K.chip("new store?",{x:1.4,z:-.6,fs:.17,fill:PC.sky}),ans=K.chip("needs 140 litres milk",{x:2.6,z:.6,fs:.17,fill:PC.mint}),c=K.chip("₹0.02 each, 1000s a day",{x:2.6,z:1.5,up:false,fs:.16,fill:PC.butter});
 const a=K.arrow([1.5,-.1],[2.3,.25],{col:PC.teal});
 return (t,q)=>{const k=ss(0,1.5,q);err.forEach((b,i)=>b.show(i<=Math.round(k*5)?1:0).hgt(1.6*Math.pow(.62,i)));scrib.p(1-ss(.6,1.2,q));neat.p(ss(.8,1.4,q));
  const s2=inS(q,2);nw.show(s2);a.p(s2);ans.show(ss(1.6,1.9,q));c.show(ss(1.7,2,q))}}};

PAPER.neural={out:["Pixels go in","Layers find edges, then shapes","Last layer answers"],b(K){
 const pix=K.st({x:-3,z:0,w:1.3,h:1.3,up:false,fill:PC.paper,draw(x,W,H){for(let i=0;i<6;i++)for(let j=0;j<6;j++){const d=Math.hypot(i-2.5,j-2.6);x.fillStyle=d<2.2?(d<1.4?"#e0a21c":"#f4cf6f"):"#ece6da";x.fillRect(.12+i*.18,.12+j*.18,.16,.16)}}});K.note("pixels",-3,.95,{fs:.3});
 const L=[[-1.6,4],[-.2,4],[1.2,3]],nodes=L.map(([x,n])=>[...Array(n)].map((_,j)=>K.ball({r:.17,fill:PC.paper,x,z:(j-(n-1)/2)*.75})));
 const lab=[["edges",-1.6],["shapes",-.2],["parts",1.2]].map(([t,x])=>K.note(t,x,-1.85,{fs:.32}));
 const E=[];[-2.3].concat(L.map(l=>l[0])).forEach((x0,li)=>{if(li>=L.length)return;const A=li===0?[[x0+.0,0]]:nodes[li-1].map(n=>[n.position.x,n.position.z]);nodes[li].forEach(b=>A.forEach(a=>E.push([K.line([a,[b.position.x,b.position.z]],{col:PC.grey,w:.03}),li])))});
 nodes[2].forEach(n=>E.push([K.line([[n.position.x,n.position.z],[2.4,0]],{col:PC.grey,w:.03}),3]));
 const out=K.st({icon:"question",text:"it's a cat",x:3,z:0,w:1.2,h:1.2,fill:PC.mint,fs:.18});const fr=[0,1,2].map(i=>K.st({x:-1.6+i*1.4,z:1.5,w:.8,h:.6,up:false,fill:PC.paper,draw(x,W,H){x.strokeStyle=PC.blue;x.lineWidth=.04;x.beginPath();if(i===0){x.moveTo(.1,.5);x.lineTo(.4,.1);x.moveTo(.4,.5);x.lineTo(.7,.1)}else if(i===1){x.arc(.4,.3,.2,0,7)}else{x.moveTo(.2,.5);x.lineTo(.3,.1);x.lineTo(.45,.3);x.lineTo(.6,.1);x.lineTo(.7,.5)}x.stroke()}}));
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);const w=q/2*3.2;E.forEach(([l,li])=>{l.p(ss(li*.8-.3,li*.8+.3,w+.5));l.color(Math.abs(w-li)<.7?PC.acc:PC.grey)});
  nodes.forEach((ns,li)=>ns.forEach(n=>n.material.color.set(w>li+.2?(li===2&&s2>.5?PC.teal:PC.blue):PC.paper)));fr.forEach((f,i)=>f.show(ss(.4+i*.4,.8+i*.4,q)));out.show(s2).icon(s2>.5?"check":"question",PC.teal)}}};

PAPER.overfit={out:["Too simple: a flat line","About right: the real trend","Memorising: wiggles through every dot"],b(K){
 K.st({x:0,z:0,w:7,h:3.6,up:false,fill:PC.paper,text:""});const f=x=>-Math.sin(x*.8)*.9;const xs=[...Array(11)].map((_,i)=>-2.9+i*.58),ys=xs.map((x,i)=>f(x)+(((i*37)%10)/10-.5)*.9);
 xs.forEach((x,i)=>K.ball({r:.11,fill:PC.blue,x,z:ys[i],y:.1}));const nx=[-2.3,-.6,1.4,2.6].map(x=>K.ball({r:.13,fill:PC.acc,x,z:f(x),y:.12}));
 const lag=x=>{let s=0;for(let i=0;i<xs.length;i++){let l=1;for(let j=0;j<xs.length;j++)if(j!==i)l*=(x-xs[j])/(xs[i]-xs[j]);s+=ys[i]*l}return Math.max(-1.6,Math.min(1.6,s))};
 const mk=fn=>[...Array(80)].map((_,i)=>{const x=-3.1+i*6.2/79;return [x,fn(x)]});const mean=ys.reduce((a,b)=>a+b)/ys.length;
 const L=[K.line(mk(()=>mean),{col:PC.grey,w:.08,y:.03}),K.line(mk(f),{col:PC.teal,w:.09,y:.035}),K.line(mk(lag),{col:PC.acc,w:.07,y:.04})];
 const N=[K.note("misses the pattern",-1.5,-2.2,{col:PC.grey}),K.note("follows the trend",-1.5,-2.2,{col:PC.teal}),K.note("perfect on old dots, wrong on new (orange)",0,-2.2,{col:PC.acc,fs:.36})];
 K.note("blue = old data",-2.4,2.2,{fs:.3,col:PC.blue});
 return (t,q)=>{const st=Math.round(q);L.forEach((l,i)=>l.p(ss(i-.8,i-.1,q)).op(i===st?1:.25));N.forEach((n,i)=>n.show(i===st?1:0));nx.forEach(b=>b.visible=q>1.5)}}};

PAPER.supervised={out:["Examples come with answers","A new email, no label","Supervised sorts it; unsupervised only groups"],b(K){
 const P1=K.box({w:1.6,h:.1,d:1.6,fill:PC.peach,x:-2.6,z:-.6}),P2=K.box({w:1.6,h:.1,d:1.6,fill:PC.mint,x:-.6,z:-.6});K.note("spam",-2.6,.5,{col:PC.acc});K.note("not spam",-.6,.5,{col:PC.teal});
 const ems=[...Array(6)].map((_,i)=>K.st({icon:"mail",x:(i%2?-.6:-2.6)+((i*.3)%.6)-.3,z:-.9+Math.floor(i/2)*.3,w:.6,h:.55,fill:PC.paper,shape:"rect",ic:i%2?PC.teal:PC.acc}));
 const nw=K.st({icon:"mail",text:"WIN ₹10 LAKH",x:-1.6,z:1.6,w:1.2,h:1,fill:PC.butter,fs:.15});K.line([[.8,-2],[.8,2.2]],{dash:.15,col:PC.grey,w:.04});K.note("supervised: has labels",-1.6,-1.9,{fs:.32});
 const un=[...Array(12)].map((_,i)=>K.ball({r:.12,fill:PC.grey,x:1.6+((i*.37)%1)*1.8,z:-1+((i*.61)%1)*2}));const g1=K.ring(2,-.3,.6,.6,{col:PC.blue}),g2=K.ring(3,.5,.6,.6,{col:PC.pink});
 const un2=K.note("unsupervised: groups,\nbut no names",2.6,-1.75,{fs:.3});
 return (t,q)=>{ems.forEach(e=>e.show(1));const s1=inS(q,1),s2=inS(q,2);nw.show(s1).at(lerp(-1.6,-2.6,ss(1.2,1.8,q)),lerp(1.6,-.4,ss(1.2,1.8,q)),ss(1.2,1.8,q)*.15);
  un.forEach((b,i)=>{const grp=b.position.x+b.position.z*.6>2.6?1:0;b.material.color.set(s2>.5?(grp?PC.pink:PC.blue):PC.grey)});g1.p(s2);g2.p(s2);un2.show(1)}}};

PAPER.classify={out:["Past customers in two piles","A new customer arrives","It drops into the closest pile"],b(K){
 const bins=[["stayed",-1.8,PC.mint],["cancelled",1.8,PC.peach]].map(([t,x,c])=>{K.box({w:2.4,h:.5,d:1.6,fill:c,x,z:.6});K.note(t,x,1.75);return x});
 const past=[...Array(10)].map((_,i)=>K.st({icon:"person",x:(i<5?-1.8:1.8)+((i%5)-2)*.42,z:.6,y:.5,w:.4,h:.45,shape:"none",ic:i<5?PC.teal:PC.acc}));
 const nc=K.st({icon:"person",text:"new customer",x:0,z:-1.4,w:1.1,h:1.1,fill:PC.butter,fs:.15,ic:PC.blue}),cl=["no order in 3 weeks","2 complaints"].map((t,i)=>K.chip(t,{x:1.4,z:-1.8+i*.5,fs:.15,up:false,fill:PC.paper}));
 const scale=K.st({icon:"scale",text:"how much? → ₹1,240 next month",x:-2.6,z:-1.6,w:1.8,h:1.1,fill:PC.paper,fs:.14});
 return (t,q)=>{past.forEach(p=>p.show(1));const s1=inS(q,1),s2=inS(q,2);nc.show(s1);cl.forEach(c=>c.show(s1));const f=ss(1.2,1.85,q);nc.at(lerp(0,1.8,f),lerp(-1.4,.6,f),f*.5+Math.sin(f*Math.PI)*.8);scale.show(s2)}}};

PAPER.recsys={out:["Things bought together","You add chips","So: try salsa"],b(K){
 const I=[["chips",-1.2,-.3],["salsa",.6,-1],["chai",-2.6,1],["rusk",-1.2,1.5],["bread",1.6,1.1],["butter",2.8,.2]];
 const N=I.map(([t,x,z])=>K.chip(t,{x,z,fs:.22,fill:PC.paper,up:true}));const links=[[0,1,"bought together 8,000×"],[2,3,""],[4,5,""]].map(([a,b,l])=>K.line([[I[a][1],I[a][2]],[I[b][1],I[b][2]]],{col:PC.grey,w:.07}));
 K.note("bought together 8,000×",-.1,-1.65,{fs:.3,col:PC.grey});const cart=K.st({icon:"cart",text:"your cart",x:-3,z:-1.3,w:1,h:1,fill:PC.sky,ic:PC.blue,fs:.15});
 const sug=K.st({icon:"star",text:"try salsa?",x:2.4,z:-1.6,w:1.2,h:1,fill:PC.butter,ic:PC.sun,fs:.17});const pl=K.note("people like you bought both",2.2,-.55,{fs:.3,col:PC.acc});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);links.forEach(l=>l.p(1));cart.show(s1);N[0].fillc(s1>.5?PC.sky:PC.paper);links[0].color(s2>.5?PC.acc:PC.grey);N[1].fillc(s2>.5?PC.butter:PC.paper);sug.show(s2);pl.show(s2)}}};

PAPER.vision={out:["A grid of coloured dots","Layers: edges, shapes, objects","Answer: banana, 97%"],b(K){
 const banana=(x,W,H,mode)=>{const n=10,c=W/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const u=i/n-.5,v=j/n-.5,d=Math.abs(Math.hypot(u+.1,v-.45)-.55);const on=d<.1&&u>-.35;
   if(mode===0){x.fillStyle=on?"#f2c94c":"#efe9de";x.fillRect(i*c+.01,j*c+.01,c-.02,c-.02)}else if(mode===1&&d<.12&&d>.06&&u>-.35){x.fillStyle=PC.blue;x.fillRect(i*c,j*c,c,c)}}};
 const sheets=[0,1].map(i=>K.st({x:-.8+i*0,z:0,w:2.4,h:2.4,up:false,fill:i?"#ffffff00":PC.paper,shape:i?"none":"rect",lay:i,draw(x,W,H){banana(x,W,H,i)}}));
 const s3=K.st({icon:"bag",text:"object?",x:-.8,z:0,w:1.2,h:1.2,fill:PC.butter,fs:.17});K.note("to a computer: just numbers",-.8,-1.7,{fs:.32});
 const box=K.ring(-.75,.1,1.1,.9,{col:PC.acc,turn:1,a0:0});const lab=K.chip("banana · 97% sure",{x:2.3,z:-.2,fs:.22,fill:PC.mint});const a=K.arrow([.6,-.2],[1.2,-.2]);
 const lay=["edges","shapes","objects"].map((t,i)=>K.chip(t,{x:-3,z:-.8+i*.7,fs:.18,up:false,fill:PC.sky}));
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);sheets[0].show(1);sheets[1].show(s1).at(-.8,0,s1*.35);lay.forEach((l,i)=>l.show(ss(.3+i*.25,.6+i*.25,q)));s3.show(ss(.9,1.3,q)*(1-s2)).at(-.8,0,.6);box.p(s2);a.p(s2);lab.show(s2)}}};

PAPER.precision={out:["Strict: sure, but misses some","More eager: catches more","Catch-all: misses little, false alarms"],b(K){
 const pts=[...Array(20)].map((_,i)=>[-2.4+(i%5)*1.2,-1.4+Math.floor(i/5)*.95]),fraud=[6,7,11,13];
 const P=pts.map(([x,z],i)=>K.st({icon:"card",x,z,w:.75,h:.55,up:false,fill:fraud.includes(i)?PC.peach:PC.paper,ic:fraud.includes(i)?PC.acc:PC.grey,shape:"rect"}));
 const ring=K.ring(-.6,0,1,1,{col:PC.blue,turn:1,a0:0,w:.08});const pr=K.chip("",{x:3.6,z:-1,fs:.2,w:2.2,up:false}),rc=K.chip("",{x:3.6,z:-.3,fs:.2,w:2.2,up:false});
 K.note("orange = real fraud",3.6,.6,{fs:.3,col:PC.acc});K.note("blue ring = flagged",3.6,1.2,{fs:.3,col:PC.blue});
 return (t,q)=>{const r=lerp(.6,2.6,q/2);ring.m.scale.set(r,1,r*.75);ring.m.position.set(-.6*(1-r)+.0,0,-.15*(1-r*.75));const cx=-.6,cz=-.15;
  let tp=0,fp=0;pts.forEach(([x,z],i)=>{const inR=Math.hypot((x-cx)/r,(z-cz)/(r*.75))<1;if(inR){fraud.includes(i)?tp++:fp++}P[i].m.position.y=inR?.12:.014});
  pr.text("precision "+Math.round(100*tp/Math.max(1,tp+fp))+"%");rc.text("recall "+Math.round(100*tp/4)+"%")}}};

PAPER.features={out:["Clues go in","Each clue gets a weight","Good clues, good guess"],b(K){
 const F=[["basket size",.8],["time of day",.6],["area",.9],["shirt colour",.05]].map(([t,w],i)=>[K.chip(t,{x:-2.7,z:-1.4+i*.85,fs:.18,w:1.8,up:false,fill:i===3?PC.stone:PC.sky}),w,i]);
 const L=F.map(([c,w,i])=>K.line([[-1.7,-1.4+i*.85],[.9,-.2]],{col:PC.blue,w:.02+w*.16}));const wl=F.map(([c,w,i])=>K.note(w>.1?"weight "+w:"≈ 0 (noise)",-.5,-1.55+i*.85+(i>1?.4:0)*0,{fs:.28,col:w>.1?PC.blue:PC.grey}));
 const out=K.st({icon:"clock",text:"delivery in 14 min",x:2.3,z:-.3,w:1.6,h:1.3,fill:PC.mint,ic:PC.teal,fs:.18});
 return (t,q)=>{F.forEach(([c],i)=>c.show(ss(i*.12,.3+i*.12,q+.4)));const s1=inS(q,1),s2=inS(q,2);L.forEach(l=>l.p(s1));wl.forEach(w=>w.show(s1));F[3][0].fillc(s2>.5?PC.stone:PC.sky);out.show(s2)}}};

PAPER.bias={out:["Lopsided examples","A case from the small group","A less reliable answer"],b(K){
 K.box({w:.3,h:1.2,d:.3,fill:PC.ink,x:0,z:-.4});const beam=K.box({w:5,h:.12,d:.5,fill:PC.stone,x:0,z:-.4,y:1.2});
 const met=[...Array(14)].map((_,i)=>K.st({icon:"person",x:-2.3+(i%5)*.35,z:-.4,w:.38,h:.42,shape:"none",ic:PC.blue}));const sm=[0,1].map(i=>K.st({icon:"person",x:1.9+i*.4,z:-.4,w:.38,h:.42,shape:"none",ic:PC.acc}));
 K.note("metro customers: 14,000",-1.7,.7,{fs:.3,col:PC.blue});K.note("small-town: 2,000",2.1,.7,{fs:.3,col:PC.acc});
 const nw=K.st({icon:"person",text:"new small-town customer",x:2.3,z:1.7,w:1.5,h:1.1,fill:PC.peach,fs:.14});const conf=K.chip("model: unsure ?",{x:-.3,z:1.8,fs:.2,fill:PC.butter});
 return (t,q)=>{const tilt=-.18;beam.g.rotation.z=tilt;met.forEach((m,i)=>{m.at(-2.3+(i%5)*.35,-.4+Math.floor(i/5)*.0,1.3-(-2.3+(i%5)*.35)*Math.tan(tilt)+Math.floor(i/5)*.42)});sm.forEach((m,i)=>m.at(1.9+i*.4,-.4,1.3-(1.9+i*.4)*Math.tan(tilt)));
  nw.show(inS(q,1));conf.show(inS(q,2)).y(Math.sin(t*5)*.06)}}};

PAPER.drift={out:["At launch: the map fits","The world slowly changes","A year on: retrain"],b(K){
 const map=K.st({x:-.6,z:0,w:4.4,h:3,up:false,fill:PC.paper,text:""});const road=[[-2.6,-1],[-1,.2],[.6,-.4],[1.5,1.2]];
 const old=K.line(road,{col:PC.blue,w:.1,y:.03}),now=K.line(road.map(([x,z],i)=>[x,z]),{col:PC.acc,w:.08,y:.035});
 const comp=K.st({icon:"store",text:"new rival shop",x:.6,z:.9,w:1.1,h:1,fill:PC.peach,fs:.13});const acc=K.st({text:"accuracy 92%",x:2.9,z:-1,w:2.2,h:.7,fill:PC.mint,fs:.2});
 const re=K.st({icon:"wrench",text:"retrain",x:2.9,z:.6,w:1,h:1,fill:PC.butter,fs:.17});K.note("blue: what the model learnt   orange: the world now",-.6,1.95,{fs:.28});
 const sh=[[-2.6,-1],[-1.2,.9],[.4,.3],[1.4,-.6]];
 return (t,q)=>{const k=ss(.2,1.9,q);old.p(1);const pts=road.map((p,i)=>[lerp(p[0],sh[i][0],k),lerp(p[1],sh[i][1],k)]);now.m.visible=false;if(K._k!==k){K._k=k;(K._d||[]).forEach(m=>{K.root.remove(m);m.geometry.dispose();m.material.dispose()});K._d=[K.line(pts,{col:PC.acc,w:.08,y:.035}).m]}
  comp.show(inS(q,1));acc.text("accuracy "+Math.round(lerp(92,71,k))+"%").fillc(k>.6?PC.peach:PC.mint);re.show(ss(1.7,2,q))}}};
