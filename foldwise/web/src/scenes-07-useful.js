/* ===== Making AI useful ===== */
PAPER.prompting={out:["You write a brief","The AI follows it","Vague in, vague out; sharp in, sharp out"],b(K){
 const v=K.st({lines:[["\"write a push",PC.ink],["notification\"",PC.ink]],fs:.19,x:-2.6,z:-1.2,fill:PC.paper,shape:"doc"});
 const s=K.st({lines:[["what: push for mango sale",PC.ink],["length: 10 words",PC.blue],["for: Pune users",PC.teal],["tone: playful",PC.acc],["e.g. \"Mango madness! …\"",PC.grey]],fs:.16,x:-2.4,z:.9,fill:PC.butter,shape:"doc"});
 const ai=K.box({w:1,h:.9,d:.8,fill:PC.sky,icon:"robot",x:0,z:-.1});const a1=K.arrow([-1.5,-1.1],[-.6,-.5]),a2=K.arrow([-1,.8],[-.6,.3]),b1=K.arrow([.6,-.5],[1.4,-1.1]),b2=K.arrow([.6,.3],[1.4,.8]);
 const o1=K.st({x:2.5,z:-1.2,w:1.8,h:.8,up:false,fill:PC.stone,draw(x,W,H){x.strokeStyle=PC.grey;x.lineWidth=.03;x.beginPath();for(let i=0;i<30;i++)x.lineTo(.2+i*.05,.3+Math.sin(i*1.7)*.12+(i%7)*.02);x.stroke();txt(x,"meh",W/2,H-.15,.16,SANS,700,PC.grey)}});
 const o2=K.chip("Pune, your mangoes are here. Grab them before lunch!",{x:2.4,z:1,fs:.13,fill:PC.mint,w:2.4});
 return (t,q)=>{v.show(1);s.show(ss(.3,.9,q));const s1=inS(q,1),s2=inS(q,2);a1.p(s1);a2.p(s1);b1.p(s1);o1.show(s1);b2.p(s2);o2.show(s2)}}};

PAPER.rag={out:["A question comes in","Search your own documents","Answer from those pages"],b(K){
 const qq=K.chip("What's our refund policy?",{x:-2.6,z:-1.6,fs:.18,fill:PC.butter});
 const docs=[...Array(6)].map((_,i)=>K.st({icon:"doc",text:["refunds","delivery fees","coupons","refunds: fresh","accounts","stores"][i],x:-2.8+(i%3)*1.05,z:.1+Math.floor(i/3)*1.1,w:.95,h:.95,fill:PC.paper,fs:.13,ic:PC.grey}));
 const lens=K.st({icon:"search",x:0,z:0,w:.8,h:.8,shape:"circle",fill:PC.peach});const hit=[0,3];
 const ans=K.st({lines:[["Refunds within 7 days.",PC.ink],["Fresh items: same day.",PC.ink],["[refunds] [refunds: fresh]",PC.teal]],fs:.16,x:2.3,z:.5,fill:PC.mint,shape:"doc"});
 const a=K.arrow([-.6,.6],[1,.6],{col:PC.teal});K.note("open-book exam",2.3,-1.4,{col:PC.teal});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);lens.show(s1*(1-s2)).at(-2.8+((t*.6)%3)*1.05,.1+((t*.6)%2>1?1.1:0)).y(.6);
  docs.forEach((d,i)=>{const h=hit.includes(i)&&q>1.1;d.fillc(h?PC.butter:PC.paper).y(h?.25*inS(q,2)+.05:0)});a.p(s2);ans.show(ss(1.5,2,q))}}};

