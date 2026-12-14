/* ---------- PM practice: the course's three modules, each exercise in three steps (learn, try, write) ---------- */
const PMODS=[["role","The PM role","What a product manager owns, and what they leave to others."],["mind","The PM mindset","Problems before solutions, the right number, and calls with imperfect data."],["users","Understanding users","Questions that get honest answers, and turning them into insight."]];
const PX=[
{id:"owns",m:"role",t:"What a PM owns",rel:["pm","metrics","mleng"],
 teach:[["The why and the what","A PM decides which problem is worth solving and what “solved” looks like. That's the job, not a side task."],["Engineers own the how","How it gets built (languages, models, architecture) is engineering's call. A PM who picks the tech loses the team's trust."],["A finish line everyone can see","Good PMs turn a fuzzy goal into a number, so the team knows when to stop."]],
 scene:"QuickCart's delivery times are often wrong. The engineering lead asks you: “Should we rewrite the ETA model in a new language?”",q:"What's your job in this moment?",
 opts:[["Pick the language after reading up on it",0,"The how belongs to engineering. Picking it yourself swaps your judgement for theirs on the one thing they know best."],["Explain what wrong ETAs cost users and what “good” looks like, then let engineering choose the how",1,"Yes. You bring the problem and the finish line, they bring the solution. That split is the core of the PM role."],["Say yes, the engineers know best",0,"Half right: trusting them on the how is good, but you skipped your part. Nobody has said why this matters or how you'll know it worked."],["Escalate to leadership for a decision",0,"Nothing here needs leadership. Escalating a routine call tells the team you can't make one."]],
 write:"In two sentences, tell the team what problem the ETA fix solves and how you'll know it worked.",model:"Wrong ETAs make about 1 in 8 people cancel after paying, mostly in the evening rush. We'll call it fixed when 9 in 10 orders arrive within 2 minutes of the promised time; how we get there is your call, and I'll protect the time for it.",
 rub:["Names the user problem, not a feature","Gives a finish line with a number","Leaves the how to engineering"]},
{id:"which",m:"role",t:"Product, project or product owner?",rel:["pm","agile","em"],
 teach:[["Product manager","Decides what to build and why, using users, data and the business. Owns outcomes."],["Project manager","Makes sure agreed work lands on time and on budget. Owns the plan, not the choice of what's in it."],["Product owner","A Scrum role that manages the backlog for one team. Often held by a product manager, sometimes not."]],
 scene:"A job ad reads: “Own the roadmap for QuickCart's checkout, define success metrics, and run discovery with design and engineering.”",q:"Which role is this ad for?",
 opts:[["Product manager",1,"Yes. Roadmap, success metrics and discovery are all about deciding what to build and why."],["Project manager",0,"A project manager would be asked to track milestones, risks and dates. Nothing here is about delivery plans."],["Product owner",0,"Close, but a product owner's ad talks about the backlog and sprint ceremonies. Discovery and metrics point to the wider PM role."],["Engineering manager",0,"An engineering manager hires and grows engineers and owns how the team works, not the roadmap."]],
 write:"Rewrite this line from a project manager's ad so it describes a product manager: “Track sprint progress and report delays to stakeholders.”",model:"Decide which checkout problems are worth solving this quarter, and show the team why using what customers do and say.",
 rub:["About deciding what or why, not tracking","Mentions users or data as the evidence","No dates, status or reporting in it"]},
{id:"no",m:"role",t:"Saying no to a feature",rel:["roadmap","tradeoffs","backlog"],
 teach:[["Every yes is a no","Time is fixed. Saying yes to one thing quietly says no to whatever was next."],["Weigh it out loud","Impact, confidence and effort: how much it helps, how sure you are, how much it costs."],["No, with a reason and a door","A good no explains the trade-off and says what evidence would change your mind."]],
 scene:"Sales wants a “schedule delivery for next week” option for one large corporate client, and asks for it this sprint.",q:"What's the best first reply?",
 opts:[["Yes, we'll ship it this sprint",0,"That pushes out whatever was planned, for one client, with no evidence it helps anyone else."],["Ask how many customers want it and what it's worth, then compare it with what's next",1,"Yes. You take it seriously and turn the ask into evidence you can weigh against the roadmap."],["No, it's not on the roadmap",0,"The roadmap is a plan, not a wall. A flat no teaches Sales to go around you next time."],["Add it to the backlog and move on",0,"It looks polite but it's a silent no. Sales will chase it later, with less trust."]],
 write:"Write the two-line reply you'd send Sales.",model:"Thanks, this could matter. Can you tell me how many accounts have asked and what it's worth? I'll weigh it against the slot-booking fix that's next and come back by Friday.",
 rub:["Acknowledges the ask","Asks for evidence","Names the trade-off and a date"]},
{id:"problem",m:"mind",t:"Problem before solution",rel:["prd","rag","metrics"],
 teach:[["A request is a guess","“Build a chatbot” is someone's guess at fixing a problem they haven't named."],["Ask why until it hurts","Keep asking why until you reach something a customer feels. That's the problem."],["Write it with no solution in it","A good problem statement names who, what goes wrong, and how often, and never says “chatbot”."]],
 scene:"QuickCart's CEO says in a meeting: “We need a chatbot in the app.”",q:"What's your first move?",
 opts:[["Brief engineering on a chatbot",0,"You'd be building the CEO's guess before anyone knows what it should fix."],["Ask what it should fix, then check the support data",1,"Yes. The data tells you whether people wait for help, can't find answers, or something else, and a chatbot may not be the best fix."],["Study what other apps' chatbots do",0,"Useful later. Right now you'd be copying answers to a question you haven't asked."],["Survey users: would you use a chatbot?",0,"People are bad at predicting what they'd use, and the question names the solution for them."]],
 write:"Turn “We need a chatbot” into a problem statement with no solution in it.",model:"People with a missing or damaged item wait 9 minutes on average for help, and 3 in 10 of them don't order again that month.",
 rub:["Says who has the problem","Has a number","Names no solution"]},
{id:"metric",m:"mind",t:"Pick the number that matters",rel:["metrics","funnel","abtest"],
 teach:[["Outcome, not activity","Clicks show people noticed. Outcomes show their life changed: they came back, spent, stayed."],["Guardrails catch the harm","A guardrail is a number that must not get worse while you chase the main one."],["Beware vanity numbers","Downloads and page views go up easily and prove almost nothing."]],
 scene:"You launched “reorder in one tap”, which repeats your last basket.",q:"Which number best shows it worked?",
 opts:[["App downloads that month",0,"A vanity number. Downloads come from marketing and seasons, not from a button inside the app."],["Taps on the reorder button",0,"That's activity. Lots of taps could still end in abandoned carts."],["Repeat orders per customer within 30 days",1,"Yes. That's the outcome the button exists for: people ordering again, more easily."],["The app store rating",0,"Too slow and too broad. Ratings move for a hundred reasons."]],
 write:"Name one guardrail number for this launch and say why.",model:"Wrong-item complaints on reorders, because one tap can repeat a basket the person no longer wants.",
 rub:["A number that could get worse","Says what harm it catches","Something you can actually measure"]},
{id:"decide",m:"mind",t:"Decide with imperfect data",rel:["abtest","stats","pricing"],
 teach:[["Two-way doors","Most calls can be undone. Make those fast; save the slow care for the ones that can't."],["Agree the stop rule first","Before a test runs, write down how long it runs and what result means yes."],["Watch the week","Shopping changes by weekday. A test shorter than a full week or two can fool you."]],
 scene:"A test of a ₹15 small-order fee has run 4 days: orders are down 3%, money per order is up 6%.",q:"What do you do?",
 opts:[["Roll it out, revenue is up",0,"Four days miss the weekend, and the people who left may not come back. Too early."],["Stop it, orders fell",0,"Also too early, and fewer but bigger orders might be fine. You don't know yet."],["Run it two full weeks and check whether the fee group still orders again",1,"Yes. Two weeks cover the weekly pattern, and repeat orders show whether the fee drives people away."],["Ask the team to vote",0,"A vote replaces evidence with opinion. Agree the rule, then let the data decide."]],
 write:"Write the stop rule you'd agree before the test restarts.",model:"We run 14 days. We keep the fee if money per customer rises at least 3% and 30-day repeat orders fall by no more than 1 point; otherwise we drop it.",
 rub:["Says how long","Sets a success line","Includes a guardrail"]},
{id:"past",m:"users",t:"Ask about the past, not the future",rel:["designer","pm","funnel"],
 teach:[["People can't predict themselves","“Would you use it?” gets polite yeses that never turn into use."],["The last time is gold","Ask about one real recent moment. Memory of what happened beats guesses about what might."],["Don't lead","A question that hints at the answer gets that answer back."]],
 scene:"You're planning interviews about booking groceries ahead of time.",q:"Which question gets the most honest answer?",
 opts:[["Would you use a scheduled delivery feature?",0,"A future guess about a named feature. Most people say yes to be nice."],["Don't you hate waiting for groceries?",0,"Leading: it tells them how to feel before they answer."],["Tell me about the last time you bought groceries for later in the week",1,"Yes. A real moment shows what they actually do, including the workarounds you'd never think of."],["How much would you pay for it?",0,"People can't price something they've never used. You'll get a random number."]],
 write:"Rewrite “Would you use a price alert?” as a question about the past.",model:"Tell me about the last time you waited for something to get cheaper before you bought it. What did you do?",
 rub:["About a real past moment","Specific, not general","Names no feature"]},
{id:"meera",m:"users",t:"Interview Meera",rel:["designer","funnel","metrics"],chat:1,
 teach:[["Open, then follow","Start wide, then follow what they say, not your script."],["Dig into what happened","The details of a bad moment (when, how, what next) hold the insight."],["Don't sell, don't fix","In an interview you're there to learn. Defending the product shuts people down."]],
 scene:"Meera, 34, ordered every week for three months, then stopped. You have ten minutes with her.",
 rounds:[
  {opts:[["Why did you stop using QuickCart?",1,"“Oh, I just got busy, I guess.”","Fair, but a direct why often gets a polite, vague answer. Asking about a moment works better."],["What happened the last time you ordered from us?",2,"“Honestly? The eggs came cracked. Second time that month. And the refund took ages.”","Great. A real moment, and she told you two things you didn't know."],["Was it the delivery fees?",0,"“Um, maybe, yes, they're a bit high.”","Leading. You handed her an answer and she took it. Now you can't trust it."]]},
  {opts:[["How did you get the refund?",2,"“I had to chat with support twice and send photos. It took four days. I just gave up and went to the shop.”","Yes. You followed her thread, and the real problem came out: the fix took longer than the shop."],["We've made refunds faster now, actually",0,"“Oh, okay. Good.”","You started selling. She's polite, but she's stopped telling you things."],["So delivery was the main problem?",0,"“I suppose so.”","You put words in her mouth. Delivery wasn't what she said."]]},
  {opts:[["What do you use now instead?",2,"“The corner shop. It's slower, but if something's wrong I just swap it on the spot.”","Yes. What people switch to tells you what they value. Here it's trust when things go wrong, not speed."],["Would you come back for a discount?",0,"“Maybe, if it was big enough.”","A future guess, and it teaches you nothing about the problem."],["From 1 to 10, how happy were you with us?",1,"“A six? I don't know.”","A survey question in an interview. You traded a story for a number."]]}],
 insight:"Meera didn't leave because of speed or price. She left because when something went wrong, fixing it was harder than walking to the shop. The problem to solve is trust after a mistake.",
 write:"In one sentence, what would you tell the team you learned from Meera?",model:"Our problem isn't speed, it's recovery: when an item arrives broken, a four-day refund makes the corner shop the safer choice.",
 rub:["Based on what she said, not a guess","Names the real problem","Points away from a feature"]},
{id:"jtbd",m:"users",t:"From quotes to a job to be done",rel:["designer","prd","recsys"],
 teach:[["Look across people","One quote is a story. The same pain in three people is a pattern."],["Jobs, not features","People hire a product to get a job done: “When … I want … so I can …”."],["Keep the situation","The “when” is what makes it useful. It tells you the moment to design for."]],
 scene:"Three QuickCart users said: “I order at 7pm when I realise there's nothing for dinner.” “I just need something quick I can cook in 20 minutes.” “I hate scrolling through 40 kinds of pasta at the end of a long day.”",q:"Which job to be done fits best?",
 opts:[["When I'm hungry, I want cheap groceries, so I can save money",0,"Nobody mentioned price. This is a job you brought, not one they described."],["When I get home with nothing for dinner, I want a quick meal sorted in minutes, so I can eat without more effort",1,"Yes. It keeps their situation (evening, nothing at home), the want (quick, little choosing) and why it matters."],["When I use the app, I want better search, so I can find pasta",0,"That's a feature in disguise. Search is one fix; the job is about dinner with no effort."],["When I shop online, I want more choice, so I can browse",0,"The opposite of what they said. They want fewer choices at that moment."]],
 write:"Write a job to be done for someone who orders the same basket every Sunday.",model:"When I plan the week on Sunday, I want my usual basket sorted in one go, so I can stop thinking about groceries until next weekend.",
 rub:["Has a when, a want and a so-I-can","The when is a real situation","Names no feature"]}];
