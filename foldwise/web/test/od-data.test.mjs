import test from "node:test";import assert from "node:assert/strict";import {loadPage} from "./load.mjs";
const g=loadPage("src/od-core.js","src/overdrive-data.js");
test("content is valid",()=>{assert.equal(g("odCheckData({missions:OD_MISSIONS,toolkit:OD_TOOLKIT,lab:OD_LAB}).join('\\n')"),"")});
test("14 missions over 5 levels, 12-15 connectors and skills, 40+ repos, 6 lab examples",()=>{
 assert.equal(g("OD_MISSIONS.length"),14);assert.equal(g("new Set(OD_MISSIONS.map(m=>m.level)).size"),5);
 for(const t of ["connectors","skills"]){const n=g(`OD_TOOLKIT.filter(x=>x.tab==="${t}").length`);assert.ok(n>=12&&n<=15,t+" "+n)}
 assert.ok(g(`OD_TOOLKIT.filter(x=>x.tab==="repos").length`)>=40)
 assert.equal(g("OD_LAB.length"),6);assert.equal(g("OD_KEY_STEPS.length"),7)});
test("every lab example's answers fill real gaps",()=>{assert.equal(g("OD_LAB.filter(l=>Object.keys(l.answers).some(k=>!odAudit(l.prompt).some(x=>x.gap===k))).map(l=>l.id).join()"),"")});
test("feed repos: every built-in entry passes the check, bad ones are dropped",()=>{
 assert.equal(g("odCheckRepos(OD_REPOS0).length"),g("OD_REPOS0.length"));
 assert.equal(g(`odCheckRepos([{repo:"a/b",name:"x",publisher:"y",unlocks:"z",install:{kind:"link",value:"javascript:alert(1)"},demo:[["out","1"],["out","2"],["ok","3"]]}]).length`),0);
 assert.equal(g(`odCheckRepos([{repo:"a/b",name:"x",publisher:"y",unlocks:"z",install:{kind:"cmd",value:"npx x"},img:"http://e/x.png",demo:[["out","1"],["evil","2"],["ok","3"],["say","4"]]}])[0].img`),"");
 assert.equal(g("odCheckRepos('nope').length"),0)});
