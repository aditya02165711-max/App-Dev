/* ===== How teams build and ship ===== */
PAPER.agile={out:["Plan a short sprint","Build it and show it","Learn, then plan the next"],b(K){
 const big=K.line([[-3.2,1.6],[3.2,-1.6]],{dash:.2,col:PC.grey,w:.05});const bn=K.note("one giant plan",1.9,-1.85,{fs:.3,col:PC.grey});
 const road=[[-3.2,1.6],[-1.8,1.2],[-.9,.1],[.4,.3],[1.3,-.8],[2.9,-.6]];const segs=[0,1,2].map(i=>K.arrow(road[i*2],road[i*2+1],{col:PC.teal,w:.1}));
 const hop=[0,1].map(i=>K.line([road[i*2+1],road[i*2+2]],{col:PC.teal,w:.1,dash:.1}));
 const cal=K.st({icon:"calendar",text:"sprint: 2 weeks",x:-2.5,z:-.2,w:1.4,h:1.2,fill:PC.butter,fs:.17});
 const demo=K.st({icon:"people",text:"demo + feedback",x:-.1,z:1.45,w:1.4,h:1.2,fill:PC.mint,ic:PC.teal,fs:.17});
 const turn=K.st({icon:"map",text:"adjust the route",x:2.6,z:.8,w:1.4,h:1.2,fill:PC.sky,ic:PC.blue,fs:.17});
 const car=K.st({icon:"truck",x:0,z:0,w:.7,h:.6,shape:"none",ic:PC.acc});
 return (t,q)=>{bn.show(1);big.p(1);const s1=inS(q,1),s2=inS(q,2);segs[0].p(ss(0,.7,q+.3));hop[0].p(s1);segs[1].p(s1);hop[1].p(s2);segs[2].p(s2);cal.show(1);demo.show(s1);turn.show(s2);
  const f=q/2;const L=f<.5?segs[Math.min(2,Math.floor(f*4))]:segs[Math.min(2,Math.floor(f*3))];const [x,z]=segs[Math.min(2,Math.round(q))].pt(.95);car.at(x,z)}}};

PAPER.backlog={out:["Work becomes tickets","Ranked: now, next, someday","The best ticket goes next"],b(K){
 const Z=[["doing now",PC.peach,-1.4],["next up",PC.butter,0],["someday",PC.stone,1.4]].map(([t,c,z])=>[K.hl(.6,z,4.6,1.2,c,.7),K.note(t,-2.6,z,{fs:.34}),z]);
 const T=["fix login bug","dark mode","saved carts","export to Excel","loyalty points","new icons"];const star=3;
 const tk=T.map((t,i)=>K.chip(t,{fs:.18,fill:i===star?PC.mint:PC.paper,up:false,w:1.6,lay:1}));
 const sc=T.map((_,i)=>[-1.5+((i*37)%5)*1.1,-1.5+((i*53)%4)*1.]),rk=[[-.2,-1.4],[1.8,-1.4],[-.2,0],[1.8,0],[-.2,1.4],[1.8,1.4]],order=[0,2,1,4,5,3],order2=[0,3,2,1,4,5];
 const pm=K.st({icon:"person",text:"PM ranks",x:3.6,z:0,w:.9,h:1.1,fill:PC.sky,ic:PC.blue,fs:.17});
 return (t,q)=>{const a=ss(.1,1,q),b=ss(1.1,1.9,q);Z.forEach(([h,n])=>{h.show(inS(q,1));n.show(inS(q,1))});pm.show(inS(q,2));
  tk.forEach((c,i)=>{const r1=rk[order.indexOf(i)],r2=rk[order2.indexOf(i)],x=q<1?lerp(sc[i][0],r1[0],a):lerp(r1[0],r2[0],b),z=q<1?lerp(sc[i][1],r1[1],a):lerp(r1[1],r2[1],b);c.at(x,z).show(1);c.m.position.y=.02+(i===star?Math.sin(b*Math.PI)*.5:0)})}}};

