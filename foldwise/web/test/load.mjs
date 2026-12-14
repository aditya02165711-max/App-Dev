import fs from "node:fs";import vm from "node:vm";import path from "node:path";
const web=path.join(path.dirname(new URL(import.meta.url).pathname),"..");
// runs page scripts in one context; top-level const/function become reachable through the returned getter
export function loadPage(...files){const ctx=vm.createContext({});for(const f of files)vm.runInContext((f.endsWith("od-repos.json")?"const OD_REPOS=":"")+fs.readFileSync(path.join(web,f),"utf8"),ctx,{filename:f});return n=>vm.runInContext(n,ctx)}
