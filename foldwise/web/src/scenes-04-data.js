/* ===== Data and numbers ===== */
PAPER.data={out:["Every action makes a record","Records are stored","Read to answer questions"],b(K){
 const acts=[["thumb","tap"],["cart","order"],["warn","complaint"]].map(([ic,t],i)=>K.st({icon:ic,text:t,x:-3,z:-1.3+i*1.2,w:.95,h:1,fill:[PC.sky,PC.mint,PC.peach][i],fs:.17}));
 const recs=[...Array(9)].map((_,i)=>K.chip(["tap · 9:41 · user 42","order #812 · ₹420","late delivery · Pune"][i%3],{fs:.13,up:false,fill:PC.paper,w:1.7}));
 const db=K.can({r:.7,h:1.3,fill:PC.sky,x:.3,z:-.2});K.note("database",.3,.95);
 const dash=K.st({icon:"chart",text:"top seller yesterday: mangoes",x:2.8,z:-.4,w:1.6,h:1.6,fill:PC.butter,fs:.16});const a=K.arrow([1.1,-.2],[1.95,-.3],{col:PC.teal});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);acts.forEach(x=>x.show(1));recs.forEach((r,i)=>{const f=((t*.3+i/9)%1),src=i%3;r.at(lerp(-2.2,s1>.5?-.3:-1.2,f),lerp(-1.3+src*1.2,-.2,f*s1)).show(1-s1*f*.9*(f>.85?1:0))});db.show(s1);a.p(s2);dash.show(s2)}}};

PAPER.abtest={out:["Split visitors at random","Both go visit, click, buy","The numbers pick a winner"],b(K){
 const crowd=K.st({icon:"people",text:"visitors",x:-3.1,z:0,w:1.1,h:1.1,fill:PC.paper,fs:.18});const coin=K.st({icon:"coin",x:-1.7,z:0,w:.6,h:.6,shape:"none",ic:PC.sun});
 const A=K.st({icon:"phone",text:"A: green button",x:.1,z:-1.1,w:1.4,h:1.2,fill:PC.mint,ic:PC.teal,fs:.16}),B=K.st({icon:"phone",text:"B: orange button",x:.1,z:1.1,w:1.4,h:1.2,fill:PC.peach,ic:PC.acc,fs:.16});
 const a1=K.arrow([-1.4,-.2],[-.7,-.9]),a2=K.arrow([-1.4,.2],[-.7,.9]);
 const ba=K.box({w:.5,h:1,d:.5,fill:PC.teal,x:2.2,z:-1.1}),bb=K.box({w:.5,h:1,d:.5,fill:PC.acc,x:2.2,z:1.1}),la=K.note("0 buys",3,-1.1,{fs:.3,w:1.3}),lb=K.note("0 buys",3,1.1,{fs:.3,w:1.3});
 const win=K.st({icon:"star",text:"B wins",x:3.4,z:0,w:1,h:.95,fill:PC.butter,fs:.18,ic:PC.sun});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);coin.g.rotation.y=t*4;a1.p(1);a2.p(1);const k=ss(.6,2,q);ba.show(s1).hgt(.1+1.1*k);bb.show(s1).hgt(.1+1.5*k);
  la.text(Math.round(40*k)+" buys").show(s1);lb.text(Math.round(55*k)+" buys").show(s1);win.show(ss(1.7,2,q))}}};