PAPER.estimates={out:["Small: clear, low risk","Bigger: unknowns grow","Points: a range, not a promise"],b(K){
 const S=[[.6,"1 pt",-2.4,PC.mint],[1,"5 pts",-.2,PC.butter],[1.5,"13 pts",2.4,PC.peach]].map(([s,t,x,c])=>[K.box({w:s,h:s*.8,d:s*.8,fill:c,text:t,x,z:-.4,fs:.22}),x,s]);
 const unk=[...Array(9)].map((_,i)=>K.st({text:"?",x:0,z:0,w:.38,h:.38,shape:"circle",fill:PC.paper,fs:.24}));
 const rng=K.st({text:"8 to 20 days",x:2.4,z:1.5,w:1.9,h:.5,shape:"pill",fill:PC.paper,fs:.2,up:false});const bar=K.line([[1.5,1.95],[3.3,1.95]],{col:PC.acc,w:.12});
 const ns=[["little effort",-2.4],["more unknowns",-.2],["more risk",2.4]].map(([t,x],i)=>K.note(t,x,.75,{fs:.3}));
 return (t,q)=>{S.forEach(([b],i)=>b.show(inS(q,i)));ns.forEach((n,i)=>n.show(inS(q,i)));const cnt=[1,3,9];unk.forEach((u,i)=>{const lvl=i<1?0:i<3?1:2,[,x,s]=S[lvl];
  u.show(inS(q,lvl)).at(x-s/2+((i*.37)%1)*s,-.9-((i*.61)%1)*.4,s*.8+.05).y(Math.sin(t*2+i)*.05)});rng.show(inS(q,2));bar.p(inS(q,2))}}};

PAPER.git={out:["One shared main copy","Branch off to change safely","Review, then merge back"],b(K){
 const main=K.line([[-3.4,.8],[3.4,.8]],{col:PC.ink,w:.12});K.note("main",-3.4,1.35,{fs:.36});
 const mc=[-2.8,-1.6,-.4,.8,2.8].map((x,i)=>K.st({x,z:.8,w:.42,h:.42,shape:"circle",fill:i===4?PC.mint:PC.paper,up:false,lay:1}));
 const br=K.line([[-1.6,.8],[-1,-.6],[1.8,-.6],[2.8,.8]],{col:PC.acc,w:.1});const bc=[-.6,.4,1.4].map(x=>K.st({x,z:-.6,w:.38,h:.38,shape:"circle",fill:PC.peach,up:false,lay:1}));
 const bn=K.note("your branch: a private copy",.4,-1.3,{col:PC.acc}),rv=K.st({icon:"check",text:"reviewed",x:2.3,z:-1.4,w:1,h:1,fill:PC.mint,ic:PC.teal,fs:.17}),mn=K.note("merged ✓",2.8,1.45,{col:PC.teal});
 return (t,q)=>{main.p(1);mc.forEach((c,i)=>c.show(i<4?1:ss(1.8,2,q)));const s1=inS(q,1),s2=inS(q,2);br.p(lerp(0,.72,s1)+.28*ss(1.4,1.9,q));bc.forEach((c,i)=>c.show(ss(.4+i*.2,.7+i*.2,q)));bn.show(s1);rv.show(s2);mn.show(ss(1.8,2,q))}}};

PAPER.codereview={out:["Propose a change","A teammate reviews it","Approved, merged"],b(K){
 const pr=K.st({lines:[["PR #42: add coupon field",PC.ink],["+ coupon = read(input)",PC.teal],["+ total = total - coupon",PC.teal],["- total = price",PC.acc]],font:K.mono,wt:600,fs:.18,x:-1,z:-.4,shape:"doc",fill:PC.paper});
 const rev=K.st({icon:"search",text:"reviewer",x:2.4,z:-.6,w:1.1,h:1.2,fill:PC.sky,ic:PC.blue,fs:.18});
 const c1=K.chip("what if coupon > total?",{x:-.6,z:1.05,fs:.17,fill:PC.butter}),c2=K.chip("fixed: never below ₹0",{x:-.6,z:1.75,fs:.17,fill:PC.mint});
 const st=K.st({icon:"stamp",text:"Approved",x:1.4,z:.95,w:1.2,h:1.1,fill:PC.mint,fs:.2});const mn=K.box({w:1.6,h:.5,d:1,fill:PC.stone,text:"main code",x:3,z:1.6,fs:.18});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);rev.show(s1);c1.show(ss(.5,1,q));c2.show(ss(1.1,1.5,q));st.show(s2);mn.show(s2);pr.at(lerp(-1,1.8,ss(1.7,2,q)),lerp(-.4,1,ss(1.7,2,q)))}}};

