/* ===== What software is made of ===== */
PAPER.api={out:["App writes a request","API checks and carries it","Answer comes back"],b(K){
 const app=K.st({icon:"phone",text:"Your app",x:-2.3,z:-.3,w:1.4,h:1.7,fill:PC.sky,ic:PC.blue});
 K.st({icon:"waiter",text:"API",x:0,z:-.3,w:1.3,h:1.7,fill:PC.butter});
 K.st({icon:"kitchen",text:"Their service",x:2.3,z:-.3,w:1.4,h:1.7,fill:PC.mint,ic:PC.teal,fs:.21});
 K.note("asks",-1.15,.1,{fs:.38});K.note("checks + carries",1.15,.1,{fs:.38});
 const a1=K.arrow([-1.55,.5],[-.7,.5]),a2=K.arrow([.7,.5],[1.55,.5]),a3=K.arrow([2.2,1.6],[-2.2,1.6],{bend:-.1,col:PC.teal});
 const req=K.st({text:"charge ₹420",up:false,fs:.2,shape:"doc",w:1.25,h:.48,lay:2});
 const ok=K.st({text:"allowed ✓",up:false,fs:.17,shape:"pill",fill:PC.butter,w:1,h:.34,lay:3});
 const res=K.st({text:"paid ✓",up:false,fs:.2,fill:PC.mint,shape:"pill",w:.95,h:.4,lay:2});
 K.note("answer, in under a second",0,2.35,{fs:.38,col:PC.teal});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);a1.p(ss(0,.5,q+.5));a2.p(s1);a3.p(s2);
  const f=q<1?ss(.1,.9,q)*.5:.5+ss(1.1,1.9,q)*.5;const [x,z]=f<.5?a1.pt(f*2):a2.pt((f-.5)*2);req.at(x,z+.5).show(1-s2*.999);
  ok.at(x,z+.92).show(s1*(1-s2));const [rx,rz]=a3.pt(ss(1.3,2,q));res.at(rx,rz-.45).show(s2);app.text(q>1.8?"Paid ✓":"Your app")}}};

PAPER.frontend={out:["The screen you touch","The backend behind it","The database at the back"],b(K){
 K.st({icon:"person",text:"you",x:-2.4,z:1.6,w:.9,h:1.1,fill:PC.peach,fs:.2});
 const fe=K.st({icon:"phone",text:"Frontend: buttons, pictures, forms",x:0,z:1.2,w:2.6,h:1.35,fill:PC.sky,ic:PC.blue,fs:.19,isz:.5});
 const be=K.st({icon:"gear",text:"Backend: decides",x:0,z:-.1,w:3.2,h:2.1,fill:PC.butter,fs:.2,isz:.55});
 const db=K.st({icon:"db",text:"Database: remembers",x:0,z:-1.4,w:3.8,h:2.9,fill:PC.mint,ic:PC.teal,fs:.2,isz:.55});
 const tap=K.arrow([-1.9,1.55],[-1.35,1.45],{col:PC.acc});K.note("only part people touch",-.2,2.2,{fs:.38,col:PC.blue});
 const ch=K.line([[2.3,1.6],[2.3,-1.5]],{dash:.14,col:PC.acc}),cn=K.note("a change can touch\none layer or all three",2.6,2.25,{fs:.38,col:PC.acc});
 return (t,q)=>{fe.show(1);be.show(inS(q,1));db.show(inS(q,2));tap.p(.6+.4*Math.abs(Math.sin(t*2)));ch.p(inS(q,2));cn.show(inS(q,2))}}};

