/* ===== Where it runs and stays up ===== */
PAPER.cloud={out:["People open the app","Over the internet","Onto rented computers"],b(K){
 const ph=[...Array(6)].map((_,i)=>K.st({icon:"phone",x:-3,z:-1.3+i*.62,w:.55,h:.7,shape:"circle",fill:PC.sky,ic:PC.blue}));
 const net=K.st({icon:"globe",text:"internet",x:-.9,z:.1,w:1.1,h:1.2,fill:PC.paper,ic:PC.blue,fs:.2});
 const dc=K.box({w:3,h:.12,d:3,fill:PC.stone,x:1.9,z:.1});K.note("cloud company",1.9,-1.75);
 const sv=[...Array(9)].map((_,i)=>K.box({w:.7,h:.7,d:.6,fill:i<3?PC.mint:PC.butter,icon:"server",ic:PC.teal,x:1.1+(i%3)*.8,z:-.8+Math.floor(i/3)*.9,y:.12}));
 const a1=K.arrow([-2.5,.1],[-1.6,.1]),a2=K.arrow([-.2,.1],[.3,.1]);const rn=K.note("rent more for the rush,\nhand back at night",1.9,2.2,{col:PC.teal});
 const m=K.chip("₹ pay for what you use",{x:-.9,z:1.6,up:false,fill:PC.butter});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);ph.forEach((p,i)=>p.show(i<2?1:ss(1.3+i*.08,1.6+i*.08,q)));net.show(s1);a1.p(s1);a2.p(s2);
  sv.forEach((b,i)=>b.show(i<3?s2:ss(1.5+i*.04,1.8+i*.04,q)));rn.show(ss(1.7,2,q));m.show(s2)}}};

PAPER.servers={out:["Devices send requests","To a computer that's always on","Too many? Add servers"],b(K){
 const dev=[["phone",-3,-1],["laptop",-3,.2],["phone",-3,1.4]].map(([ic,x,z])=>K.st({icon:ic,x,z,w:.8,h:.85,fill:PC.sky,ic:PC.blue,shape:"circle"}));
 const s1b=K.box({w:1.1,h:1.6,d:.9,fill:PC.mint,icon:"server",ic:PC.teal,x:1,z:-.5}),s2b=K.box({w:1.1,h:1.6,d:.9,fill:PC.mint,icon:"server",ic:PC.teal,x:2.5,z:.6});
 const lines=dev.map((_,i)=>K.arrow([-2.4,-1+i*1.2],[.3,-.4+i*.2],{w:.06,col:PC.grey}));const dots=[...Array(14)].map(()=>K.ball({r:.09,fill:PC.acc}));
 const on=K.note("always on, day and night",1,1.15,{col:PC.teal}),slow=K.chip("slow…",{x:1,z:-.5,y:1.8,fill:PC.peach});const add=K.note("add another server",2.5,2.05,{col:PC.acc});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);lines.forEach(l=>l.p(s1));on.show(s1*(1-s2));const n=Math.round(3+s2*11);
  dots.forEach((d,i)=>{d.visible=i<n&&s1>.3;const l=lines[i%3],f=(t*.5+i/n)%1;const [x,z]=l.pt(f);d.position.set(x,.12,z)});
  const busy=ss(1.2,1.6,q)*(1-ss(1.75,2,q));s1b.fill(busy>.5?PC.peach:PC.mint);slow.show(busy).y(Math.sin(t*4)*.05);s2b.show(ss(1.65,2,q));add.show(ss(1.7,2,q))}}};