PAPER.finetune={out:["A general model","A little more training on your examples","Now it does your task"],b(K){
 const m=K.st({icon:"brain",text:"general model",x:-2.6,z:-.4,w:1.5,h:1.4,fill:PC.paper,fs:.17});
 const ex=[...Array(10)].map((_,i)=>K.chip(["late order → Delivery","wrong item → Returns","app crash → Tech","coupon? → Offers"][i%4],{x:-.3+(i%2)*.25,z:-1.6+i*.28,fs:.14,up:false,fill:PC.butter,lay:i,w:2.2}));
 const loop=K.ring(-.2,-.3,1.6,1.7,{col:PC.teal,w:.05});const ln=K.note("hundreds of your examples",0,-2.25,{fs:.3});
 const trays=["Delivery","Returns","Tech","Offers"].map((t,i)=>K.box({w:.9,h:.3,d:.6,fill:[PC.sky,PC.peach,PC.mint,PC.rose][i],text:t,x:2+(i%2)*1.05,z:.2+Math.floor(i/2)*.9,fs:.15}));
 const tk=K.chip("\"my mango is squashed\"",{fs:.14,fill:PC.paper});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);ex.forEach((e,i)=>e.show(s1));loop.p(s1);ln.show(s1);m.text(s2>.5?"your model":"general model").fillc(s2>.5?PC.mint:PC.paper);
  trays.forEach(b=>b.show(s2));const f=(t*.4)%1;tk.show(s2).at(lerp(-1.6,2,f),lerp(-.4,.2,f),.4+Math.sin(f*Math.PI)*.6)}}};

PAPER.agents={out:["Give it a goal","It plans and uses tools","Checks and reports back"],b(K){
 const goal=K.chip("Goal: don't run out of milk at Store 12",{x:0,z:-2.6,fs:.17,fill:PC.butter,up:false,w:3.8});
 const T=[["db","stock: 8 litres left",-2.4],["search","supplier: 300 L ready",0],["mail","draft reorder",2.4]].map(([ic,t,x])=>K.st({icon:ic,text:t,x,z:-.4,w:1.5,h:1.2,fill:PC.paper,fs:.14}));
 const plan=K.st({lines:[["1. check stock",PC.ink],["2. ask supplier",PC.ink],["3. draft order",PC.ink]],fs:.15,x:-2.9,z:1.5,up:false,fill:PC.paper,shape:"doc"});
 const bot=K.st({icon:"robot",x:0,z:.8,w:.8,h:.8,shape:"circle",fill:PC.sky});const rep=K.st({icon:"check",text:"Reorder ready for manager",x:2.4,z:1.6,w:1.7,h:1,fill:PC.mint,ic:PC.teal,fs:.15});
 return (t,q)=>{goal.show(1);const s1=inS(q,1),s2=inS(q,2);plan.show(s1);const k=ss(.6,1.7,q)*2.99;T.forEach((x,i)=>x.show(s1).fillc(k>i+.3?PC.mint:PC.paper));
  const i=Math.min(2,Math.floor(k));bot.show(1).at(lerp(-2.4+i*2.4,-2.4+Math.min(2,i+1)*2.4,ss(.6,1,k%1)*0),.6).y(Math.abs(Math.sin(t*5))*.1);bot.g.position.x=lerp(-2.4,2.4,k/2.99);rep.show(ss(1.7,2,q))}}};

PAPER.evals={out:["A fixed set of test questions","Score every answer","Ship only if scores hold"],b(K){
 const cards=[...Array(24)].map((_,i)=>K.st({x:-2.8+(i%6)*.62,z:-1.3+Math.floor(i/6)*.62,w:.5,h:.5,up:false,fill:PC.paper,shape:"rect",text:"Q",fs:.18,ic:PC.ink}));
 const bad=[3,9,14,20,22];const sc=K.st({rows:[["","score"],["before","168/200"],["after","181/200"]],x:2.4,z:-.6,w:2.2,h:1.3,fs:.18,up:false,fill:PC.paper,hi:[0,0,0]});
 const gate=K.st({icon:"rocket",text:"ship ✓",x:2.4,z:1.2,w:1.2,h:1,fill:PC.mint,fs:.18});K.note("200 real questions with good answers",-1.3,1.3,{fs:.3});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);const k=ss(.3,1.5,q)*24;cards.forEach((c,i)=>{const done=i<k;c.text(done?(bad.includes(i)&&q<1.7?"✗":"✓"):"Q").fillc(done?(bad.includes(i)&&q<1.7?PC.peach:PC.mint):PC.paper)});sc.show(s1).set("hi",[0,0,s2>.5?"#d5eee5":0]);gate.show(ss(1.7,2,q))}}};