PAPER.backend={out:["The screen asks","The backend applies the rules","Saved, and the screen updates"],b(K){
 const ph=K.st({icon:"phone",text:"Place order",x:-2.6,z:0,w:1.3,h:1.6,fill:PC.sky,ic:PC.blue,fs:.2});
 K.st({icon:"gear",text:"Backend",x:0,z:-.6,w:1.5,h:1.3,fill:PC.butter,fs:.22,isz:.5});
 const db=K.st({icon:"db",text:"Database",x:2.6,z:0,w:1.3,h:1.6,fill:PC.mint,ic:PC.teal,fs:.2});
 const r=[["stock: 3 left ✓",PC.teal],["coupon SAVE50 ✓",PC.teal],["total: ₹420",PC.acc]].map(([t,c],i)=>K.chip(t,{x:0,z:.45+i*.5,up:false,fs:.19,tc:c,lay:i}));
 const a1=K.arrow([-1.8,1.1],[-.8,.9]),a2=K.arrow([.8,.9],[1.8,1.1]),a3=K.arrow([1.9,2.2],[-1.9,2.2],{bend:-.08,col:PC.teal});
 const sv=K.chip("order #812 saved",{x:2.6,z:1.15,up:false,fs:.17,fill:PC.mint});K.note("rules live here, out of sight",0,-1.55,{fs:.38});
 return (t,q)=>{a1.p(ss(0,.6,q+.4));r.forEach((c,i)=>c.show(ss(.4+i*.2,.8+i*.2,q)));a2.p(inS(q,2));a3.p(ss(1.5,2,q));sv.show(inS(q,2));ph.text(q>1.85?"Order placed ✓":"Place order")}}};

PAPER.db={out:["Tables, like spreadsheets","Rows and columns","Find one row in milliseconds"],b(K){
 const rows=[["order","date","amount"],["#810","12 Mar","₹240"],["#811","12 Mar","₹95"],["#812","13 Mar","₹420"],["#813","13 Mar","₹180"]];
 const T=K.st({rows,x:-.6,z:-.4,w:3.2,h:2.2,fs:.2,fill:PC.paper,up:false});
 K.st({text:"customers",x:2.3,z:-1.1,w:1.5,h:.9,fill:PC.sky,up:false,shape:"doc",fs:.2});K.st({text:"products",x:2.3,z:.1,w:1.5,h:.9,fill:PC.butter,up:false,shape:"doc",fs:.2});
 K.note("orders table",-.6,-1.85,{fs:.38});
 const rowH=K.hl(-.6,-.03,3,.36,PC.sun,.45),colH=K.hl(.38,-.4,1,2.05,PC.blue,.18);const rn=K.note("row = one order",-2.85,0,{fs:.38,col:PC.sun}),cn=K.note("column = one detail",.9,.95,{fs:.38,col:PC.blue});
 const lens=K.st({icon:"search",x:-2.9,z:1.6,w:.9,h:.9,shape:"circle",fill:PC.peach});const f=K.chip("found #812 in 3 ms",{x:.2,z:1.65,fs:.2,fill:PC.mint});
 const ream=K.box({w:3.1,h:.6,d:2.1,fill:PC.paper,x:-.6,z:-.4});const mn=K.note("…among millions",-2.8,-1.75,{fs:.38,col:PC.grey});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);rowH.show(s1);colH.show(s1*(1-s2*.6));rn.show(s1);cn.show(s1*(1-s2));T.show(1);const rh=.6*ss(1.2,1.7,q);ream.show(rh>.01?1:0).hgt(Math.max(.01,rh));T.at(-.6,-.4,rh);rowH.m.position.y=rh+.03;colH.m.position.y=rh+.03;
  mn.show(s2);lens.show(s2).at(lerp(-2.9,-.6,ss(1.3,1.9,q)),lerp(1.6,.6,ss(1.3,1.9,q)));lens.y(.1+rh);f.show(ss(1.8,2,q))}}};

PAPER.code={out:["Write it line by line","Exact steps, no guessing","Runs the same every time"],b(K){
 const L=[["if stock > 0:",PC.ink],["    add_to_cart(item)",PC.blue],["else:",PC.ink],["    show(\"Sold out\")",PC.blue]];
 const lines=L.map((l,i)=>K.st({lines:[l],font:K.mono,wt:700,fs:.22,x:-.6,z:-.9+i*.62,w:3.4,h:.5,up:false,fill:PC.paper,mg:.04}));
 const pen=K.st({icon:"pencil",x:0,z:0,w:.8,h:.8,shape:"none"});const nums=L.map((_,i)=>K.note(String(i+1),-2.55,-.9+i*.62,{fs:.38,col:PC.grey}));
 const cpu=K.st({icon:"laptop",text:"computer",x:2.5,z:-.2,w:1.3,h:1.4,fill:PC.sky,ic:PC.blue,fs:.2});
 const ptr=K.arrow([-3.3,0],[-2.85,0],{col:PC.acc});const bug=K.st({lines:[["if stock < 0:  ← bug",PC.acc]],font:K.mono,wt:700,fs:.22,x:-.6,z:-.9,w:3.4,h:.5,up:false,fill:PC.peach,mg:.04,lay:2});
 const n=K.note("same steps, every time",2.5,1.05,{fs:.38,col:PC.teal}),bn=K.note("a bug is an instruction\nthat says the wrong thing",-.5,2.05,{fs:.38,col:PC.acc});
 return (t,q)=>{const w=ss(0,.9,q+.15)*4;lines.forEach((l,i)=>l.show(clamp01(w-i)));pen.show(1-inS(q,1)).at(-.6+(w%1)*1.2,-.9+Math.min(3,Math.floor(w))*.62+.1,.05);pen.y(.15);
  nums.forEach(nm=>nm.show(inS(q,1)));const s2=inS(q,2);cpu.show(s2);n.show(s2);const ln=Math.floor(t*1.4)%4;const z=-.9+[0,1,0,3][ln]*.62;ptr.p(s2);ptr.m.position.z=z;ptr.head.position.z=z;
  const b=ss(1.85,2,q)*(Math.sin(t*.8)>0?1:0);bug.show(b);bn.show(b)}}};

