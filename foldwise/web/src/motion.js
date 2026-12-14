/* ---------- motion: sliding ink for toggle groups, staggered tiles ---------- */
function moveInk(group,sel){if(!group)return;let ink=group.querySelector(":scope>.ink");if(!ink){ink=document.createElement("span");ink.className="ink";ink.setAttribute("aria-hidden","true");group.prepend(ink)}
 const on=group.querySelector(sel);if(!on){ink.style.width="0";return}
 requestAnimationFrame(()=>{ink.style.width=on.offsetWidth+"px";ink.style.height=on.offsetHeight+"px";ink.style.transform=`translate(${on.offsetLeft}px,${on.offsetTop}px)`})}
const NAV=$("#mainNav");NAV.insertAdjacentHTML("afterbegin",'<span class="navink" aria-hidden="true"></span>');NAV.classList.add("inked");
function moveNav(){const a=NAV.querySelector("a[aria-current=page]"),ink=NAV.querySelector(".navink");if(!a){ink.style.width="0";return}ink.style.width=a.offsetWidth+"px";ink.style.transform=`translateX(${a.offsetLeft}px)`}
const STAG=".how,.dgrid,#paths,.stats,.src,.qs,.terms,.levels,.tray,.machine,#lRel,.pxgrid,#lBlocks,.split";
function stagger(){$$(STAG).forEach(g=>{if(!g.offsetParent)return;[...g.children].forEach((c,i)=>c.style.setProperty("--i",Math.min(i,10)));g.classList.toggle("stagger",false);void g.offsetWidth;g.classList.add("stagger")})}
addEventListener("hashchange",()=>requestAnimationFrame(()=>{moveNav();stagger()}));
addEventListener("resize",()=>{moveNav();$$(".pmtabs,.pxsteps").forEach(g=>moveInk(g,"[aria-selected=true]"))});
if(document.fonts)document.fonts.ready.then(moveNav);
requestAnimationFrame(()=>{moveNav();stagger()});