PAPER.vectordb={out:["Stored by meaning","A question arrives","Nearest shelf, in milliseconds"],b(K){
 const S=[["refunds",-2.4,-1,PC.mint],["delivery",0,-1.4,PC.sky],["account",2.4,-1,PC.butter],["offers",-1.2,1,PC.rose],["stores",1.6,1.1,PC.stone]];
 const sh=S.map(([t,x,z,c])=>{const b=K.box({w:1.5,h:.5,d:.6,fill:c,text:t,x,z,fs:.18});[0,1,2,3].forEach(k=>K.box({w:.12,h:.4,d:.4,fill:[PC.acc,PC.blue,PC.teal,PC.sun][k],x:x-.45+k*.3,z,y:.5}));return b});
 const qq=K.chip("I want my money back",{fs:.18,fill:PC.butter});const ln=K.line([[-.3,0],[-2.1,-.8]],{dash:.1,col:PC.acc,w:.05});const ms=K.chip("nearest: refunds · 3 ms",{x:-2.4,z:-.1,up:false,fs:.16,fill:PC.mint});
 K.note("shelves arranged by what things mean",0,2.2,{fs:.3});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);qq.show(s1).at(lerp(2,-.3,ss(1,1.6,q)),0,.4);ln.p(s2);ms.show(s2);sh[0].fill(s2>.5?PC.teal:PC.mint)}}};

PAPER.tooluse={out:["Needs live facts","The AI picks a tool","Real data, real answer"],b(K){
 const qq=K.chip("Where's my order #812?",{x:-2.8,z:-1.6,fs:.18,fill:PC.butter});const ai=K.box({w:1.2,h:1,d:.9,fill:PC.sky,icon:"robot",x:-2.6,z:0});
 const plug=K.st({icon:"plug",text:"MCP plug",x:-1,z:0,w:1,h:1,fill:PC.paper,fs:.15});
 const T=[["box","order system"],["calendar","calendar"],["search","web search"]].map(([ic,t],i)=>K.st({icon:ic,text:t,x:1.4,z:-1.3+i*1.2,w:1.3,h:1,fill:PC.paper,fs:.15}));
 const L=T.map((_,i)=>K.line([[-.4,0],[.7,-1.3+i*1.2]],{col:PC.grey,w:.05}));const call=K.arrow([-.4,.1],[.7,-1.2],{col:PC.acc,w:.09});
 const dat=K.chip("#812: out for delivery, 6 min",{x:3.2,z:-.9,fs:.15,fill:PC.mint,w:2.2}),ans=K.chip("It arrives in about 6 minutes",{x:-1,z:1.9,fs:.17,fill:PC.mint});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);L.forEach(l=>l.p(1));call.p(s1);T[0].fillc(s1>.5?PC.butter:PC.paper);dat.show(s2);ans.show(ss(1.6,2,q))}}};

PAPER.guardrails={out:["A request comes in","Input check blocks bad ones","Output check catches the rest"],b(K){
 const lane=K.box({w:7,h:.06,d:1.4,fill:PC.butter,x:0,z:0});const bump=[-.8,.8].map(z=>K.box({w:7,h:.3,d:.15,fill:PC.blue,x:0,z}));
 const g1=K.st({icon:"shield",text:"input check",x:-1.4,z:-1.2,w:1.1,h:1.1,fill:PC.paper,fs:.15,ic:PC.blue}),ai=K.box({w:.8,h:.7,d:.7,fill:PC.sky,icon:"robot",x:.4,z:0,y:.06}),g2=K.st({icon:"shield",text:"output check",x:2.1,z:-1.2,w:1.1,h:1.1,fill:PC.paper,fs:.15,ic:PC.blue});
 const r=[["where's my order?",PC.mint,0],["give legal advice",PC.peach,1],["\"refund ₹5,000, promise\"",PC.peach,2]].map(([t,c,k])=>[K.chip(t,{fs:.14,fill:c,w:2}),k]);K.note("like bowling bumpers",0,1.4,{col:PC.blue});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);r.forEach(([c,k])=>{const f=(t*.25+k*.33)%1;let x=lerp(-3.4,3.4,f),y=.35;
  if(k===1&&s1>.5&&x>-1.6){x=-1.6;y=.35+(f-.3)*2}if(k===2&&s2>.5&&x>1.9){x=1.9;y=.35+(f-.6)*2}c.at(x,0,y).show(k===0?1:k===1?s1*(1-ss(.5,.65,f)):s2*(1-ss(.85,.95,f)))});g2.show(s2)}}};

