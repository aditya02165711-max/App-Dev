/* ---------- state ---------- */
const KEY="plainai.v1";
let S={who:"",path:"",ctx:"",role:"pm",done:{},games:{},days:[],fit:{},terms:{},tips:{},hints:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
if(!S.tips)S.tips={};if(!S.hints)S.hints={};
if(!S.path&&S.who)S.path=S.who;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
if(!S.days.includes(today())){S.days.push(today());S.days=S.days.slice(-60);save()}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const coName=()=>"QuickCart";
const fill=t=>t.replace(/\{co\}/g,"QuickCart").replace(/(^|[.!?] )([a-z])/g,(m,a,b)=>a+b.toUpperCase());
const doneCount=()=>C.filter(c=>S.done[c.id]).length;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const GC={parts:"#2563eb",run:"#0e7c6b",ship:"#e2552b",data:"#e0a21b",learn:"#d9467a",lang:"#3a9bd5",useful:"#5f9e3e",trust:"#4b5563",money:"#b7791f",people:"#e07a5f"};
const gname=g=>(GROUPS.find(x=>x[0]===g)||[])[1]||"";
const IC={
 book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
 cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.4 11h10.2L20 8H6.3"/>',
 chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
 q:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><circle cx="12" cy="17.3" r=".6"/>',
 deep:'<path d="M12 3v14"/><path d="m6 11 6 6 6-6"/><path d="M5 21h14"/>',
 home:'<path d="m3 11 9-7 9 7"/><path d="M5 10v10h14V10"/>',
 learn:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
 ask:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8 11h8M8 14h5"/>',
 play:'<rect x="3" y="7" width="18" height="12" rx="4"/><path d="M8 11v4M6 13h4"/><circle cx="16" cy="12" r=".8"/><circle cx="18" cy="14" r=".8"/>',
 fit:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.5" r=".7"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 arrow:'<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
 pl:'<path d="M8 5v14l11-7z"/>',pa:'<path d="M8 5v14M16 5v14"/>',
 up:'<path d="M12 16V4"/><path d="m6 10 6-6 6 6"/><path d="M4 20h16"/>',
 check:'<path d="m5 12 5 5 9-10"/>',
 pm:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>'
};
const ico=(k,cls)=>`<svg class="ico${cls?" "+cls:""}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
$$("[data-i]").forEach(el=>el.insertAdjacentHTML("afterbegin",ico(el.dataset.i)));

/* ---------- Claude (sample) ---------- */
let sample=null;
if(window.claude&&window.claude.use){window.claude.use("sample").then(s=>{if(s){sample=s;const p=$("#aiPill");p.textContent="Claude connected";p.classList.add("on")}}).catch(()=>{})}
const profileText=()=>`The learner: ${S.path==="learner"?"a student or career switcher with a non-technical (humanities or business) background, curious about product and AI generalist roles and willing to go deep":"a working professional (for example a project manager at a software company) with little AI or data fluency who needs foundations first and then wants to follow and lead conversations with engineers"}. Role they have or want: ${ROLES[S.role]?.[0]||"not given"}. What they told us about their work or goal: ${S.ctx.trim()||"nothing yet, so use everyday examples and the sample app QuickCart, a 10-minute grocery delivery app"}.`;
async function ask(prompt,el){
 if(!sample)return null;
 try{const r=await sample(prompt,{modelTier:"default",cache:false,onText:({text})=>{el.innerHTML='<p class="note"><span class="spin"></span>Claude is writing'+(text?" ("+text.length+" characters so far)":"")+"</p>"}});
  const t=r.text||"";const a=t.indexOf("{"),b=t.lastIndexOf("}");
  if(a<0)return {raw:t};
  try{return JSON.parse(t.slice(a,b+1))}catch(e){return {raw:t}}
 }catch(e){if(e&&e.code==="not_granted"){sample=null}return {err:e&&e.code==="rate_limited"?"Claude is busy right now. Try again in a minute.":"Claude couldn't answer this time, so here is the built-in explanation."}}
}

/* ---------- 3D ---------- */
const HAS3=!!window.THREE;
const COL={idle:0xf4eee4,ink:0x172033,acc:0xe2552b,teal:0x0e7c6b,blue:0x2563eb,sun:0xf4b63f,grey:0xc9c0b1,white:0xffffff,pink:0xd9467a};
const PAL=[COL.blue,COL.acc,COL.teal,COL.sun,COL.pink];
function makeGL(host,labelsEl){
 if(!HAS3)return null;
 let r;try{r=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){return null}
 r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
 r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.outputColorSpace=THREE.SRGBColorSpace;
 host.prepend(r.domElement);
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,1,.1,100);
 scene.add(new THREE.HemisphereLight(0xffffff,0xcbbca6,1.7));
 const dl=new THREE.DirectionalLight(0xfff6ea,2.4);dl.position.set(4,9,6);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);
 Object.assign(dl.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:40});dl.shadow.radius=6;dl.shadow.bias=-.0008;scene.add(dl);
 const fill=new THREE.DirectionalLight(0xdfe8ff,.7);fill.position.set(-6,3,-4);scene.add(fill);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.16}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 const o={r,scene,cam,host,labelsEl,labels:[],root:new THREE.Group(),upd:null,visible:true,t:0,stage:0,qs:0,ground,look:new THREE.Vector3()};
 scene.add(o.root);
 const size=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();o.draw()};
 const v=new THREE.Vector3();
 o.fit=()=>{if(!o.base)return;const bx=new THREE.Box3();if(o.upd){o.upd(o.t,0);o.root.updateMatrixWorld(true);bx.expandByObject(o.root);o.upd(o.t,2);o.root.updateMatrixWorld(true);bx.expandByObject(o.root);o.upd(o.t,o.qs)}else bx.expandByObject(o.root);
  const sp=bx.getBoundingSphere(new THREE.Sphere());o.sph=sp;o.look.copy(sp.center);o.dir=o.base.clone().sub(o.look0||new THREE.Vector3()).normalize()};
 o.draw=()=>{if(o.upd)o.upd(o.t,o.qs);if(o.base&&o.sph){const v2=THREE.MathUtils.degToRad(cam.fov/2),h2=Math.atan(Math.tan(v2)*cam.aspect),d=o.sph.radius*(o.pad||1.04)/Math.sin(Math.min(v2,h2));cam.position.copy(o.look).addScaledVector(o.dir,d);cam.lookAt(o.look)}r.render(scene,cam);
  const w=host.clientWidth,h=host.clientHeight;
  for(const L of o.labels){L.obj.getWorldPosition(v);v.y+=L.dy||0;v.project(cam);
   if(v.z>1||L.hide){L.el.style.opacity=0;continue}
   L.el.style.left=((v.x+1)/2*w)+"px";L.el.style.top=((1-v.y)/2*h)+"px";L.el.style.opacity=L.op??1}};
 new ResizeObserver(size).observe(host);
 const io=new IntersectionObserver(es=>{o.visible=es[0].isIntersecting});io.observe(host);
 let last=performance.now();
 const loop=now=>{requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(!o.visible)return;
  if(reduce){if(o.qs!==o.stage||o.dirty){o.qs=o.stage;o.dirty=false;o.draw()}return}
  o.t+=dt;o.qs+=(o.stage-o.qs)*Math.min(1,dt*3.2);if(Math.abs(o.stage-o.qs)<.002)o.qs=o.stage;o.draw()};
 requestAnimationFrame(t=>{last=t;loop(t)});
 o.clear=()=>{o.root.traverse(x=>{if(x.geometry)x.geometry.dispose()});scene.remove(o.root);o.root=new THREE.Group();scene.add(o.root);o.labels=[];if(o.labelsEl)o.labelsEl.innerHTML="";o.upd=null;o.base=null;o.sph=null;o.look.set(0,0,0);o.ground.position.y=0;o.stage=0;o.qs=0};
 o.label=(obj,text,dy,cls)=>{if(!o.labelsEl)return null;const el=document.createElement("span");el.textContent=text;if(cls)el.className=cls;o.labelsEl.append(el);const L={obj,el,dy};o.labels.push(L);return L};
 o.setCls=(L,cls)=>{if(L&&L.el.className!==cls)L.el.className=cls};
 o.view=(x,y,z,lx,ly,lz)=>{o.look.set(lx||0,ly||0,lz||0);o.look0=o.look.clone();cam.position.set(x,y,z);cam.lookAt(o.look);o.base=cam.position.clone()};
 setTimeout(size,0);
 return o;
}
const M=(c,opt)=>new THREE.MeshPhysicalMaterial(Object.assign({color:c,roughness:.42,metalness:0,clearcoat:.6,clearcoatRoughness:.35},opt||{}));
const GEO={};
function rb(w,h,d,rad){const k=[w,h,d,rad].join();if(GEO[k])return GEO[k];rad=Math.min(rad??.14,w/2-.01,h/2-.01);const s=new THREE.Shape(),x=-w/2,y=-h/2;
 s.moveTo(x+rad,y);s.lineTo(x+w-rad,y);s.quadraticCurveTo(x+w,y,x+w,y+rad);s.lineTo(x+w,y+h-rad);s.quadraticCurveTo(x+w,y+h,x+w-rad,y+h);s.lineTo(x+rad,y+h);s.quadraticCurveTo(x,y+h,x,y+h-rad);s.lineTo(x,y+rad);s.quadraticCurveTo(x,y,x+rad,y);
 const bv=Math.min(.06,d/4);const g=new THREE.ExtrudeGeometry(s,{depth:d-bv*2,bevelEnabled:true,bevelThickness:bv,bevelSize:bv*.8,bevelSegments:3,curveSegments:6});g.translate(0,0,-(d-bv*2)/2);g.computeVertexNormals();return g}
const mesh=(g,m,cast=true)=>{const x=new THREE.Mesh(g,m);x.castShadow=cast;x.receiveShadow=true;return x};
const tc=new THREE.Color(),tc2=new THREE.Color();
const tint=(m,hex,k)=>{tc.setHex(COL.idle);tc2.setHex(hex);m.color.copy(tc).lerp(tc2,Math.max(0,Math.min(1,k)))};
/* which items light up at each of the 3 steps */
function groupsFor(n){if(n<=3)return [[0],[1],[2]].map(a=>a.filter(i=>i<n));if(n===4)return [[0],[1,2],[3]];if(n===5)return [[0,1],[2],[3,4]];const a=Math.ceil(n/3);return [0,1,2].map(s=>[...Array(n).keys()].filter(i=>Math.min(2,Math.floor(i/a))===s))}
const stageOf=(i,G)=>G.findIndex(g=>g.includes(i));
function arrow(o,a,b,y){const len=b-a-1.25;if(len<=.15)return;const g=new THREE.Group();const sh=mesh(new THREE.CylinderGeometry(.035,.035,len-.18,10),M(COL.grey),false);sh.rotation.z=Math.PI/2;sh.position.x=-.09;const hd=mesh(new THREE.ConeGeometry(.12,.24,16),M(COL.grey),false);hd.rotation.z=-Math.PI/2;hd.position.x=(len-.18)/2;g.add(sh,hd);g.position.set((a+b)/2,y,0);o.root.add(g)}

const SC={
 flow(o,p){const n=p.labels.length,gap=n>4?2.05:n>3?2.3:2.8,x0=-(n-1)*gap/2,G=groupsFor(n);o.view(0,3.4,n>3?10.6:8.6,0,.5,0);
  const boxes=p.labels.map((t,i)=>{const m=mesh(rb(1.45,1.05,1.2,.22),M(COL.idle));m.position.set(x0+i*gap,.53,0);o.root.add(m);return [m,o.label(m,t,.95)]});
  for(let i=0;i<n-1;i++)arrow(o,x0+i*gap,x0+(i+1)*gap,.53);
  const pk=mesh(rb(.46,.46,.46,.1),M(COL.acc,{emissive:0x3a0c00}));o.root.add(pk);
  o.upd=(t,q)=>{const pos=q/2*(n-1),act=Math.round(pos);
   boxes.forEach(([m,L],i)=>{const on=Math.max(0,1-Math.abs(pos-i)*1.6),past=i<pos-.4;tint(m.material,past?COL.teal:COL.acc,past?.85:on);m.position.y=.53+on*.12;o.setCls(L,i===act?"big":past?"ok":"")});
   const fx=x0+pos*gap,hop=Math.abs(Math.sin(pos*Math.PI))*.9;pk.position.set(fx,1.35+hop+Math.sin(t*3)*.05,0);pk.rotation.y=t*.8}},
 stack(o,p){const n=p.labels.length,gap=.82,G=groupsFor(n);o.view(3.6,3.2+n*.25,9,0,n*gap/2-.2,0);
  const ls=p.labels.map((t,i)=>{const m=mesh(rb(3.4,.5,2.2,.18),M(COL.idle));const y=(n-1-i)*gap+.3;m.position.set(0,y,0);m.rotation.x=-Math.PI/2;m.rotation.z=0;o.root.add(m);
   const g=new THREE.Object3D();g.position.set(-.9,y,1.15);o.root.add(g);return [m,o.label(g,t,.05),y]});
  ls.forEach(([m])=>{m.rotation.set(0,0,0)});
  o.upd=(t,q)=>{const st=Math.round(q);ls.forEach(([m,L,y],i)=>{const s=stageOf(i,G),on=Math.max(0,1-Math.abs(q-s)),past=s<q-.5;tint(m.material,PAL[i%3===0?1:i%3===1?0:2],Math.max(on,.16));m.position.x=on*.6;m.position.y=y+on*.08;o.setCls(L,s===st?"big":"")});o.root.rotation.y=Math.sin(t*.3)*.06}},
 loop(o,p){const n=p.labels.length,R=2.7,G=groupsFor(n);o.view(0,6.2,7.4,0,0,.2);
  const ns=p.labels.map((t,i)=>{const a=i/n*Math.PI*2-Math.PI/2;const m=mesh(rb(1.3,.7,1,.2),M(COL.idle));m.position.set(Math.cos(a)*R,.35,Math.sin(a)*R+.6);m.rotation.x=-.0;o.root.add(m);return [m,o.label(m,t,.6),a]});
  const ring=mesh(new THREE.TorusGeometry(R,.05,10,120),M(COL.grey),false);ring.rotation.x=Math.PI/2;ring.position.set(0,.06,.6);o.root.add(ring);
  const dot=mesh(new THREE.SphereGeometry(.2,24,16),M(COL.acc,{emissive:0x3a0c00}));o.root.add(dot);
  o.upd=(t,q)=>{const st=Math.round(q),f=q/2*(n-1);const a=f/n*Math.PI*2-Math.PI/2;dot.position.set(Math.cos(a)*R,.42+Math.abs(Math.sin(t*3))*.15,Math.sin(a)*R+.6);
   ns.forEach(([m,L],i)=>{const s=stageOf(i,G),on=Math.max(0,1-Math.abs(q-s)),past=s<q-.5;tint(m.material,past?COL.teal:COL.acc,past?.8:on);m.position.y=.35+on*.15;o.setCls(L,s===st?"big":past?"ok":"")})}},
 bars(o,p){const n=p.labels.length,gap=n>3?1.9:2.3,x0=-(n-1)*gap/2;o.view(0,3.2,9.6,0,1.4,0);
  const bs=p.labels.map((lb,i)=>{const b=mesh(rb(.95,1,.95,.16),M(PAL[i%PAL.length]));b.position.x=x0+i*gap;o.root.add(b);
   const gh=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.04,1,1.04)),new THREE.LineDashedMaterial({color:COL.ink,dashSize:.12,gapSize:.08,transparent:true,opacity:.45}));gh.position.x=b.position.x;gh.scale.y=Math.max(.05,p.a[i]*3.2);gh.position.y=gh.scale.y/2;gh.computeLineDistances();o.root.add(gh);
   const top=new THREE.Object3D();o.root.add(top);const base=new THREE.Object3D();base.position.set(b.position.x,0,.9);o.root.add(base);
   return [b,top,o.label(top,lb,0,"sm")]});
  const lg=$("#legend");if(lg){lg.hidden=false;lg.innerHTML=`<span><i style="background:transparent;border:1.5px dashed #17203366"></i>${esc(p.ka)} (start)</span><span><i style="background:#e2552b"></i>${esc(p.kb)}</span>`}
  o.upd=(t,q)=>{const k=q/2;bs.forEach(([b,top,L],i)=>{const v=p.a[i]+(p.b[i]-p.a[i])*k,h=Math.max(.06,v*3.2);b.scale.y=h;b.position.y=h/2;top.position.set(b.position.x,h+.32,0)})}},
 net(o,p){const ins=p.ins||["Clue 1","Clue 2","Clue 3"],res=p.res||"Prediction";o.view(0,3.2,10.4,.3,1.4,0);
  const inB=ins.map((t,i)=>{const m=mesh(rb(1.5,.55,.8,.16),M(COL.idle));m.position.set(-3.9,2.6-i*1.05,0);o.root.add(m);return [m,o.label(m,t,0)]});
  const hid=[];for(let l=0;l<2;l++)for(let j=0;j<4;j++){const m=mesh(new THREE.SphereGeometry(.24,28,18),M(COL.idle));m.position.set(-1+l*1.9,2.95-j*.95,0);o.root.add(m);(hid[l]=hid[l]||[]).push(m)}
  const out=mesh(rb(1.6,1,1,.22),M(COL.idle));out.position.set(3.7,1.55,0);o.root.add(out);const oL=o.label(out,"?",.8,"big");
  const segs=[];inB.forEach(([a])=>hid[0].forEach(b=>segs.push([a.position.clone().add(new THREE.Vector3(.75,0,0)),b.position,0])));hid[0].forEach(a=>hid[1].forEach(b=>segs.push([a.position,b.position,1])));hid[1].forEach(a=>segs.push([a.position,out.position.clone().add(new THREE.Vector3(-.8,0,0)),2]));
  const pos=[];segs.forEach(([a,b])=>pos.push(...a.toArray(),...b.toArray()));const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));const col=new Float32Array(segs.length*6);const ca=new THREE.BufferAttribute(col,3);g.setAttribute("color",ca);
  o.root.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.9})));
  const W=segs.map((s,i)=>.25+((i*53)%10)/13);
  const pulses=[...Array(16)].map((_,i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:COL.acc}));m.userData={o:i/16};o.root.add(m);return m});
  const cg=new THREE.Color(COL.grey),ca2=new THREE.Color(COL.acc),cc=new THREE.Color();
  o.upd=(t,q)=>{const st=Math.round(q);
   inB.forEach(([m,L])=>tint(m.material,q>.5?COL.teal:COL.acc,q>.5?.6:1-q));
   hid.flat().forEach((m,i)=>{const on=Math.max(0,1-Math.abs(q-1));tint(m.material,q>1.5?COL.teal:COL.blue,q>1.5?.5:on*(.5+.5*((i*7)%5)/4))});
   const fo=Math.max(0,q-1);tint(out.material,COL.teal,fo);out.position.y=1.55+fo*.12;oL.el.textContent=q>1.5?res:"?";o.setCls(oL,q>1.5?"ok":"big");
   segs.forEach(([a,b,l],i)=>{const on=Math.max(0,1-Math.abs(q-l*.9))*(p.train?Math.min(1,.3+q*.35):1);cc.copy(cg).lerp(ca2,on*W[i]);for(let e=0;e<2;e++)ca.setXYZ(i*2+e,cc.r,cc.g,cc.b)});ca.needsUpdate=true;
   const live=segs.map((s,i)=>i).filter(i=>segs[i][2]===Math.min(2,st));pulses.forEach((m,k)=>{const f=(m.userData.o+t*.45)%1;const j=live[(k*7+Math.floor(t*.45+m.userData.o))%live.length];const [a,b]=segs[j];m.position.lerpVectors(a,b,f)})}},
 sort(o,p){const B=p.bins,n=B.length,gap=n>2?3.3:3.9,x0=-(n-1)*gap/2,maxI=Math.max(...B.map(b=>b[1].length));o.view(0,9,6.2,0,0,0);
  const trays=B.map(([name,items],i)=>{const x=x0+i*gap,d=items.length*.72+.5,g=new THREE.Group();g.position.set(x,0,0);o.root.add(g);
   const base=mesh(rb(2.7,d,.16,.2),M(COL.idle));base.rotation.x=-Math.PI/2;base.position.y=.08;g.add(base);
   const wallM=M(COL.idle);[-1.32,1.32].forEach(wx=>{const w=mesh(new THREE.BoxGeometry(.1,.45,d),wallM);w.position.set(wx,.3,0);g.add(w)});
   const cards=items.map((it,k)=>{const c=mesh(rb(2.2,.36,.12,.08),M(COL.white));c.rotation.x=-Math.PI/2+.25;c.position.set(0,.3,-d/2+.6+k*.72);g.add(c);return o.label(c,it,.12,"sm")});
   const tag=new THREE.Object3D();tag.position.set(0,.2,d/2+.35);g.add(tag);return {g,base,wallM,d,L:o.label(tag,name,0,"big"),cards}});
  const qc=mesh(rb(2.3,.42,.14,.09),M(COL.acc,{emissive:0x3a0c00}));o.root.add(qc);const qL=o.label(qc,p.q,.32,"hot");
  const T=trays[p.to]||trays[0],start=new THREE.Vector3(0,2.2,0),end=new THREE.Vector3(),tmp=new THREE.Vector3();
  o.upd=(t,q)=>{const a=Math.max(0,Math.min(1,q)),b=Math.max(0,Math.min(1,q-1));
   end.set(T.g.position.x,.5,T.d/2-.05);tmp.lerpVectors(start,end,b*b*(3-2*b));tmp.y+=Math.sin(b*Math.PI)*.8+(1-b)*Math.sin(t*2)*.08;qc.position.copy(tmp);qc.rotation.x=-Math.PI/2+.25;qc.scale.setScalar(.2+.8*a);qc.visible=a>.05;qL.hide=a<.4;
   trays.forEach((tr,i)=>{const hit=i===p.to?b:0;tint(tr.base.material,COL.teal,hit*.75);tint(tr.wallM,COL.teal,hit*.75);o.setCls(tr.L,hit>.6?"ok":"big")});o.root.rotation.y=Math.sin(t*.25)*.05}},
 tokens(o,p){const mode=p.mode;if(mode==="attn"){o.view(0,3.4,10.4,0,.8,0);o.pad=.92;return SC.attn(o,p)}o.view(0,8.5,6.4,0,0,0);o.pad=.97;
  const words=mode==="split"?["The","custom","er","wants","a","re","fund","for","the","late","order"]:["The","customer","wants","a","refund","for","the","late","order","from","Monday"];
  const n=words.length,gap=1.12,BR=mode==="split"?5:6,PX=i=>{const r=i<BR?0:1,c=r?i-BR:i,rn=r?n-BR:BR;return [(c-(rn-1)/2)*gap,r?.75:-.75]},x0=0,ids=[464,2183,261,6801,264,312,1159,369,262,3443,1502];
  const bl=words.map((wd,i)=>{const m=mesh(rb(1,.6,.7,.14),M(COL.idle));const [px,pz]=PX(i);m.position.set(px,.3,pz);o.root.add(m);return [m,o.label(m,wd,.5,"sm")]});
  const desk=mesh(rb(1,.08,1.4,.04),M(COL.blue,{transparent:true,opacity:.18}),false);desk.position.y=.02;o.root.add(desk);desk.visible=false;
  const fake=[2,6,8],fakeW=["refused","Tuesday","₹9,999"];
  o.upd=(t,q)=>{const st=Math.round(q);bl.forEach(([m,L],i)=>{let k=0,hue=COL.acc,vis=true,y=.3,txt=words[i],cls="sm";
    if(mode==="split"){if(q<.5){const whole=["The","customer","","wants","a","refund","","for","the","late","order"][i];txt=whole;vis=whole!=="";}
     else{const pc=["custom","er","re","fund"].includes(words[i]);k=pc?Math.min(1,(q-.5)*2):0;if(q>1.5){txt=String(ids[i]);hue=COL.blue;k=.7;cls="sm"}}
     m.scale.x=q<.5&&(i===1||i===5)?1.9:1;m.position.x=PX(i)[0]+(q<.5&&(i===1||i===5)?gap*.45:0)}
    if(mode==="next"){const kk=3+q/2*(n-3);vis=i<Math.ceil(kk-.02);const last=Math.ceil(kk-.02)-1;k=i===last?1:0;y=.3+(i===last?Math.abs(Math.sin(t*3))*.18:0);cls=i===last?"hot":"sm"}
    if(mode==="window"){const kk=Math.round(3+q*3.5),inW=i>=n-kk;k=inW?.0:0;m.material.transparent=true;m.material.opacity=inW?1:.25;L.op=inW?1:.3;tint(m.material,COL.blue,inW?.45:0);m.position.y=.3;L.el.className=cls;L.el.textContent=txt;m.visible=true;return}
    if(mode==="halluc"){const fi=fake.indexOf(i),bad=fi>=0&&(st===0||(st===1&&fi===0));k=bad?1:(st===2&&fi>=0?.6:0);hue=bad?COL.acc:COL.teal;txt=bad?fakeW[fi]:words[i];cls=bad?"hot":(st===2&&fi>=0?"ok":"sm");y=.3+(bad?Math.sin(t*5+i)*.05:0)}
    m.visible=vis;L.hide=!vis;tint(m.material,hue,k);m.position.y=y;L.el.textContent=txt;o.setCls(L,cls)});o.root.rotation.y=Math.sin(t*.25)*.05}},
 attn(o,p){const words=["The","rider","dropped","the","parcel","because","it","was","torn"],n=words.length,gap=1.22,x0=-(n-1)*gap/2,IT=6;
  const bl=words.map((wd,i)=>{const m=mesh(rb(1.1,.6,.6,.14),M(COL.idle));m.position.set(x0+i*gap,.3,0);o.root.add(m);return [m,o.label(m,wd,.62,"sm")]});
  const arcs=[[4,1,.09],[1,.35,.035],[8,.6,.04]].map(([j,w,r])=>{const a=bl[IT][0].position,b=bl[j][0].position,mid=new THREE.Vector3((a.x+b.x)/2,1.7+Math.abs(a.x-b.x)*.5,0);const cv=new THREE.QuadraticBezierCurve3(new THREE.Vector3(a.x,1.15,0),mid,new THREE.Vector3(b.x,1.15,0));
   const tube=new THREE.Mesh(new THREE.TubeGeometry(cv,40,r,8,false),M(j===4?COL.acc:COL.blue,{transparent:true,opacity:0}));o.root.add(tube);return [tube,j,w]});
  o.upd=(t,q)=>{const a=Math.max(0,Math.min(1,q)),b=Math.max(0,q-1);bl.forEach(([m,L],i)=>{const isIt=i===IT;let k=isIt?a:0,hue=COL.acc;if(i===4){k=b;hue=COL.acc}if(i===1){k=b*.45;hue=COL.blue}if(q<.5){k=Math.sin(t*2+i)*.1+.1;hue=COL.blue}
    tint(m.material,hue,k);m.position.y=.3+(isIt?a*.15:0);o.setCls(L,isIt&&q>.5?"hot":i===4&&q>1.5?"hot":"sm")});
   arcs.forEach(([tb,j,w])=>{tb.material.opacity=Math.min(1,a*1.2)*(j===4?(.35+.65*b):(.7-.4*b))*w*1.4})}},
 curve(o,p){o.view(0,1.6,9.6,0,1.1,0);const f=x=>Math.sin(x*.9)*1.1+1.3;const xs=[],ys=[];
  for(let i=0;i<12;i++){const x=-4+i*(8/11);xs.push(x);ys.push(f(x)+(((i*37)%10)/10-.5)*1.1)}
  const board=mesh(rb(9.6,4.6,.2,.3),M(COL.white)),bz=-.4;board.position.set(0,1.3,bz);o.root.add(board);
  xs.forEach((x,i)=>{const m=mesh(new THREE.SphereGeometry(.15,20,14),M(COL.blue));m.position.set(x,ys[i],0);o.root.add(m)});
  const tx=[-3.3,-1.1,1.5,3.2].map(x=>{const m=mesh(new THREE.SphereGeometry(.17,20,14),M(COL.acc,{emissive:0x3a0c00}));m.position.set(x,f(x)+.15,0);o.root.add(m);return m});
  const k1=new THREE.Object3D();k1.position.set(-3.6,3.75,0);o.root.add(k1);o.label(k1,"Old data (blue)",0,"sm");const k2=new THREE.Object3D();k2.position.set(2.6,3.75,0);o.root.add(k2);o.label(k2,"New data (orange)",0,"hot");
  const N=140;const lag=x=>{let s=0;for(let i=0;i<xs.length;i++){let l=1;for(let j=0;j<xs.length;j++)if(j!==i)l*=(x-xs[j])/(xs[i]-xs[j]);s+=ys[i]*l}return Math.max(-.7,Math.min(3.4,s))};
  const mean=ys.reduce((a,b)=>a+b)/ys.length;const pts=[...Array(N)].map(()=>new THREE.Vector3());let tube=null;const tm=M(COL.ink);
  let lastQ=-1;o.upd=(t,q)=>{if(Math.abs(q-lastQ)<.004&&tube)return;lastQ=q;pts.forEach((v,i)=>{const x=-4.3+i*8.6/(N-1);let y;if(q<1){y=mean*(1-q)+f(x)*q}else{const k=q-1;y=f(x)*(1-k)+lag(x)*k}v.set(x,y,0)});
   if(tube){o.root.remove(tube);tube.geometry.dispose()}tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),180,.045,6,false),tm);o.root.add(tube)}}
};

/* hero: ten islands, one per group */
let hero=null;
function buildHero(){
 const host=$("#heroGL");hero=makeGL(host,null);if(!hero){host.innerHTML='<p class="note" style="padding:20px">The 3D map needs WebGL, which this browser has switched off. Everything else works.</p>';return}
 const labels=document.createElement("div");labels.className="labels";host.append(labels);hero.labelsEl=labels;
 hero.view(0,7.2,15.5,0,.2,0);hero.pad=.86;
 const ring=new THREE.Group();hero.root.add(ring);const R=5.2,isl=[],dots=[];
 GROUPS.forEach(([g,name],gi)=>{const a=gi/GROUPS.length*Math.PI*2,col=new THREE.Color(GC[g]).getHex();
  const grp=new THREE.Group();grp.position.set(Math.sin(a)*R,0,Math.cos(a)*R);ring.add(grp);
  const pad=mesh(new THREE.CylinderGeometry(1.15,1.25,.42,40),M(COL.idle));pad.position.y=.21;grp.add(pad);
  const rim=mesh(new THREE.CylinderGeometry(1.17,1.17,.1,40),M(col),false);rim.position.y=.44;grp.add(rim);
  const ids=C.filter(c=>c.g===g);ids.forEach((c,k)=>{const rr=k===0?0:.42+Math.floor((k-1)/6)*.38,aa=k*1.05;const d=mesh(new THREE.SphereGeometry(.15,20,14),M(S.done[c.id]?COL.teal:col));d.position.set(Math.cos(aa)*rr*.9,.64+(k%3)*.04,Math.sin(aa)*rr*.9);d.userData={id:c.id,n:c.n,base:d.position.y};grp.add(d);dots.push(d)});
  pad.userData={g};rim.userData={g};const tag=new THREE.Object3D();tag.position.y=1.35;grp.add(tag);
  const L=hero.label(tag,name,0,"big");L.el.style.pointerEvents="auto";L.el.style.cursor="pointer";L.el.addEventListener("click",()=>openGroup(g));isl.push({grp,L,pad,g})});
 const core=mesh(new THREE.IcosahedronGeometry(1.1,1),M(COL.acc,{flatShading:true,emissive:0x2a0800}));core.position.y=1.3;hero.root.add(core);
 const coreL=hero.label(core,"Tap any island",1.5,"sm");
 const tip=document.createElement("span");tip.className="hot";tip.style.opacity=0;labels.append(tip);
 let drag=null,rotY=.3,vel=0,hover=null;const ray=new THREE.Raycaster(),mv=new THREE.Vector2();
 const pick=e=>{const b=host.getBoundingClientRect();mv.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(mv,hero.cam);return ray.intersectObjects([...dots,...isl.map(i=>i.pad)])[0]};
 host.addEventListener("pointerdown",e=>{drag={x:e.clientX,moved:0}});
 addEventListener("pointerup",()=>{setTimeout(()=>drag=null,0)});
 host.addEventListener("pointermove",e=>{if(drag&&e.buttons){const dx=e.clientX-drag.x;drag.x=e.clientX;drag.moved+=Math.abs(dx);vel=dx*.006;rotY+=vel;return}
  const h=pick(e);hover=h&&h.object.userData.id?h.object:null;host.style.cursor=h?"pointer":"grab";
  if(hover){const b=host.getBoundingClientRect();tip.textContent=hover.userData.n;tip.style.left=(e.clientX-b.left)+"px";tip.style.top=(e.clientY-b.top-26)+"px";tip.style.opacity=1}else tip.style.opacity=0});
 host.addEventListener("pointerleave",()=>{tip.style.opacity=0;hover=null});
 host.addEventListener("click",e=>{if(drag&&drag.moved>6)return;const h=pick(e);if(!h)return;const u=h.object.userData;if(u.id)go("learn-"+u.id);else if(u.g)openGroup(u.g)});
 const wp=new THREE.Vector3();
 hero.upd=t=>{if(!drag){rotY+=reduce?0:.0016+vel;vel*=.94}ring.rotation.y=rotY;core.rotation.y=t*.4;core.rotation.x=t*.25;core.position.y=1.3+Math.sin(t*1.4)*.12;
  dots.forEach((d,i)=>{d.position.y=d.userData.base+Math.sin(t*2+i)*.03;d.scale.setScalar(d===hover?1.6:1)});
  const nar=host.clientWidth<640;let best=null,bz=-99;if(nar)isl.forEach(I=>{I.grp.getWorldPosition(wp);if(wp.z>bz){bz=wp.z;best=I}});isl.forEach(I=>{I.grp.getWorldPosition(wp);const on=nar?I===best:wp.z>-1.5;I.L.op=on?1:0;I.L.el.style.pointerEvents=on?"auto":"none";I.L.el.style.zIndex=Math.round(wp.z+10)})};
 hero.fit();hero.draw();
}
function openGroup(g){const tr=S.path&&TRACKS[S.path];const first=C.find(c=>c.g===g&&!S.done[c.id])||C.find(c=>c.g===g);go("learn-"+first.id)}

/* ---------- views ---------- */
const VIEWS=["start","learn","practice","ask","play","fit","insights","od"];
let cur=0,lessonGL=null,vizP=null;
function go(h){if(location.hash!=="#"+h)location.hash=h;else route()}
function route(){
 const h=location.hash.slice(1)||"start";let v=h.split("-")[0];if(!VIEWS.includes(v))v="start";
 $$("[data-view]").forEach(x=>x.classList.toggle("show",x.dataset.view===v));
 $$("nav a").forEach(a=>{if(a.getAttribute("href")==="#"+v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 endTour();renderHint(v);document.body.classList.toggle("od",v==="od");
 if(v==="od")odRoute(h.split("-").slice(1).join("-"));
 if(v==="learn"){const id=h.split("-").slice(1).join("-");if(id&&CI[id]!==undefined)cur=CI[id];else if(!id){const nx=nextUp();if(nx)cur=CI[nx.id]}renderLesson()}
 if(v==="start")renderPaths();if(v==="practice")renderPractice(h.split("-").slice(1).join("-"));
 if(v==="play")renderGame();if(v==="fit")renderFit();if(v==="insights")renderInsights();
 if(v==="ask")$("#askCtx").value=S.ctx;
 scrollTo(0,0);
 const tk=tourKey();if(!S.tips[tk])setTimeout(()=>{if(tourKey()===tk&&!S.tips[tk])startTour(tk)},900);
}
// each Overdrive section has its own first-run tour: od, od-missions, od-m, od-toolkit, od-lab, od-key
const tourKey=()=>{const v=curView();if(v!=="od")return v;const s=location.hash.slice(1).split("-")[1]||"";return s?"od-"+s:"od"};
const curView=()=>{let v=(location.hash.slice(1)||"start").split("-")[0];return VIEWS.includes(v)?v:"start"};
addEventListener("hashchange",route);

/* hint bar */
const HINTS={
 start:["<b>Start here.</b> Pick the path that sounds like you, or tap an island on the 3D map to jump to that topic.","Show me around"],
 learn:["<b>One idea at a time.</b> Read the three steps on the right, the picture changes with each. Then tick it off and go to the next.","Show me how"],
 ask:["<b>Stuck on a word from work?</b> Type it or drop in a document. Add a line about your work to get examples that fit you.","Show me how"],
 play:["<b>A puzzle, not a quiz.</b> Every AI feature has four parts. Pick a part, then the slot it fits.","Show me how"],
 practice:["<b>Practise like a PM.</b> Pick a module, then an exercise: learn it, make a real call, then write your own answer and compare it with a strong one.","Show me how"],
 fit:["<b>See where you stand.</b> Pick the check that suits you. Nothing is sent anywhere.","Show me how"],
 insights:["<b>A fresh idea every day,</b> plus the best free places to keep learning.","Show me how"]
};
function renderHint(v){const el=$("#hint");if(S.hints[v]){el.hidden=true;return}el.hidden=false;$("#hintText").innerHTML=HINTS[v][0];$("#hintGo").textContent=HINTS[v][1]}
$("#hintGo").addEventListener("click",()=>startTour(tourKey()));
$("#hintX").addEventListener("click",()=>{S.hints[curView()]=1;save();$("#hint").hidden=true});
$("#tourBtn").addEventListener("click",()=>{S.hints[curView()]=0;renderHint(curView());startTour(tourKey())});

/* start: paths */
const PATHS={pro:{tag:"I already work",n:"Lead conversations with your tech team",d:"For managers with no AI or data background. Foundations first, then the ideas you'll hear in every meeting."},learner:{tag:"I'm studying or switching",n:"Go deep for PM and AI roles",d:"For students and career switchers. How products and AI really work, ready for interviews and case rounds."}};
function renderPaths(){$("#paths").innerHTML=Object.entries(PATHS).map(([k,p])=>{const ids=TRACKS[k].ids,dn=ids.filter(i=>S.done[i]).length;
  return `<button class="path" type="button" data-path="${k}" aria-pressed="${S.path===k}"><span class="tag">${esc(p.tag)}</span><b>${esc(p.n)}</b><span>${esc(p.d)}</span><span>${ids.length} ideas, about ${Math.round(ids.length*4/5)*5} minutes${dn?` · ${dn} done`:""}</span><u>${dn?"Continue":"Start this path"} ${ico("arrow")}</u></button>`}).join("");
 $$("[data-path]").forEach(b=>b.addEventListener("click",()=>{S.path=b.dataset.path;S.who=S.path;save();const nx=nextUp();go("learn-"+(nx||C[0]).id)}));
 $("#allCount").textContent=C.length}
function track(){return S.path&&TRACKS[S.path]?TRACKS[S.path].ids.filter(i=>CI[i]!==undefined):null}
function nextUp(){const tr=track();if(tr){const id=tr.find(i=>!S.done[i]);if(id)return C[CI[id]]}return C.find(c=>!S.done[c.id])||null}

/* learn */
let railQ="";
function railMatch(c){if(!railQ)return true;const q=railQ.toLowerCase();return c.n.toLowerCase().includes(q)||c.kw.some(k=>k.includes(q))||c.one.toLowerCase().includes(q)}
const railBtn=(c,num)=>`<button type="button" data-l="${c.id}" class="${S.done[c.id]?"done":""}" ${CI[c.id]===cur?'aria-current="true"':""}><span class="tick">${S.done[c.id]?"✓":num||""}</span>${esc(c.n)}</button>`;
function railBody(){const cg=C[cur]?.g;return GROUPS.map(([g,name])=>{const items=C.filter(c=>c.g===g&&railMatch(c));if(!items.length)return "";const dn=C.filter(c=>c.g===g&&S.done[c.id]).length,tot=C.filter(c=>c.g===g).length;
  return `<details class="grp" style="--gc:${GC[g]}" ${(g===cg&&!track())||railQ?"open":""}><summary><span>${esc(name)}</span><small>${dn}/${tot}</small></summary>`+items.map(c=>railBtn(c)).join("")+`</details>`}).join("")||`<p class="note" style="padding:8px">No idea matches that word yet. Ask about it on the Ask page.</p>`}
function bindRail(){$$("#rail [data-l]").forEach(b=>b.addEventListener("click",()=>go("learn-"+b.dataset.l)))}
function renderRail(){const n=doneCount(),tr=track(),wide=matchMedia("(min-width:1021px)").matches;let top="";
 if(tr){const p=PATHS[S.path],dn=tr.filter(i=>S.done[i]).length;top=`<div class="pbox"><h3>Your path</h3><p>${esc(p.n)}</p><div class="meta">${dn} of ${tr.length} done</div><div class="prog"><i style="width:${dn/tr.length*100}%"></i></div><ol>${tr.map((id,i)=>railBtn(C[CI[id]],i+1)).join("")}</ol></div>`}
 else top=`<div class="pbox"><h3>No path picked yet</h3><p>A path puts the ideas in a good order for you.</p><a class="chip" href="#start">Pick a path</a></div>`;
 $("#rail").innerHTML=top+`<details class="all" ${wide||!tr?"open":""}><summary class="allSum">All ${C.length} ideas</summary><div class="railTop"><div class="meta">${n} of ${C.length} understood</div><input id="railQ" type="search" placeholder="Find a word you heard, like staging" aria-label="Find an idea" value="${esc(railQ)}"></div><div id="railBody">${railBody()}</div></details>`;
 $("#railQ").addEventListener("input",e=>{railQ=e.target.value.trim();$("#railBody").innerHTML=railBody();bindRail()});bindRail();
 const ac=$("#rail .pbox [aria-current]")||$("#rail [aria-current]");if(ac&&wide){const r=$("#rail");r.scrollTop=Math.max(0,ac.offsetTop-r.clientHeight/2)}if(ac&&!wide){const ol=ac.closest("ol");if(ol)ol.scrollLeft=Math.max(0,ac.offsetLeft-ol.offsetLeft-20)}}
let stepIO=null,auto=null,quietUntil=0;
function setStage(s,from){if(!vizP)return;s=Math.max(0,Math.min(2,s));if(lessonGL){lessonGL.stage=s;lessonGL.dirty=true;if(reduce)lessonGL.draw()}
 $$("#stepCtl .sb").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.s===s));$$("#steps .step").forEach(b=>b.classList.toggle("on",+b.dataset.s===s));
 $("#sBadge").innerHTML=`<span>Step ${s+1} of 3</span><span>${esc(vizP.out[s])}</span>`;if(from!=="auto")stopAuto()}
function stopAuto(){$("#stepCtl").classList.remove("auto");if(auto){clearInterval(auto);auto=null}const pb=$("#playBtn");if(pb){pb.innerHTML=ico("pl");pb.setAttribute("aria-label","Play the three steps")}}
function startAuto(){stopAuto();let s=lessonGL?lessonGL.stage:0;if(s>=2){s=0;setStage(0,"auto")}const ctl=$("#stepCtl");ctl.classList.remove("auto");void ctl.offsetWidth;ctl.classList.add("auto");auto=setInterval(()=>{s++;if(s>2){stopAuto();return}setStage(s,"auto")},3400);const pb=$("#playBtn");pb.innerHTML=ico("pa");pb.setAttribute("aria-label","Pause")}
function renderLesson(){const c=C[cur];renderRail();
 $("#lGroup").innerHTML=`<i></i>${esc(gname(c.g))}`;$("#lGroup").style.setProperty("--gc",GC[c.g]);
 $("#lTitle").textContent=c.n;$("#lOne").textContent=c.one;
 const [type,p0]=c.v,pp=PAPER[c.id],p=pp?{out:pp.out}:p0;vizP=p;
 const steps=c.s||[c.an,c.one,c.ask];
 $("#steps").innerHTML=stepsMarkup(c,steps,p.out);
 $("#stepCtl").innerHTML=p.out.map((t,i)=>`<button class="sb" type="button" data-s="${i}" aria-pressed="${i===0}"><small>Step ${i+1}</small><span>${esc(t)}</span></button>`).join("")+`<button class="play" type="button" id="playBtn" aria-label="Play the three steps">${ico("pl")}</button>`;
 bindSteps();
 $("#playBtn").addEventListener("click",()=>auto?stopAuto():startAuto());
 const learner=S.path==="learner";
 $("#lBlocks").innerHTML=`<div class="blk wide"><h3>${ico("deep")}Go deeper</h3><p>${esc(c.deep)}</p></div>`;
 $("#lRel").innerHTML=c.rel.filter(r=>CI[r]!==undefined).map(r=>`<a class="chip" href="#learn-${r}">${esc(C[CI[r]].n)}</a>`).join("");
 $("#markDone").innerHTML=ico("check")+(S.done[c.id]?"Understood":"I get this one");
 const tr=track(),ti=tr?tr.indexOf(c.id):-1;$("#nextBtn").innerHTML=(tr&&ti>=0&&ti<tr.length-1?"Next on your path":"Next idea")+ico("arrow");
 $("#lCount").textContent=tr&&ti>=0?`Idea ${ti+1} of ${tr.length} on your path`:`Idea ${cur+1} of ${C.length}`;
 $("#legend").hidden=true;
 if(!lessonGL)lessonGL=makeGL($("#lessonGL"),$("#lessonLabels"));
 if(lessonGL&&pp){lessonGL.clear();paperScene(lessonGL,pp);lessonGL.fit();lessonGL.draw()}else if(lessonGL){lessonGL.clear();lessonGL.pad=type==="stack"?1.02:type==="loop"?.9:type==="sort"?.86:type==="tokens"?.84:.98;SC[type](lessonGL,p);lessonGL.fit();lessonGL.draw()}else $("#lessonLabels").innerHTML='<p class="note" style="padding:20px;pointer-events:auto">The 3D picture needs WebGL, which this browser has switched off. The steps on the side tell the same story.</p>';
 setStage(0,"auto");quietUntil=performance.now()+900;
 if(stepIO)stepIO.disconnect();stepIO=new IntersectionObserver(es=>{if(performance.now()<quietUntil)return;es.forEach(e=>{if(e.isIntersecting)setStage(+e.target.dataset.s)})},{rootMargin:"-42% 0px -42% 0px"});$$("#steps .step").forEach(s=>stepIO.observe(s));
 if(!reduce&&S.tips.learn)setTimeout(()=>{if(curView()==="learn"&&C[cur]===c&&lessonGL&&lessonGL.stage===0)startAuto()},1200);
}
$("#markDone").addEventListener("click",()=>{const c=C[cur];S.done[c.id]=true;save();$("#markDone").innerHTML=ico("check")+"Understood";renderRail()});
$("#nextBtn").addEventListener("click",()=>{const tr=track(),c=C[cur];if(tr){const ti=tr.indexOf(c.id);if(ti>=0&&ti<tr.length-1)return go("learn-"+tr[ti+1]);const nx=nextUp();if(nx&&nx!==c)return go("learn-"+nx.id)}go("learn-"+C[(cur+1)%C.length].id)});
$("#tailorBtn").addEventListener("click",()=>{const c=C[cur];$("#askText").value=`How does "${c.n}" show up in my work, and what should I ask my team about it?`;go("ask");setTimeout(()=>{const f=S.ctx.trim()?$("#askText"):$("#askCtx");f.focus()},80)});

/* tours */
const TOURS={
 start:[["#paths","Pick your path","Two paths, one for each kind of learner. Each puts the ideas in a good order and remembers where you stopped."],["#heroGL","Or explore the map","Each island is a topic, like data or AI. Drag to turn it, hover a dot to see an idea, click to open it."],["#mainNav","Everything else lives up here","Learn is the course. Ask explains anything from your work. Play is a puzzle. Fit check shows where you stand."],["#tourBtn","Need this again?","This button replays the tour on any page."]],
 learn:[["#rail","Your path and every idea","Your path is the ordered list on top. Below it, every idea is grouped by topic, with a search for words you heard at work."],["#stageWrap","The picture","A 3D picture of the idea. Press a step or play to watch it change."],["#steps","Three steps","Each step explains one part of the picture in plain words. Scroll and the picture follows."],["#lActs","When you're done","Tick it off, ask how it fits your work, or go to the next idea on your path."]],
 ask:[["#askText","Ask anything","A word from a meeting, a question, or a whole topic."],["#askCtx","Say a little about your work","One line, like 'PM at an HR software company'. Examples then fit you, not a made-up company."],["#drop","Or drop a document","A PRD, a tech spec, an article. It is read in this browser only."],["#askOut","Your answer","Plain words first, then what it means for you, words to know, and questions to ask."]],
 play:[["#problem","The problem","A real situation that an AI feature could help with."],["#tray","The parts","Material it reads, a brain, a safety check and the place people use it. Pick one."],["#machine","The machine","Then pick the slot it belongs in. Fill all four and watch it run."]],
 fit:[[".split","Pick a check","Role fit if you're aiming for a new role, fluency if you already work with a tech team."],["#fitResult","Your result","Updates as you answer, with the ideas to learn next."]],
 insights:[[".today","Today's insight","A new one every day, linked to the idea behind it."],["#src","Free places to learn","Hand-picked courses and newsletters that don't assume a tech background."]]
};
let tourI=0,tourV=null;
function startTour(v){const T=TOURS[v];if(!T)return;tourV=v;tourI=0;showStep()}
function endTour(done){$$(".tour-on").forEach(e=>{e.classList.remove("tour-on");if(e.dataset.tp){e.style.position="";delete e.dataset.tp}});const c=$("#coach");if(c)c.remove();if(tourV&&done!==false){S.tips[tourV]=1;save()}tourV=null}
function showStep(){const T=TOURS[tourV],[sel,h,t]=T[tourI];$$(".tour-on").forEach(e=>{e.classList.remove("tour-on");if(e.dataset.tp){e.style.position="";delete e.dataset.tp}});
 let el=$(sel);if(!el||!el.offsetParent&&getComputedStyle(el).position!=="fixed"){if(tourI<T.length-1){tourI++;return showStep()}return endTour()}
 if(getComputedStyle(el).position==="static"){el.style.position="relative";el.dataset.tp=1}el.classList.add("tour-on");el.scrollIntoView({block:"center",behavior:reduce?"auto":"smooth"});
 let c=$("#coach");if(!c){c=document.createElement("div");c.id="coach";c.className="coach";c.setAttribute("role","dialog");c.setAttribute("aria-live","polite");document.body.append(c)}
 c.innerHTML=`<small>${tourI+1} of ${T.length}</small><h3>${esc(h)}</h3><p>${esc(t)}</p><div class="row"><button class="skipT" type="button">Skip</button>${tourI?'<button class="btn alt" type="button" data-b>Back</button>':""}<button class="btn hot" type="button" data-n>${tourI===T.length-1?"Got it":"Next"}</button></div>`;
 c.querySelector("[data-n]").addEventListener("click",()=>{if(tourI<T.length-1){tourI++;showStep()}else endTour()});
 const bk=c.querySelector("[data-b]");if(bk)bk.addEventListener("click",()=>{tourI--;showStep()});c.querySelector(".skipT").addEventListener("click",()=>endTour());
 const place=()=>{if(!c.isConnected)return;const r=el.getBoundingClientRect(),cw=c.offsetWidth,ch=c.offsetHeight,W=innerWidth,H=innerHeight;let top=r.bottom+14;if(top+ch>H-8)top=r.top-ch-14;let left=Math.max(12,Math.min(W-cw-12,r.left+r.width/2-cw/2));if(top<74){top=Math.min(H-ch-12,Math.max(74,r.top+r.height/2-ch/2));if(W-r.right>cw+28)left=r.right+16;else if(r.left>cw+28)left=r.left-cw-16;else top=Math.min(H-ch-12,Math.max(74,r.top+16))}c.style.top=top+"px";c.style.left=left+"px"};
 place();setTimeout(place,450);c.querySelector("[data-n]").focus({preventScroll:true})}
addEventListener("resize",()=>{if(tourV)showStep()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&tourV)endTour()});