PAPER.containers={out:["Code plus its tools","Sealed in one box","Same box, any server"],b(K){
 const items=[["doc","code",-1.2,-.4],["wrench","tools",0,-.6],["gear","settings",1.2,-.4]].map(([ic,t,x,z])=>K.st({icon:ic,text:t,x,z,w:.95,h:1.1,fill:PC.paper,fs:.19}));
 const box=K.box({w:3.6,h:1.4,d:1.4,fill:PC.blue,x:0,z:-.5});const lab=K.note("container",0,.6,{col:PC.blue});
 const ships=[-2.4,0,2.4].map(x=>K.box({w:2,h:.2,d:1.3,fill:PC.stone,x,z:1.8}));const sn=[["your laptop",-2.4],["test server",0],["cloud",2.4]].map(([t,x])=>K.note(t,x,2.75,{fs:.3}));
 const cs=[...Array(5)].map((_,i)=>K.box({w:.7,h:.45,d:.6,fill:PC.blue,x:[-2.4,0,2.4,-.75,.75][i],z:1.8,y:.2}));const k8=K.st({icon:"gear",text:"Kubernetes starts more",x:3.3,z:-.4,w:1.4,h:1.2,fill:PC.butter,fs:.17});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);items.forEach(i=>i.show(1-ss(.6,.95,q)));box.show(s1);box.g.position.y=(1-s1)*1.4;lab.show(s1);
  box.g.scale.setScalar(1-.75*s2);box.g.position.z=-.5;ships.forEach(s=>s.show(s2));sn.forEach(s=>s.show(s2));cs.forEach((c,i)=>c.show(i<3?ss(1.3,1.7,q):ss(1.75,2,q)));k8.show(ss(1.7,2,q));
  ships[0].g.position.x=-2.4;cs[3].g.position.x=-2.4+.0;cs[3].at(-1.75,1.8,.2);cs[4].at(1.75,1.8,.2)}}};

PAPER.scaling={out:["Normal day","Crowd grows, servers added","Peak: scaled vs not"],b(K){
 const P=[...Array(24)].map((_,i)=>K.st({icon:"person",x:-3.3+(i%6)*.48,z:-1.3+Math.floor(i/6)*.65,w:.45,h:.5,shape:"none",ic:PC.blue}));
 const S=[...Array(6)].map((_,i)=>K.box({w:.55,h:.9,d:.5,fill:PC.mint,icon:"server",ic:PC.teal,x:.3+(i%3)*.75,z:-1.1+Math.floor(i/3)*.9}));
 const bad=[0,1].map(i=>K.box({w:.55,h:.9,d:.5,fill:PC.peach,icon:"server",ic:PC.acc,x:.6+i*.75,z:1.7}));const fire=K.st({icon:"fire",x:.95,z:1.7,y:.95,w:.55,h:.55,shape:"none",ic:PC.acc});
 const g1=K.chip("fast ✓",{x:2.7,z:-.6,fill:PC.mint}),g2=K.chip("slow ✗",{x:2.7,z:1.7,fill:PC.peach});K.note("users",-2.1,-1.95);K.note("servers",1.05,-1.95);
 const n1=K.note("well scaled",1,.75,{fs:.3,col:PC.teal}),n2=K.note("poorly scaled",1,2.55,{fs:.3,col:PC.acc});
 return (t,q)=>{const n=Math.round(lerp(5,24,ss(0,2,q)));P.forEach((p,i)=>p.show(i<n?1:0));S.forEach((b,i)=>b.show(i<2?1:i<4?inS(q,1):inS(q,2)));
  const s2=inS(q,2);bad.forEach(b=>b.show(s2));fire.show(s2).y(Math.sin(t*6)*.05);g1.show(1);g2.show(s2);n1.show(s2);n2.show(s2)}}};

PAPER.uptime={out:["99%: 3.6 days down","Each nine cuts downtime","Each nine costs more"],b(K){
 const cal=K.st({x:-.9,z:-.1,w:4.2,h:1.8,up:false,fill:PC.paper,red:4,draw(x,W,H){const cw=(W-.4)/53,ch=(H-.5)/7;txt(x,"one year, one square per day",W/2,.2,.17,SANS,700,PC.ink);
   for(let i=0;i<365;i++){const c=Math.floor(i/7),r=i%7;x.fillStyle=i>=365-Math.ceil(this.red)?PC.acc:"#e9e2d4";if(i===364&&this.red<1){x.fillStyle="#e9e2d4";x.fillRect(.2+c*cw,.38+r*ch,cw*.85,ch*.85);x.fillStyle=PC.acc;x.fillRect(.2+c*cw,.38+r*ch,cw*.85*this.red,ch*.85);continue}x.fillRect(.2+c*cw,.38+r*ch,cw*.85,ch*.85)}}});
 const big=K.chip("down 3.6 days a year",{x:-.9,z:1.45,fill:PC.peach,fs:.24,w:3.4});const lbl=K.st({text:"99%",x:-.9,z:-1.75,w:1.5,h:.7,fill:PC.ink,tc:"#fff",fs:.34});
 const coins=[...Array(9)].map((_,i)=>K.can({r:.32,h:.12,fill:PC.sun,x:2.6,z:.3,y:i*.13}));const cn=K.note("engineering cost",2.6,1.3,{fs:.34});
 return (t,q)=>{const lvl=q<.5?0:q<1.5?1:2;lbl.text(["99%","99.9%","99.99%"][lvl]);big.text(["down 3.6 days a year","down 8.8 hours a year","down 53 minutes a year"][lvl]);
  cal.p.red=[3.65,.37,.04][lvl];cal.set("lvl",lvl);coins.forEach((c,i)=>c.show(i<[2,4,9][lvl]?1:0));cn.show(inS(q,2))}}};