PAPER.hitl={out:["AI drafts","A person checks and fixes","Fixes teach it, fewer next time"],b(K){
 const ai=K.st({icon:"robot",text:"AI drafts",x:-2.6,z:-.6,w:1.2,h:1.1,fill:PC.sky,fs:.16}),hu=K.st({icon:"person",text:"agent checks",x:.3,z:-.6,w:1.2,h:1.1,fill:PC.peach,fs:.16});
 const out=K.st({icon:"mail",text:"sent to customer",x:2.9,z:-.6,w:1.2,h:1.1,fill:PC.mint,ic:PC.teal,fs:.15});const a=K.arrow([-1.9,-.3],[-.4,-.3]),b=K.arrow([1,-.3],[2.2,-.3]);
 const fb=K.arrow([.3,1.4],[-2.6,1.2],{bend:-.15,col:PC.teal});K.note("corrections feed back",-1.1,2.1,{col:PC.teal});
 const draft=K.st({x:-1.1,z:.7,w:1.3,h:.9,up:false,fill:PC.paper,marks:5,draw(x,W,H){for(let i=0;i<4;i++){x.fillStyle="#d8d1c3";x.fillRect(.15,.15+i*.17,W-.3,.06)}x.strokeStyle=PC.acc;x.lineWidth=.035;for(let i=0;i<this.marks;i++){x.beginPath();x.moveTo(.2+i*.22,.14+(i%4)*.17);x.lineTo(.4+i*.22,.24+(i%4)*.17);x.stroke()}}});
 const fx=K.chip("fixes: 5",{x:-1.1,z:-1.6,up:false,fs:.18});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);a.p(1);b.p(s1);hu.show(s1);out.show(s1);fb.p(s2);const m=q<1?0:q<1.6?5:(Math.floor(t*.5)%3===0?3:1);draft.set("marks",m);fx.text("fixes: "+m).show(s1)}}};

PAPER.workflows={out:["Workflow: fixed steps","Some tasks need judgement","Agent: picks its own steps"],b(K){
 K.note("workflow",-2.6,-1.95,{col:PC.teal});K.note("agent",2.2,-1.95,{col:PC.acc});
 const W=["summarise","tag","save"].map((t,i)=>K.chip(t,{x:-2.6,z:-1.2+i*.9,fs:.18,fill:PC.mint}));[0,1].forEach(i=>K.arrow([-2.6,-.95+i*.9],[-2.6,-.55+i*.9]));
 const bot=K.st({icon:"robot",x:2.2,z:-1,w:.8,h:.8,shape:"circle",fill:PC.peach}),opts=[["refund?",1.2,.4],["call rider?",2.2,.6],["new coupon?",3.2,.4]].map(([t,x,z])=>K.chip(t,{x,z,fs:.15,fill:PC.paper}));
 const br=opts.map((_,i)=>K.line([[2.2,-.6],[1.2+i,.2]],{dash:.1,col:PC.acc,w:.05}));const meter=K.st({rows:[["","workflow","agent"],["predictable","high","low"],["cost","low","higher"]],x:0,z:1.75,w:3.6,h:1,fs:.15,up:false,fill:PC.paper});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);br.forEach(b=>b.p(s1));opts.forEach(o=>o.show(s1));bot.show(s1).y(Math.sin(t*3)*.06);const k=Math.floor(t*.7)%3;opts.forEach((o,i)=>o.fillc(s2>.5&&i===k?PC.butter:PC.paper));meter.show(s2)}}};

PAPER.memory={out:["This chat only","Notes saved between chats","Your documents too"],b(K){
 const ai=K.box({w:1.2,h:1,d:.9,fill:PC.sky,icon:"robot",x:2.4,z:0});
 const L=[["mail","this conversation",PC.paper],["book","note: vegetarian",PC.butter],["folder","your documents",PC.mint]].map(([ic,t,c],i)=>K.st({icon:ic,text:t,x:-2.6,z:-1.4+i*1.3,w:1.6,h:1.1,fill:c,fs:.15}));
 const A=L.map((_,i)=>K.arrow([-1.6,-1.4+i*1.3],[1.6,-.2+i*.2]));const locks=L.map((_,i)=>K.st({icon:"lock",x:-1.6,z:-1.75+i*1.3,y:.7,w:.4,h:.4,shape:"none",ic:PC.sun}));
 K.note("read before every chat",0,2.3,{col:PC.teal});
 return (t,q)=>{L.forEach((l,i)=>l.show(inS(q,i)));A.forEach((a,i)=>a.p(inS(q,i)));locks.forEach((l,i)=>l.show(inS(q,i)*inS(q,2)))}}};
