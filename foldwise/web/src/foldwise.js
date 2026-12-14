/* ---------- Engineerish: weekly ideas, a home dashboard, streaks and goals, milestones, quick jump and keyboard moves ---------- */
IC.search='<circle cx="11" cy="11" r="7"/><path d="m20 20-4.2-4.2"/>';
const FOLD=window.FOLD||null;
WEEK.forEach(w=>{PAPER[w.id]=specScene(w.scene);w.s=w.steps});
S.ld=S.ld||[];S.doneAt=S.doneAt||{};S.rev=S.rev||{};S.seenWeek=S.seenWeek||"";S.goal=S.goal||5;
const dkey=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const daysAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return dkey(d)};
function markLearnDay(){if(!S.ld.includes(today())){S.ld.push(today());S.ld=S.ld.slice(-400);save()}}
function streak(){const set=new Set(S.ld);let i=set.has(today())?0:1,n=0;while(set.has(daysAgo(i))){n++;i++}return n}
function weekStart(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return dkey(d)}
const doneThisWeek=()=>Object.values(S.doneAt).filter(d=>d>=weekStart()).length;
const latestWeek=()=>WEEK.reduce((m,w)=>w.added>m?w.added:m,"");
const newIdeas=()=>{const lw=latestWeek();return WEEK.filter(w=>w.added===lw)};
const hashOf=s=>[...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
function ideaOfDay(){const pool=C.filter(c=>!S.done[c.id]);const p=pool.length?pool:C;return p[hashOf(today())%p.length]}
function recallPick(){const ids=Object.keys(S.doneAt).filter(id=>CI[id]!==undefined&&S.doneAt[id]<=daysAgo(2)&&(S.rev[id]||"")<=daysAgo(6));return ids.length?C[CI[ids[hashOf(today()+"r")%ids.length]]]:null}

/* streak in the header */
const bar=$(".bar .wrap");bar.insertAdjacentHTML("beforeend",`<button class="streak" type="button" id="streakPill" aria-label="Your streak"></button><button class="tbtn kbtn" type="button" id="jumpBtn" aria-label="Jump to anything">${ico("search")}<span>Jump to</span><kbd>${/Mac/.test(navigator.platform)?"⌘":"Ctrl "}K</kbd></button>`);
function renderStreak(){const n=streak(),on=S.ld.includes(today());$("#streakPill").innerHTML=`<i class="${on?"lit":""}"></i>${n?n+"-day streak":"Start a streak"}`;$("#streakPill").title=on?"You learned today. See you tomorrow.":"Open one idea today to keep your streak going."}
$("#streakPill").addEventListener("click",()=>go("start"));

/* home dashboard, above the hero */
$('[data-view="start"]').insertAdjacentHTML("afterbegin",`<section class="today-band"><div class="wrap" id="dash"></div></section>`);
function ring(k){const r=26,c=2*Math.PI*r;return `<svg viewBox="0 0 64 64" class="ring" aria-hidden="true"><circle cx="32" cy="32" r="${r}"/><circle cx="32" cy="32" r="${r}" class="on" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(1,k))}"/></svg>`}
function renderDash(){
 const last=S.last&&CI[S.last]!==undefined?C[CI[S.last]]:null,nx=nextUp(),od=ideaOfDay(),wk=doneThisWeek(),st=streak(),fresh=newIdeas(),rc=recallPick();
 const cont=last&&!S.done[last.id]?last:nx;
 const card=(cls,kick,h,p,href,cta)=>`<a class="dcard ${cls}" href="${href}"><span class="kick">${kick}</span><h3>${esc(h)}</h3><p>${esc(p)}</p><span class="go">${cta}${ico("arrow")}</span></a>`;
 let html=`<div class="dhead"><div><span class="kick">${S.ld.includes(today())?"Nice, you learned today":"Your 3 minutes today"}</span><h2>${greet()}</h2></div>
  <div class="goal" title="Ideas you marked as understood this week">${ring(wk/S.goal)}<div><b>${wk} of ${S.goal}</b><span>ideas this week</span><button type="button" class="lnk" id="goalBtn">Change goal</button></div></div>
  <div class="goal fire">${streakArt(st)}<div><b>${st} ${st===1?"day":"days"}</b><span>in a row</span></div></div></div><div class="dgrid">`;
 if(cont)html+=card("main",last&&cont===last?"Pick up where you left off":"Next for you",cont.n,cont.one,"#learn-"+cont.id,"Continue");
 html+=card("",`Idea of the day`,od.n,od.one,"#learn-"+od.id,"Open it");
 if(fresh.length)html+=`<div class="dcard new"><span class="kick">New this week · ${fresh.length} ${fresh.length===1?"idea":"ideas"}</span><h3>Fresh from the tech news</h3><ul>${fresh.map(w=>`<li><a href="#learn-${w.id}">${S.done[w.id]?"✓ ":""}${esc(w.n)}</a></li>`).join("")}</ul><p class="note">New ideas land every Monday.</p></div>`;
 else html+=`<div class="dcard new"><span class="kick">New every Monday</span><h3>Fresh ideas from the tech news</h3><p>Each Monday, Engineerish reads the week's tech news and adds the new ideas people are talking about, explained the same three-step way.</p></div>`;
 if(rc)html+=`<div class="dcard recall"><span class="kick">Remember this?</span><h3>${esc(rc.n)}</h3><p class="ans" hidden>${esc(rc.one)}</p><div class="racts"><button class="btn alt" type="button" id="rcShow">Show the answer</button><span hidden id="rcRate"><button class="btn" type="button" data-r="ok">I remembered</button> <a class="btn alt" href="#learn-${rc.id}" data-r="again">Look again</a></span></div></div>`;
 $("#dash").innerHTML=html+"</div>";
 $("#goalBtn").addEventListener("click",()=>{S.goal=S.goal>=10?3:S.goal+1;save();renderDash()});
 if(rc){$("#rcShow").addEventListener("click",()=>{$("#dash .recall .ans").hidden=false;$("#rcShow").hidden=true;$("#rcRate").hidden=false});
  $$("#rcRate [data-r]").forEach(b=>b.addEventListener("click",()=>{S.rev[rc.id]=today();save();if(b.dataset.r==="ok"){toast("Locked in. We'll ask again in a week.");renderDash()}}))}
}
function greet(){const h=new Date().getHours();const w=h<12?"Good morning":h<18?"Good afternoon":"Good evening";return S.ld.includes(today())?`${w}. One more?`:`${w}. One idea, three steps.`}
function streakArt(n){return `<svg viewBox="0 0 64 64" class="ring flame${n?" lit":""}" aria-hidden="true"><path d="M32 8c3 10 14 15 14 29a14 14 0 0 1-28 0c0-8 5-12 7-18 3 4 3 8 7 10 1-8-3-14 0-21z"/></svg>`}

/* toasts and milestones */
document.body.insertAdjacentHTML("beforeend",`<div class="toast" id="toast" role="status" aria-live="polite" hidden></div>`);
let toastT=0;function toast(msg){const t=$("#toast");t.innerHTML=msg;t.hidden=false;t.classList.remove("show");void t.offsetWidth;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>{t.classList.remove("show");setTimeout(()=>t.hidden=true,300)},4200)}
const MILES=[1,5,10,25,50,75,100];
$("#markDone").addEventListener("click",()=>{const c=C[cur];if(S.doneAt[c.id])return;S.doneAt[c.id]=today();markLearnDay();save();renderStreak();
 const n=doneCount(),gd=C.filter(x=>x.g===c.g),wk=doneThisWeek();
 if(gd.every(x=>S.done[x.id]))toast(`<b>Topic complete:</b> ${esc(gname(c.g))}. Every idea in it, understood.`);
 else if(n===C.length)toast("<b>Every idea, understood.</b> New ones arrive on Monday.");
 else if(MILES.includes(n))toast(`<b>${n} ${n===1?"idea":"ideas"} understood.</b> ${n===1?"That's how it starts.":"Keep going, you're getting fluent."}`);
 else if(wk===S.goal)toast(`<b>Weekly goal reached:</b> ${wk} ideas this week.`);
 else toast(`Understood. ${streak()>1?streak()+"-day streak.":""} <a href="#" id="tNext">Next idea</a>`);
 const tn=$("#tNext");if(tn)tn.addEventListener("click",e=>{e.preventDefault();$("#nextBtn").click()})});