PAPER.environments={out:["Dev: break things freely","Staging: the dress rehearsal","Production: real customers"],b(K){
 const E=[["laptop","dev",-2.6,PC.stone],["stamp","staging",0,PC.butter],["people","production",2.6,PC.mint]].map(([ic,t,x,c])=>[K.box({w:2,h:.15,d:1.8,fill:c,x,z:0}),K.st({icon:ic,text:t,x,z:-1.5,w:1.1,h:1.1,fill:PC.paper,fs:.2}),x]);
 const ch=K.box({w:.7,h:.6,d:.6,fill:PC.sky,text:"new checkout",fs:.11});const crack=K.st({icon:"bug",x:-2.6,z:.1,y:.9,w:.5,h:.5,shape:"none",ic:PC.acc});
 const fk=[0,1].map(i=>K.chip("TEST order",{x:-.5+i*1,z:.75,fs:.14,fill:PC.paper,up:false})),pp=[...Array(5)].map((_,i)=>K.st({icon:"person",x:1.9+i*.36,z:.75,w:.36,h:.42,shape:"none",ic:PC.blue}));
 K.arrow([-1.5,1.4],[-1,1.4]);K.arrow([1.1,1.4],[1.6,1.4]);K.note("fine to break",-2.6,1.6,{fs:.3}),K.note("fake orders",0,1.6,{fs:.3});K.note("real money",2.6,1.6,{fs:.3,col:PC.teal});
 return (t,q)=>{const x=q<1?lerp(-2.6,0,ss(.4,1,q)):lerp(0,2.6,ss(1.4,2,q));ch.at(x,0,.15);ch.show(1);crack.show((1-ss(.3,.5,q))*1);fk.forEach(f=>f.show(inS(q,1)*(1-inS(q,2)*.5)));pp.forEach(p=>p.show(inS(q,2)))}}};

PAPER.testing={out:["Few tests: bugs slip out","Robots check every change","Many tests: ship with trust"],b(K){
 const F=["login","search","cart","pay"].map((t,i)=>K.box({w:1.1,h:.5,d:.8,fill:PC.paper,text:t,x:-1.8+i*1.3,z:0,fs:.2}));
 const R=F.map((_,i)=>K.st({icon:"robot",x:-1.8+i*1.3,z:-1.2,w:.75,h:.75,shape:"circle",fill:PC.butter}));const ok=F.map((_,i)=>K.chip("✓",{x:-1.8+i*1.3,z:.75,fs:.2,fill:PC.mint,up:false}));
 const bugs=[0,1,2].map(i=>K.st({icon:"bug",w:.45,h:.45,shape:"none",ic:PC.acc}));const users=K.st({icon:"people",text:"users",x:3.4,z:1.3,w:1,h:1,fill:PC.sky,ic:PC.blue,fs:.18});
 const net=K.line([[-2.6,1.8],[2.4,1.8]],{col:PC.teal,w:.1}),nn=K.note("caught before users",-.1,2.35,{col:PC.teal});
 return (t,q)=>{const n=q<.5?1:q<1.5?3:4;R.forEach((r,i)=>r.show(i<n?1:0));ok.forEach((o,i)=>o.show(i<n&&q>.3?1:0));users.show(1);const s2=inS(q,2);net.p(s2);nn.show(s2);
  bugs.forEach((b,i)=>{const f=(t*.35+i/3)%1,x=lerp(-1.8+i*1.3+1.3,3.2,f),z=lerp(.6,1.3,f);const caught=s2>.5;b.at(caught?-1+i*1.2:x,caught?1.8:z).show(caught?1:(1-inS(q,1)*.6))})}}};

