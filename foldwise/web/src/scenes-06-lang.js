/* ===== How language AI works ===== */
PAPER.tokens={out:["We read words","AI cuts tokens","Prices count tokens"],b(K){
 const W=["Unbelievable","delivery","today!"],T=[["Un",0],["believ",0],["able",0],[" delivery",1],[" today",2],["!",2]];
 const words=W.map((w,i)=>K.chip(w,{x:-2.3+i*2.1,z:-1,fs:.3,fill:PC.paper}));
 const toks=T.map(([t,w],i)=>K.box({w:t.length*.17+.35,h:.45,d:.6,fill:[PC.peach,PC.butter,PC.mint,PC.sky,PC.rose,PC.stone][i],text:t.trim(),fs:.2}));
 const sc=K.st({icon:"pencil",x:0,z:0,w:.6,h:.6,shape:"none"});const studs=toks.map(b=>[0,1].map(k=>{const c=K.can({r:.08,h:.08,fill:"#fff"});return c}));
 const cnt=K.chip("6 tokens ≈ ₹0.0004",{x:0,z:1.6,fs:.24,fill:PC.butter}),rule=K.note("1 token ≈ ¾ of a word",0,2.4,{col:PC.teal});
 const X=[];{let acc=0;const ws=T.map(([t])=>t.length*.17+.35+.08);const tot=ws.reduce((a,b)=>a+b);ws.forEach(w=>{X.push(-tot/2+acc+w/2);acc+=w})}
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);words.forEach(w=>w.show(1-s1*.999));toks.forEach((b,i)=>{b.show(s1).at(X[i],.2,0);studs[i].forEach((c,k)=>{c.at(X[i]+(k-.5)*.25,.2,.45);c.show(s1)})});sc.show(s1*(1-s2)).at(-1.9+Math.sin(t*2)*.3,-.4,.5);cnt.show(s2);rule.show(s2)}}};

PAPER.embeddings={out:["Phrases on a meaning map","A new question arrives","It lands near similar meaning"],b(K){
 K.st({x:0,z:0,w:7,h:4.2,up:false,fill:PC.paper,text:""});
 const G=[[["refund","money back","return it"],-2,-1,PC.teal],[["late order","delayed","where's my order?"],1.4,-.9,PC.blue],[["birthday","gift wrap"],-1.2,1.3,PC.pink]];
 const D=[];G.forEach(([ws,cx,cz,c])=>ws.forEach((w,i)=>{const a=i*2.3;const x=cx+Math.cos(a)*.7,z=cz+Math.sin(a)*.45;K.ball({r:.1,fill:c,x,z,y:.1});D.push([K.note(w,x,z-.32,{fs:.3,col:c}),x,z])}));
 const zone=G.map(([,cx,cz,c])=>K.ring(cx,cz,1.25,.85,{col:c,w:.04}));
 const nq=K.chip("my order is very late",{fs:.2,fill:PC.butter});const ln=[0,1].map(i=>K.line([[2.4,.1],[1.4+i*.6,-1.1+i*.4]],{dash:.1,col:PC.acc,w:.04}));const near=K.note("close in meaning,\ndifferent words",2.4,1.3,{fs:.3,col:PC.acc});
 return (t,q)=>{zone.forEach(z=>z.p(1));const s1=inS(q,1),s2=inS(q,2);const f=ss(1.1,1.8,q);nq.show(s1).at(lerp(2.7,2.2,f),lerp(1.8,.1,f),.2+(1-f)*.6);ln.forEach(l=>l.p(s2));near.show(s2)}}};

PAPER.llm={out:["It reads your words","Predicts the likeliest next word","Repeats until done"],b(K){
 const sent=["QuickCart","delivers","fresh"],add=["milk","in","10","minutes."];
 const S=sent.concat(add).map((w,i)=>K.chip(w,{x:-3.2+i*1.08,z:1,fs:.22,fill:i<3?PC.paper:PC.mint,w:1}));
 const opts=[["milk",62],["bread",21],["kites",2]],bars=opts.map(([w,p],i)=>[K.box({w:.5,h:p/30,d:.5,fill:i?PC.stone:PC.acc,x:-.4+i*1.2,z:-.9}),K.note(w+" "+p+"%",-.4+i*1.2,-.15,{fs:.3})]);
 K.note("next word?",-1.9,-1,{fs:.34});const loop=K.arrow([3.2,1.6],[-.1,1.7],{bend:-.2,col:PC.teal});const ln=K.note("again, word by word",1.6,2.4,{col:PC.teal});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);const n=q<1?3:q<1.5?4:4+Math.min(3,Math.floor((t*.9)%4));S.forEach((s,i)=>s.show(i<n?1:0));bars.forEach(([b,n2])=>{b.show(s1*(1-s2*.6));n2.show(s1*(1-s2*.6))});loop.p(s2);ln.show(s2)}}};

