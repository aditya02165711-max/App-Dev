/* ===== Who does what on a tech team ===== */
PAPER.swe={out:["Frontend: the screens","Full-stack: a bit of everything","Backend: logic and data"],b(K){
 const fl=[["screens",PC.sky,1.6],["logic + data",PC.butter,.8],["database",PC.mint,0]].map(([t,c,y])=>K.box({w:3,h:.7,d:1.4,fill:c,text:t,x:-.6,z:0,y,fs:.24}));
 const fe=K.st({icon:"palette",text:"frontend",x:2.3,z:.2,y:1.55,w:1.1,h:.8,isz:.4,fill:PC.paper,fs:.15}),fs=K.st({icon:"person",text:"full-stack",x:-3.2,z:.2,y:.6,w:1.1,h:.8,isz:.4,fill:PC.paper,fs:.15}),be=K.st({icon:"gear",text:"backend",x:2.3,z:.2,y:0,w:1.1,h:.8,isz:.4,fill:PC.paper,fs:.15});
 
 return (t,q)=>{fe.show(inS(q,0)).fillc(Math.round(q)===0?PC.butter:PC.paper);fs.show(inS(q,1)).fillc(Math.round(q)===1?PC.butter:PC.paper);be.show(inS(q,2)).fillc(Math.round(q)===2?PC.butter:PC.paper);
  fl.forEach((b,i)=>b.fill(Math.round(q)===1||(Math.round(q)===0&&i===0)||(Math.round(q)===2&&i>0)?[PC.sky,PC.butter,PC.mint][i]:PC.stone))}},cam:[0,4.6,8.4,0,1,0]};

PAPER.em={out:["Plans what the team takes on","Hires, staffs, delivers","Helps each person grow"],b(K){
 const em=K.st({icon:"person",text:"engineering manager",x:0,z:0,w:1.5,h:1.3,fill:PC.peach,fs:.15});
 const D=[["calendar","plan",0,-1.9],["truck","hire + deliver",2.6,.6],["star","grow people",-2.6,.6]].map(([ic,t,x,z])=>K.st({icon:ic,text:t,x,z,w:1.3,h:1.1,fill:PC.butter,fs:.15}));
 const team=[...Array(5)].map((_,i)=>K.st({icon:"person",x:-1.2+i*.6,z:1.9,w:.5,h:.55,shape:"none",ic:PC.blue}));const code=K.st({icon:"code",text:"code",x:2.6,z:-1.6,w:.9,h:.9,fill:PC.stone,fs:.15}),xx=K.line([[2.2,-1.3],[3,-1.9]],{col:PC.acc,w:.1});
 K.note("manages people, not code",0,2.7,{col:PC.acc});
 return (t,q)=>{D.forEach((d,i)=>d.show(inS(q,i)));team.forEach((p,i)=>p.show(inS(q,1)).y(q>1.5?Math.abs(Math.sin(t*2+i))*.12:0));code.show(1);xx.p(1)}}};

PAPER.techlead={out:["Lay out the options","Write a proposal (RFC)","Decide; it guides everyone"],b(K){
 const O=["A: one big service","B: split payments out","C: buy a tool"].map((t,i)=>K.chip(t,{x:-2.5,z:-1.2+i*.8,fs:.16,w:2.2,fill:PC.paper}));
 const rfc=K.st({lines:[["RFC: split payments",PC.ink],["why · trade-offs · plan",PC.grey]],fs:.16,x:.4,z:-.5,fill:PC.paper,shape:"doc"});const cm=[0,1].map(i=>K.chip(i?"what about refunds?":"+1 makes sense",{x:.4+i*.4,z:.5+i*.5,fs:.13,fill:PC.butter,up:false}));
 const dec=K.st({icon:"stamp",text:"Decision: B",x:2.7,z:-.8,w:1.3,h:1.1,fill:PC.mint,fs:.16});const team=[0,1,2].map(i=>K.st({icon:"person",x:2+i*.6,z:1.6,w:.5,h:.55,shape:"none",ic:PC.blue}));const L=team.map((_,i)=>K.line([[2.7,-.2],[2+i*.6,1.3]],{dash:.1,col:PC.teal,w:.04}));
 return (t,q)=>{O.forEach((o,i)=>o.show(1).fillc(q>1.5&&i===1?PC.mint:PC.paper));rfc.show(inS(q,1));cm.forEach(c=>c.show(inS(q,1)));dec.show(inS(q,2));team.forEach(p=>p.show(inS(q,2)));L.forEach(l=>l.p(inS(q,2)))}}};