PAPER.sql={out:["A plain question","Written as exact SQL","The database answers"],b(K){
 const qb=K.chip("How many orders came from Pune last week?",{x:0,z:-1.8,fs:.19,up:false,fill:PC.butter});
 const sq=K.st({lines:[["SELECT COUNT(*)",PC.blue],["FROM orders",PC.ink],["WHERE city = 'Pune'",PC.teal],["  AND week = last_week",PC.acc]],font:K.mono,wt:700,fs:.2,x:-1.5,z:-.2,up:false,fill:PC.paper,lay:1});
 const tb=K.st({rows:[["order","city","week"],["#901","Pune","last"],["#902","Delhi","last"],["#903","Pune","last"],["#904","Pune","this"]],x:1.9,z:-.2,w:2.4,h:1.8,fs:.16,up:false,fill:PC.paper,hi:[]});
 const ans=K.st({rows:[["count"],["1,284"]],x:1.9,z:1.55,w:1.2,h:.8,fs:.2,up:false,fill:PC.mint});const a=K.arrow([.2,-.2],[.6,-.2]);
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);sq.show(s1);tb.show(s1);a.p(s1);tb.set("hi",s2>.4?[0,"#d5eee5",0,"#d5eee5",0]:[]);ans.show(ss(1.6,2,q))}}};

PAPER.warehouse={out:["Scattered across apps","Pipelines collect and tidy","One warehouse, one place"],b(K){
 const S=[["phone","app clicks"],["person","CRM"],["globe","ad spend"],["card","payments"]].map(([ic,t],i)=>K.st({icon:ic,text:t,x:-3.1,z:-1.6+i*1.05,w:1,h:.9,fill:[PC.sky,PC.peach,PC.butter,PC.mint][i],fs:.15}));
 const pipes=S.map((_,i)=>K.line(K.bez([-2.5,-1.6+i*1.05],[-.6,0],.1*(i-1.5)),{col:PC.blue,w:.1}));
 const clean=K.st({icon:"filter",text:"clean + tidy",x:-.1,z:-.1,w:1,h:1,fill:PC.paper,ic:PC.blue,fs:.15});
 const wh=K.box({w:1.8,h:1.3,d:1.4,fill:PC.stone,icon:"db",ic:PC.blue,x:2.1,z:-.3});K.note("warehouse",2.1,.85);const out=K.line([[.45,0],[1.15,0]],{col:PC.blue,w:.14});
 const drops=[...Array(8)].map(()=>K.ball({r:.08,fill:PC.blue}));const an=K.st({icon:"chart",text:"analyst",x:2.1,z:1.85,w:1,h:.95,fill:PC.butter,fs:.15});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);pipes.forEach(p=>p.p(s1));clean.show(s1);out.p(s2);wh.show(s2);an.show(ss(1.6,2,q));
  drops.forEach((d,i)=>{d.visible=s1>.5;const f=(t*.4+i/8)%1;const [x,z]=pipes[i%4].pt(f);d.position.set(x,.1,z)})}}};

PAPER.events={out:["A user taps","Logged: what, who, when","Events become charts"],b(K){
 const ph=K.st({icon:"phone",text:"Add to cart",x:-3,z:-.5,w:1.2,h:1.5,fill:PC.sky,ic:PC.blue,fs:.17});const tap=K.st({icon:"thumb",x:-2.6,z:.5,w:.6,h:.6,shape:"none"});
 const tl=K.line([[-2.1,.6],[2,.6]],{col:PC.grey});const E=["app opened","viewed mango","added_to_cart","payment failed"].map((e,i)=>K.st({lines:[[e,i===3?PC.acc:PC.ink],["user 42 · 9:4"+(i+1),PC.grey]],fs:.14,x:-1.5+i*1.1,z:-.2,up:false,fill:PC.paper,lay:1}));
 const steps=[...Array(4)].map((_,i)=>K.note("👣",-1.5+i*1.1,1,{fs:.3}));const ch=K.st({icon:"chart",text:"where people get stuck",x:2.9,z:-.3,w:1.3,h:1.5,fill:PC.butter,fs:.15});const a=K.arrow([2.1,.6],[2.6,.3]);
 return (t,q)=>{tap.show(1).y(Math.abs(Math.sin(t*3))*.1);const s1=inS(q,1);tl.p(s1);E.forEach((e,i)=>e.show(ss(.3+i*.17,.6+i*.17,q)));steps.forEach((s,i)=>s.show(ss(.3+i*.17,.6+i*.17,q)));a.p(inS(q,2));ch.show(inS(q,2))}}};

