// Weekly concept updater for Clicked.
// Runs every Monday (GitHub Actions): reads this week's tech news from a few public sites,
// asks a free GitHub Models model to pick up to 3 ideas a non-coder will now hear about, and writes each one
// in the same shape as the app's built-in lessons (3 steps, QuickCart example, paper picture plan).
// No paid key: in GitHub Actions the built-in GITHUB_TOKEN (with `models: read`) pays for nothing.
// Usage: GITHUB_TOKEN=<token with models:read> node update.mjs   (add --dry to print instead of writing)
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import * as z from "zod/v4";

const require = createRequire(import.meta.url);
const here = path.dirname(new URL(import.meta.url).pathname);
const checkFeed = require(path.join(here, "../web/src/feed-check.js"));
const FEED = path.join(here, "../feed/concepts.json");
const DRY = process.argv.includes("--dry");

const ICONS = "phone laptop server db cloud person people doc lock unlock key gear chart line box truck cart mail bell clock check cross warn bug brain robot search globe card shield branch flag eye pencil star coin chip tag book camera mic image folder calendar link hook filter dial scale wrench bolt fire hourglass bag store code terminal stamp pin map sun heart ticket trash plug waiter kitchen palette thumb ruler coins rocket mask question".split(" ");
const GROUPS = { parts: "What software is made of", run: "Where it runs and stays up", ship: "How teams build and ship", data: "Data and numbers", learn: "How machines learn", lang: "How language AI works", useful: "Making AI useful", trust: "Security, privacy and trust", money: "Money and big decisions", people: "Who does what on a tech team" };

/* ---- 1. read this week's headlines ---- */
async function get(url, as = "json") {
  const r = await fetch(url, { headers: { "user-agent": "foldwise-weekly-updater" } });
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return as === "json" ? r.json() : r.text();
}
async function headlines() {
  const weekAgo = Math.floor(Date.now() / 1000) - 7 * 86400;
  const jobs = [
    get(`https://hn.algolia.com/api/v1/search?tags=story&numericFilters=created_at_i>${weekAgo},points>150&hitsPerPage=60`)
      .then(j => j.hits.map(h => ({ site: "Hacker News", title: h.title, url: h.url || `https://news.ycombinator.com/item?id=${h.objectID}` }))),
    get("https://lobste.rs/hottest.json")
      .then(j => j.slice(0, 30).map(s => ({ site: "Lobsters", title: s.title, url: s.url || s.short_id_url }))),
    get("https://rss.arxiv.org/rss/cs.AI", "text")
      .then(x => [...x.matchAll(/<item>[\s\S]*?<title>([\s\S]*?)<\/title>[\s\S]*?<link>([\s\S]*?)<\/link>/g)].slice(0, 25)
        .map(m => ({ site: "arXiv cs.AI", title: m[1].replace(/\s+/g, " ").trim(), url: m[2].trim() }))),
  ];
  const got = await Promise.allSettled(jobs);
  got.filter(g => g.status === "rejected").forEach(g => console.warn("source skipped:", g.reason.message));
  const all = got.flatMap(g => (g.status === "fulfilled" ? g.value : [])).filter(h => h.title && /^https:\/\//.test(h.url || ""));
  if (all.length < 10) throw new Error(`only ${all.length} headlines found, not enough to pick from`);
  return all;
}

/* ---- 2. what the app already teaches ---- */
function existingIdeas(feed) {
  const src = ["../web/legacy/index.v2b.html", "../web/src/extra.js"].map(f => fs.readFileSync(path.join(here, f), "utf8")).join("\n");
  const base = [...src.matchAll(/\{id:"([a-z0-9]+)",g:"[a-z]+",n:"([^"]+)"/g)].map(m => ({ id: m[1], n: m[2] }));
  return [...base, ...feed.items.map(i => ({ id: i.id, n: i.n }))];
}

/* ---- 3. ask the model to interpret new concepts in the app's own format ---- */
const step = z.number().int().describe("0, 1 or 2: the step at which this appears");
const Idea = z.object({
  slug: z.string().describe("short lowercase slug with hyphens, like model-collapse"),
  g: z.enum(Object.keys(GROUPS)),
  n: z.string().describe("name of the idea, at most 40 characters"),
  one: z.string().describe("one plain sentence saying what it is, at most 200 characters"),
  an: z.string().describe("an everyday analogy, at most 240 characters"),
  s: z.array(z.string()).describe("exactly 3 steps that build the idea up, each at most 240 characters"),
  ex: z.string().describe("how it shows up at QuickCart, a made-up 10-minute grocery delivery app; at most 280 characters"),
  eng: z.array(z.string()).describe("exactly 2 items: a phrase an engineer might say, then what it means in plain words"),
  ask: z.string().describe("one good question a non-technical person can ask their team"),
  deep: z.string().describe("3 to 5 sentences going deeper, at most 650 characters"),
  kw: z.array(z.string()).describe("5 to 10 lowercase search words people might type"),
  rel: z.array(z.string()).describe("up to 3 ids of existing ideas this connects to, from the given list"),
  src: z.array(z.object({ title: z.string(), url: z.string() })).describe("1 or 2 headlines from the list that made this idea newsworthy, title and url copied exactly"),
  scene: z.object({
    out: z.array(z.string()).describe("exactly 3 short step labels (at most 28 characters each) shown under the picture"),
    cards: z.array(z.object({ icon: z.enum(ICONS), text: z.string().describe("at most 22 characters"), fill: z.enum(["sky", "butter", "mint", "peach", "rose", "stone"]), step })).describe("2 to 4 paper cards, left to right, the main actors of the idea"),
    links: z.array(z.object({ from: z.number().int(), to: z.number().int(), label: z.string().describe("at most 20 characters"), step })).describe("0 to 4 arrows between cards (indexes into cards)"),
    chips: z.array(z.object({ text: z.string().describe("at most 20 characters"), card: z.number().int(), step, tone: z.enum(["good", "bad", "plain"]) })).describe("0 to 4 small labels lying under a card, showing concrete QuickCart values"),
    notes: z.array(z.object({ text: z.string().describe("at most 40 characters"), step })).describe("0 to 2 handwritten notes"),
  }),
});
const Out = z.object({ ideas: z.array(Idea).describe("1 to 3 ideas") });

const SYSTEM = `You write lessons for Clicked, a learning app that explains tech, data and AI ideas to people who don't code: project managers with no AI background, and business or humanities students aiming at product and AI roles.
Every lesson follows the same pattern, and yours must match it exactly:
- An idea is a lasting concept (like "RAG" or "Technical debt"), never a news event, product launch, company or person. The news is only why it matters this week.
- Plain words, short sentences, no jargon without an explanation, no hype. Use "you" and everyday situations.
- Three steps that build the idea from nothing: step 1 sets the scene, step 2 shows the mechanism, step 3 shows the result or the catch.
- Examples use QuickCart, a made-up 10-minute grocery delivery app with prices in rupees (₹). Never use real companies as examples.
- The picture is a paper cut-out sketch: 2 to 4 cards left to right, arrows that carry the story, small chips with concrete values, and maybe one handwritten note. Tie each element to the step where it should appear, so the picture builds up with the steps. Someone should be able to redraw the idea by hand from it.
- Write in sentence case and avoid em dashes.`;

const MODEL = process.env.FOLDWISE_MODEL || "openai/gpt-4.1";
async function interpret(news, have) {
  const r = await fetch("https://models.github.ai/inference/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 4000, // free-tier cap per request
      response_format: { type: "json_schema", json_schema: { name: "lessons", schema: { ...z.toJSONSchema(Out), $schema: undefined } } },
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: `This week's headlines:\n${news.map(h => `- [${h.site}] ${h.title} (${h.url})`).join("\n")}\n\nIdeas the app already teaches (do not repeat these or near-duplicates):\n${have.map(i => `${i.id}: ${i.n}`).join("\n")}\n\nTopic groups: ${Object.entries(GROUPS).map(([k, v]) => `${k} = ${v}`).join("; ")}.\n\nPick the 3 ideas (fewer if the week is thin) that a non-coder is most likely to hear about at work because of this week's news, and write each one as a full lesson. Answer with JSON only.` },
      ],
    }),
  });
  if (!r.ok) throw new Error(`GitHub Models answered ${r.status}: ${(await r.text()).slice(0, 400)}`);
  const choice = (await r.json()).choices?.[0];
  if (choice?.finish_reason === "length") throw new Error("the model stopped early (answer too long)");
  const parsed = Out.safeParse(JSON.parse(choice?.message?.content || "{}"));
  if (!parsed.success) throw new Error("the model's answer did not match the lesson format: " + parsed.error.message.slice(0, 400));
  return parsed.data.ideas;
}

