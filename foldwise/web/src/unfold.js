/* ---------- step unfold: each explainer step opens into its own deeper view ---------- */
const outOf=id=>{const c=C[CI[id]];if(!c)return null;return (PAPER[c.id]&&PAPER[c.id].out)||(c.v&&c.v[1]&&c.v[1].out)||null};
let TERMS=null;
function termIndex(){if(TERMS)return TERMS;TERMS=[];C.forEach(c=>{const ws=new Set([c.n.toLowerCase(),...(c.kw||[])]);ws.forEach(w=>{w=String(w).toLowerCase().trim();if(w.length>=4)TERMS.push([w,c.id])})});TERMS.sort((a,b)=>b[0].length-a[0].length);return TERMS}
function stepWords(text,self){const t=" "+text.toLowerCase().replace(/[^a-z0-9 ]/g," ")+" ",seen=new Set([self]),out=[];
 for(const [w,id] of termIndex()){if(out.length>=4)break;if(seen.has(id))continue;if(t.includes(" "+w+" ")||t.includes(" "+w+"s ")){seen.add(id);out.push(id)}}return out}
const shuffle=(a,seed)=>a.map((x,i)=>[x,Math.sin(seed*99+i*7.3)]).sort((p,q)=>p[1]-q[1]).map(p=>p[0]);
const LENS=[["book","Picture it"],["chat","When engineers talk about this part"],["cart","In QuickCart"]];
function unfoldBody(c,steps,out,i){
 const ex=fill(c.ex.any||Object.values(c.ex)[0]||"");
 const lens=i===0?`<p>${esc(c.an)}</p>`:i===1?`<p class="say">"${esc(c.eng[0])}"</p><p>${esc(c.eng[1])}</p>`:`<p>${esc(ex)}</p><p class="uask"><b>Ask your team:</b> ${esc(c.ask)}</p>`;
 const rail=out.map((t,k)=>`<button type="button" class="ud${k===i?" on":""}${k<i?" past":""}" data-go="${k}" aria-label="Open step ${k+1}: ${esc(t)}"><i>${k+1}</i><span>${esc(t)}</span></button>`).join(`<b class="uline" aria-hidden="true"></b>`);
 const words=stepWords(steps[i],c.id).map(id=>`<a class="chip sm" href="#learn-${id}">${esc(C[CI[id]].n)}</a>`).join("");
 let check;
 if(i<2){const rel=(c.rel||[]).map(outOf).find(o=>o&&o.length===3),relId=(c.rel||[]).find(r=>outOf(r));
  const opts=[{t:out[i+1],ok:1,why:`Right. Step ${i+2}: ${fill(steps[i+1])}`},{t:out[i===0?2:0],why:i===0?`Close, but that's step 3. It can only happen once step 2 has: ${fill(steps[1])}`:`That was step 1, it already happened. What comes next builds on this step.`}];
  if(rel)opts.push({t:rel[1],why:`That's from a related idea, ${C[CI[relId]].n}. Same family, different story.`});
  check={q:"What happens next?",opts:shuffle(opts,i+c.n.length)}}
 else check={q:"Put the three steps in order",order:shuffle(out.map((t,k)=>({t,k})),c.n.length)};
 const ck=check.opts?`<div class="uopts" data-kind="next">${check.opts.map((o,k)=>`<button type="button" class="uopt" data-ok="${o.ok?1:0}" data-why="${esc(o.why)}">${esc(o.t)}<span class="uw">${esc(o.why)}</span></button>`).join("")}</div><p class="uwhy" aria-live="polite"></p>`
  :`<div class="uopts" data-kind="order">${check.order.map(o=>`<button type="button" class="uopt" data-k="${o.k}">${esc(o.t)}</button>`).join("")}</div><p class="uwhy" aria-live="polite">Tap them from first to last.</p>`;
 return `<div class="unf"><div class="uin">
  <div class="urail">${rail}</div>
  <section class="usec"><h4>${ico(LENS[i][0])}${LENS[i][1]}</h4>${lens}</section>
  ${words?`<section class="usec"><h4>${ico("learn")}Words in this step</h4><div class="uwords">${words}</div></section>`:""}
  <section class="usec ucheck"><h4>${ico("q")}${check.q}</h4>${ck}</section>
  <div class="unav">${i>0?`<button type="button" class="lnk" data-go="${i-1}">${ico("arrow","flip")}Step ${i}</button>`:"<span></span>"}${i<2?`<button type="button" class="btn sm" data-go="${i+1}">Step ${i+2}${ico("arrow")}</button>`:`<button type="button" class="btn sm hot" data-done>${ico("check")}I get this one</button>`}</div>
 </div></div>`}
function stepsMarkup(c,steps,out){return `<p class="intro">Read each step. The picture follows along. <b>Tap a step to unfold it.</b></p>`+steps.map((t,i)=>`<div class="step" data-s="${i}"><button type="button" class="shead" aria-expanded="false" aria-controls="unf${i}"><small>Step ${i+1} · ${esc(out[i])}</small><p>${esc(fill(t))}</p><span class="fold" aria-hidden="true"></span></button><div id="unf${i}" class="unfw">${unfoldBody(c,steps,out,i)}</div></div>`).join("")}
function openStep(s,scroll){const el=$(`#steps .step[data-s="${s}"]`);if(!el)return;quietUntil=performance.now()+900;
 $$("#steps .step.open").forEach(x=>{if(x!==el){x.classList.remove("open");x.querySelector(".shead").setAttribute("aria-expanded","false")}});
 el.classList.add("open");el.querySelector(".shead").setAttribute("aria-expanded","true");setStage(s);
 if(scroll)setTimeout(()=>el.scrollIntoView({behavior:reduce?"auto":"smooth",block:"nearest"}),reduce?0:240)}