PAPER.context={out:["Small desk: a few lines","Bigger desk: more fits","Off the desk: unseen"],b(K){
 const desk=K.box({w:2,h:.15,d:1.8,fill:PC.butter,x:0,z:-.2,y:.6});const legs=[-1,1].map(s=>K.box({w:.12,h:.6,d:.12,fill:PC.ink,x:s,z:.4}));
 const pages=[...Array(8)].map((_,i)=>K.st({lines:[["order #"+(801+i),PC.ink],["10 items",PC.grey]],fs:.14,up:false,fill:PC.paper,w:.85,h:.6,shape:"doc"}));
 const eye=K.st({icon:"robot",text:"AI reads only the desk",x:0,z:-1.9,w:1.6,h:1.1,fill:PC.sky,fs:.15}),lost=K.note("can't see these",3.2,1.9,{col:PC.acc});
 return (t,q)=>{const w=lerp(2,6,ss(0,1.2,q));desk.m.scale.x=w/2;legs.forEach((l,i)=>l.at((i?1:-1)*w/2*.92,.4));const fit=Math.min(6,Math.floor(w/.95)*2);
  pages.forEach((p,i)=>{const on=i>=8-fit;const col=(i%Math.max(1,fit/2|0)),x=on?-w/2+.5+((7-i)%(fit/2|0||1))*.95:2.4+((i*.37)%1)*1.2,z=on?-.6+((7-i)>=fit/2?.8:0):1.2+((i*.6)%1)*.6;p.at(x,z,on?.76:0).show(1);p.m.rotation.z=on?0:i*.3});lost.show(inS(q,2))}}};

PAPER.hallucination={out:["No sources: it invents","Some documents: fewer gaps","Cited sources: no inventions"],b(K){
 const A=[["Refund policy:",0],["refunds within",0],["30 days",1],["for any item",2],["over ₹500",1]],R=["7 days","fresh items only","any amount"];
 const C=A.map(([w,f],i)=>K.chip(w,{x:-2.6+(i%3)*1.9,z:-1+Math.floor(i/3)*.8,fs:.2,w:1.8}));
 const docs=[0,1].map(i=>K.st({icon:"doc",text:i?"help page: fresh items":"refund policy.pdf",x:2.6,z:.1+i*1.3,w:1.5,h:1,fill:PC.mint,ic:PC.teal,fs:.14}));
 const pins=[2,3,4].map(i=>K.line([[-2.6+(i%3)*1.9+.6,-1+Math.floor(i/3)*.8],[1.9,.4]],{dash:.1,col:PC.teal,w:.04}));K.note("orange = made up",-1.6,1.4,{col:PC.acc});
 return (t,q)=>{const lvl=Math.round(q);C.forEach((c,i)=>{const fk=A[i][1];const fixed=fk&&lvl>=(fk===1?2:1)||(fk===2&&lvl>=1);c.show(1);c.text(fk&&fixed?R[fk===1?(i===2?0:2):1]:A[i][0]).fillc(!fk?PC.paper:fixed?PC.mint:PC.peach)});docs.forEach((d,i)=>d.show(i===0?inS(q,1):inS(q,2)));pins.forEach(p=>p.p(inS(q,2)))}}};

PAPER.temperature={out:["Low: always the top pick","Medium: sometimes 2nd or 3rd","High: surprising picks"],b(K){
 const W=["Dosa","Biryani","Pizza","Sushi","Jackfruit tacos"],base=[.55,.22,.12,.07,.04];
 const bars=W.map((w,i)=>[K.box({w:.6,h:1,d:.6,fill:PC.blue,x:-2.6+i*1.1,z:0}),K.note(w,-2.6+i*1.1,.75+(i%2)*.35,{fs:.26})]);
 const th=K.st({icon:"dial",text:"temperature: low",x:2.9,z:-1.3,w:1.9,h:1.2,fill:PC.butter,fs:.17,ic:PC.acc});const pick=K.st({icon:"star",x:0,z:0,w:.55,h:.55,shape:"none",ic:PC.sun});
 K.note("chance of each next word",-.4,-1.8,{fs:.3});
 return (t,q)=>{const T=lerp(.35,2.5,q/2);const w=base.map(p=>Math.pow(p,1/T)),s=w.reduce((a,b)=>a+b);
  const p=w.map(x=>x/s);bars.forEach(([b],i)=>{b.hgt(.1+p[i]*4);b.fill(i===0?PC.acc:PC.blue)});th.text("temperature: "+["low","medium","high"][Math.round(q)]);
  const r=((Math.sin(Math.floor(t*.8)*12.9898)*43758.5)%1+1)%1;let c=0,k=0;for(;k<5;k++){c+=p[k];if(r<c)break}k=Math.min(4,k);pick.at(-2.6+k*1.1,0,.2+p[k]*4+.1)}}};