PAPER.cdn={out:["You ask for a picture","Nearby copy: instant","No copy: the long trip"],b(K){
 const u=K.st({icon:"person",text:"you, Chennai",x:-3,z:.2,w:1.1,h:1.2,fill:PC.peach,fs:.18});
 const c=K.st({icon:"server",text:"nearby copy (CDN)",x:-1,z:-.9,w:1.3,h:1.25,fill:PC.mint,ic:PC.teal,fs:.16});
 const o=K.st({icon:"server",text:"main server, far away",x:3.1,z:-.4,w:1.4,h:1.35,fill:PC.stone,ic:PC.ink,fs:.16});
 const pic=K.chip("🥭 photo",{x:-1,z:-.1,up:false,fs:.18,fill:PC.butter});const ask=K.chip("mango photo?",{fs:.17,up:false});
 const near=K.arrow([-2.4,.1],[-1.6,-.35],{col:PC.teal}),far=K.arrow([-2.4,.6],[2.4,.3],{bend:-.12,col:PC.acc,dash:.2});
 const t1=K.chip("20 ms ⚡",{x:-1.9,z:1.05,fill:PC.mint,up:false}),t2=K.chip("400 ms 🐢",{x:.6,z:1.85,fill:PC.peach,up:false});const back=K.arrow([2.4,-.6],[-.3,-.95],{col:PC.grey,w:.05});
 const kept=K.chip("copy saved nearby",{x:-1,z:-1.9,fill:PC.mint,up:false,fs:.16});K.note("like milk in your fridge",0,2.6,{fs:.36});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);ask.show(1-s1*.999).at(-2.2,1);near.p(s1);t1.show(s1);pic.show(1);far.p(s2);t2.show(ss(1.5,2,q));back.p(ss(1.6,2,q));kept.show(ss(1.75,2,q));
  pic.text(q>1.4?"🍌 new photo?":"🥭 photo")}}};

PAPER.cicd={out:["A small change","Robots test it","Ship, watch, repeat"],b(K){
 const belt=K.box({w:7,h:.12,d:.9,fill:PC.stone,x:0,z:0});
 const st=[["pencil","write",-2.6],["robot","test",-.3],["rocket","ship",1.6],["eye","watch",3]].map(([ic,t,x])=>K.st({icon:ic,text:t,x,z:-1,w:1,h:1.1,fill:PC.butter,fs:.2}));
 const chg=K.box({w:.6,h:.45,d:.5,fill:PC.sky,x:-2.6,z:0,y:.12});const tk=[0,1,2].map(i=>K.chip("✓",{x:-.9+i*.6,z:.85,fs:.24,fill:PC.mint}));
 const users=[...Array(4)].map((_,i)=>K.st({icon:"person",x:2+i*.45,z:1.1,w:.45,h:.5,shape:"none",ic:PC.blue}));
 const loop=K.arrow([3,1.8],[-2.6,1.8],{bend:-.12,col:PC.teal});K.note("many times a day",.2,2.55,{col:PC.teal});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);const x=q<1?lerp(-2.6,-.3,ss(.2,1,q)):lerp(-.3,2.4,ss(1.2,2,q));chg.at(x,0,.12);
  tk.forEach((c,i)=>c.show(ss(.6+i*.15,.9+i*.15,q)));users.forEach(u=>u.show(s2));loop.p(ss(1.6,2,q));st[3].fillc(s2>.5?PC.mint:PC.butter)}}};

