/* ===== Money and big decisions ===== */
PAPER.cost={out:["Small model: cheap, fast","More to the big model","Big: clever, costly, only for hard ones"],b(K){
 const rt=K.st({icon:"filter",text:"router",x:-1.4,z:0,w:1,h:1,fill:PC.paper,fs:.16});
 const sm=K.st({icon:"bolt",text:"small model ₹0.1 · 1s",x:1.4,z:-1.2,w:1.6,h:1.1,fill:PC.mint,ic:PC.teal,fs:.14}),bg=K.st({icon:"brain",text:"big model ₹2 · 6s",x:1.4,z:1.2,w:1.6,h:1.1,fill:PC.peach,fs:.14});
 const L=[K.line([[-.8,0],[.6,-1]],{col:PC.teal,w:.06}),K.line([[-.8,0],[.6,1]],{col:PC.acc,w:.06})];const d=[...Array(10)].map(()=>K.ball({r:.09}));
 const qq=K.chip("10% hard",{x:-3,z:0,fs:.2});const avg=K.chip("avg ₹0.3 · 1.5s",{x:3.6,z:0,fs:.18,up:false,w:2});
 return (t,q)=>{L.forEach(l=>l.p(1));const share=[.1,.5,.9][Math.round(q)];qq.text(Math.round(share*100)+"% to big");avg.text("avg ₹"+(.1+1.9*share).toFixed(1)+" · "+(1+5*share).toFixed(1)+"s");
  d.forEach((b,i)=>{const big=i/10<share,f=(t*.5+i/10)%1;const [x,z]=L[big?1:0].pt(f);b.position.set(x,.1,z);b.material.color.set(big?PC.acc:PC.teal)})}}};

PAPER.buildbuy={out:["Buy: fast, less control","Custom needs: buying fits worse","Build: full control, forever upkeep"],b(K){
 K.box({w:.25,h:1.2,d:.25,fill:PC.ink,x:0,z:0});const beam=K.box({w:5,h:.1,d:.6,fill:PC.stone,x:0,z:0,y:1.2});
 const L=K.st({icon:"bag",text:"BUY",x:-2,z:0,w:1.2,h:1,fill:PC.sky,ic:PC.blue,fs:.2}),R=K.st({icon:"wrench",text:"BUILD",x:2,z:0,w:1.2,h:1,fill:PC.butter,fs:.2});
 const wts=["our pricing rules","special workflow","unique data"].map((t,i)=>K.chip(t,{fs:.14,fill:PC.peach,up:false}));
 const n1=K.note("ready next week, can't change much",-2,1.6,{fs:.28,col:PC.blue}),n2=K.note("months to build, a team to maintain",2,1.6,{fs:.28,col:PC.acc});
 return (t,q)=>{const k=ss(.5,2,q),tilt=lerp(.15,-.15,k);beam.g.rotation.z=tilt;L.at(-2,0,1.3+2*Math.sin(tilt));R.at(2,0,1.3-2*Math.sin(tilt));
  wts.forEach((w,i)=>w.show(ss(.6+i*.4,1+i*.4,q)).at(1.6+i*.2,.7+i*.25,1.6-2*Math.sin(tilt)+.0));n1.show(1);n2.show(inS(q,2))}}};

PAPER.vendor={out:["Year 1: easy to leave","Each year, more ties","Year 5: stuck"],b(K){
 const you=K.st({icon:"store",text:"QuickCart",x:-2.6,z:0,w:1.3,h:1.2,fill:PC.sky,ic:PC.blue,fs:.17}),v=K.st({icon:"cloud",text:"vendor",x:2.6,z:0,w:1.3,h:1.2,fill:PC.stone,fs:.17});
 const ties=[...Array(8)].map((_,i)=>K.line(K.bez([-1.9,.1],[1.9,.1],(i-3.5)*.13),{col:[PC.ink,PC.blue,PC.teal,PC.acc][i%4],w:.05}));
 const tl=["data","custom reports","workflows","integrations","training","contracts","APIs","habits"].map((t,i)=>K.note(t,0,-1.5+i*0+(i%2?2.2:-.2)*0,{fs:.26}));
 const yr=K.chip("Year 1",{x:0,z:-1.9,fs:.22,fill:PC.butter}),ex=K.chip("cost to switch: ₹",{x:0,z:1.9,fs:.18,up:false,w:2.6});
 return (t,q)=>{const n=Math.round(lerp(1,8,q/2));ties.forEach((l,i)=>l.p(i<n?1:0));tl.forEach((x,i)=>x.show(0));yr.text("Year "+[1,3,5][Math.round(q)]);ex.text("cost to switch: "+["₹","₹₹₹","₹₹₹₹₹₹"][Math.round(q)]).fillc([PC.mint,PC.butter,PC.peach][Math.round(q)]);
  v.g.position.x=2.6;you.g.rotation.z=0}}};

