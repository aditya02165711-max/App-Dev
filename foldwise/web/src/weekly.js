/* ---------- this week's new ideas: read the saved feed (the Mac app passes it in; a browser keeps it in localStorage) ---------- */
const FEED_URL="https://raw.githubusercontent.com/aditya02165711-max/app-dev/main/foldwise/feed/concepts.json";
const FEEDKEY="foldwise.feed";
function savedFeed(){if(window.FOLD&&window.FOLD.feed)return window.FOLD.feed;try{return JSON.parse(localStorage.getItem(FEEDKEY)||"null")}catch(e){return null}}
const WEEK=checkFeed(savedFeed()).filter(w=>!C.some(c=>c.id===w.id));
WEEK.forEach(w=>{w.isNew=true;w.steps=w.s;w.v=["flow",{labels:w.scene.cards.map(c=>c.text),out:w.scene.out}];w.rel=w.rel.filter(r=>C.some(c=>c.id===r))});
C.push(...WEEK);
