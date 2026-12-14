/* ---------- Overdrive: pure logic (no DOM), also loaded by test/od-core.test.mjs ---------- */
// price per million tokens, from the Claude models table, 2026-12-14
const OD_PRICE={model:"claude-haiku-5-5",in:0.10,out:0.50};
function odKeyCheck(raw){const key=String(raw||"").trim();
 if(!/^sk-ant-/.test(key))return {ok:false,error:"That doesn't look like an API key. It should start with sk-ant-."};
 if(!/^sk-ant-[A-Za-z0-9_\-]{20,200}$/.test(key))return {ok:false,error:"That key looks cut off or has extra characters. Copy it again."};
 return {ok:true,key}}
const odCost=(u,p)=>((u.input_tokens||0)*p.in+(u.output_tokens||0)*p.out)/1e6;
const OD_GAPS=[
 ["role",/\b(you are|act as|as an? [a-z]+(er|or|ist|ant|ent|cfo|ceo|pm)\b|pretend)/i,"Who should Claude be?","an experienced editor","A role sets the vocabulary and the bar. 'A senior editor' writes differently from 'someone'."],
 ["context",/(.{140,})|\b(below|attached|here is|here's|context:|background)\b/i,"What does Claude need to know that it can't guess?","we sell refurbished laptops to students","Claude knows the world, not your situation. Two lines of context beat ten rewrites."],
 ["audience",/\b(audience|readers?|for (my|our|the) (boss|team|board|class|manager|clients?|customers?|students?|users?|investors?|engineers?)|for (beginners|kids|engineers|managers|founders|students|executives|customers)|(who|that) (is|are) new to)\b/i,"Who is it for?","first-year students who've never coded","The same idea is written very differently for a CFO and for a 12-year-old."],
 ["example",/\b(example|e\.g\.|for instance|like this|such as)\b/i,"Can you show one example of what good looks like?","Hook line, then 3 short tips, then one question","One example teaches tone and shape faster than any adjective."],
 ["format",/\b(bullets?|table|list|\d+\s*(words|lines|points|tips|steps|bullets|paragraphs)|json|steps|headings?|one page)\b/i,"What shape should the answer take?","5 bullets, under 120 words","Without a shape, Claude picks one, and it's usually long."],
 ["done",/\b(done when|success|must (include|have)|so that|make sure|avoid|don't|do not)\b/i,"How will you know it's good?","each tip has a number in it, no jargon","A finish line stops vague, padded answers and makes the output easy to check."]];
function odAudit(prompt){const p=String(prompt||"");return OD_GAPS.filter(([,re])=>!re.test(p)).map(([gap,,ask,eg,why])=>({gap,ask,eg,why}))}
function odUpgrade(prompt,answers){const a=answers||{},p=String(prompt||"").trim()||"Help me with my task.",parts=[];
 const add=(gap,text)=>{if(a[gap]&&String(a[gap]).trim())parts.push({gap,text:text(String(a[gap]).trim())})};
 add("role",v=>`You are ${v}.`);add("context",v=>`Context: ${v}.`);
 const ask={gap:"ask",text:p.replace(/[.\s]*$/,".")};
 add("audience",v=>`It's for ${v}.`);add("example",v=>`Here's an example of the style I want: ${v}`);add("format",v=>`Format: ${v}.`);add("done",v=>`It's done when ${v}.`);
 const order=["role","context","ask","audience","example","format","done"],all=[...parts,ask].sort((x,y)=>order.indexOf(x.gap)-order.indexOf(y.gap));
 return {text:all.map(x=>x.text).join(" "),parts:parts}}
function odCheckData(d){const out=[],need=(o,ks,w)=>ks.forEach(k=>{if(o[k]===undefined||o[k]===""||o[k]===null)out.push(`${w} ${o.id||"?"}: missing ${k}`)});
 const https=(u,w)=>{if(!/^https:\/\/[^\s"<>]+$/.test(String(u)))out.push(`${w}: not an https link: ${u}`)};
 const ids=new Set();const uniq=(id,w)=>{if(ids.has(id))out.push(`${w}: duplicate id ${id}`);ids.add(id)};
 (d.missions||[]).forEach(m=>{need(m,["id","level","title","goal","steps","link","see"],"mission");uniq(m.id,"mission");
  if(!(m.level>=1&&m.level<=5))out.push(`mission ${m.id}: level must be 1-5`);
  if(!Array.isArray(m.steps)||m.steps.length!==3)out.push(`mission ${m.id}: needs 3 steps`);else m.steps.forEach((s,i)=>need(s,["h","p"],`mission ${m.id} step ${i+1}`));
  if(m.link)https(m.link,`mission ${m.id}`);if(m.check)need(m.check,["q","opts"],`mission ${m.id} check`)});
 (d.toolkit||[]).forEach(t=>{need(t,["id","tab","name","publisher","unlocks","for","where","install","safety"],"toolkit");uniq(t.id,"toolkit");
  if(!["connectors","repos","skills"].includes(t.tab))out.push(`toolkit ${t.id}: bad tab ${t.tab}`);
  if(t.install){if(!["link","cmd"].includes(t.install.kind))out.push(`toolkit ${t.id}: bad install kind`);if(t.install.kind==="link")https(t.install.value,`toolkit ${t.id}`)}
  if(t.url)https(t.url,`toolkit ${t.id}`)});
 (d.lab||[]).forEach(l=>{need(l,["id","prompt","answers","outA","outB"],"lab");uniq(l.id,"lab")});
 return out}
/* the repo shelf comes from the weekly feed (the internet), so every entry is checked and capped before use; bad ones are dropped */
const OD_OPS=["win","you","say","cmd","out","ok","warn","cite","chips","card","click","field","table","bars"],OD_GROUPS={learn:"Learn the ropes",official:"Official tools",build:"Build your own MCP",servers:"MCP servers",power:"Power tools for Claude Code"};
const odFor4=f=>{f=(Array.isArray(f)?f:[]).filter(x=>["all","pm","student","builder","creator"].includes(x)).slice(0,4);return f.length?f:["builder"]};
function odCheckRepos(list){const out=[],seen=new Set(),s=(v,n)=>typeof v==="string"&&v.trim()?v.slice(0,n):null,https=u=>typeof u==="string"&&/^https:\/\/[^\s"'<>()]+$/.test(u)&&u.length<500;
 if(!Array.isArray(list))return out;
 for(const r of list.slice(0,120)){try{
  const repo=s(r.repo,100);if(!repo||!/^[\w.-]+\/[\w.-]+$/.test(repo)||seen.has(repo.toLowerCase()))continue;
  const name=s(r.name,60),pub=s(r.publisher,40),unlocks=s(r.unlocks,160);if(!name||!pub||!unlocks)continue;
  const kind=r.install&&r.install.kind,value=r.install&&s(r.install.value,220);if(!value||!(kind==="cmd"||kind==="link"&&https(value)))continue;
  const demo=(Array.isArray(r.demo)?r.demo:[]).slice(0,10).map(op=>{if(!Array.isArray(op)||!OD_OPS.includes(op[0]))return null;const [k,a,b]=op;
   if(k==="chips")return Array.isArray(a)?[k,a.slice(0,6).map(x=>String(x).slice(0,40))]:null;
   if(k==="table")return Array.isArray(a)?[k,a.slice(0,6).map(row=>Array.isArray(row)?row.slice(0,4).map(x=>String(x).slice(0,40)):[])]:null;
   if(k==="bars")return Array.isArray(a)?[k,a.slice(0,6).map(([l,p])=>[String(l).slice(0,30),Math.max(0,Math.min(100,+p||0))])]:null;
   const A=s(a,400);if(!A)return null;return b===undefined?[k,A]:[k,A,String(b).slice(0,200)]}).filter(Boolean);
  if(demo.length<3)continue;
  seen.add(repo.toLowerCase());
  out.push({repo,name,publisher:pub,group:OD_GROUPS[r.group]?r.group:"power",unlocks,for:odFor4(r.for),
   install:{kind,value},demo,stars:Number.isFinite(+r.stars)&&+r.stars>0?Math.round(+r.stars):0,pushed:/^\d{4}-\d\d-\d\d/.test(r.pushed||"")?r.pushed.slice(0,10):"",img:https(r.img)?r.img:"",imgAlt:s(r.imgAlt,120)||""})
 }catch(e){}}
 return out}