PAPER.libraries={out:["Code you write","Libraries you borrow","Their libraries, all the way down"],b(K){
 const app=K.box({w:2.2,h:.7,d:1,fill:PC.sky,text:"QuickCart app",x:0,z:0,y:1.6});
 const libs=[["charts",-1.45],["payments",0],["dates",1.45]].map(([t,x])=>K.box({w:1.3,h:.6,d:.9,fill:PC.butter,text:t,x,y:.95,fs:.2}));
 const deep=[-2.1,-1.05,0,1.05,2.1].map((x,i)=>K.box({w:.95,h:.5,d:.8,fill:PC.stone,text:["fmt","http","time","math","zip"][i],x,y:.42,fs:.18}));
 const base=K.box({w:5.2,h:.4,d:1.1,fill:PC.cream,x:0,y:0});
 K.note("you write this",2.6,-.3,{fs:.38,col:PC.blue}),K.note("borrowed",3.05,.55,{fs:.38});const dn=K.note("borrowed by the borrowed",0,1.4,{fs:.38,col:PC.grey});
 const crack=K.st({icon:"warn",x:-1.05,z:.6,w:.6,h:.6,shape:"none",ic:PC.acc});const cn=K.note("one problem deep down\nreaches your app",-2.6,1.55,{fs:.38,col:PC.acc});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);libs.forEach(b=>b.show(s1).fill(s1>.5?PC.butter:PC.cream));deep.forEach((b,i)=>{b.show(s2);b.fill(i===1&&q>1.6?PC.peach:PC.stone)});dn.show(s2);
  app.at(0,0,lerp(.5,1.6,s1)-(1-s2)*.0);app.g.position.y=s1<.01?.4:lerp(.4,1.6,Math.min(1,s1+s2*0))*(s2>0?1:1)-(1-s2)*.65*s1;
  libs.forEach(b=>b.g.position.y=.95-(1-s2)*.6);const wob=ss(1.6,2,q)*Math.sin(t*5)*.03;app.g.rotation.z=wob;libs.forEach(b=>b.g.rotation.z=wob*.6);crack.show(ss(1.6,2,q)).y(.95);cn.show(ss(1.6,2,q))}},cam:[0,4.2,8.4,0,.8,0]};

PAPER.architecture={out:["The jobs a product does","One big program","Separate services that talk"],b(K){
 const J=[["accounts",PC.sky],["payments",PC.mint],["search",PC.butter],["orders",PC.rose]];
 const bx=J.map(([t,c])=>K.box({w:1.1,h:.75,d:.8,fill:c,text:t,fs:.19}));
 const A=[[-2.2,-.9],[-.7,-1.3],[.8,-.8],[2.2,-1.2]],B=[[-.6,-.45],[.6,-.45],[-.6,.45],[.6,.45]],Cc=[[-2.2,-.9],[2.2,-.9],[-2.2,1.2],[2.2,1.2]];
 const mono=K.box({w:2.7,h:.12,d:2.2,fill:PC.stone});const mn=K.note("one program: simple, but\none fault stops it all",0,1.75,{fs:.38});
 const links=[[0,1],[1,3],[0,2],[2,3],[1,2]].map(([a,b])=>K.line([Cc[a],Cc[b]],{dash:.16,col:PC.grey}));const down=K.chip("down",{fill:PC.peach,fs:.18,x:2.2,z:1.2,y:.85});
 const sn=K.note("others keep running",0,2.25,{fs:.38,col:PC.teal});
 return (t,q)=>{const a=ss(0,1,q),b=ss(1,2,q);bx.forEach((m,i)=>{const p=q<=1?[lerp(A[i][0],B[i][0],a),lerp(A[i][1],B[i][1],a)]:[lerp(B[i][0],Cc[i][0],b),lerp(B[i][1],Cc[i][1],b)];m.at(p[0],p[1],q>.3&&q<1.7?.12*(q<1?a:1-b):0);m.show(1);m.fill(i===3&&b>.8?PC.stone:J[i][1])});
  mono.show(a*(1-b));mn.show(inS(q,1)*(1-b));links.forEach(l=>l.p(b));down.show(ss(1.7,2,q));sn.show(ss(1.7,2,q))}}};