PAPER.releases={out:["On for 5%","Grows step by step","Everyone, with an off switch"],b(K){
 const U=[...Array(20)].map((_,i)=>K.st({icon:"person",x:-2.6+(i%5)*.75,z:-1.3+Math.floor(i/5)*.8,w:.6,h:.62,shape:"circle",fill:PC.stone,ic:PC.grey}));
 const pc=K.st({text:"5%",x:2.4,z:-1,w:1.3,h:.7,fill:PC.ink,tc:"#fff",fs:.32});
 const sw=K.st({icon:"bolt",text:"feature flag: ON",x:2.4,z:.6,w:1.5,h:1.1,fill:PC.mint,fs:.17});const n=K.note("trouble? off in seconds",2.4,1.75,{fs:.32,col:PC.acc});
 return (t,q)=>{const p=q<.5?.05:q<1.5?.5:1;const off=q>1.8&&Math.sin(t*1.2)>.7;U.forEach((u,i)=>{const on=!off&&i<Math.round(p*20);u.fillc(on?PC.peach:PC.stone).icon("person",on?PC.acc:PC.grey)});pc.text(off?"0%":Math.round(p*100)+"%");sw.text(off?"feature flag: OFF":"feature flag: ON").fillc(off?PC.stone:PC.mint);n.show(inS(q,2))}}};

PAPER.bugs={out:["Minor: a dripping tap","Major: more people, more money","Critical: stops everything"],b(K){
 const bug=K.st({icon:"bug",x:-1.6,z:-.4,w:1.3,h:1.3,shape:"none",ic:PC.sun});
 const users=K.chip("2 users hit",{x:-1.6,z:.7,up:false,fs:.2}),money=K.chip("₹0 at risk",{x:-1.6,z:1.3,up:false,fs:.2});
 const sev=K.st({text:"minor",x:-1.6,z:-1.8,w:1.5,h:.55,shape:"pill",fill:PC.butter,fs:.24,up:false});
 const list=["typo on FAQ","slow search","dark mode glitch"].map((t,i)=>K.chip(t,{x:2,z:-.6+i*.6,fs:.18,up:false,w:2.2}));
 const crit=K.chip("charged twice!",{x:2,z:-1.2,fs:.2,up:false,w:2.2,fill:PC.peach});const stop=K.note("everyone stops to fix it",2,1.4,{col:PC.acc});K.note("the to-do list",2,-1.85,{fs:.3});
 return (t,q)=>{const l=q<.5?0:q<1.5?1:2;bug.g.scale.setScalar([.6,.9,1.25][l]);bug.icon("bug",[PC.sun,PC.acc,PC.acc][l]).y(l===2?Math.abs(Math.sin(t*6))*.1:0);
  users.text(["2 users hit","2,000 users hit","every customer"][l]);money.text(["₹0 at risk","₹40,000 at risk","₹ every order"][l]);sev.text(["minor","major","CRITICAL"][l]).fillc([PC.butter,PC.peach,PC.acc][l]).set("tc",l===2?"#fff":PC.ink);
  const s2=inS(q,2);crit.show(s2);list.forEach((c,i)=>c.at(2,-.6+i*.6+s2*.0));stop.show(s2)}}};

