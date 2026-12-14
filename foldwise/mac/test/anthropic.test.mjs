import test from "node:test";import assert from "node:assert/strict";import {createRequire} from "node:module";
const req=createRequire(import.meta.url);const A=req("@anthropic-ai/sdk");const {keyOk,friendlyError,verify,run}=req("../anthropic.js");
const K="sk-ant-api03-"+"x".repeat(40),H=new Headers();
test("key format",()=>{assert.ok(keyOk(K));assert.ok(!keyOk(" "+K));assert.ok(!keyOk("sk-proj-1"));assert.ok(!keyOk(null))});
test("errors in plain words",()=>{
 assert.match(friendlyError(new A.AuthenticationError(401,{},"bad",H)),/turned down/);
 assert.match(friendlyError(new A.RateLimitError(429,{},"slow",H)),/Too many/);
 assert.match(friendlyError(new A.BadRequestError(400,{type:"error",error:{type:"invalid_request_error",message:"Your credit balance is too low to access the Anthropic API."}},undefined,H)),/no credits/);
 assert.match(friendlyError(new A.InternalServerError(500,{},"x",H)),/didn't answer/)});
test("verify sends one 1-token request with the key only in the client",async()=>{let seen;const make=k=>({messages:{create:async b=>{seen={k,b};return {}}}});
 assert.equal((await verify(K,make)).ok,true);assert.equal(seen.k,K);assert.equal(seen.b.max_tokens,1);assert.ok(!JSON.stringify(seen.b).includes("sk-ant"));
 assert.equal((await verify("nope",make)).ok,false)});
test("run streams text, caps tokens, only allows the cheap model",async()=>{let body;const make=()=>({messages:{stream:b=>{body=b;const h={};return {on:(e,f)=>{h[e]=f},finalMessage:async()=>{h.text("Hel");h.text("lo");return {stop_reason:"end_turn",usage:{input_tokens:5,output_tokens:2}}}}}}});
 let out="";const r=await run(K,{model:"claude-haiku-5-5",prompt:"hi",max_tokens:99999},t=>out+=t,make);
 assert.equal(out,"Hello");assert.equal(r.usage.output_tokens,2);assert.equal(body.max_tokens,800);
 assert.match((await run(K,{model:"claude-opus-5-5",prompt:"hi"},()=>{},make)).error,/isn't allowed/);
 assert.match((await run("x",{model:"claude-haiku-5-5",prompt:"hi"},()=>{},make)).error,/No key/)});
test("run turns API errors into words",async()=>{const make=()=>({messages:{stream:()=>{throw new A.AuthenticationError(401,{},"bad",H)}}});
 assert.match((await run(K,{model:"claude-haiku-5-5",prompt:"hi"},()=>{},make)).error,/turned down/)});