PAPER.apps={out:["One feature","On the web: live today","On phones: built twice, reviewed"],b(K){
 const f=K.st({icon:"heart",text:"saved shopping lists",x:-2.5,z:0,w:1.6,h:1.4,fill:PC.peach,fs:.2});
 const web=K.st({icon:"laptop",text:"website",x:.9,z:-1.4,w:1.4,h:1.2,fill:PC.sky,ic:PC.blue,fs:.2}),wl=K.chip("live now ✓",{x:2.6,z:-1.4,fs:.18,fill:PC.mint});
 const an=K.st({icon:"phone",text:"Android",x:.9,z:.4,w:1.1,h:1.3,fill:PC.mint,ic:PC.teal,fs:.2}),io=K.st({icon:"phone",text:"iPhone",x:.9,z:1.9,w:1.1,h:1.3,fill:PC.stone,ic:PC.ink,fs:.2});
 const g1=K.st({icon:"stamp",text:"store review",x:2.6,z:.4,w:1.2,h:1.1,fill:PC.butter,fs:.17}),g2=K.st({icon:"stamp",text:"store review",x:2.6,z:1.9,w:1.2,h:1.1,fill:PC.butter,fs:.17});
 const a=[K.arrow([-1.6,-.2],[.1,-1.2],{bend:.1}),K.arrow([-1.6,.2],[.25,.6]),K.arrow([-1.6,.4],[.25,1.95],{bend:-.1})];const n=K.note("same feature, built 3 times",-1.9,2.35,{fs:.38,col:PC.acc});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);f.show(1);a[0].p(s1);web.show(s1);wl.show(ss(.8,1.1,q));a[1].p(s2);a[2].p(s2);an.show(s2);io.show(s2);g1.show(ss(1.6,1.95,q));g2.show(ss(1.7,2,q));n.show(ss(1.7,2,q))}}};

PAPER.opensource={out:["Shared for free","Many people use it","Fixes flow back"],b(K){
 const book=K.st({icon:"book",text:"open code v1",x:0,z:0,w:1.5,h:1.5,fill:PC.mint,ic:PC.teal,fs:.21});
 const N=7,R=2.6,ppl=[...Array(N)].map((_,i)=>{const a=i/N*Math.PI*2-Math.PI/2;return [Math.cos(a)*R*1.15,Math.sin(a)*R*.72+.3]});
 const P=ppl.map(([x,z],i)=>K.st({icon:"person",x,z,w:.75,h:.8,fill:i===0?PC.peach:PC.sky,shape:"circle",ic:i===0?PC.acc:PC.blue}));
 const out=ppl.map(([x,z])=>K.arrow([0,.3],[x*.7,z*.7+.1],{col:PC.grey,w:.06})),back=ppl.map(([x,z])=>K.arrow([x*.75+.15,z*.75],[.25,.45],{col:PC.teal,w:.06,bend:.15}));
 const fix=ppl.map(()=>K.chip("fix",{fs:.15,fill:PC.mint,up:false}));K.note("anyone can read, use, improve",0,2.55,{fs:.38});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);P.forEach((p,i)=>p.show(i===0?1:s1));out.forEach((a,i)=>a.p(i===0?inS(q,0)*(1-s1):s1*(1-s2*.6)));back.forEach(a=>a.p(s2));
  fix.forEach((c,i)=>{const f=((t*.35+i/N)%1);const [x,z]=back[i].pt(f);c.at(x,z).show(s2)});book.text(q<1.4?"open code v1":"open code v"+(2+Math.floor((t*.7)%8)))}}};

