// Runs the real Mac app (Electron) headless: node test/electron-smoke.mjs  (needs a display; use xvfb-run on Linux)
import {createRequire} from "node:module";import path from "node:path";
const req=createRequire(import.meta.url);const {_electron}=req("playwright");
const here=path.join(path.dirname(new URL(import.meta.url).pathname),"..");const fails=[];const ok=(c,m)=>{if(!c)fails.push(m);console.log((c?"ok   ":"FAIL ")+m)};
const app=await _electron.launch({args:[here,"--no-sandbox"],cwd:here,executablePath:req("electron")});
const win=await app.firstWindow();const errs=[];win.on("pageerror",e=>errs.push(e.message));
await win.waitForLoadState("domcontentloaded");await new Promise(r=>setTimeout(r,2500));
ok(await win.evaluate(()=>!!(window.FOLD&&FOLD.key&&FOLD.lab&&FOLD.coach)),"bridge exposes key, lab and coach");
ok(await win.evaluate(()=>FOLD.key.status().then(s=>s.hasKey===false)),"no key at first");
const bad=await win.evaluate(()=>FOLD.key.save("sk-proj-nope"));ok(!bad.ok&&/sk-ant-/.test(bad.error),"bad key refused at the boundary: "+bad.error);
const real=await win.evaluate(()=>FOLD.key.save("sk-ant-api03-"+"x".repeat(40)));ok(!real.ok&&typeof real.error==="string","well-formed fake key is not saved: "+real.error);
const done=await win.evaluate(()=>new Promise(r=>{FOLD.lab.onDone((id,res)=>r(res));FOLD.lab.run("t1",{model:"claude-haiku-5-5",prompt:"hi"})}));ok(/No key/.test(done.error),"live run without a key explains itself: "+done.error);
await win.evaluate(()=>{location.hash="#od-m-prompt"});await new Promise(r=>setTimeout(r,600));
await win.click(".od-tab[data-s='1']");await win.evaluate(()=>{FOLD.open=()=>{}});
await win.evaluate(()=>FOLD.coach.show({title:"Why your answers are average",text:"Open a new chat",i:0,n:4}));await new Promise(r=>setTimeout(r,1200));
const ws=app.windows();ok(ws.length===2,"coach window opens ("+ws.length+" windows)");
const cw=ws.find(w=>w!==win);if(cw){ok((await cw.textContent("#t"))==="Open a new chat","coach shows the step");await cw.screenshot({path:process.argv[2]||"/tmp/coach.png"})}
ok(await app.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows().some(w=>w.isAlwaysOnTop())),"coach floats on top");
ok(errs.length===0,"no page errors "+errs.join(" | "));
await app.close();console.log(fails.length?fails.length+" failed":"all passed");process.exit(fails.length?1:0);