/* lesson extras: remember the last idea, a source box and a "new" badge for weekly ideas */
const baseLesson=renderLesson;renderLesson=function(){baseLesson();const c=C[cur];S.last=c.id;markLearnDay();save();renderStreak();
 if(c.isNew){$("#lGroup").insertAdjacentHTML("beforeend",`<span class="newtag">New this week</span>`);
  $("#lBlocks").insertAdjacentHTML("beforeend",`<div class="blk wide src-blk"><h3>${ico("book")}Why it's in the news</h3><p>Added ${esc(new Date(c.added+"T12:00").toLocaleDateString(undefined,{day:"numeric",month:"long"}))} from this week's tech news:</p><ul>${c.src.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></li>`).join("")}</ul></div>`)}};
const baseRail=renderRail;renderRail=function(){baseRail();WEEK.forEach(w=>$$(`#rail [data-l="${w.id}"]`).forEach(b=>b.insertAdjacentHTML("beforeend",`<span class="newtag sm">New</span>`)))};
addEventListener("hashchange",()=>{if(curView()==="start")renderDash()});

/* quick jump (Cmd/Ctrl+K): any section or idea, by name or word */
document.body.insertAdjacentHTML("beforeend",`<div class="pal" id="pal" hidden><div class="palbox" role="dialog" aria-modal="true" aria-label="Jump to"><input id="palIn" placeholder="Type an idea, a word from a meeting, or a section" autocomplete="off" role="combobox" aria-controls="palList" aria-expanded="true"><ul id="palList" role="listbox"></ul><p class="palfoot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></p></div></div>`);
const SECT=[["start","Home","Your day, streak and new ideas"],["learn","Learn","All ideas, three steps each"],["ask","Ask","Explain a word or a document"],["play","Play","Build-the-machine puzzle"],["fit","Fit check","Role fit or fluency check"],["insights","Insights","Daily insight and free sources"]];
let palI=0,palR=[];
function palList(){const q=$("#palIn").value.trim().toLowerCase();
 const sec=SECT.filter(s=>!q||s[1].toLowerCase().includes(q)).map(s=>({h:"#"+s[0],t:s[1],d:s[2],k:"Section"}));
 const ideas=C.filter(c=>!q||c.n.toLowerCase().includes(q)||c.kw.some(k=>k.includes(q))||c.one.toLowerCase().includes(q))
  .sort((a,b)=>(b.n.toLowerCase().startsWith(q)?1:0)-(a.n.toLowerCase().startsWith(q)?1:0)).slice(0,q?12:6).map(c=>({h:"#learn-"+c.id,t:c.n,d:gname(c.g),k:S.done[c.id]?"✓ Understood":c.isNew?"New":"Idea"}));
 palR=[...(q?ideas:sec),...(q?sec:ideas)].slice(0,14);palI=Math.min(palI,Math.max(0,palR.length-1));
 $("#palList").innerHTML=palR.length?palR.map((r,i)=>`<li role="option" id="po${i}" aria-selected="${i===palI}" data-i="${i}"><b>${esc(r.t)}</b><span>${esc(r.d)}</span><em>${esc(r.k)}</em></li>`).join(""):`<li class="none">Nothing matches. Try Ask to explain any word.</li>`;
 $("#palIn").setAttribute("aria-activedescendant","po"+palI);const a=$("#po"+palI);if(a)a.scrollIntoView({block:"nearest"})}
function openPal(){$("#pal").hidden=false;$("#palIn").value="";palI=0;palList();$("#palIn").focus()}
function closePal(){$("#pal").hidden=true}
function palGo(i){const r=palR[i];if(!r)return;closePal();location.hash=r.h}
$("#jumpBtn").addEventListener("click",openPal);
$("#palIn").addEventListener("input",()=>{palI=0;palList()});
$("#palIn").addEventListener("keydown",e=>{if(e.key==="ArrowDown"){e.preventDefault();palI=Math.min(palR.length-1,palI+1);palList()}else if(e.key==="ArrowUp"){e.preventDefault();palI=Math.max(0,palI-1);palList()}else if(e.key==="Enter"){e.preventDefault();palGo(palI)}else if(e.key==="Escape")closePal()});
$("#palList").addEventListener("click",e=>{const li=e.target.closest("[data-i]");if(li)palGo(+li.dataset.i)});
$("#pal").addEventListener("click",e=>{if(e.target.id==="pal")closePal()});

/* keyboard: ⌘K jump, ←/→ steps, [ and ] previous and next idea */
function nextIdea(d){if(curView()!=="learn")return go("learn");if(d>0)$("#nextBtn").click();else go("learn-"+C[(cur-1+C.length)%C.length].id)}
function command(cmd){if(cmd==="feed:none")return toast("You have every idea so far. New ones arrive on Monday.");if(cmd==="feed:offline")return toast("Couldn't reach the internet. Your saved ideas still work.");if(cmd==="palette")return openPal();if(cmd==="next")return nextIdea(1);if(cmd==="prev")return nextIdea(-1);if(cmd==="done"&&curView()==="learn")return $("#markDone").click();
 if(cmd==="continue"){const c=S.last&&CI[S.last]!==undefined?C[CI[S.last]]:nextUp();return go(c?"learn-"+c.id:"learn")}
 if(cmd==="new"){const f=newIdeas()[0];return f?go("learn-"+f.id):go("start")}
 if(cmd.startsWith("go:"))go(cmd.slice(3))}
addEventListener("keydown",e=>{const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||document.activeElement.isContentEditable;
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#pal").hidden?openPal():closePal();return}
 if(e.key==="Escape"&&!$("#pal").hidden)return closePal();
 if(typing||e.metaKey||e.ctrlKey||e.altKey||curView()!=="learn")return;
 if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const s=(lessonGL?lessonGL.stage:0)+(e.key==="ArrowRight"?1:-1);if(s>=0&&s<=2){e.preventDefault();setStage(s);$$("#steps .step")[s]?.scrollIntoView({block:"center",behavior:reduce?"auto":"smooth"})}}
 else if(e.key==="]")nextIdea(1);else if(e.key==="[")nextIdea(-1)});