PAPER.techdebt={out:["Clean: features are quick","Each shortcut leaves mess","Tangled: everything slows"],b(K){
 const cup=K.box({w:2.6,h:2.2,d:.2,fill:PC.paper,x:-1.4,z:-.9});const sh=[.55,1.15,1.75].map(y=>K.box({w:2.5,h:.05,d:.9,fill:PC.stone,x:-1.4,z:-.45,y}));
 const neat=[...Array(6)].map((_,i)=>K.box({w:.5,h:.4,d:.5,fill:[PC.sky,PC.mint,PC.butter][i%3],x:-2.1+(i%3)*.7,z:-.45,y:.6+Math.floor(i/3)*.6}));
 const mess=[...Array(10)].map((_,i)=>K.box({w:.4+((i*7)%3)*.1,h:.3,d:.4,fill:[PC.peach,PC.rose,PC.butter][i%3],x:-2.4+((i*.37)%1)*2,z:.2+((i*.53)%1)*.6,y:0}));
 const tang=K.line([...Array(40)].map((_,i)=>[-2.4+i*.05+Math.sin(i*1.9)*.3,.6+Math.cos(i*1.3)*.4]),{col:PC.acc,w:.05});
 const bars=[1,3,10].map((h,i)=>K.box({w:.5,h:1,d:.5,fill:[PC.mint,PC.butter,PC.peach][i],x:1.6+i*.75,z:.3}));K.note("days per new feature",2.35,1.2,{fs:.3});
 const bl=[1,3,10].map((v,i)=>K.note(v+"d",1.6+i*.75,.95,{fs:.28}));
 return (t,q)=>{const lvl=q;neat.forEach(b=>b.show(1));mess.forEach((b,i)=>{b.show(ss(.5+i*.08,.9+i*.08,q));b.g.rotation.y=i*.7});tang.p(inS(q,2));
  bars.forEach((b,i)=>{b.show(inS(q,i));b.hgt([.3,.8,2.2][i]*inS(q,i))});bl.forEach((b,i)=>b.show(inS(q,i)))}}};

PAPER.mvp={out:["Tiny test, tiny cost","Already most of the lessons","Full build: costly, little extra"],b(K){
 const stall=K.st({icon:"store",text:"weekend stall",x:-2.6,z:-.8,w:1.3,h:1.2,fill:PC.butter,fs:.18}),rest=K.st({icon:"store",text:"full restaurant",x:2.5,z:-.9,w:2,h:1.9,fill:PC.peach,fs:.22,isz:.9});
 const cost=[K.box({w:.45,h:1,d:.45,fill:PC.acc,x:-2.9,z:.8}),K.box({w:.45,h:1,d:.45,fill:PC.acc,x:2.2,z:.8})],learn=[K.box({w:.45,h:1,d:.45,fill:PC.teal,x:-2.3,z:.8}),K.box({w:.45,h:1,d:.45,fill:PC.teal,x:2.8,z:.8})];
 K.note("cost",-.2,.4,{fs:.32,col:PC.acc});K.note("learning",-.2,1.0,{fs:.32,col:PC.teal});
 const n=K.note("start small",-2.6,2,{col:PC.teal}),n2=K.note("8x the cost, a bit more learning",2.5,2,{fs:.32,col:PC.acc});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);stall.show(1);cost[0].hgt(.3);learn[0].hgt(.3+1.2*s1);n.show(s1);rest.show(s2);cost[1].show(s2).hgt(2.4*s2);learn[1].show(s2).hgt(1.7*s2);n2.show(s2)}}};

PAPER.prd={out:["The problem, with proof","Who has it, why it matters","What done looks like"],b(K){
 const doc=K.st({x:-.4,z:0,w:3,h:3.6,up:false,fill:PC.paper,shape:"doc",text:""});K.note("PRD",-.4,-2.1,{fs:.44});
 const S=[["Problem: 30% drop at payment",PC.peach,"chart"],["Who: first-time buyers, mobile",PC.sky,"people"],["Done: drop under 15% in 6 wks",PC.mint,"check"]].map(([t,c,ic],i)=>K.chip(t,{x:-.4,z:-1.1+i*1.1,fs:.17,fill:c,up:false,w:2.7,lay:1}));
 const Q=["why now?","how measured?"].map((t,i)=>K.st({icon:"question",text:t,x:2.6,z:-.6+i*1.3,w:1.3,h:1,fill:PC.butter,fs:.16}));
 return (t,q)=>{S.forEach((c,i)=>{const k=inS(q,i);c.show(k)});Q.forEach(x=>x.show(ss(1.6,2,q)))}}};