PAPER.monitoring={out:["Quiet, flat charts","Errors creep up","Alert fires, read the logs"],b(K){
 K.st({x:-.9,z:0,w:4,h:2.6,up:false,fill:PC.paper,text:""});K.note("errors per minute",-.9,-1.55,{fs:.3});
 const pts=[...Array(40)].map((_,i)=>{const x=-2.7+i*.09;return [x,.9-.03*Math.sin(i*1.3)]});const pts2=pts.map(([x,z],i)=>[x,i<20?z:z-Math.pow((i-20)/19,2)*1.7]);
 const calm=K.line(pts,{col:PC.teal,w:.07,y:.03});const rise=K.line(pts2.slice(19),{col:PC.acc,w:.07,y:.031});
 const lim=K.line([[-2.8,-.45],[1,-.45]],{dash:.14,col:PC.acc,w:.05,y:.03});K.note("alert line",.4,-.7,{fs:.3,col:PC.acc});
 const bell=K.st({icon:"bell",x:2.3,z:-1,w:.9,h:.9,shape:"circle",fill:PC.peach});
 const log=K.st({lines:[["21:02 ok",PC.grey],["21:03 ok",PC.grey],["21:04 payment timeout",PC.acc,"#fde1d3"],["21:04 payment timeout",PC.acc]],font:K.mono,fs:.16,wt:600,x:2.4,z:.6,fill:PC.paper,shape:"doc"});
 const ln=K.note("logs: the system's diary",2.4,1.75,{fs:.3});
 return (t,q)=>{calm.p(1);rise.p(ss(.3,1,q)*(.55+.45*inS(q,2)));const s2=inS(q,2);bell.show(s2).g.rotation.z=Math.sin(t*14)*.12*s2;log.show(ss(1.6,2,q));ln.show(ss(1.6,2,q))}}};

PAPER.incidents={out:["Alarm: users hit","On-call fixes, keeps people posted","Write down how to prevent it"],b(K){
 const R=2.1,pos=[[0,-R*.8],[R*1.2,R*.5],[-R*1.2,R*.5]];
 const st=[["bell","alert"],["laptop","on-call engineer"],["doc","what happened & how to stop it"]].map(([ic,t],i)=>K.st({icon:ic,text:t,x:pos[i][0],z:pos[i][1],w:1.4,h:1.3,fill:[PC.peach,PC.sky,PC.mint][i],fs:.16}));
 const a=[0,1,2].map(i=>K.arrow([pos[i][0]*.75,pos[i][1]*.75],[pos[(i+1)%3][0]*.75,pos[(i+1)%3][1]*.75],{bend:.25,col:PC.grey}));
 const mid=K.st({icon:"fire",text:"payments failing",x:0,z:.3,w:1.3,h:1.2,fill:PC.paper,ic:PC.acc,fs:.16});
 const upd=[0,1].map(i=>K.chip(i?"update 21:30":"update 21:10",{fs:.14,up:false,fill:PC.paper}));
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);st.forEach((s,i)=>s.show(i===0?1:inS(q,i)));a.forEach((l,i)=>l.p(inS(q,i+1)*(i<2?1:ss(1.7,2,q))));
  mid.icon(q<1.5?"fire":"check",q<1.5?PC.acc:PC.teal).text(q<1.5?"payments failing":"fixed");mid.g.scale.setScalar(q<1.5?1-.25*s1:1);
  upd.forEach((u,i)=>{const f=(t*.4+i*.5)%1;u.at(lerp(2.5,3.6,f),lerp(1,.2,f)).show(s1*(1-s2))})}}};

