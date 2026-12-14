/* ---------- Clicked Overdrive: the Claude power-user track (view "od", dark mode) ---------- */
S.od=Object.assign({on:false,last:"start",done:{},spend:0},S.od||{});S.hints.od=1;
HINTS.od=["",""];
TOURS.od=[[".od-box.hot","Your next mission","Start here. Each mission shows you the result first, then you do it for real."],["#odView .od-box[href='#od-toolkit']","The toolkit","Connectors, 40+ repos and skills, each with a live demo and the one line that installs it."],["#odView .od-box[href='#od-lab']","Prompt Lab","Paste a prompt you'd normally write and see what it's missing."],["#odNav","Move around","Missions, toolkit, Lab and your key are always up here."],[".odtog","Switch back any time","This toggle (or ⌘O in the Mac app) folds you back to the rest of Clicked. Your place is kept on both sides."]];
TOURS["od-missions"]=[[".od-lvl","Five levels","From better answers to building your own tools. Go in order, or jump to what you need."],["#odView .od-grid .od-box","A mission","About ten minutes each. Done ones turn green and count toward your weekly goal."]];
TOURS["od-m"]=[[".od-tabs","Three steps","See it, Try it, Level up. Each step has its own animation on the right."],["#odStage","Watch it play","This is what a good result looks like. Press replay to see it again."],["#odNextS","Then try it","Step 2 opens the real app with a coach card beside it. Step 3 ends with a quick check."]];
TOURS["od-toolkit"]=[[".od-tabs","Three kinds","Connectors plug Claude into your apps. Repos and skills teach it new tricks."],["#odQ","Search or filter","Type what you use (drive, github, slides) or pick who you are."],[".od-tool","Open any card","See a demo built from its README, what it unlocks, and copy the one line that installs it. Repos refresh every Monday."]];
TOURS["od-lab"]=[[".od-lab .od-row","Start from an example","Each one is a common prompt with something missing."],["#odP","Or paste your own","Whatever you'd normally type into Claude."],["#odAudit","Check it","The Lab finds the missing pieces, asks one question for each, then builds the better prompt. Run both to compare."]];
TOURS["od-key"]=[[".od-steps","Seven steps","Exactly what you'll click in the Claude Console, in order. Each step can open the real page."],["#odKeyStage","Watch it first","The animation walks the same steps, so nothing on the real page surprises you."],["#odKeyBox","Optional","You only need a key for live Prompt Lab runs. Everything else works without one."]];
const odIn=(el,d=0)=>{if(reduce||!el)return;el.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:280,delay:d,easing:"cubic-bezier(.2,.7,.2,1)",fill:"backwards"})};
const odVT=fn=>reduce||!document.startViewTransition?fn():document.startViewTransition(fn);
const OD_M=Object.fromEntries(OD_MISSIONS.map(m=>[m.id,m]));
const odSlug=id=>id.replace(/^od-/,"");
let odScene=null,odKey={hasKey:false},odSessionSpend=0,odSpendOk=false;
const odStop=()=>{if(odScene){odScene.stop();odScene=null}};
const odIsDesk=!!(FOLD&&FOLD.key);

/* header: mode toggle and the Overdrive nav */
$(".bar .wrap nav").insertAdjacentHTML("afterend",`<nav aria-label="Overdrive" id="odNav"><a href="#od">Home</a><a href="#od-missions">Missions</a><a href="#od-toolkit">Toolkit</a><a href="#od-lab">Prompt Lab</a><a href="#od-key">Your key</a></nav>`);
$("#streakPill").insertAdjacentHTML("beforebegin",`<div class="odtog" role="group" aria-label="Mode"><button type="button" data-m="0">Clicked</button><button type="button" data-m="1"><span class="gt">&gt;_</span> Overdrive</button></div>`);
$$(".odtog button").forEach(b=>b.addEventListener("click",()=>odSetMode(b.dataset.m==="1")));
function odSyncToggle(){const on=curView()==="od";$$(".odtog button").forEach(b=>b.setAttribute("aria-pressed",String((b.dataset.m==="1")===on)))}