PAPER.design={out:["Rough sketches","A polished mock-up","Clickable, tested, handed off"],b(K){
 const sk=[0,1,2].map(i=>K.st({x:-2.8+i*.55,z:-.9+i*.25,w:1.1,h:1.4,up:false,fill:PC.paper,lay:i,draw(x,W,H){x.strokeStyle=PC.grey;x.lineWidth=.03;for(let k=0;k<5;k++){x.beginPath();x.moveTo(.2,.3+k*.22);x.lineTo(.2+((k*37+i*13)%7)/10+.3,.32+k*.22);x.stroke()}x.strokeRect(.15,.15,W-.3,H-.3)}}));
 const best=K.ring(-1.7,-.4,.75,.9,{col:PC.acc});
 const mock=K.st({icon:"phone",text:"checkout v2",x:.4,z:-.5,w:1.3,h:1.6,fill:PC.sky,ic:PC.blue,fs:.19});
 const proto=K.st({icon:"phone",text:"tap to try",x:2.3,z:-.5,w:1.2,h:1.6,fill:PC.mint,ic:PC.teal,fs:.19});const tap=K.st({icon:"thumb",x:2.6,z:.5,w:.6,h:.6,shape:"none"});
 const eng=K.st({icon:"wrench",text:"engineer builds",x:2.3,z:1.8,w:1.3,h:1,fill:PC.butter,fs:.16});const a=K.arrow([-.9,-.1],[-.3,-.1]),b=K.arrow([1.2,-.1],[1.55,-.1]),c=K.arrow([2.3,.85],[2.3,1.3]);
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);sk.forEach(s=>s.show(1));best.p(ss(.4,1,q));a.p(s1);mock.show(s1);b.p(s2);proto.show(s2);tap.show(s2).y(Math.abs(Math.sin(t*3))*.12);c.p(ss(1.6,2,q));eng.show(ss(1.6,2,q))}}};

PAPER.roadmap={out:["Now: committed","Next: pencilled in","Later: ideas, less certain"],b(K){
 const C=[["NOW",-2.2,PC.peach],["NEXT",0,PC.butter],["LATER",2.2,PC.stone]];C.forEach(([t,x,c])=>K.note(t,x,-1.85,{fs:.4}));
 const cards=[[0,"faster checkout"],[0,"fix search"],[1,"loyalty points"],[1,"gift cards"],[2,"subscriptions"],[2,"voice ordering"]].map(([c,t],i)=>K.chip(t,{x:C[c][1],z:-1+(i%2)*1.1,w:1.9,h:.8,fs:.18,fill:C[c][2],up:false,shape:"rect"}));
 const pins=[0,1].map(i=>K.ball({r:.1,fill:PC.acc,x:-2.2,z:-1.3+i*1.1}));const fog=K.hl(2.2,-.4,2.1,2.8,"#ffffff",.6);const ar=K.arrow([-3,1.6],[3.1,1.6],{col:PC.grey});K.note("less certain →",0,2.15,{fs:.34,col:PC.grey});
 return (t,q)=>{cards.forEach((c,i)=>c.show(inS(q,Math.floor(i/2))));pins.forEach(p=>p.visible=true);fog.show(inS(q,2));ar.p(inS(q,2))}}};

PAPER.docs={out:["README: start here","How-to guides","API docs: every request"],b(K){
 const D=[["README","what it is, how to start",PC.mint],["How-to","connect your store in 5 steps",PC.butter],["API docs","GET /orders, POST /refund …",PC.sky]].map(([h,s,c],i)=>K.st({lines:[[h,PC.ink],[s,PC.grey]],fs:.18,x:-1.5,z:-1.3+i*1.15,fill:c,shape:"doc",up:false,w:3.2,lay:i}));
 const dev=K.st({icon:"person",text:"partner",x:2.4,z:-.6,w:1,h:1.1,fill:PC.peach,fs:.18});const qs=[...Array(6)].map((_,i)=>K.st({icon:"question",x:2+((i*.37)%1)*1.4,z:.6+((i*.61)%1)*.8,w:.4,h:.4,shape:"none"}));
 const cnt=K.chip("questions to engineers: 120",{x:2.4,z:2,fs:.17,up:false,w:2.6});
 return (t,q)=>{D.forEach((d,i)=>d.show(inS(q,i)));const k=q/2;qs.forEach((x,i)=>x.show(i<Math.round(6-5*k)?1:0).y(Math.sin(t*3+i)*.06));cnt.text("questions to engineers: "+[120,45,8][Math.round(q)]);dev.show(1)}}};
