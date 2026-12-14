import fs from "node:fs";import vm from "node:vm";import path from "node:path";
const web=path.join(path.dirname(new URL(import.meta.url).pathname),"..");
// runs page scripts in one context; top-level const/function become reachable through the returned getter
export function loadPage(...files){const ctx=vm.createContext({});vm.runInContext("var OD_REPOS0="+JSON.stringify(JSON.parse(fs.readFileSync(path.join(web,'../feed/concepts.json'),'utf8')).repos||[]),ctx);for(const f of files)vm.runInContext(fs.readFileSync(path.join(web,f),"utf8"),ctx,{filename:f});return n=>vm.runInContext(n,ctx)}