PAPER.sre={out:["Watch the system's health","Alert: they lead the fix","Then automate it away"],b(K){
 const sc=K.st({icon:"line",text:"health",x:-2.4,z:-.6,w:1.4,h:1.3,fill:PC.paper,fs:.16}),al=K.st({icon:"bell",text:"disk full!",x:0,z:-.6,w:1.3,h:1.2,fill:PC.peach,fs:.16});
 const p=K.st({icon:"person",text:"SRE fixes by hand",x:0,z:1.2,w:1.4,h:1.1,fill:PC.sky,fs:.14,ic:PC.blue}),bot=K.st({icon:"robot",text:"auto-clean script",x:2.5,z:-.6,w:1.4,h:1.2,fill:PC.mint,fs:.14});
 const a=K.arrow([-1.6,-.4],[-.8,-.4]),b=K.arrow([.8,-.4],[1.7,-.4],{col:PC.teal});K.note("next time, no one gets woken up",1.4,2.2,{fs:.3,col:PC.teal});
 return (t,q)=>{sc.show(1);const s1=inS(q,1),s2=inS(q,2);a.p(s1);al.show(s1).g.rotation.z=Math.sin(t*12)*.06*s1*(1-s2);p.show(s1*(1-s2*.6));b.p(s2);bot.show(s2)}}};

PAPER.qa={out:["No QA: bugs reach users","QA tests and automates","Fewer bugs, confident releases"],b(K){
 const ph=[["old phone"],["slow wifi"],["weird input: 🍕🍕"]].map(([t],i)=>K.st({icon:i===1?"globe":"phone",text:t,x:-2.4+i*2.1,z:-1,w:1.4,h:1.1,fill:PC.paper,fs:.14}));
 const qa=K.st({icon:"search",text:"QA engineer",x:-1.4,z:.8,w:1.2,h:1,fill:PC.butter,fs:.15}),rb=K.st({icon:"robot",text:"auto checks",x:.4,z:.8,w:1.1,h:1,fill:PC.butter,fs:.15});
 const bugs=[...Array(5)].map(()=>K.st({icon:"bug",w:.4,h:.4,shape:"none",ic:PC.acc}));const users=K.st({icon:"people",text:"users",x:2.9,z:1.1,w:1.1,h:1,fill:PC.sky,fs:.15,ic:PC.blue});const jar=K.box({w:.9,h:.4,d:.7,fill:PC.mint,x:-.5,z:2.1});
 return (t,q)=>{const s1=inS(q,1);qa.show(s1);rb.show(s1);jar.show(s1);bugs.forEach((b,i)=>{const caught=q>1?i<(q>1.5?5:3):false,f=(t*.35+i/5)%1;b.at(caught?-.8+i*.18:lerp(-2.4+(i%3)*2.1,2.9,f),caught?2.1:lerp(-.4,1.1,f)).y(caught?.4:0)});ph.forEach(p=>p.show(1))}}};