PAPER.metrics={out:["Pick a few health numbers","Track them every week","The trend tells the story"],b(K){
 const M=[["active users",PC.blue,[3,3.2,3.1,3.4,3.8,4.2]],["repeat buyers",PC.teal,[2,2.1,2,2.4,2.8,3]],["churn",PC.acc,[2.4,2.5,2.4,2,1.6,1.4]]];
 const cards=M.map(([n,c],i)=>K.st({x:-2.3+i*2.3,z:0,w:2.1,h:1.9,up:false,fill:PC.paper,text:""}));const nm=M.map(([n,c],i)=>K.note(n,-2.3+i*2.3,-1.25,{fs:.32,col:c}));
 const ln=M.map(([n,c,v],i)=>K.line(v.map((y,k)=>[-3.1+i*2.3+k*.32,.6-(y-2)*.45]),{col:c,w:.07,y:.03}));const ch=K.line([[-2.1,-.8],[-2.1,.9]],{dash:.1,col:PC.grey,w:.04});
 const ar=M.map(([n,c],i)=>K.chip(["↑ up 30%","↑ up 50%","↓ down 40%"][i],{x:-2.3+i*2.3,z:1.4,fs:.18,up:false,fill:c===PC.acc?PC.mint:PC.mint}));const cn=K.note("new checkout shipped",-.2,2.1,{fs:.32,col:PC.grey});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);ln.forEach(l=>l.p(.15+.85*ss(.3,1.6,q)));ar.forEach(a=>a.show(s2));ch.p(s2);ch.m.position.x=0;cn.show(s2)}}};

PAPER.funnel={out:["Count people at each step","Find the big drop","Fix it, more get through"],b(K){
 const st=[["visit",1000],["add to cart",300],["pay",90]];const bars=st.map(([n],i)=>K.box({w:3*1,h:.4,d:.8,fill:[PC.sky,PC.butter,PC.mint][i],x:0,z:-1.2+i*1.15}));
 const lb=st.map(([n,v],i)=>K.note(n+": "+v,-2.9,-1.2+i*1.15,{fs:.32}));
 const leaks=[0,1].map(i=>[...Array(4)].map(()=>K.ball({r:.07,fill:PC.blue})));const big=K.ring(1.5,.45,.9,.35,{col:PC.acc}),bn=K.note("biggest leak",2.9,.45,{fs:.3,col:PC.acc});
 const patch=K.chip("fix: save card",{x:1.5,z:.45,fs:.15,fill:PC.mint,up:false,lay:2});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);const v=[1000,300,lerp(90,160,s2)];bars.forEach((b,i)=>{b.show(1);b.m.scale.x=v[i]/1000*1.4});lb[2].text("pay: "+Math.round(v[2]));
  leaks.forEach((L,i)=>L.forEach((d,k)=>{const f=(t*.6+k/4)%1;d.visible=!(i===1&&s2>.6);d.position.set(lerp(.6,2.2,f)*(i?.6:1.6)/1.6+.4,.3-f*.3,-1.2+i*1.15+.55+f*.2)}));big.p(s1*(1-s2));bn.show(s1*(1-s2));patch.show(s2)}}};

PAPER.dashboards={out:["Key numbers on one screen","It updates through the week","Glance: what moved"],b(K){
 const board=K.box({w:5,h:2.4,d:.2,fill:PC.ink,x:0,z:-1});const day=K.chip("Monday",{x:0,z:-.6,y:2.45,fs:.2,fill:PC.butter});
 const T=[["sales",[12,15,19]],["signups",[340,410,520]],["complaints",[48,41,22]]].map(([n,v],i)=>[K.st({text:n,x:-1.6+i*1.6,z:-.85,y:1.3,w:1.4,h:.45,fill:PC.ink,tc:"#fff",fs:.19,lean:0}),K.st({text:"",x:-1.6+i*1.6,z:-.85,y:.35,w:1.4,h:.9,fill:PC.paper,fs:.3,lean:0}),v]);
 const eye=K.st({icon:"eye",text:"anyone can glance",x:0,z:1.4,w:1.6,h:1,fill:PC.paper,fs:.16});
 return (t,q)=>{const d=Math.round(q);day.text(["Monday","Wednesday","Friday"][d]);T.forEach(([n,c,v],i)=>{const val=v[d];c.text((i===0?"₹"+val+"L":String(val))+(d>0?(i===2?" ↓":" ↑"):"")).fillc(d===2?(i===2?PC.mint:PC.mint):PC.paper)});eye.show(inS(q,2))}}};

