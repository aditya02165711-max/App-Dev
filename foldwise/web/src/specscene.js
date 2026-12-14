/* ---------- picture for a weekly idea: the same paper kit, laid out from a small plan (cards, arrows, chips, notes, each tied to a step) ---------- */
function specScene(sp){return {out:sp.out,b(K){
 const n=sp.cards.length,xs=K.row(n,n>3?2.2:2.6),cw=n>3?1.6:1.8;
 const cards=sp.cards.map((c,i)=>K.st({icon:c.icon,text:c.text,x:xs[i],z:-.3,w:cw,h:1.7,fill:PC[c.fill]||PC.stone,ic:i%2?PC.teal:PC.acc,fs:.19,isz:.5}));
 const pair={};
 const links=sp.links.map(l=>{const back=l.to<l.from,k=[Math.min(l.from,l.to),Math.max(l.from,l.to)].join(),dup=pair[k]=(pair[k]||0)+1;
  const a=xs[l.from],b=xs[l.to],dir=Math.sign(b-a),z=back?1.55+(dup-1)*.5:.55+(dup-1)*.45;
  const ar=K.arrow([a+dir*cw*.42,z],[b-dir*cw*.42,z],{bend:back?-.12:0,col:back?PC.teal:PC.ink});
  const nt=l.label?K.note(l.label,(a+b)/2,z+(back?.42:-.32),{fs:.34,col:back?PC.teal:PC.ink}):null;
  const dot=K.ball({r:.09,fill:back?PC.teal:PC.acc});return {l,ar,nt,dot}});
 const per={};const chips=sp.chips.map(c=>{const k=per[c.card]=(per[c.card]||0)+1;
  return {c,el:K.chip(c.text,{x:xs[c.card],z:-.3+1.95+ (k-1)*.48+(sp.links.some(l=>l.to<l.from)?.9:0),up:false,fs:.17,fill:c.tone==="good"?PC.mint:c.tone==="bad"?PC.peach:PC.paper,lay:k})}});
 const back=sp.links.some(l=>l.to<l.from),maxCh=Math.max(0,...Object.values(per)),nz=-.3+1.95+(back?.9:0)+maxCh*.48+.35;
 const notes=sp.notes.map((t,i)=>({t,el:K.note(t.text,0,nz+i*.55,{fs:.4,col:t.step===2?PC.teal:t.step===1?PC.acc:PC.ink})}));
 return (t,q)=>{
  cards.forEach((c,i)=>c.show(inS(q,sp.cards[i].step)));
  links.forEach(({l,ar,nt,dot})=>{const k=inS(q,l.step);ar.p(k);if(nt)nt.show(k);const [x,z]=ar.pt((t*.45+l.from*.3)%1);dot.position.set(x,.1,z);dot.visible=k>.95&&Math.abs(q-l.step)<.6});
  chips.forEach(({c,el})=>el.show(inS(q,c.step)));notes.forEach(({t,el})=>el.show(inS(q,t.step)));
 }}}}
