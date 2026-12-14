/* ---------- Overdrive scenes: a tiny player that acts out a script of ops (see overdrive-data.js) ---------- */
const odSleep=ms=>new Promise(r=>setTimeout(r,ms));
// plays ops into el; returns {stop}. Under reduced motion everything appears at once.
function odPlay(el,ops,title){let live=true;const fast=reduce;
 const run=async()=>{el.innerHTML="";let body=el;
  const add=(cls,html)=>{const d=document.createElement("div");d.className="od-l "+cls;if(html!==undefined)d.innerHTML=html;body.appendChild(d);body.scrollTop=body.scrollHeight;return d};
  const type=async(d,text)=>{if(fast){d.textContent=text;return}const step=Math.max(1,Math.round(text.length/60));for(let i=0;i<=text.length&&live;i+=step){d.textContent=text.slice(0,i);await odSleep(16)}d.textContent=text};
  for(const op of ops){if(!live)return;const [k,a,b]=op;
   if(k==="win"){el.innerHTML=`<div class="od-win ${b||"chat"}"><div class="od-wbar"><i></i><i></i><i></i><span>${esc(a)}</span></div><div class="od-wbody"></div></div>`;body=el.querySelector(".od-wbody");continue}
   if(k==="you"){await type(add("od-you"),a)}
   else if(k==="say"){await type(add("od-say"),a)}
   else if(k==="cmd"){await type(add("od-cmd"),a)}
   else if(k==="out")add("od-out",esc(a));
   else if(k==="ok")add("od-ok",esc(a));
   else if(k==="warn")add("od-warn",esc(a));
   else if(k==="cite")add("od-cite",esc(a));
   else if(k==="chips")add("od-chips",a.map((c,i)=>`<span class="od-chip" style="--i:${i}">${esc(c)}</span>`).join(""));
   else if(k==="card")add("od-card",`<b>${esc(a)}</b><span>${esc(b)}</span>`);
   else if(k==="click")add("od-click",esc(a));
   else if(k==="field")add("od-field",`<small>${esc(a)}</small><span>${esc(b)}</span>`);
   else if(k==="table")add("",`<table class="od-table">${a.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`);
   else if(k==="bars")add("od-bars",a.map(([l,p],i)=>`<div><span>${esc(l)}</span><i style="width:${p}%;animation-delay:${i*120}ms"></i></div>`).join(""));
   if(!fast)await odSleep(k==="win"?150:k==="click"?650:420)}
  if(live){const r=document.createElement("button");r.type="button";r.className="od-replay";r.textContent="↻ replay";r.addEventListener("click",()=>{live=true;run()});(el.querySelector(".od-win")||el).appendChild(r)}};
 run();return {stop(){live=false}}}

// one template per toolkit tab, filled from the item
function odToolScene(t){
 if(t.demo)return [...(t.install.kind==="cmd"?[["win",t.where[0]==="Claude Code"?"Claude Code":"~ terminal","term"],["cmd",t.install.value],["out","✓ "+t.name+" ready"]]:[["win","github.com/"+t.repo,"browser"],["click","Open "+t.name]]),
  ["cite","README: “"+t.demo.q+"”"],["you",t.demo.ask],...t.demo.show];
 if(t.fresh)return [["win","github.com/"+t.repo,"browser"],["cite","From GitHub: “"+t.unlocks+"”"],["out",(Number.isFinite(t.stars)?"★ "+t.stars+" stars":"")+(t.pushed?" · updated "+t.pushed:"")],["click","Read the README"],["warn","New find: not reviewed yet"]];
 if(t.tab==="connectors")return [["win","Chat · "+t.name+" connected","chat"],["chips",[t.name+" ✓"]],["you","What's new in my "+t.name+" this week that I should act on?"],["out","Looking in "+t.name+"…"],["say",t.unlocks+". Here are the 3 things that need you."],["ok","Your own data, in the chat"]];
 if(t.install.kind==="cmd")return [["win",t.tab==="skills"?"Claude Code":"~ terminal","term"],["cmd",t.install.value],["out","✓ "+t.name+" ready"],["you","Use "+t.name+" on my project"],["out","● "+t.unlocks],["ok","Installed in one line"]];
 return [["win","github.com","browser"],["click","Open "+t.name],["out",t.unlocks],["click","Star · Read the README"],["ok","Free and public"]]}
