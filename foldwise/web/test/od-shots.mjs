// Overdrive browser check: node test/od-shots.mjs [outdir]. Fails (exit 1) on any broken expectation or page error.
import {createRequire} from "node:module";const {chromium}=createRequire(import.meta.url)("playwright");import http from "node:http";import fs from "node:fs";import path from "node:path";
const web=path.join(path.dirname(new URL(import.meta.url).pathname),".."),out=process.argv[2]||"/tmp/od-shots";fs.mkdirSync(out,{recursive:true});
const types={".html":"text/html",".js":"text/javascript",".css":"text/css",".woff2":"font/woff2",".svg":"image/svg+xml",".json":"application/json"};
const srv=http.createServer((q,r)=>{const f=path.join(web,decodeURIComponent(q.url.split("?")[0]).replace(/^\/$/,"/index.html"));if(!f.startsWith(web)||!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader("content-type",types[path.extname(f)]||"application/octet-stream");r.end(fs.readFileSync(f))}).listen(8791);
const b=await chromium.launch({args:["--use-gl=swiftshader","--enable-unsafe-swiftshader"]});const errs=[],fails=[];
const ok=(c,m)=>{if(!c)fails.push(m);console.log((c?"ok   ":"FAIL ")+m)};
const D=ms=>new Promise(r=>setTimeout(r,ms));
async function page(w,init){const p=await b.newPage({viewport:{width:w,height:900}});p.on("pageerror",e=>errs.push(e.message));p.on("console",m=>{if(m.type()==="error"&&!/Failed to load resource|net::ERR/.test(m.text()))errs.push(m.text())});
 await p.addInitScript(s=>{localStorage.setItem("plainai.v1",JSON.stringify(s))},init||{tips:{start:1,learn:1,ask:1,play:1,fit:1,insights:1},hints:{start:1},path:"pro"});return p}
const U="http://127.0.0.1:8791/";
const p=await page(1440);await p.goto(U+"#start");await D(1200);
ok(await p.locator("#paths .path").count()===3,"Home shows three path cards");await p.screenshot({path:out+"/1-home.png"});
await p.click(".odtog [data-m='1']");await D(320);await p.screenshot({path:out+"/2-mid-fold.png"});await D(800);
ok(await p.evaluate(()=>document.body.classList.contains("od")&&location.hash==="#od"),"toggle turns on dark mode at #od");
ok(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor)==="rgb(15, 17, 21)","dark background");await p.screenshot({path:out+"/3-od-home.png"});
await p.click(".odtog [data-m='0']");await D(60);await p.click(".odtog [data-m='1']");await D(60);await p.click(".odtog [data-m='0']");await D(1100);
ok(await p.evaluate(()=>!document.body.classList.contains("od")&&!document.querySelector(".od-fold")),"rapid toggles end light with no overlay left");
await p.goto(U+"#learn");await D(500);ok(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor)==="rgb(245, 241, 234)","Learn stays light");
await p.goto(U+"#od-m-nope");await D(400);ok(await p.evaluate(()=>location.hash==="#od-missions"&&document.body.classList.contains("od")),"unknown mission falls back to the list, still dark");
ok(await p.locator("#odView .od-box").count()===14,"14 missions listed");await p.screenshot({path:out+"/4-missions.png",fullPage:true});
await p.reload();await D(600);ok(await p.evaluate(()=>document.body.classList.contains("od")),"reload keeps dark");
// a mission end to end
await p.evaluate(()=>{window.__opened=[];window.open=u=>{window.__opened.push(u)}});
await p.goto(U+"#od-m-prompt");await D(4500);await p.screenshot({path:out+"/5-mission-see.png"});
ok(await p.locator("#odStage .od-l").count()>=4,"mission scene plays");
await p.click(".od-tab[data-s='1']");await D(300);await p.click("#odGo");await D(300);
ok(await p.evaluate(()=>window.__opened[0]==="https://claude.ai/new"),"Try it opens the mission link");
ok(await p.locator("#odCoachP").isVisible(),"coach panel appears on web");await p.screenshot({path:out+"/6-mission-try-coach.png"});
for(let i=0;i<3;i++){await p.click("#odCoachP [data-a='next']");await D(80)}
await p.click("#odCoachP [data-a='done']");await D(400);
ok(await p.locator("#odCheck .od-opt").count()===3,"Done in the coach lands on the check");
await p.click("#odCheck .od-opt[data-j='1']");await D(400);
ok(await p.evaluate(()=>!!JSON.parse(localStorage.getItem("plainai.v1")).od.done["od-prompt"]),"right answer marks mission done");await p.screenshot({path:out+"/7-mission-check.png"});
// every mission renders all 3 steps without errors
for(const id of (await (async()=>{await p.goto(U+"#od-missions");await D(200);return p.$$eval("#odView a.od-box",as=>as.map(a=>a.getAttribute("href").slice(6)))})())){await p.goto(U+"#od-m-"+id);await D(80);for(const s of [1,2]){await p.click(`.od-tab[data-s='${s}']`);await D(60)}}
ok(true,"all 14 missions opened through 3 steps");
// toolkit
await p.goto(U+"#od-toolkit");await D(400);ok(await p.locator("#odTools .od-box").count()===14,"14 connectors");
await p.fill("#odQ","gmail");await D(100);ok(await p.locator("#odTools .od-box").count()===1,"search 'gmail' finds Gmail only");
await p.fill("#odQ","");await p.click("[data-t='skills']");await D(200);await p.click("[data-f='pm']");await D(100);const pmN=await p.locator("#odTools .od-box").count();ok(pmN>0&&pmN<12,"PM filter narrows skills ("+pmN+")");
await p.click("[data-f='pm']");await D(100);await p.locator("#odTools [data-open]").first().click();await D(2500);ok(await p.locator("#odCopy").isVisible(),"skill card opens with a copy button");await p.screenshot({path:out+"/8-toolkit.png"});
// key
await p.goto(U+"#od-key");await D(5000);ok(await p.locator(".od-steps li").count()===7,"key walkthrough has 7 steps");ok(!(await p.locator("#odKeyIn").count()),"no key box in a plain browser");await p.screenshot({path:out+"/9-key.png"});
// lab, replay mode
await p.goto(U+"#od-lab");await D(300);await p.fill("#odP","write a blog post");await p.click("#odAudit");await D(200);
ok(await p.locator(".od-gap").count()>=4,"lab lists gaps for a vague prompt");
await p.fill("[data-g='role']","a senior editor");await D(100);ok(await p.locator(".od-up mark").count()===1,"answer shows up highlighted in the upgrade");
await p.fill("#odP","");await p.click("#odAudit");await D(100);ok(await p.locator(".od-gap").count()===6,"empty prompt: all six gaps");
await p.click("[data-ex='email']");await D(200);await p.click("#odRunB");await D(3500);ok((await p.textContent("#odB")).includes("Mr. Rao"),"recorded example plays");await p.screenshot({path:out+"/10-lab.png",fullPage:true});
// lab through a stubbed claude.ai login
const p2=await page(1440);await p2.addInitScript(()=>{window.claude={complete:async p=>p.includes("senior")?"B":"A"}});await p2.goto(U+"#od-lab");await D(300);
await p2.fill("#odP","write a blog post");await p2.click("#odAudit");await p2.fill("[data-g='role']","a senior editor");await p2.click("#odRunB");await D(600);
ok((await p2.textContent("#odA"))==="A"&&(await p2.textContent("#odB"))==="B","runs through window.claude");
// lab through a stubbed Mac bridge: cost and spend guard
const p3=await page(1440);await p3.addInitScript(()=>{const ch=[],dn=[];window.FOLD={feed:null,onFeed(){},onCommand(){},open(){},focus(){},coach:{show(){},hide(){}},
 key:{status:async()=>({hasKey:true,last4:"abcd"}),save:async()=>({ok:true,last4:"abcd"}),remove:async()=>{}},
 lab:{onChunk:f=>ch.push(f),onDone:f=>dn.push(f),run:(id,o)=>setTimeout(()=>{ch.forEach(f=>f(id,"hello"));dn.forEach(f=>f(id,{usage:{input_tokens:200000,output_tokens:800000}}))},50)}}});