PAPER.dataeng={out:["Data sits in many places","They build reliable pipes","Clean tables people trust"],b(K){
 const S=[["phone","app"],["person","CRM"],["globe","ads"]].map(([ic,t],i)=>K.st({icon:ic,text:t,x:-3,z:-1.3+i*1.2,w:.9,h:.9,fill:PC.paper,fs:.15}));
 const segs=[0,1,2].map(i=>K.line([[-2.4,-1.3+i*1.2],[-1,-1.3+i*1.2],[-.4,0]],{col:PC.blue,w:.16}));const main=K.line([[-.4,0],[1.4,0]],{col:PC.blue,w:.22});
 const eng=K.st({icon:"wrench",text:"data engineer",x:-.4,z:1.5,w:1.3,h:1,fill:PC.butter,fs:.15});const leak=K.st({icon:"warn",x:-1,z:-.1,w:.5,h:.5,shape:"none",ic:PC.acc});
 const tb=K.st({rows:[["customer","orders"],["Asha","12"],["Ravi","4"]],x:2.6,z:0,w:1.9,h:1.3,fs:.17,up:false,fill:PC.mint});const ok=K.note("trusted ✓",2.6,1.05,{col:PC.teal});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);segs.forEach((l,i)=>l.p(ss(.2+i*.15,.8+i*.15,q)));eng.show(s1).g.position.x=lerp(-1.4,-.4,s1);leak.show(s1*(1-ss(1,1.3,q)));main.p(s2);tb.show(s2);ok.show(ss(1.7,2,q))}}};

PAPER.datasci={out:["Analysts: what happened","Some do both","Scientists: what will happen"],b(K){
 K.st({x:0,z:0,w:7,h:3,up:false,fill:PC.paper,text:""});const today=K.line([[0,-1.4],[0,1.4]],{dash:.12,col:PC.ink,w:.05});K.note("today",0,1.75,{fs:.32});
 const past=K.line([...Array(20)].map((_,i)=>[-3.2+i*.16,.4-Math.sin(i*.5)*.4-(i>14?.4:0)]),{col:PC.blue,w:.08,y:.03});const fut=K.line([...Array(16)].map((_,i)=>[0+i*.2,.0-i*.05]),{col:PC.acc,w:.08,y:.03,dash:.15});
 const an=K.st({icon:"search",text:"analyst: why sales dipped",x:-1.8,z:-1.7,w:1.8,h:1,fill:PC.sky,ic:PC.blue,fs:.14}),ds=K.st({icon:"line",text:"scientist: next month",x:1.9,z:-1.7,w:1.8,h:1,fill:PC.peach,fs:.14}),both=K.st({icon:"person",text:"both",x:0,z:-1.6,w:.9,h:.9,fill:PC.butter,fs:.15});
 const dip=K.ring(-.8,.6,.5,.35,{col:PC.blue});
 return (t,q)=>{today.p(1);past.p(1);an.show(1);dip.p(ss(.2,.8,q+.5));both.show(inS(q,1)*(1-inS(q,2)*.5));ds.show(inS(q,2));fut.p(inS(q,2))}}};

PAPER.mleng={out:["Build the AI feature","Evaluate, ship to users","Monitor; models drift"],b(K){
 const proto=K.st({icon:"gear",text:"prototype on a laptop",x:-2.6,z:-.6,w:1.5,h:1.2,fill:PC.paper,fs:.14});
 const ev=K.st({icon:"check",text:"evals: 92% ✓",x:-.4,z:-.6,w:1.3,h:1.1,fill:PC.mint,ic:PC.teal,fs:.15}),prod=K.st({icon:"people",text:"in the app",x:1.6,z:-.6,w:1.3,h:1.1,fill:PC.sky,ic:PC.blue,fs:.15});
 const mon=K.st({icon:"line",text:"quality watch",x:2.9,z:1.2,w:1.3,h:1.1,fill:PC.butter,fs:.15});const a=K.arrow([-1.8,-.4],[-1.1,-.4]),b=K.arrow([.3,-.4],[.9,-.4]),c=K.arrow([2.4,0],[2.8,.6]);
 const loop=K.arrow([2.2,1.6],[-2.4,.6],{bend:-.15,col:PC.acc,dash:.15});K.note("retrain when it slips",-.2,2.1,{col:PC.acc});
 return (t,q)=>{proto.show(1);const s1=inS(q,1),s2=inS(q,2);a.p(s1);ev.show(s1);b.p(s1);prod.show(s1);c.p(s2);mon.show(s2);loop.p(ss(1.6,2,q))}}};

