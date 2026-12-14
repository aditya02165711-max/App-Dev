import puppeteer from 'puppeteer';import http from 'http';import fs from 'fs';
const srv=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync('/home/user/plainai/index.html'))}).listen(8768);
const b=await puppeteer.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage();await p.setRequestInterception(true);p.on('request',q=>{const u=q.url();if(u.includes('three.min.js'))return q.respond({contentType:'text/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')});if(u.startsWith('http://127.0.0.1'))return q.continue();return q.abort()});
const errs=[];p.on('pageerror',e=>errs.push('ERR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CON '+m.text())});
const W=+process.argv[2]||1440,MODE=process.argv[3]||'all';await p.setViewport({width:W,height:W>500?900:844});
const tours=process.argv[4]==='tour';
if(!tours)await p.evaluateOnNewDocument(()=>{localStorage.setItem('plainai.v1',JSON.stringify({tips:{start:1,learn:1,ask:1,play:1,fit:1,insights:1},path:'pro'}))});
const D=ms=>new Promise(r=>setTimeout(r,ms));
const sh=async(n,ms=1500)=>{await D(ms);await p.screenshot({path:`/home/user/chk/v3-${W}-${n}.png`})};
await p.goto('http://127.0.0.1:8768/#start',{waitUntil:'networkidle0'});await sh('start',2000);
if(tours){await D(800);await sh('tour-start',600);console.log(errs.join('\n')||'no errors');await b.close();srv.close();process.exit()}
await p.goto('http://127.0.0.1:8768/#learn');await D(400);const ids=await p.$$eval('#rail .all [data-l]',bs=>bs.map(b=>b.dataset.l));
if(MODE==='all')for(const id of ids){await p.goto('http://127.0.0.1:8768/#learn-'+id);await D(60);for(const s of [1,2])await p.$eval(`#stepCtl [data-s="${s}"]`,e=>e.click());await D(60)}
const shots=(process.argv[5]||'ml,embeddings,api,transformers,tokens,abtest,cicd,frontend,overfit,bias').split(',');
for(const id of shots){await p.goto('http://127.0.0.1:8768/#learn-'+id);await D(300);await p.$eval('#stepCtl [data-s="2"]',e=>e.click());await sh('learn-'+id+'-s2',1800)}
await p.goto('http://127.0.0.1:8768/#learn-embeddings');await D(300);await p.$eval('#stepCtl [data-s="1"]',e=>e.click());await sh('learn-embeddings-s1',1800);
await p.goto('http://127.0.0.1:8768/#ask');await sh('ask',500);
await p.goto('http://127.0.0.1:8768/#play');await sh('play',500);
await p.goto('http://127.0.0.1:8768/#fit');await sh('fit',500);
await p.goto('http://127.0.0.1:8768/#insights');await sh('ins',500);
console.log(ids.length,errs.join('\n')||'no errors');await b.close();srv.close();