await p3.goto(U+"#od-lab");await D(400);await p3.fill("#odP","write a blog post");await p3.click("#odAudit");await p3.fill("[data-g='role']","x");await p3.click("#odRunB");await D(400);
ok((await p3.textContent("#odCost")).includes("$0.8400"),"cost line (two runs) uses the Haiku price ("+(await p3.textContent("#odCost"))+")");
await p3.click("#odRunB");await D(200);ok(await p3.locator("#odSpendOk").isVisible(),"spend guard asks after $0.25");
await p3.goto(U+"#od-key");await D(300);ok((await p3.textContent("#odKeyBox")).includes("abcd"),"key box shows last 4 only");
// phone
const ph=await page(390);await ph.goto(U+"#od");await D(900);await ph.screenshot({path:out+"/11-phone-home.png",fullPage:true});
await ph.goto(U+"#od-m-code");await D(4500);await ph.screenshot({path:out+"/12-phone-mission.png",fullPage:true});
ok(await ph.evaluate(()=>document.documentElement.scrollWidth<=390),"no sideways scroll on a phone");
// reduced motion: toggle swaps without the fold
const rm=await b.newPage({viewport:{width:1200,height:800},reducedMotion:"reduce"});rm.on("pageerror",e=>errs.push(e.message));await rm.goto(U+"#start");await D(600);await rm.click(".odtog [data-m='1']");await D(300);
ok(await rm.evaluate(()=>location.hash==="#od"&&!document.querySelector(".od-fold")),"reduced motion: quick crossfade");
// repos: 40+ with demos, the weekly refresh merged safely, and a first-run tour per section
{const feed={version:1,generated:"2099-01-01T00:00:00Z",items:[],repos:{checked:"2099-01-01",stats:{"winfunc/opcode":{archived:true},"anthropics/claude-cookbooks":{stars:31200,pushed:"2026-12-12",archived:false}},
 extra:[{repo:"new-org/thing",name:"Thing",desc:"<img src=x onerror=window.__xss=1> does useful stuff",stars:1500,pushed:"2026-12-13"},{repo:"bad repo/../x",name:"Bad",desc:"nope"}]}};
 const p4=await page(1440,{tips:{start:1},hints:{start:1},path:"pro",od:{on:true,done:{}}});await p4.addInitScript(f=>{localStorage.setItem("foldwise.feed",JSON.stringify(f))},feed);
 await p4.goto(U+"#od-toolkit");await D(1300);ok(await p4.locator("#coach").isVisible(),"first visit to the toolkit starts its tour");await p4.screenshot({path:out+"/12-toolkit-tour.png"});
 await p4.keyboard.press("Escape");await D(100);await p4.click("[data-t='repos']");await D(500);
 const n=await p4.locator("#odTools .od-box").count();ok(n>=40,"40+ repo cards ("+n+")");
 ok(!(await p4.evaluate(()=>[...document.querySelectorAll("#odTools h3")].some(h=>h.textContent==="opcode"))),"archived repo from the feed is hidden");
 ok(await p4.evaluate(()=>[...document.querySelectorAll("#odTools h3")].some(h=>h.textContent==="Thing")&&!document.querySelector("#odTools img")&&!window.__xss),"new find added as text only");
 ok(!(await p4.evaluate(()=>[...document.querySelectorAll("#odTools h3")].some(h=>h.textContent==="Bad"))),"malformed repo name rejected");
 ok((await p4.locator("[data-id='r-claude-cookbooks'] .od-meta").textContent()).includes("★ 31k"),"stars from the feed on the card");
 await p4.click("[data-id='r-claude-cookbooks'] [data-open]");await D(6500);
 ok((await p4.locator("#odToolStage .od-cite").textContent()).startsWith("README:"),"repo demo quotes its README");ok(await p4.locator("#odToolStage .od-table").count()===1,"repo demo shows its result");
 await p4.screenshot({path:out+"/13-repo-demo.png"});
 for(const [h,k] of [["#od","od"],["#od-missions","od-missions"],["#od-m-prompt","od-m"],["#od-lab","od-lab"],["#od-key","od-key"]]){await p4.goto(U+h);await D(1200);ok(await p4.locator("#coach").isVisible(),"first-run tour on "+h);await p4.keyboard.press("Escape");await D(80)}
 await p4.goto(U+"#od-lab");await D(1300);ok(!(await p4.locator("#coach").isVisible()),"a tour shows once");}
ok(errs.length===0,"no page errors"+(errs.length?": "+[...new Set(errs)].join(" | "):""));
await b.close();srv.close();console.log(fails.length?fails.length+" failed":"all passed");process.exit(fails.length?1:0);