/* the fold: three panels close over the page, the mode swaps underneath, then they open again */
let odFold=null,odWant=null;
function odSetMode(on){odWant=on;
 const target=()=>odWant?(S.od.sub?"od-"+S.od.sub:"od"):(S.od.last||"start");
 if(odFold){odFold.cancel();odFold=null;document.querySelector(".od-fold")?.remove()}
 if(on===(curView()==="od"))return odSyncToggle();
 const ov=document.createElement("div");ov.className="od-fold"+(on?"":" light");ov.innerHTML="<i></i><i></i><i></i>";document.body.appendChild(ov);
 let f=null;const panes=[...ov.children],done=()=>{ov.remove();if(odFold===f)odFold=null};
 if(reduce){go(target());const a=ov.animate([{opacity:1},{opacity:0}],{duration:150});f={cancel(){a.cancel()}};odFold=f;a.onfinish=done;return}
 const ease="cubic-bezier(.65,0,.35,1)",T=300;
 const closeA=panes.map((p,i)=>p.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:T,delay:i*40,easing:ease,fill:"both"}));
 let openA=[];f={cancel(){closeA.concat(openA).forEach(a=>a.cancel())}};odFold=f;
 Promise.all(closeA.map(a=>a.finished)).then(()=>{if(odFold!==f)return;go(target());
  openA=panes.map((p,i)=>{p.style.transformOrigin=i===1?"left center":"right center";return p.animate([{transform:"scaleX(1)"},{transform:"scaleX(0)"}],{duration:T,delay:(2-i)*40,easing:ease,fill:"both"})});
  return Promise.all(openA.map(a=>a.finished))}).then(()=>{if(odFold===f)done()}).catch(()=>{})}
addEventListener("hashchange",()=>{const v=curView();if(v!=="od"){S.od.last=location.hash.slice(1)||"start";S.od.on=false}else S.od.on=true;save();odSyncToggle()});