PAPER.designer={out:["Research what users need","Sketch and test ideas","Refine, hand to engineers"],b(K){
 const u=K.st({icon:"person",text:"user interview",x:-2.6,z:-.7,w:1.3,h:1.1,fill:PC.peach,fs:.14}),bub=["\"I can't find reorder\"","\"too many taps\""].map((t,i)=>K.chip(t,{x:-2.6,z:.4+i*.55,fs:.14,up:false,fill:PC.paper}));
 const sk=[0,1].map(i=>K.st({icon:"pencil",text:"sketch "+(i+1),x:-.2+i*.9,z:-.9+i*.3,w:1,h:1,fill:PC.paper,fs:.14}));const eye=K.st({icon:"eye",text:"test with 5 people",x:.2,z:1.1,w:1.5,h:1,fill:PC.butter,fs:.14});
 const fin=K.st({icon:"phone",text:"1-tap reorder",x:2.6,z:-.6,w:1.3,h:1.3,fill:PC.mint,ic:PC.teal,fs:.15}),eng=K.st({icon:"wrench",text:"to engineers",x:2.6,z:1.3,w:1.2,h:.9,fill:PC.sky,fs:.14});
 return (t,q)=>{u.show(1);bub.forEach((b,i)=>b.show(ss(i*.2,.3+i*.2,q+.3)));sk.forEach(s=>s.show(inS(q,1)));eye.show(inS(q,1));fin.show(inS(q,2));eng.show(ss(1.6,2,q))}}};

PAPER.pm={out:["Find the right problem","Decide what to build, in order","Ship it, measure it"],b(K){
 const P=["slow checkout","no saved carts","coupon confusion","late riders"].map((t,i)=>K.chip(t,{x:-2.5,z:-1.4+i*.65,fs:.15,w:2,fill:PC.paper,up:false}));const ev=K.ring(-2.5,-1.4,1.15,.35,{col:PC.acc});
 const ord=[["1. faster payment",PC.mint],["2. saved carts",PC.butter],["3. later",PC.stone]].map(([t,c],i)=>K.chip(t,{x:.4,z:-1.2+i*.7,fs:.16,w:2,fill:c}));const team=K.st({icon:"people",text:"with the team",x:.4,z:1.2,w:1.2,h:1,fill:PC.sky,ic:PC.blue,fs:.14});
 const ch=K.st({icon:"chart",text:"checkout drop: 30% → 18%",x:2.9,z:-.3,w:1.6,h:1.4,fill:PC.mint,ic:PC.teal,fs:.13});K.note("like a film director",0,2.25,{fs:.32,col:PC.grey});
 return (t,q)=>{P.forEach(p=>p.show(1));ev.p(ss(0,.6,q+.4));ord.forEach((o,i)=>o.show(ss(.5+i*.15,.9+i*.15,q)));team.show(inS(q,1));ch.show(inS(q,2))}}};

PAPER.solutions={out:["Customer's own setup","Demo: show how it fits","Solve the tech questions, deal signed"],b(K){
 const cu=K.st({icon:"store",text:"supermarket's stock system",x:-2.6,z:-.4,w:1.6,h:1.4,fill:PC.butter,fs:.14}),pr=K.st({icon:"cart",text:"QuickCart",x:2.6,z:-.4,w:1.5,h:1.4,fill:PC.sky,ic:PC.blue,fs:.15});
 const gapL=K.line([[-1.7,-.2],[-1,-.2]],{col:PC.ink,w:.1}),gapR=K.line([[1,-.2],[1.8,-.2]],{col:PC.ink,w:.1});
 const se=K.st({icon:"plug",text:"solutions engineer's adapter",x:0,z:-.4,w:1.6,h:1.2,fill:PC.mint,ic:PC.teal,fs:.13});
 const Q=["SSO?","stock sync every 5 min?"].map((t,i)=>K.chip(t,{x:-1.2+i*2.2,z:1.3,fs:.14,fill:PC.paper,up:false}));const ok=K.st({icon:"stamp",text:"deal signed",x:0,z:1.9,w:1.2,h:1,fill:PC.butter,fs:.15});
 return (t,q)=>{gapL.p(1);gapR.p(1);const s1=inS(q,1),s2=inS(q,2);se.show(s1);Q.forEach(x=>x.show(s2).fillc(q>1.8?PC.mint:PC.paper));ok.show(ss(1.75,2,q))}}};