PAPER.backups={out:["The live data","Copies, on a schedule","Kept in another region"],b(K){
 const live=K.can({r:.6,h:1.1,fill:PC.sky,x:-2.4,z:-.2});K.note("live data",-2.4,.85);
 const copies=[...Array(5)].map((_,i)=>K.can({r:.3,h:.5,fill:PC.mint,x:-.9+i*.6,z:-.6}));const tl=K.line([[-1.2,0],[1.8,0]],{col:PC.grey});
 const ds=["Mon","Tue","Wed","Thu","Fri"].map((d,i)=>K.note(d,-.9+i*.6,.3,{fs:.26}));
 const river=K.line(K.bez([2.2,-2],[2.2,2.2],.15),{col:PC.blue,w:.18}),reg=K.note("another region",3.3,-1.6,{fs:.32,col:PC.blue});
 const far=[...Array(3)].map((_,i)=>K.can({r:.3,h:.5,fill:PC.mint,x:3.1,z:-.6+i*.75}));
 const boom=K.st({icon:"fire",x:-2.4,z:-.2,y:1.1,w:.8,h:.8,shape:"none",ic:PC.acc}),safe=K.chip("data survives ✓",{x:3.1,z:1.85,fill:PC.mint});
 return (t,q)=>{live.show(1);const s1=inS(q,1),s2=inS(q,2);copies.forEach((c,i)=>c.show(ss(.2+i*.15,.5+i*.15,q)*(1-s2*.6)));tl.p(s1);ds.forEach(d=>d.show(s1));
  river.p(s2);reg.show(s2);far.forEach((c,i)=>c.show(ss(1.3+i*.15,1.6+i*.15,q)));boom.show(ss(1.75,1.95,q));safe.show(ss(1.8,2,q))}}};

PAPER.queues={out:["A slow job arrives","It joins the queue","Workers pick jobs one by one"],b(K){
 const req=K.st({icon:"mail",text:"send 10,000 receipts",x:-3,z:-.6,w:1.5,h:1.3,fill:PC.sky,ic:PC.blue,fs:.16});
 const tok=K.chip("✓ done for you, token #27",{x:-3,z:.6,fs:.16,fill:PC.mint});
 const jobs=[...Array(8)].map((_,i)=>K.box({w:.4,h:.5,d:.12,fill:PC.paper,x:-1.3+i*.42,z:0}));K.line([[-1.6,.35],[2,.35]],{col:PC.grey});K.note("queue",.2,.85);
 const wk=[0,1].map(i=>K.st({icon:"robot",text:"worker",x:2.9,z:-1+i*1.6,w:.9,h:1,fill:PC.butter,fs:.17}));const done=K.chip("sent: 0",{x:2.9,z:2,up:false,fill:PC.mint});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);tok.show(s1);const tk=s2*t*.9;
  jobs.forEach((j,i)=>{const sh=s2>0?((i-tk)%8+8)%8:i;const x=-1.3+sh*.42;j.show(ss(.2+i*.06,.6+i*.06,q)).at(x,0,sh<.4&&s2>0?.3:0)});done.text("sent: "+(s2>0?Math.floor(tk*1250).toLocaleString():"0"));done.show(s2);wk.forEach(w=>w.show(s2).y(Math.abs(Math.sin(t*5))*.06*s2))}}};

PAPER.gpus={out:["Small model, few chips","Bigger model, many GPUs","Biggest: whole data centres"],b(K){
 const cpu=K.st({icon:"chip",text:"2 chips",x:-2.6,z:-.4,w:1.3,h:1.3,fill:PC.paper,fs:.2,ic:PC.blue});const sm=K.note("small model",-2.6,.75);
 const g=[...Array(16)].map((_,i)=>K.box({w:.32,h:.12,d:.32,fill:PC.blue,x:-.3+(i%4)*.42,z:-1.1+Math.floor(i/4)*.42}));K.note("GPUs: many sums at once",.33,.75,{fs:.33});
 const dc=[...Array(12)].map((_,i)=>K.box({w:.5,h:.9,d:.4,fill:PC.stone,icon:"server",ic:PC.blue,x:2.2+(i%4)*.55,z:-1.2+Math.floor(i/4)*.7}));
 const pw=K.st({icon:"bolt",x:3,z:1.3,w:.8,h:.8,shape:"circle",fill:PC.butter}),cost=K.chip("₹₹₹ to train and run",{x:3,z:2.1,up:false,fill:PC.peach});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);sm.show(1);g.forEach((b,i)=>{b.show(s1);b.g.position.y=s1>.5?Math.max(0,Math.sin(t*6+i))*.12:0;b.fill(s1>.5&&Math.sin(t*6+i)>.5?PC.acc:PC.blue)});
  dc.forEach((b,i)=>b.show(ss(1.2+i*.05,1.5+i*.05,q)));pw.show(s2);cost.show(ss(1.7,2,q))}}};
