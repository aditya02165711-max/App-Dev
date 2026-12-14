/* ---------- weekly feed check: the feed comes from the internet, so every field is checked and capped before the app uses it ---------- */
function checkFeed(feed){
 const ICONS="phone laptop server db cloud person people doc lock unlock key gear chart line box truck cart mail bell clock check cross warn bug brain robot search globe card shield branch flag eye pencil star coin chip tag book camera mic image folder calendar link hook filter dial scale wrench bolt fire hourglass bag store code terminal stamp pin map sun heart ticket trash plug waiter kitchen palette thumb ruler coins rocket mask question".split(" ");
 const GROUPS=["parts","run","ship","data","learn","lang","useful","trust","money","people"],FILLS=["sky","butter","mint","peach","rose","stone"];
 const s=(v,max)=>typeof v==="string"&&v.trim()&&v.length<=max?v.trim():null;
 const arr=(v,min,max)=>Array.isArray(v)&&v.length>=min&&v.length<=max?v:null;
 const step=v=>Number.isInteger(v)&&v>=0&&v<=2?v:null;
 const out=[];
 if(!feed||typeof feed!=="object"||!Array.isArray(feed.items))return out;
 for(const it of feed.items.slice(0,80)){try{
  const id=s(it.id,48);if(!id||!/^wk-[a-z0-9-]+$/.test(id))continue;
  const g=GROUPS.includes(it.g)?it.g:null,n=s(it.n,48),one=s(it.one,220),an=s(it.an,260),ex=s(it.ex,300),ask=s(it.ask,200),deep=s(it.deep,700);
  const eng=arr(it.eng,2,2),st=arr(it.s,3,3),kw=arr(it.kw,1,14)||[],rel=arr(it.rel,0,4)||[],src=arr(it.src,1,4),added=s(it.added,10);
  if(!g||!n||!one||!an||!ex||!ask||!deep||!eng||!st||!src||!added||!/^\d{4}-\d\d-\d\d$/.test(added))continue;
  const E=eng.map(x=>s(x,220)),S=st.map(x=>s(x,260));if(E.includes(null)||S.includes(null))continue;
  const SRC=src.map(x=>x&&s(x.title,140)&&typeof x.url==="string"&&/^https:\/\/[^\s"'<>]+$/.test(x.url)&&x.url.length<400?{title:x.title.trim(),url:x.url}:null).filter(Boolean);if(!SRC.length)continue;
  const sc=it.scene||{},o=arr(sc.out,3,3),cards=arr(sc.cards,2,4);if(!o||!cards)continue;const O=o.map(x=>s(x,32));if(O.includes(null))continue;
  const C=cards.map(c=>c&&ICONS.includes(c.icon)&&s(c.text,30)&&step(c.step)!==null?{icon:c.icon,text:c.text.trim(),fill:FILLS.includes(c.fill)?c.fill:"stone",step:c.step}:null);if(C.includes(null))continue;
  const ok=i=>Number.isInteger(i)&&i>=0&&i<C.length;
  const L=(arr(sc.links,0,5)||[]).filter(l=>l&&ok(l.from)&&ok(l.to)&&l.from!==l.to&&step(l.step)!==null).map(l=>({from:l.from,to:l.to,label:s(l.label,24)||"",step:l.step}));
  const CH=(arr(sc.chips,0,5)||[]).filter(c=>c&&s(c.text,24)&&ok(c.card)&&step(c.step)!==null).map(c=>({text:c.text.trim(),card:c.card,step:c.step,tone:["good","bad"].includes(c.tone)?c.tone:"plain"}));
  const NO=(arr(sc.notes,0,3)||[]).filter(x=>x&&s(x.text,44)&&step(x.step)!==null).map(x=>({text:x.text.trim(),step:x.step}));
  out.push({id,g,n,one,an,ex,ask,deep,eng:E,s:S,added,src:SRC,
   kw:kw.filter(k=>s(k,40)).map(k=>k.toLowerCase()),rel:rel.filter(r=>typeof r==="string"&&/^[a-z0-9-]{1,48}$/.test(r)),
   scene:{out:O,cards:C,links:L,chips:CH,notes:NO}});
 }catch(e){}}
 return out;
}
if(typeof module!=="undefined")module.exports=checkFeed;