PAPER.pricing={out:["Flat fee: all pay the same","Pay per use: light users pay little","Heavy users pay a lot"],b(K){
 const U=[["light",2],["typical",6],["heavy",20]].map(([n,u],i)=>[K.st({icon:"person",text:n,x:-2.4+i*2.4,z:-1.2,w:1.1,h:1.1,fill:PC.sky,ic:PC.blue,fs:.16}),K.box({w:.5,h:u*.08,d:.5,fill:PC.blue,x:-2.9+i*2.4,z:.3}),K.chip("",{x:-1.9+i*2.4,z:.3,y:.1,fs:.18,w:1.1}),u]);
 K.note("usage",-3.6,.3,{fs:.28,col:PC.blue});const mode=K.chip("flat fee: ₹500 each",{x:0,z:1.6,fs:.2,fill:PC.butter,up:false,w:3.2});
 return (t,q)=>{const per=q>.5;U.forEach(([s,b,c,u])=>{b.show(1);c.text(per?"₹"+u*100:"₹500").fillc(per?(u>10&&q>1.5?PC.peach:PC.mint):PC.paper)});mode.text(per?"pay per use: ₹100 per unit":"flat fee: ₹500 each")}}};

PAPER.roi={out:["Month 1: cost, little return","Value builds with use","Month 12: value above cost"],b(K){
 K.st({x:0,z:0,w:6.6,h:3.4,up:false,fill:PC.paper,text:""});K.line([[-3,1.4],[3,1.4]],{col:PC.ink,w:.04,y:.03});K.line([[-3,1.4],[-3,-1.5]],{col:PC.ink,w:.04,y:.03});
 const N=40,mk=f=>[...Array(N)].map((_,i)=>{const m=i/(N-1);return [-3+6*m,1.4-f(m)*2.6]});const cost=mk(m=>m<.05?m*12:.6+m*.15),val=mk(m=>Math.pow(m,1.4)*1.05);
 const cl=K.line(cost,{col:PC.acc,w:.07,y:.035}),vl=K.line(val,{col:PC.teal,w:.08,y:.036});K.note("cost",2.7,-.5,{fs:.3,col:PC.acc});K.note("value",2.7,-1.7,{fs:.3,col:PC.teal});
 const gap=K.line([[2.8,1.4-.73*2.6],[2.8,1.4-1.05*2.6]],{col:PC.sun,w:.12,y:.04}),gl=K.chip("ROI",{x:2.2,z:-1.3,fs:.22,fill:PC.butter,up:false});["month 1","6","12"].forEach((m,i)=>K.note(m,-3+i*3,1.75,{fs:.28}));
 return (t,q)=>{const k=lerp(.18,1,q/2);cl.p(k);vl.p(k);gap.p(inS(q,2));gl.show(inS(q,2))}}};

PAPER.tradeoffs={out:["All features by the deadline","Something has to give","Cut scope: keep date and quality"],b(K){
 const P=[[0,-1.8],[-2.2,1.3],[2.2,1.3]],N=[["scope","features"],["time","deadline"],["quality","fewer bugs"]].map(([t,s],i)=>K.st({text:t,x:P[i][0]*1.15,z:P[i][1]*1.15,w:1.3,h:.7,fill:[PC.butter,PC.sky,PC.mint][i],fs:.22}));
 const tri=K.line([P[0],P[1],P[2],P[0]],{col:PC.ink,w:.07});const cards=["saved carts","gift cards","dark mode","voice search","referrals"].map(t=>K.chip(t,{fs:.14,up:false,fill:PC.paper}));
 const strain=K.note("stretched thin!",0,.2,{col:PC.acc});const cut=K.note("cut to 3, ship on time",0,2.35,{col:PC.teal});
 return (t,q)=>{tri.p(1);const s1=inS(q,1),s2=inS(q,2);N[1].fillc(s1>.5&&s2<.5?PC.peach:PC.sky);N[2].fillc(s1>.5&&s2<.5?PC.peach:PC.mint);strain.show(s1*(1-s2));cut.show(s2);
  cards.forEach((c,i)=>{const gone=i>=3&&s2>.5;c.at(-1.6+i*.8,-.6+(i%2)*.35+(gone?-1.8:0),0).show(1);c.fillc(gone?PC.stone:PC.paper)})}}};

PAPER.aiunit={out:["Light user: healthy margin","More use, more AI cost","Heavy user: costs more than pays"],b(K){
 const U=[["light",10],["typical",45],["heavy",180]];const pay=K.line([[-3,-.5],[3,-.5]],{dash:.15,col:PC.teal,w:.06});K.note("pays ₹99 a month",2.3,-.85,{fs:.3,col:PC.teal});
 const B=U.map(([n,c],i)=>[K.box({w:.9,h:1,d:.7,fill:PC.sun,x:-2.6+i*2.6,z:.4}),K.note(n+"\nAI costs ₹"+c,-2.6+i*2.6,1.5,{fs:.3}),c]);const scale=.022;
 const cap=K.chip("add limits or usage pricing",{x:2,z:2.1,fs:.16,fill:PC.butter,up:false,w:2.6});
 return (t,q)=>{pay.p(1);pay.m.position.y=99*scale;B.forEach(([b,n,c],i)=>{b.show(inS(q,i)).hgt(c*scale);b.fill(c>99?PC.acc:PC.sun);n.show(inS(q,i))});cap.show(ss(1.7,2,q))}},cam:[0,4.5,8.5,0,1,0]};