/* ---- 4. merge, check and save ---- */
const iso = d => d.toISOString().slice(0, 10);
async function main() {
  const feed = fs.existsSync(FEED) ? JSON.parse(fs.readFileSync(FEED, "utf8")) : { version: 1, items: [] };
  const today = iso(new Date());
  if (feed.week === today && !process.argv.includes("--force")) return console.log("already updated today");
  const news = await headlines();
  const have = existingIdeas(feed);
  console.log(`${news.length} headlines, ${have.length} known ideas`);
  const urls = new Set(news.map(h => h.url));
  const ids = new Set(have.map(i => i.id));
  const fresh = (await interpret(news, have)).map(i => ({
    id: "wk-" + i.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40),
    g: i.g, n: i.n, added: today, one: i.one, an: i.an, s: i.s, ex: i.ex, eng: i.eng, ask: i.ask, deep: i.deep,
    kw: i.kw, rel: i.rel.filter(r => ids.has(r)), src: i.src.filter(s => urls.has(s.url)), scene: i.scene,
  })).filter(i => !ids.has(i.id));
  const ok = checkFeed({ items: fresh });
  fresh.filter(f => !ok.some(o => o.id === f.id)).forEach(f => console.warn("dropped (did not pass checks):", f.id));
  if (!ok.length) throw new Error("no new idea passed the checks");
  const next = { version: 1, week: today, generated: new Date().toISOString(), items: [...ok, ...feed.items].slice(0, 60), ...(feed.repos ? { repos: feed.repos } : {}) }; // keep the repo refresh (repos.mjs)
  if (DRY) return console.log(JSON.stringify(ok, null, 2));
  fs.writeFileSync(FEED, JSON.stringify(next, null, 2) + "\n");
  console.log("added:", ok.map(o => o.n).join(", "));
}
main().catch(e => { console.error(e.message); process.exit(1); });
