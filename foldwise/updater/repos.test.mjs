import test from "node:test";import assert from "node:assert/strict";import {extras,pick} from "./repos.mjs";
const d=(full_name,o={})=>({full_name,name:full_name.split("/")[1],description:"does things",stargazers_count:900,pushed_at:"2026-12-10T00:00:00Z",archived:false,fork:false,...o});
test("new finds skip known, archived, forked and blank repos, and stop at the cap",()=>{
 const got=extras([d("a/known"),d("b/old",{archived:true}),d("c/fork",{fork:true}),d("d/blank",{description:null}),d("e/good"),d("e/good"),d("f/two"),d("g/three")],new Set(["a/known"]),2);
 assert.deepEqual(got.map(x=>x.repo),["e/good","f/two"]);assert.equal(got[0].pushed,"2026-12-10");assert.equal(got[0].stars,900)});
test("descriptions are trimmed to one line",()=>{assert.equal(extras([d("x/y",{description:"a\n  b".padEnd(400,"z")})],new Set())[0].desc.length,200)});
test("pick keeps only what the page shows",()=>{assert.deepEqual(Object.keys(pick(d("x/y"))),["stars","pushed","archived"])});