PAPER.webhooks={out:["Something happens there","It taps you on the shoulder","You react straight away"],b(K){
 const you=K.st({icon:"store",text:"QuickCart",x:-2.4,z:-.2,w:1.4,h:1.5,fill:PC.sky,ic:PC.blue,fs:.21});
 const pay=K.st({icon:"card",text:"Payment company",x:2.4,z:-.2,w:1.5,h:1.5,fill:PC.mint,ic:PC.teal,fs:.19});
 const ev=K.chip("payment succeeded ✓",{x:2.4,z:.75,up:false,fs:.17,fill:PC.mint});
 const polls=[0,1,2].map(i=>K.arrow([-1.5,-.9+i*.25],[1.5,-.9+i*.25],{dash:.12,col:PC.grey,w:.05,hs:.14}));const pn=K.note("is it done? is it done?",0,-1.6,{fs:.38,col:PC.grey});
 const x1=K.line([[-.5,-1.15],[.5,-.3]],{col:PC.acc,w:.09}),x2=K.line([[-.5,-.3],[.5,-1.15]],{col:PC.acc,w:.09});
 const hook=K.arrow([1.6,.9],[-1.6,.9],{bend:-.15,col:PC.acc,w:.1});const msg=K.st({icon:"bell",x:0,z:0,w:.7,h:.7,shape:"circle",fill:PC.peach});
 const conf=K.chip("Order confirmed ✓",{x:-2.4,z:1.35,fs:.2,fill:PC.mint});K.note("webhook: an instant message",0,1.9,{fs:.38,col:PC.acc});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);ev.show(ss(0,1,q+1)*1);polls.forEach((a,i)=>a.p(clamp01((t*.8+i*.3)%1.6)));pn.show(1);x1.p(s1);x2.p(s1);hook.p(s1);
  const [x,z]=hook.pt(ss(.4,1,q));msg.at(x,z+.05).show(s1*(1-s2*.999)).y(.2+Math.abs(Math.sin(t*6))*.08);conf.show(s2);you.fillc(s2>.5?PC.mint:PC.sky)}}};

PAPER.pageload={out:["You type an address","Phone book, then the files","Your browser builds the page"],b(K){
 const lap=K.st({icon:"laptop",text:"your browser",x:-2.5,z:-.4,w:1.5,h:1.4,fill:PC.sky,ic:PC.blue,fs:.2});const url=K.chip("quickcart.in",{x:-2.5,z:.7,up:false,fs:.2});
 const dns=K.st({icon:"book",text:"DNS phone book",x:0,z:-1.4,w:1.5,h:1.3,fill:PC.butter,fs:.18}),ip=K.chip("→ 103.21.4.8",{x:0,z:-.45,up:false,fs:.18,fill:PC.butter});
 const srv=K.st({icon:"server",text:"server",x:2.5,z:-.4,w:1.3,h:1.4,fill:PC.mint,ic:PC.teal,fs:.2});
 const a1=K.arrow([-1.7,-.5],[-.8,-.95]),a2=K.arrow([.8,-.95],[1.75,-.5]);const parts=[["HTML",PC.paper],["pictures",PC.peach],["styles",PC.rose],["code",PC.sky]].map(([t,c])=>K.chip(t,{fs:.17,fill:c,up:false}));
 const page=K.st({x:-2.5,z:1.75,w:1.9,h:1.1,up:false,fill:PC.paper,lines:[["QuickCart",PC.acc],["🥭 Mango sale",PC.ink],["[ Add to cart ]",PC.blue]],fs:.17});
 const n=K.note("about a second",.2,1.9,{fs:.38,col:PC.teal});
 return (t,q)=>{const s1=inS(q,1),s2=inS(q,2);url.show(1);a1.p(s1);dns.show(s1);ip.show(ss(.7,1,q));a2.p(s1);
  parts.forEach((p,i)=>{const f=ss(1.05+i*.12,1.75+i*.06,q),x=lerp(2.3,-2.3+(i%2)*.9,f),z=lerp(.7,1.4+Math.floor(i/2)*.45,f)+Math.sin(f*Math.PI)*-.6;p.at(x,z).show(ss(.95,1.1,q)*(1-ss(1.85,2,q)))});page.show(ss(1.75,2,q));n.show(s2)}}};
