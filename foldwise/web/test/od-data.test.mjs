import test from "node:test";import assert from "node:assert/strict";import {loadPage} from "./load.mjs";
const g=loadPage("src/od-core.js","src/od-repos.json","src/overdrive-data.js");
test("content is valid",()=>{assert.equal(g("odCheckData({missions:OD_MISSIONS,toolkit:OD_TOOLKIT,lab:OD_LAB}).join('\\n')"),"")});
test("14 missions over 5 levels, 12-15 per toolkit tab, 6 lab examples",()=>{
 assert.equal(g("OD_MISSIONS.length"),14);assert.equal(g("new Set(OD_MISSIONS.map(m=>m.level)).size"),5);
 for(const t of ["connectors","skills"]){const n=g(`OD_TOOLKIT.filter(x=>x.tab==="${t}").length`);assert.ok(n>=12&&n<=15,t+" "+n)}
 assert.ok(g(`OD_TOOLKIT.filter(x=>x.tab==="repos").length`)>=40,"at least 40 repos");
 assert.equal(g(`OD_TOOLKIT.filter(x=>x.tab==="repos"&&!(x.demo&&x.demo.ask&&x.demo.show.length&&x.demo.q)).map(x=>x.id).join()`),"","every repo has a demo");
 assert.equal(g(`new Set(OD_TOOLKIT.map(x=>x.id)).size`),g(`OD_TOOLKIT.length`),"ids unique")
 assert.equal(g("OD_LAB.length"),6);assert.equal(g("OD_KEY_STEPS.length"),7)});
test("every lab example's answers fill real gaps",()=>{assert.equal(g("OD_LAB.filter(l=>Object.keys(l.answers).some(k=>!odAudit(l.prompt).some(x=>x.gap===k))).map(l=>l.id).join()"),"")});