PAPER.multimodal={out:["A photo comes in","Voice and text too","One AI reads them all"],b(K){
 const ph=K.st({icon:"image",text:"photo: dented box",x:-2.7,z:-1.3,w:1.4,h:1.1,fill:PC.paper,fs:.14}),vo=K.st({icon:"mic",text:"voice note",x:-2.7,z:.1,w:1.3,h:1,fill:PC.rose,fs:.14,ic:PC.pink}),tx=K.chip("\"mangoes squashed\"",{x:-2.7,z:1.3,fs:.17,up:true});
 const ai=K.box({w:1.4,h:1.2,d:1.1,fill:PC.butter,icon:"robot",x:.2,z:0});const a=[-1.3,0,1.3].map((z,i)=>K.arrow([-1.9,z],[-.6,z*.3],{w:.06}));
 const out=K.st({lines:[["Damaged mango box",PC.ink],["refund ₹120, send new",PC.teal]],fs:.17,x:2.6,z:0,fill:PC.mint});K.arrow([1,0],[1.5,0]);
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);ph.show(1);a[0].p(1);vo.show(s1);tx.show(s1);a[1].p(s1);a[2].p(s1);out.show(s2);ai.m.rotation.y=Math.sin(t)*.1}}};

PAPER.reasoning={out:["Regular: answers at once","Reasoning: works it out first","Slower, costlier, more often right"],b(K){
 K.note("fast model",-2.7,-1.8,{fs:.34});K.note("reasoning model",-2.6,.1,{fs:.34,col:PC.teal});
 const qa=K.chip("3 items ₹129, ₹89, ₹230 − 10%?",{x:-.5,z:-1.8,fs:.17,up:false}),a1=K.chip("₹460?  ✗",{x:2.6,z:-1.8,fs:.2,fill:PC.peach});
 const qb=K.chip("same question",{x:-.5,z:.1,fs:.17,up:false});
 const work=K.st({lines:[["129 + 89 + 230 = 448",PC.ink],["10% of 448 = 44.8",PC.ink],["448 − 44.8 = 403.2",PC.ink]],font:K.mono,fs:.17,wt:600,x:.3,z:1.4,up:false,fill:PC.butter,shape:"doc"});
 const a2=K.chip("₹403  ✓",{x:2.9,z:1.4,fs:.22,fill:PC.mint});const cost=K.note("2× slower · 3× cost",2.8,2.3,{fs:.3,col:PC.grey});
 return (t,q)=>{a1.show(1);const s1=inS(q,1),s2=inS(q,2);work.show(s1);a2.show(s2);cost.show(s2)}}};

PAPER.openmodels={out:["Closed: rent through an API","Open: download and run it","Own it: control, and the work"],b(K){
 const cl=K.st({icon:"cloud",text:"closed model (rented)",x:-2.4,z:-.8,w:1.8,h:1.4,fill:PC.sky,ic:PC.blue,fs:.16}),lk=K.st({icon:"lock",x:-1.6,z:-.3,w:.5,h:.5,shape:"none",ic:PC.sun});
 const api=K.arrow([-2.4,.5],[-.6,1.4],{col:PC.blue});K.note("pay per use, always latest",-2.4,1.5,{fs:.3,col:PC.blue});
 const box=K.box({w:.9,h:.6,d:.7,fill:PC.mint,icon:"box",ic:PC.teal,x:0,z:0});K.note("open weights",0,-1,{fs:.3,col:PC.teal});
 const house=K.st({icon:"server",text:"your own servers",x:2.4,z:-.6,w:1.6,h:1.5,fill:PC.mint,ic:PC.teal,fs:.16});const team=[0,1,2].map(i=>K.st({icon:"wrench",x:1.8+i*.6,z:.8,w:.5,h:.5,shape:"none",ic:PC.acc}));
 const n=K.note("data stays in, your team maintains",2.3,1.6,{fs:.3,col:PC.teal});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);api.p(1);box.show(s1).at(lerp(0,2.4,ss(1.2,1.8,q)),lerp(0,-.4,ss(1.2,1.8,q)),Math.sin(ss(1.2,1.8,q)*Math.PI)*.8);house.show(s2);team.forEach(m=>m.show(s2).y(Math.abs(Math.sin(t*4))*.05));n.show(s2)}}};