const PXI=Object.fromEntries(PX.map((x,i)=>[x.id,i]));
if(!S.pm)S.pm={};
TOURS.practice=[[".pmtabs","Three modules","The same three modules as a PM course: the role, the mindset, understanding users."],[".pxgrid","Exercises","Each one has three steps: learn it, try a real call, then write your own answer."]];
let pmMod="role";
const pState=id=>S.pm[id]||(S.pm[id]={});
const pDone=id=>!!pState(id).done;
function renderPractice(id){
 if(id&&PXI[id]!==undefined)pmMod=PX[PXI[id]].m;
 const tabs=PMODS.map(([k,n],i)=>{const xs=PX.filter(x=>x.m===k),d=xs.filter(x=>pDone(x.id)).length;return `<button type="button" role="tab" class="pmtab" data-m="${k}" aria-selected="${k===pmMod}"><small>Module ${i+1}</small><b>${esc(n)}</b><span class="mini"><i style="--p:${d/xs.length}"></i></span></button>`}).join("");
 const xs=PX.filter(x=>x.m===pmMod),mod=PMODS.find(m=>m[0]===pmMod);
 const tiles=xs.map((x,i)=>`<a class="pxtile${pDone(x.id)?" done":""}${x.id===id?" on":""}" href="#practice-${x.id}"><span class="pxn">${pDone(x.id)?ico("check"):i+1}</span><b>${esc(x.t)}</b><span>${x.chat?"Role-play interview":"Learn · try · write"}</span></a>`).join("");
 $("#pmTabs").innerHTML=tabs;$("#pmLead").textContent=mod[2];$("#pxGrid").innerHTML=tiles;
 $$("#pmTabs .pmtab").forEach(b=>b.addEventListener("click",()=>{pmMod=b.dataset.m;go("practice")}));
 moveInk($("#pmTabs"),".pmtab[aria-selected=true]");
 const x=id&&PX[PXI[id]];$("#pxBox").innerHTML=x?exerciseHTML(x):`<p class="pxempty">${ico("pm")}Pick an exercise above. Each one teaches first, then lets you make the call, then explains every answer.</p>`;
 if(x){bindExercise(x);setTimeout(()=>$("#pxBox").scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"}),60)}
}
function exerciseHTML(x){const st=pState(x.id),stage=st.stage||0,names=["Learn it","Try it","Write it"];
 return `<div class="px" data-id="${x.id}"><div class="pxhead"><div><span class="kick">${esc(PMODS.find(m=>m[0]===x.m)[1])}</span><h3>${esc(x.t)}</h3></div>
 <div class="pxsteps" role="tablist">${names.map((n,i)=>`<button type="button" role="tab" class="pxs" data-st="${i}" aria-selected="${i===stage}"><i>${i+1}</i>${n}</button>`).join("")}<span class="ink" aria-hidden="true"></span></div></div>
 <div class="pxpanes">
  <section class="pxp${stage===0?" show":""}" data-st="0"><div class="teach">${x.teach.map(([h,b],i)=>`<div class="tcard"><span class="tn">${i+1}</span><b>${esc(h)}</b><p>${esc(b)}</p></div>`).join("")}</div>
   <p class="pxrel">Related ideas: ${x.rel.filter(r=>CI[r]!==undefined).map(r=>`<a class="chip sm" href="#learn-${r}">${esc(C[CI[r]].n)}</a>`).join("")}</p>
   <button type="button" class="btn hot" data-next="1">Try it${ico("arrow")}</button></section>
  <section class="pxp${stage===1?" show":""}" data-st="1"><p class="scene">${ico("cart")}<span>${esc(x.scene)}</span></p>${x.chat?chatHTML(x):tryHTML(x)}</section>
  <section class="pxp${stage===2?" show":""}" data-st="2"><label for="pxW">${esc(x.write)}</label><textarea id="pxW" placeholder="Write it in your own words. It stays on this device.">${esc(st.w||"")}</textarea>
   <div class="acts"><button type="button" class="btn hot" id="pxCmp">Compare with a strong answer</button></div>
   <div class="cmp${st.cmp?" show":""}" id="pxCmpOut"><div class="model"><small>A strong answer</small><p>${esc(x.model)}</p></div>
    <div class="rub"><small>Does yours…</small>${x.rub.map((r,i)=>`<label class="rtick"><input type="checkbox" data-r="${i}"${st.r&&st.r[i]?" checked":""}><span class="box" aria-hidden="true">${ico("check")}</span>${esc(r)}</label>`).join("")}</div>
    <p class="rubmsg" aria-live="polite"></p></div></section>
 </div></div>`}
function tryHTML(x){const st=pState(x.id);return `<h4 class="pq">${esc(x.q)}</h4><div class="popts">${x.opts.map(([t,ok,why],i)=>`<button type="button" class="popt${st.pick!=null?(ok?" good":i===st.pick?" bad":" dim"):""}" data-i="${i}"${st.pick!=null?" disabled":""}><span class="pl">${String.fromCharCode(65+i)}</span><span class="pt">${esc(t)}</span><span class="pwhy">${esc(why)}</span></button>`).join("")}</div>
 <p class="pnote" aria-live="polite">${st.pick!=null?"Every answer is explained. Read the ones you didn't pick too.":"Pick one. Then every option explains itself."}</p><button type="button" class="btn" data-next="2"${st.pick==null?" hidden":""}>Write it${ico("arrow")}</button>`}
function chatHTML(x){const st=pState(x.id),h=st.h||[];let out=`<div class="chat">`;h.forEach((k,r)=>{const o=x.rounds[r].opts[k];out+=`<p class="me">${esc(o[0])}</p><p class="her">${esc(o[2])}</p><p class="fbk q${o[1]}">${esc(o[3])}</p>`});out+=`</div>`;
 if(h.length<x.rounds.length)out+=`<h4 class="pq">Round ${h.length+1} of ${x.rounds.length}: what do you ask next?</h4><div class="popts">${x.rounds[h.length].opts.map((o,i)=>`<button type="button" class="popt" data-c="${i}"><span class="pl">${String.fromCharCode(65+i)}</span><span class="pt">${esc(o[0])}</span></button>`).join("")}</div>`;
 else{const sc=h.reduce((a,k,r)=>a+x.rounds[r].opts[k][1],0);out+=`<div class="insight"><small>What you learned · ${sc} of ${x.rounds.length*2} points</small><p>${esc(x.insight)}</p></div><div class="acts"><button type="button" class="btn alt" id="pxAgain">Interview her again</button><button type="button" class="btn" data-next="2">Write it${ico("arrow")}</button></div>`}
 return out}
function setPx(x,s){const st=pState(x.id);st.stage=s;save();const box=$("#pxBox .px");
 box.querySelectorAll(".pxs").forEach(b=>b.setAttribute("aria-selected",+b.dataset.st===s));box.querySelectorAll(".pxp").forEach(p=>p.classList.toggle("show",+p.dataset.st===s));moveInk(box.querySelector(".pxsteps"),".pxs[aria-selected=true]")}
function bindExercise(x){const box=$("#pxBox .px"),st=pState(x.id);
 moveInk(box.querySelector(".pxsteps"),".pxs[aria-selected=true]");
 box.querySelectorAll(".pxs").forEach(b=>b.addEventListener("click",()=>setPx(x,+b.dataset.st)));
 box.addEventListener("click",e=>{const n=e.target.closest("[data-next]");if(n)setPx(x,+n.dataset.next)});
 const tryPane=box.querySelector('.pxp[data-st="1"]');
 const rebindTry=()=>{
  tryPane.querySelectorAll(".popt[data-i]").forEach(b=>b.addEventListener("click",()=>{st.pick=+b.dataset.i;save();tryPane.innerHTML=`<p class="scene">${ico("cart")}<span>${esc(x.scene)}</span></p>`+tryHTML(x);tryPane.classList.add("revealed");rebindTry()}));
  tryPane.querySelectorAll(".popt[data-c]").forEach(b=>b.addEventListener("click",()=>{(st.h=st.h||[]).push(+b.dataset.c);save();tryPane.innerHTML=`<p class="scene">${ico("cart")}<span>${esc(x.scene)}</span></p>`+chatHTML(x);rebindTry()}));
  const ag=tryPane.querySelector("#pxAgain");if(ag)ag.addEventListener("click",()=>{st.h=[];save();tryPane.innerHTML=`<p class="scene">${ico("cart")}<span>${esc(x.scene)}</span></p>`+chatHTML(x);rebindTry()})};
 rebindTry();
 const w=box.querySelector("#pxW");w.addEventListener("input",()=>{st.w=w.value;save()});
 const rubMsg=()=>{const n=(st.r||[]).filter(Boolean).length;box.querySelector(".rubmsg").textContent=n===3?"All three. That's a strong answer, and this exercise is done.":n?`${n} of 3. Edit yours and tick again when it holds up.`:"";};
 box.querySelector("#pxCmp").addEventListener("click",()=>{if(!w.value.trim()){w.focus();w.placeholder="Write your answer first, then compare.";return}st.cmp=1;save();box.querySelector("#pxCmpOut").classList.add("show")});
 box.querySelectorAll(".rub input").forEach(cb=>cb.addEventListener("change",()=>{st.r=st.r||[];st.r[+cb.dataset.r]=cb.checked;const was=st.done;st.done=st.r.filter(Boolean).length===3;save();rubMsg();
  if(st.done&&!was){const t=$(`#pxGrid a[href="#practice-${x.id}"]`);if(t){t.classList.add("done");t.querySelector(".pxn").innerHTML=ico("check")}const m=$(`#pmTabs .pmtab[data-m="${x.m}"] .mini i`),xs=PX.filter(y=>y.m===x.m);if(m)m.style.setProperty("--p",xs.filter(y=>pDone(y.id)).length/xs.length)}}));
 rubMsg();
}