/* routing inside the view: #od, #od-missions, #od-m-<slug>, #od-toolkit, #od-lab, #od-key */
function odRoute(sub){odStop();odCoachHide();sub=sub||"";
 if(sub.startsWith("m-")&&!OD_M["od-"+sub.slice(2)])return go("od-missions");
 if(sub&&!sub.startsWith("m-")&&!["missions","toolkit","lab","key"].includes(sub))return go("od");
 S.od.sub=sub;S.od.on=true;save();odSyncToggle();
 const sec=sub.startsWith("m-")?"missions":sub;
 $$("#odNav a").forEach(a=>a.getAttribute("href")===(sec?"#od-"+sec:"#od")?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 const root=$("#odView");
 if(sub==="")odHome(root);else if(sub==="missions")odMissions(root);else if(sub==="toolkit")odToolkit(root);else if(sub==="lab")odLab(root);else if(sub==="key")odKeyView(root);else odMission(root,"od-"+sub.slice(2));
 root.insertAdjacentHTML("beforeend",odStatus());odIn(root);
 if(!reduce)$$(".od-grid>*",root).forEach((e,i)=>{e.style.setProperty("--i",i);e.parentElement.classList.add("stagger")})}
const odDoneN=()=>OD_MISSIONS.filter(m=>S.od.done[m.id]).length;
const odNext=()=>OD_MISSIONS.find(m=>!S.od.done[m.id]);
function odStatus(){return `<div class="od-status" aria-label="Status"><span>mode <b>overdrive</b></span><span>missions <b>${odDoneN()}/${OD_MISSIONS.length}</b></span><span>key <b class="${odKey.hasKey?"on":""}">${odKey.hasKey?"•••• "+esc(odKey.last4||""):window.claude?"claude.ai login":"none (optional)"}</b></span><span>model <b>${OD_PRICE.model}</b></span></div>
 <p class="od-note">Independent guide. Not made by or affiliated with Anthropic.</p>`}

/* home */
function odHome(root){const nx=odNext(),n=odDoneN();
 root.innerHTML=`<span class="od-k">foldwise overdrive</span><h1>Get 10x more out of your Claude plan<span class="od-cursor"></span></h1>
 <p class="od-lead">You're paying for Claude. Most people use a tenth of it. 14 short missions take you from average answers to research, connected apps, Claude Code and your own tools, and every mission shows you the result first.</p>
 <div class="od-meter" aria-label="${n} of ${OD_MISSIONS.length} missions done"><i style="width:${Math.max(2,n/OD_MISSIONS.length*100)}%"></i></div>
 <div class="od-grid">
  ${nx?`<a class="od-box hot" href="#od-m-${odSlug(nx.id)}"><span class="od-k">${n?"next mission":"start here"}</span><h3>${esc(nx.title)}</h3><p>${esc(nx.goal)}</p><span class="go">run mission →</span></a>`:`<a class="od-box hot" href="#od-lab"><span class="od-k">all missions done</span><h3>You're in overdrive</h3><p>Keep sharpening prompts in the Lab.</p><span class="go">open lab →</span></a>`}
  <a class="od-box" href="#od-toolkit"><span class="od-k">toolkit</span><h3>${OD_TOOLKIT.length} connectors, repos and skills</h3><p>What each one unlocks, who it's for, and the one line that installs it.</p><span class="go">browse →</span></a>
  <a class="od-box" href="#od-lab"><span class="od-k">prompt lab</span><h3>Fix a prompt, see the difference</h3><p>Find the six missing pieces in your prompt and run both versions side by side.</p><span class="go">open lab →</span></a>
  <a class="od-box" href="#od-key"><span class="od-k">your key</span><h3>${odKey.hasKey?"Key connected":"Get an API key (optional)"}</h3><p>${odKey.hasKey?"Prompt Lab runs live with your key.":"A step-by-step animation of the Claude Console, plus the one trap to avoid."}</p><span class="go">${odKey.hasKey?"manage →":"show me →"}</span></a>
 </div>
 <h2 style="margin-top:34px">Five levels</h2><div class="od-grid">${OD_LEVELS.slice(1).map((l,i)=>{const ms=OD_MISSIONS.filter(m=>m.level===i+1),d=ms.filter(m=>S.od.done[m.id]).length;return `<a class="od-box${d===ms.length?" done":""}" href="#od-missions"><span class="od-k">level ${i+1}</span><h3>${esc(l)}</h3><p>${ms.map(m=>esc(m.title)).join(" · ")}</p><span class="go">${d}/${ms.length} done</span></a>`}).join("")}</div>`}

/* missions list */
function odMissions(root){root.innerHTML=`<span class="od-k">missions</span><h1>14 missions, 5 levels</h1><p class="od-lead">Each one shows you the result, sends you to do it for real with a coach beside you, then gives you the pro move.</p>`+
 OD_LEVELS.slice(1).map((l,i)=>`<div class="od-lvl"><b>L${i+1}</b><h2>${esc(l)}</h2></div><div class="od-grid">${OD_MISSIONS.filter(m=>m.level===i+1).map(m=>`<a class="od-box${S.od.done[m.id]?" done":""}" href="#od-m-${odSlug(m.id)}"><h3>${esc(m.title)}</h3><p>${esc(m.goal)}</p><span class="go">${S.od.done[m.id]?"done · replay →":"start →"}</span></a>`).join("")}</div>`).join("")}

/* one mission: See it / Try it / Level up, then a check */
const odHost=u=>u.replace(/^https:\/\//,"").split("/")[0];
function odMission(root,id){const m=OD_M[id],i=OD_MISSIONS.indexOf(m),nx=OD_MISSIONS[i+1];
 root.innerHTML=`<a class="od-k" href="#od-missions" style="text-decoration:none">missions / level ${m.level}</a><h1 style="font-size:clamp(30px,4vw,44px)">${esc(m.title)}</h1><p class="od-lead">${esc(m.goal)}</p>
 <div class="od-mission"><div><div class="od-tabs" role="tablist">${m.steps.map((s,k)=>`<button class="od-tab" role="tab" type="button" data-s="${k}" aria-selected="false"><span class="n">${k+1}</span>${esc(s.h)}</button>`).join("")}</div>
  <div class="od-steptext" id="odStep"></div>
  <div class="od-check" id="odCheck"></div></div>
  <div class="od-stage" id="odStage" aria-live="polite"></div></div>
  ${nx?`<div class="od-row" style="margin-top:28px"><a class="od-btn" href="#od-m-${odSlug(nx.id)}">Next: ${esc(nx.title)} →</a></div>`:""}`;
 const show=k=>{odStop();$$(".od-tab",root).forEach(t=>t.setAttribute("aria-selected",String(+t.dataset.s===k)));const s=m.steps[k];
  let html=`<h3>${esc(s.h)}</h3><p>${esc(s.p)}</p>`;
  if(k===1)html+=`<ol class="od-try">${m.try.map((t,j)=>`<li style="--i:${j}">${esc(t)}</li>`).join("")}</ol><div class="od-row"><button class="od-btn hot" type="button" id="odGo">Open ${esc(odHost(m.link))} ↗</button><span class="od-note" style="margin:0">A coach card walks you through it.</span></div>`;
  html+=`<div class="od-row">${k<2?`<button class="od-btn" type="button" id="odNextS">Next: ${esc(m.steps[k+1].h)} →</button>`:""}</div>`;
  $("#odStep").innerHTML=html;odIn($("#odStep"));odIn($("#odStage"),60);
  const ops=k===2?m.up:k===1?[["win","Your turn","term"],...m.try.map((t,j)=>["out",(j+1)+". "+t]),["ok","Open it and follow the coach"]]:(m.see==="keywalk"?OD_KEY_SCENE:m.see);
  odScene=odPlay($("#odStage"),ops);
  $("#odNextS")?.addEventListener("click",()=>show(k+1));
  $("#odGo")?.addEventListener("click",()=>{odOpen(m.link);odCoach(m)});
  if(k===2)odCheckRender(m)};
 $$(".od-tab",root).forEach(t=>t.addEventListener("click",()=>show(+t.dataset.s)));show(0)}
function odCheckRender(m){const c=$("#odCheck");if(!m.check){c.innerHTML="";return}
 c.innerHTML=`<h3>${esc(m.check.q)}</h3>${m.check.opts.map(([t],j)=>`<button class="od-opt" type="button" data-j="${j}">${esc(t)}</button>`).join("")}`;
 $$(".od-opt",c).forEach(b=>b.addEventListener("click",()=>{const [t,ok,why]=m.check.opts[+b.dataset.j];b.classList.remove("right","wrong");void b.offsetWidth;b.classList.add(ok?"right":"wrong");
  if(!b.querySelector("small"))b.insertAdjacentHTML("beforeend",`<small>${esc(why)}</small>`);if(ok)odComplete(m.id)}))}
function odComplete(id){if(S.od.done[id])return;S.od.done[id]=today();S.doneAt[id]=today();markLearnDay();save();renderStreak();
 const n=odDoneN(),nx=odNext();toast(n===OD_MISSIONS.length?"<b>All 14 missions done.</b> You're in overdrive.":`<b>Mission done.</b> ${n} of ${OD_MISSIONS.length}.${nx?` <a href="#od-m-${odSlug(nx.id)}">Next mission</a>`:""}`)}

/* links out and the coach */
function odOpen(url){if(!/^https:\/\//.test(url))return;if(FOLD)FOLD.open(url);else window.open(url,"_blank","noopener")}
let odCo=null;
function odCoach(m){odCo={m,i:0};odCoachDraw()}
function odCoachDraw(){if(!odCo)return;const {m,i}=odCo,step={title:m.title,text:m.try[i],i,n:m.try.length};
 if(FOLD&&FOLD.coach){FOLD.coach.show(step);return}
 let el=$("#odCoachP");if(!el){document.body.insertAdjacentHTML("beforeend",`<div class="od-coachp" id="odCoachP" role="dialog" aria-label="Coach"></div>`);el=$("#odCoachP")}
 el.innerHTML=`<button class="x" type="button" aria-label="Close coach" data-a="close">✕</button><span class="k">&gt; coach · ${esc(m.title)}</span><p>${esc(step.text)}</p><div class="row"><button type="button" data-a="back" ${i?"":"disabled"}>Back</button>${i<step.n-1?`<button class="hot" type="button" data-a="next">Next</button>`:`<button class="hot" type="button" data-a="done">Done, check me</button>`}<span>${i+1}/${step.n}</span></div>`;
 $$("[data-a]",el).forEach(b=>b.addEventListener("click",()=>odCoachAct(b.dataset.a)))}
function odCoachAct(a){if(!odCo)return;const n=odCo.m.try.length;
 if(a==="next")odCo.i=Math.min(n-1,odCo.i+1);else if(a==="back")odCo.i=Math.max(0,odCo.i-1);
 else{const m=odCo.m;odCoachHide();if(a==="done"){if(FOLD)FOLD.focus();go("od-m-"+odSlug(m.id));setTimeout(()=>{$$(".od-tab")[2]?.click();$("#odCheck")?.scrollIntoView({block:"center"})},50)}return}
 odCoachDraw()}
function odCoachHide(){$("#odCoachP")?.remove();if(FOLD&&FOLD.coach)FOLD.coach.hide();odCo=null}
if(FOLD)FOLD.onCommand(c=>{if(c==="od:toggle")odSetMode(curView()!=="od");else if(c.startsWith("coach:"))odCoachAct(c.slice(6))});

/* weekly repo refresh: the feed brings stars, last push, dead repos and new finds (written by updater/repos.mjs) */
function odApplyRepos(feed){const rp=feed&&feed.repos;if(!rp||typeof rp!=="object")return;
 const st=rp.stats&&typeof rp.stats==="object"?rp.stats:{};
 for(let i=OD_TOOLKIT.length-1;i>=0;i--){const t=OD_TOOLKIT[i],s=t.tab==="repos"&&st[t.repo];if(!s||typeof s!=="object")continue;
  if(s.gone||s.archived){OD_TOOLKIT.splice(i,1);continue}
  if(Number.isFinite(s.stars))t.stars=s.stars;if(typeof s.pushed==="string")t.pushed=s.pushed.slice(0,10)}
 const have=new Set(OD_TOOLKIT.map(t=>t.repo).filter(Boolean));
 (Array.isArray(rp.extra)?rp.extra:[]).slice(0,20).forEach(x=>{ // feed text is untrusted: checked shapes only, link-only cards, everything escaped when drawn
  if(!x||typeof x.repo!=="string"||!/^[\w.-]{1,40}\/[\w.-]{1,100}$/.test(x.repo)||have.has(x.repo))return;
  const desc=String(x.desc||"").slice(0,200),u="https://github.com/"+x.repo;if(!desc)return;have.add(x.repo);
  OD_TOOLKIT.push({id:"r-x-"+x.repo.replace(/[^a-z0-9]+/gi,"-").toLowerCase(),tab:"repos",repo:x.repo,name:String(x.name||x.repo.split("/")[1]).slice(0,60),publisher:x.repo.split("/")[0],unlocks:desc,for:["builder"],where:["GitHub"],url:u,install:{kind:"link",value:u},demo:null,
   stars:Number.isFinite(x.stars)?x.stars:undefined,pushed:typeof x.pushed==="string"?x.pushed.slice(0,10):undefined,fresh:true,safety:"Found automatically this week by stars and activity, not reviewed by a person. Read the README before installing anything."})})}
odApplyRepos(savedFeed());
const odK=n=>n>=1000?(n/1000).toFixed(n>=10000?0:1)+"k":String(n);
const odMeta=t=>t.tab!=="repos"?"":`<span class="od-meta">${Number.isFinite(t.stars)?`★ ${odK(t.stars)}`:""}${t.pushed?` · updated ${esc(t.pushed)}`:""}${t.fresh?` <b>new this week</b>`:""}</span>`;

/* toolkit */
let odTab="connectors",odQ="",odFor="",odOpenT="";
function odToolkit(root){root.innerHTML=`<span class="od-k">toolkit</span><h1>Make your Claude do more</h1><p class="od-lead">Connectors plug Claude into your apps. Repos and skills teach it new tricks. Each card shows what it unlocks and how to add it.</p>
 <div class="od-tabs" role="tablist">${Object.entries(OD_TABS).map(([k,v])=>`<button class="od-tab" role="tab" type="button" data-t="${k}" aria-selected="${k===odTab}">${esc(v)} <span class="n">${OD_TOOLKIT.filter(t=>t.tab===k).length}</span></button>`).join("")}</div>
 <div class="od-tools"><input class="od-search" id="odQ" type="search" placeholder="search: drive, github, slides…" aria-label="Search the toolkit" value="${esc(odQ)}">${Object.entries(OD_FOR).map(([k,v])=>`<button class="od-chipbtn" type="button" data-f="${k}" aria-pressed="${odFor===k}">${esc(v)}</button>`).join("")}</div>
 <div class="od-grid" id="odTools"></div>`;
 $$("[data-t]",root).forEach(b=>b.addEventListener("click",()=>odVT(()=>{odTab=b.dataset.t;odOpenT="";odToolkit(root);root.insertAdjacentHTML("beforeend",odStatus())})));
 $$("[data-f]",root).forEach(b=>b.addEventListener("click",()=>{odFor=odFor===b.dataset.f?"":b.dataset.f;$$("[data-f]",root).forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.f===odFor)));odTools()}));
 $("#odQ").addEventListener("input",e=>{odQ=e.target.value;odTools()});odTools()}
function odToolMatch(t){const q=odQ.trim().toLowerCase();return t.tab===odTab&&(!odFor||t.for.includes(odFor)||t.for.includes("all"))&&(!q||(t.name+" "+t.unlocks+" "+t.publisher).toLowerCase().includes(q))}
function odTools(){odStop();const list=OD_TOOLKIT.filter(odToolMatch),g=$("#odTools");
 g.innerHTML=list.length?list.map(t=>`<div class="od-box od-tool${odOpenT===t.id?" open":""}" data-id="${esc(t.id)}"><span class="pub">${esc(t.publisher)} · ${esc(t.where.join(", "))}</span><h3>${esc(t.name)}</h3>${odMeta(t)}<p>${esc(t.unlocks)}</p><div class="tags">${t.for.map(f=>`<span>${esc(OD_FOR[f])}</span>`).join("")}</div>${odOpenT===t.id?odToolDetail(t):`<button class="od-btn" type="button" data-open style="margin-top:10px;align-self:flex-start">How to use it</button>`}</div>`).join(""):`<p>Nothing matches. Try another word or clear the filter.</p>`;
 $$("[data-open]",g).forEach(b=>b.addEventListener("click",()=>odVT(()=>{odOpenT=b.closest("[data-id]").dataset.id;odTools()})));
 const open=list.find(t=>t.id===odOpenT);if(open){odScene=odPlay($("#odToolStage"),odToolScene(open));
  $("#odCopy")?.addEventListener("click",()=>odCopy(open.install.value));$("#odVisit")?.addEventListener("click",()=>odOpen(open.install.kind==="link"?open.install.value:open.url));
  $("#odClose").addEventListener("click",()=>odVT(()=>{odOpenT="";odTools()}))}}
function odToolDetail(t){const how=t.tab==="connectors"?["Open the link and click Connect (or Settings › Connectors in Claude)","Sign in and allow access","Ask a question that needs it"]:t.install.kind==="cmd"?[t.install.value.startsWith("/")?"Open Claude Code in your project folder":"Open a terminal (Claude Code installed)","Paste the command below and press Enter","Ask Claude to use it on a real task"]:["Open the repo on GitHub","Read the README top to bottom","Follow its first example"];
 return `<div class="od-detail"><div><ol class="od-try">${how.map((h,j)=>`<li style="--i:${j}">${esc(h)}</li>`).join("")}</ol>
 ${t.install.kind==="cmd"?`<div class="od-code"><code>${esc(t.install.value)}</code><button class="od-btn" type="button" id="odCopy">Copy</button></div>`:""}
 <div class="od-row"><button class="od-btn hot" type="button" id="odVisit">Open ${esc(odHost(t.install.kind==="link"?t.install.value:t.url))} ↗</button><button class="od-btn" type="button" id="odClose">Close</button></div>
 <p class="od-safety">${esc(t.safety)}</p></div><div class="od-stage" id="odToolStage"></div></div>`}
function odCopy(text){const done=()=>toast("Copied. Paste it in your terminal.");
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,()=>odCopyOld(text,done));else odCopyOld(text,done)}
function odCopyOld(text,done){const t=document.createElement("textarea");t.value=text;document.body.appendChild(t);t.select();try{document.execCommand("copy");done()}catch(e){toast("Couldn't copy. Select the text and copy it yourself.")}t.remove()}

/* prompt lab */
let odLabState={prompt:"",answers:{},ex:null};
function odLabMode(){return odKey.hasKey?"key":window.claude&&window.claude.complete?"claude":"replay"}
function odLab(root){root.innerHTML=`<span class="od-k">prompt lab</span><h1>Fix a prompt, see the difference</h1>
 <p class="od-lead">Paste something you'd normally ask. The Lab finds what's missing, asks you one question for each gap, and builds the better prompt. ${odLabMode()==="replay"?"Add a key to run your own prompts live; the examples below play recorded runs.":"Run both to see the gap for real."}</p>
 <div class="od-lab"><div class="od-row">${OD_LAB.map(l=>`<button class="od-chipbtn" type="button" data-ex="${l.id}">${esc(l.prompt)}</button>`).join("")}</div>
 <textarea id="odP" aria-label="Your prompt" placeholder="e.g. write a blog post about remote work">${esc(odLabState.prompt)}</textarea>
 <div class="od-row"><button class="od-btn hot" type="button" id="odAudit">Check my prompt</button></div>
 <div id="odGaps"></div><div id="odUp"></div><div id="odRun"></div></div>`;
 $$("[data-ex]",root).forEach(b=>b.addEventListener("click",()=>{const l=OD_LAB.find(x=>x.id===b.dataset.ex);odLabState={prompt:l.prompt,answers:{...l.answers},ex:l.id};$("#odP").value=l.prompt;odGapsRender()}));
 $("#odAudit").addEventListener("click",()=>{const p=$("#odP").value;if(p!==odLabState.prompt)odLabState={prompt:p,answers:{},ex:null};odGapsRender()});
 if(odLabState.prompt)odGapsRender()}
function odGapsRender(){const gaps=odAudit(odLabState.prompt);
 $("#odGaps").innerHTML=gaps.length?`<h2 style="margin-top:22px">${gaps.length} missing ${gaps.length===1?"piece":"pieces"}</h2>`+gaps.map(g=>`<div class="od-gap"><b>${esc(g.ask)}</b><p>${esc(g.why)}</p><input data-g="${g.gap}" aria-label="${esc(g.ask)}" placeholder="e.g. ${esc(g.eg)}" value="${esc(odLabState.answers[g.gap]||"")}"></div>`).join(""):`<p class="od-ok" style="margin-top:18px">Nothing missing. This prompt has a role, context, audience, an example, a format and a finish line.</p>`;
 odIn($("#odGaps"));odIn($("#odUp"),80);
 $$("[data-g]").forEach(i=>i.addEventListener("input",()=>{odLabState.answers[i.dataset.g]=i.value;odLabState.ex=null;odUpRender()}));odUpRender()}
function odUpRender(){const u=odUpgrade(odLabState.prompt,odLabState.answers);let html=esc(u.text);
 u.parts.forEach(p=>{html=html.replace(esc(p.text),`<mark title="${p.gap}">${esc(p.text)}</mark>`)});
 const mode=odLabMode(),ex=odLabState.ex&&OD_LAB.find(l=>l.id===odLabState.ex);
 $("#odUp").innerHTML=`<h2 style="margin-top:22px">Upgraded prompt</h2><div class="od-up">${html}</div>
 <div class="od-row">${mode!=="replay"||ex?`<button class="od-btn hot" type="button" id="odRunB">${mode==="replay"?"Play the recorded run":"Run both"}</button>`:`<a class="od-btn" href="#od-key">Add a key to run it here</a>`}<button class="od-btn" type="button" id="odCopyUp">Copy</button><button class="od-btn" type="button" id="odInClaude">Open Claude ↗</button></div>`;
 $("#odCopyUp").addEventListener("click",()=>odCopy(u.text));$("#odInClaude").addEventListener("click",()=>{odCopy(u.text);odOpen("https://claude.ai/new")});
 $("#odRunB")?.addEventListener("click",()=>odLabRun(odLabState.prompt,u.text,ex))}
function odPanes(){$("#odRun").innerHTML=`<div class="od-panes"><div class="od-pane"><div class="od-wbar"><i></i><i></i><i></i><span>your prompt</span></div><div class="od-wbody" id="odA"></div></div><div class="od-pane b"><div class="od-wbar"><i></i><i></i><i></i><span>upgraded</span></div><div class="od-wbody" id="odB"></div></div></div><p class="od-cost" id="odCost"></p>`;$$(".od-pane").forEach((p,i)=>odIn(p,i*90))}
async function odTypeInto(el,text){if(reduce){el.textContent=text;return}for(let i=0;i<=text.length;i+=3){el.textContent=text.slice(0,i);await odSleep(12)}el.textContent=text}
const OD_SYS="Answer the request. Keep it under 250 words.";
function odLabRun(a,b,ex){const mode=odLabMode();
 if(mode==="key"&&odSessionSpend>0.25&&!odSpendOk){$("#odRun").innerHTML=`<div class="od-gap"><b>You've spent $${odSessionSpend.toFixed(3)} on runs this session.</b><p>Each run is still well under a cent. Keep going?</p><button class="od-btn hot" type="button" id="odSpendOk">Keep running</button></div>`;$("#odSpendOk").addEventListener("click",()=>{odSpendOk=true;odLabRun(a,b,ex)});return}
 odPanes();
 if(mode==="replay"){odTypeInto($("#odA"),ex.outA);odTypeInto($("#odB"),ex.outB);$("#odCost").textContent="Recorded run. Add your key to run your own prompts live.";return}
 if(mode==="claude"){$("#odCost").textContent="Running through your Claude login…";
  Promise.all([[a,"#odA"],[b,"#odB"]].map(([p,sel])=>window.claude.complete(OD_SYS+"\n\n"+p).then(t=>odTypeInto($(sel),String(t)),()=>{$(sel).textContent="Claude didn't answer. Try again."}))).then(()=>{$("#odCost").textContent="Ran on your claude.ai plan, no key used."});return}
 const usage={input_tokens:0,output_tokens:0};let left=2;
 [[a,"#odA","a"],[b,"#odB","b"]].forEach(([p,sel,id])=>{const rid=id+Date.now();odRuns[rid]={el:$(sel),done:u=>{if(u){usage.input_tokens+=u.input_tokens||0;usage.output_tokens+=u.output_tokens||0}
   if(--left===0){const c=odCost(usage,OD_PRICE);odSessionSpend+=c;S.od.spend=(S.od.spend||0)+c;save();$("#odCost").textContent=`${usage.input_tokens+usage.output_tokens} tokens on ${OD_PRICE.model} · this run $${c.toFixed(4)} · session $${odSessionSpend.toFixed(4)}`}}};
  $(sel).textContent="";FOLD.lab.run(rid,{model:OD_PRICE.model,system:OD_SYS,prompt:p,max_tokens:800})})}
const odRuns={};
if(odIsDesk){FOLD.lab.onChunk((rid,t)=>{const r=odRuns[rid];if(r)r.el.textContent+=t});
 FOLD.lab.onDone((rid,res)=>{const r=odRuns[rid];if(!r)return;if(res&&res.error)r.el.textContent+=(r.el.textContent?"\n\n":"")+"⚠ "+res.error;r.done(res&&res.usage);delete odRuns[rid]})}

/* your key: the animated Console walkthrough, then (Mac app only) a place to save it */
function odKeyView(root){root.innerHTML=`<span class="od-k">your key</span><h1>Get an API key, step by step</h1>
 <p class="od-lead">Your Pro plan covers claude.ai, Claude Code and Chrome. An API key is separate and pay-as-you-go. You only need one to run live prompts in the Lab or to build your own apps.</p>
 <div class="od-keygrid"><ol class="od-steps">${OD_KEY_STEPS.map((s,i)=>`<li data-k="${i}"><b>${esc(s.title)}</b><p>${esc(s.text)}</p>${s.url?`<button class="od-btn" type="button" data-u="${esc(s.url)}">Open this page ↗</button>`:""}</li>`).join("")}</ol>
 <div><div class="od-stage" id="odKeyStage"></div><div class="od-keybox" id="odKeyBox"></div></div></div>`;
 $$("[data-u]",root).forEach(b=>b.addEventListener("click",()=>odOpen(b.dataset.u)));
 odScene=odPlay($("#odKeyStage"),OD_KEY_SCENE);odKeyBox()}
function odKeyBox(){const box=$("#odKeyBox");if(!box)return;
 if(!odIsDesk){box.innerHTML=window.claude?`<b>No key needed here.</b><p>In this version Prompt Lab runs through your Claude login.</p>`:`<b>Saving a key needs the Clicked Mac app.</b><p>There it's locked in your Mac's Keychain and only ever sent to Anthropic. Everything else in Overdrive works without one.</p>`;return}
 box.innerHTML=odKey.hasKey?`<b>Key connected: •••• ${esc(odKey.last4||"")}</b><p>Stored in your Mac's Keychain. Clicked never shows it again and only sends it to api.anthropic.com.</p><div class="od-row"><a class="od-btn hot" href="#od-lab">Open Prompt Lab</a><button class="od-btn" type="button" id="odKeyRm">Remove key</button></div>`
 :`<b>Paste your key</b><p>It's checked with one tiny request, then locked in your Mac's Keychain.</p><input class="od-keyin" id="odKeyIn" type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…" aria-label="API key"><div class="od-row"><button class="od-btn hot" type="button" id="odKeySave">Check and save</button></div><p class="od-err" id="odKeyErr" role="alert"></p>`;
 $("#odKeyRm")?.addEventListener("click",async()=>{await FOLD.key.remove();odKey={hasKey:false};toast("Key removed.");odKeyBox()});
 $("#odKeySave")?.addEventListener("click",async()=>{const c=odKeyCheck($("#odKeyIn").value);if(!c.ok){$("#odKeyErr").textContent=c.error;return}
  const b=$("#odKeySave");b.disabled=true;b.textContent="Checking…";const r=await FOLD.key.save(c.key);$("#odKeyIn").value="";
  if(r.ok){odKey={hasKey:true,last4:r.last4};toast("Key saved. Prompt Lab now runs live.");odKeyBox()}else{b.disabled=false;b.textContent="Check and save";$("#odKeyErr").textContent=r.error}})}

/* Home: a third path card; the weekly goal counts missions too */
const baseRenderPaths=renderPaths;renderPaths=function(){baseRenderPaths();$("#paths").insertAdjacentHTML("beforeend",`<button class="path od-path" type="button" id="odPath"><span class="tag">I have Claude Pro</span><b>Overdrive: get 10x more out of Claude</b><span>For anyone paying for Claude and getting average answers. Prompting, research, connected apps, Claude Code and GitHub.</span><span>14 missions · ${odDoneN()} done</span><u>${odDoneN()?"Continue":"Switch to Overdrive"} ${ico("arrow")}</u></button>`);$("#odPath").addEventListener("click",()=>odSetMode(true))};
SECT.push(["od","Overdrive","Get 10x more out of Claude"],["od-toolkit","Overdrive toolkit","Connectors, repos and skills"],["od-lab","Prompt Lab","Fix a prompt, run both"]);
const baseDash=renderDash;renderDash=function(){baseDash();const s=$("#dash .goal span");if(s)s.textContent="steps this week"};

if(odIsDesk)FOLD.key.status().then(k=>{odKey=k||{hasKey:false};if(curView()==="od")route()}).catch(()=>{});
if(S.od.on&&(location.hash===""||location.hash==="#start"))history.replaceState(null,"","#"+(S.od.sub?"od-"+S.od.sub:"od"));
odSyncToggle();