PAPER.stats={out:["50 users: huge error bars","More users: it settles","50,000: you can trust it"],b(K){
 K.line([[-2.5,1.6],[2.6,1.6]],{col:PC.ink,w:.05});K.note("conversion rate",0,2.15,{fs:.32});
 const A=K.box({w:.12,h:.3,d:.12,fill:PC.teal}),B=K.box({w:.12,h:.3,d:.12,fill:PC.acc});const ea=K.box({w:1,h:.08,d:.1,fill:PC.teal,x:0,z:-.5}),eb2=K.box({w:1,h:.08,d:.1,fill:PC.acc,x:0,z:.5});
 const la=K.note("A",-3,-.5,{col:PC.teal}),lb=K.note("B",-3,.5,{col:PC.acc});const n=K.chip("50 users",{x:0,z:-1.7,fs:.22,up:false});
 const crowd=[...Array(30)].map((_,i)=>K.st({icon:"person",x:-2.8+(i%10)*.6,z:-2.6-Math.floor(i/10)*.4,w:.32,h:.35,shape:"none",ic:PC.grey}));const v=K.note("overlap: can't tell",1.5,1.05,{fs:.3,col:PC.acc});
 return (t,q)=>{const w=[3.6,1.1,.25][Math.round(q)]*1;const wl=lerp(lerp(3.6,1.1,ss(0,1,q)),.25,ss(1,2,q));A.at(-.3,-.5,0);B.at(.55,.5,0);ea.m.scale.x=wl;eb2.m.scale.x=wl;ea.at(-.3,-.5,.1);eb2.at(.55,.5,.1);
  n.text(["50 users","5,000 users","50,000 users"][Math.round(q)]);crowd.forEach((c,i)=>c.show(i<[3,12,30][Math.round(q)]?1:0));v.text(q<1.5?"overlap: can't tell":"no overlap: B is better").set("tc",q<1.5?PC.acc:PC.teal)}}};

PAPER.dataquality={out:["Messy: duplicates, blanks, errors","Clean it up","Clean data you can trust"],b(K){
 const R=[["Priya Sharma","Pune","29"],["priya s.","pune","29"],["P. Sharma","—","29"],["Ravi K","Delhi","230"]];
 const rows=R.map((r,i)=>K.st({rows:[r],x:-1.4,z:-1.2+i*.62,w:3.2,h:.5,fs:.18,up:false,fill:i===0?PC.paper:PC.peach,head:false,lay:i===0?3:0}));
 const flags=["duplicate","duplicate","blank","age 230?"].map((t,i)=>K.chip(t,{x:1,z:-1.2+i*.62,fs:.15,up:false,fill:PC.butter}));
 const ch=K.st({icon:"chart",text:"reports + AI ✓",x:2.7,z:.6,w:1.3,h:1.3,fill:PC.mint,ic:PC.teal,fs:.16});K.note("garbage in, garbage out",-1,1.8,{col:PC.acc});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);flags.forEach((f,i)=>f.show(i===0?0:inS(q,0)*(1-s2)));
  rows.forEach((r,i)=>{const dup=i===1||i===2;r.at(-1.4,dup?lerp(-1.2+i*.62,-1.2,s1):-1.2+(i===3?lerp(3,1,s1):0)*.62,dup?.0:0).show(dup?1-ss(1,1.6,q):1);if(i===3)r.set("rows",[s1>.6?["Ravi K","Delhi","23"]:R[3]]).fillc(s1>.6?PC.paper:PC.peach)});ch.show(s2)}}};