/* new weekly ideas: the Mac app fetches them each Monday; in a browser this page checks the feed itself */
function feedArrived(feed){const items=checkFeed(feed),have=new Set(WEEK.map(w=>w.id)),fresh=items.filter(w=>!have.has(w.id));if(!fresh.length)return;
 const b=$("#hint");b.hidden=false;$("#hintText").innerHTML=`<b>${fresh.length} new ${fresh.length===1?"idea":"ideas"} this week:</b> ${fresh.map(w=>esc(w.n)).join(", ")}.`;$("#hintGo").textContent="Load them";
 $("#hintGo").onclick=e=>{e.stopImmediatePropagation();location.hash="start";location.reload()}}
if(FOLD){FOLD.onFeed(feedArrived);FOLD.onCommand(command)}
else fetch(FEED_URL,{cache:"no-store"}).then(r=>r.ok?r.json():null).then(f=>{if(!f)return;try{localStorage.setItem(FEEDKEY,JSON.stringify(f))}catch(e){}feedArrived(f)}).catch(()=>{});

/* links from weekly sources open in the default browser */
document.addEventListener("click",e=>{const a=e.target.closest('a[target="_blank"]');if(a&&FOLD){e.preventDefault();FOLD.open(a.href)}});

/* evening nudge, desktop only: one quiet reminder if nothing was learned today */
if(FOLD&&"Notification"in window){const at=new Date();at.setHours(19,0,0,0);const ms=at-Date.now();
 if(ms>0)setTimeout(()=>{if(!S.ld.includes(today())){const st=streak();new Notification("Engineerish",{body:st?`Keep your ${st}-day streak: one idea takes 3 minutes.`:"One idea, three steps, three minutes. Ready?"}).onclick=()=>{FOLD.focus();command("continue")}}},ms)}
if(FOLD&&newIdeas().length&&S.seenWeek!==latestWeek()){S.seenWeek=latestWeek();save();setTimeout(()=>toast(`<b>${newIdeas().length} new ideas this week.</b> <a href="#start">See them</a>`),1600)}

renderStreak();if(curView()==="start")renderDash();
$("#allCount").textContent=C.length;