function bindChecks(root){
 root.querySelectorAll('.uopts[data-kind="next"]').forEach(box=>box.querySelectorAll(".uopt").forEach(b=>b.addEventListener("click",()=>{
  box.querySelectorAll(".uopt").forEach(o=>{o.disabled=true;o.classList.add(o.dataset.ok==="1"?"good":o===b?"bad":"dim")});
  const w=box.nextElementSibling;w.textContent=b.dataset.ok==="1"?"Right. Every answer is explained above.":"Not quite. Every answer is explained above.";w.className="uwhy show "+(b.dataset.ok==="1"?"good":"bad")})));
 root.querySelectorAll('.uopts[data-kind="order"]').forEach(box=>{let n=0;const w=box.nextElementSibling;box.querySelectorAll(".uopt").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.n)return;
  if(+b.dataset.k===n){b.dataset.n=++n;b.classList.add("good");if(n===3){w.textContent="All three in order. That's the whole idea, start to finish.";w.className="uwhy show good"}}
  else{b.classList.toggle("shake",false);void b.offsetWidth;b.classList.add("shake");w.textContent=`Not yet. Step ${n+1} is the one where: ${fill(C[cur].s?C[cur].s[n]:"")}`.replace(/: $/,".");w.className="uwhy show bad"}}))});
 root.querySelectorAll("[data-done]").forEach(b=>b.addEventListener("click",()=>$("#markDone").click()));
}
function bindSteps(){
 $$("#steps .shead").forEach(h=>h.addEventListener("click",()=>{const st=h.parentElement,s=+st.dataset.s;if(st.classList.contains("open")){st.classList.toggle("open",false);h.setAttribute("aria-expanded","false");setStage(s)}else openStep(s)}));
 $$("#steps [data-go]").forEach(b=>b.addEventListener("click",()=>openStep(+b.dataset.go,true)));
 bindChecks($("#steps"));
 $$("#stepCtl .sb").forEach(b=>{b.setAttribute("aria-haspopup","dialog");b.addEventListener("click",e=>{e.stopPropagation();openTile(+b.dataset.s)})});
}

/* step tiles under the picture: the tapped one grows into an expanded view over the picture; a click outside folds it back */
let tileOpen=-1;
function tileRect(s){const t=$(`#stepCtl .sb[data-s="${s}"]`),P=$("#sx");if(!t||!P)return "inset(0)";const a=t.getBoundingClientRect(),b=P.getBoundingClientRect();
 return `inset(${Math.max(0,a.top-b.top)}px ${Math.max(0,b.right-a.right)}px ${Math.max(0,b.bottom-a.bottom)}px ${Math.max(0,a.left-b.left)}px round 14px)`}
function openTile(s){const c=C[cur],steps=c.s||[c.an,c.one,c.ask],out=vizP.out;let P=$("#sx");
 if(!P){$(".stage").insertAdjacentHTML("beforeend",'<div class="sx" id="sx" role="dialog" aria-modal="false" hidden></div>');P=$("#sx")}
 if(tileOpen===s)return closeTile();
 const was=tileOpen;tileOpen=s;stopAuto();setStage(s);
 P.setAttribute("aria-label",`Step ${s+1}: ${out[s]}`);
 P.innerHTML=`<div class="sxh"><div><small>Step ${s+1} of 3 · ${esc(out[s])}</small><p>${esc(fill(steps[s]))}</p></div><button type="button" class="sxx" aria-label="Close and go back to the picture">${ico("x")}</button></div>${unfoldBody(c,steps,out,s)}`;
 P.querySelector(".sxx").addEventListener("click",closeTile);
 P.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();openTile(+b.dataset.go)}));
 bindChecks(P);
 $("#stepCtl").classList.add("focus");$$("#stepCtl .sb").forEach(b=>b.classList.toggle("cur",+b.dataset.s===s));
 P.hidden=false;
 if(was<0&&!reduce){P.style.transition="none";P.style.clipPath=tileRect(s);P.classList.toggle("open",false);void P.offsetWidth;P.style.transition=""}
 P.style.clipPath="inset(0 round 20px)";P.classList.add("open");P.scrollTop=0;
 setTimeout(()=>P.querySelector(".sxx").focus({preventScroll:true}),reduce?0:200)}
function closeTile(){const P=$("#sx");if(tileOpen<0||!P)return;const s=tileOpen;tileOpen=-1;
 P.style.clipPath=tileRect(s);P.classList.toggle("open",false);$("#stepCtl").classList.toggle("focus",false);$$("#stepCtl .sb").forEach(b=>b.classList.toggle("cur",false));
 const t=$(`#stepCtl .sb[data-s="${s}"]`);
 setTimeout(()=>{if(tileOpen<0){P.hidden=true;P.innerHTML=""}if(t&&document.activeElement===document.body)t.focus({preventScroll:true})},reduce?0:420)}
document.addEventListener("pointerdown",e=>{if(tileOpen>=0&&!e.target.closest("#sx,#stepCtl .sb"))closeTile()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&tileOpen>=0){const s=tileOpen;closeTile();const t=$(`#stepCtl .sb[data-s="${s}"]`);if(t)t.focus()}});
addEventListener("hashchange",()=>{tileOpen=-1;const P=$("#sx");if(P){P.hidden=true;P.classList.toggle("open",false)}});