PAPER.foundation={out:["A huge general base","Adapted with prompts or tuning","Many products built on top"],b(K){
 const base=K.box({w:5.5,h:.7,d:2.2,fill:PC.stone,text:"foundation model",fs:.28,x:0,z:0});const books=[...Array(6)].map((_,i)=>K.st({icon:"book",x:-2.4+i*.95,z:1.7,w:.6,h:.6,shape:"none",ic:[PC.acc,PC.blue,PC.teal][i%3]}));
 const mid=[["prompts",-1.6],["fine-tuning",1.6]].map(([t,x])=>K.box({w:2.3,h:.45,d:1.6,fill:PC.butter,text:t,x,y:.7,fs:.22}));
 const tops=[["support bot",-2.2,PC.sky],["search",-1,PC.mint],["ad writer",1,PC.rose],["ticket sorter",2.2,PC.peach]].map(([t,x,c])=>K.st({text:t,x,z:-.1,y:1.15,w:1.1,h:.7,fill:c,fs:.16}));
 K.note("nobody trains from scratch",0,-1.6,{col:PC.teal});
 return (t,q)=>{books.forEach(b=>b.show(1-inS(q,1)*.999));mid.forEach(m=>m.show(inS(q,1)));tops.forEach((s,i)=>s.show(ss(1.2+i*.15,1.5+i*.15,q)))}}};

PAPER.transformers={out:["Reads all words at once","Each word looks at the others","'it' links to 'parcel'"],b(K){
 const W=["The","rider","dropped","the","parcel","because","it","was","torn"],X=W.map((_,i)=>-3.6+i*.9),IT=6;
 const C=W.map((w,i)=>K.chip(w,{x:X[i],z:1.1,fs:.2,w:.85,fill:PC.paper}));
 const arcs=W.map((_,j)=>j===IT?null:K.line(K.bez([X[IT],.5],[X[j],.5],-.45),{col:j===4?PC.acc:PC.blue,w:j===4?.13:j===1?.06:.025}));
 const lab=K.note("how much does 'it' look at each word?",0,-1.6,{fs:.32});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);C.forEach((c,i)=>c.fillc(i===IT&&q>.5?PC.butter:i===4&&s2>.5?PC.peach:PC.paper).y(q<.5?Math.abs(Math.sin(t*3))*.06:0));
  arcs.forEach((a,j)=>{if(!a)return;a.p(s1);a.op(s2>.5?(j===4?1:.25):.9)});lab.show(s1)}}};

PAPER.cutoff={out:["Learns up to a date","Then its knowledge freezes","Newer? Unless given search"],b(K){
 const tl=K.line([[-3.4,0],[3.4,0]],{col:PC.ink,w:.07});["2023","2024","2025","now"].forEach((y,i)=>K.note(y,-3+i*2,.45,{fs:.3}));
 const known=K.hl(-1.4,-.1,4,.9,PC.sky,.6),ice=K.st({icon:"lock",text:"frozen here",x:.6,z:-1.1,w:1.1,h:1,fill:PC.sky,fs:.15,ic:PC.blue});
 const nw=K.chip("new offer: free delivery (last week)",{x:2.4,z:-1.3,fs:.15,fill:PC.peach,w:2.1});const q2=K.st({icon:"question",text:"never heard of it",x:2.4,z:1.4,w:1.4,h:1,fill:PC.butter,fs:.15});
 const tool=K.st({icon:"search",text:"search / docs",x:-.6,z:1.5,w:1.2,h:1,fill:PC.mint,ic:PC.teal,fs:.15});const a=K.arrow([2.2,-.7],[.2,1.3],{col:PC.teal});
 return (t,q)=>{tl.p(1);known.show(1);ice.show(inS(q,1));nw.show(inS(q,1));q2.show(ss(1.1,1.5,q)*(1-ss(1.7,2,q)));tool.show(ss(1.6,2,q));a.p(ss(1.6,2,q))}}};
