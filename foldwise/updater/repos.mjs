// Weekly repo shelf refresher for Clicked Overdrive (runs every Monday in GitHub Actions, before the ideas job).
// For every repo in feed/concepts.json -> repos: live stars, last push and archived flag (GitHub API, the Action's own token),
// and the best picture from its README (a demo GIF or screenshot, never a badge). Archived, deleted or abandoned repos drop out;
// GitHub search tops the shelf back up to at least MIN, and a free GitHub Models call writes each new repo's card and demo from its README.
// Usage: GITHUB_TOKEN=<token> node repos.mjs [--dry]   (without a token it only refreshes README pictures)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { readmeImages } from "./readme-image.mjs";

const here = path.dirname(new URL(import.meta.url).pathname);
const FEED = path.join(here, "../feed/concepts.json");
const DRY = process.argv.includes("--dry");
const MIN = 45, FLOOR = 40, STALE_DAYS = 365;
const TOKEN = process.env.GITHUB_TOKEN;

// the page's own checker, so the updater can never write a repo the app would refuse
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(here, "../web/src/od-core.js"), "utf8"), ctx);
const odCheckRepos = list => JSON.parse(JSON.stringify(ctx.odCheckRepos(list)));

const UA = { "user-agent": "clicked-weekly-repos" };
async function api(p) {
  const r = await fetch("https://api.github.com/" + p, { headers: { ...UA, accept: "application/vnd.github+json", authorization: `Bearer ${TOKEN}` } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`GitHub API ${p}: HTTP ${r.status}`);
  return r.json();
}
async function readme(repo) {
  for (const f of ["README.md", "readme.md", "Readme.md"]) {
    const r = await fetch(`https://raw.githubusercontent.com/${repo}/HEAD/${f}`, { headers: UA });
    if (!r.ok) continue;
    let t = await r.text();
    const link = t.trim(); // some monorepos keep README.md as a one-line link to the real one
    if (/^[\w./-]+\.md$/.test(link)) { const r2 = await fetch(`https://raw.githubusercontent.com/${repo}/HEAD/${link.replace(/^\.\//, "")}`, { headers: UA }); if (r2.ok) t = await r2.text(); }
    return t;
  }
  return "";
}
async function isImage(url) {
  try {
    const r = await fetch(url, { method: "HEAD", redirect: "follow", headers: UA });
    return r.ok && /^image\//.test(r.headers.get("content-type") || "");
  } catch { return false; }
}
async function picture(repo, md) {
  for (const c of readmeImages(md, repo).filter(c => c.score >= 0).slice(0, 4)) if (await isImage(c.url)) return { img: c.url, imgAlt: c.alt.slice(0, 120) };
  return { img: "", imgAlt: "" };
}

const PROMPT = `You write cards for a learning app that shows people who pay for Claude which public GitHub repos make Claude more useful.
Given a repo's README, answer with JSON only: {"name": short display name, "publisher": the person or company behind it, "group": one of learn|official|build|servers|power,
"unlocks": one plain sentence under 110 characters saying what it lets you do (no hype, no em dashes), "for": up to 3 of all|pm|student|builder|creator,
"install": {"kind": "cmd" or "link", "value": the one install command from the README, or the https repo link if there is none},
"demo": 4 to 7 steps that act out one realistic use, each an array: ["win", window title, "term"|"chat"|"browser"], ["you", what the user types], ["cmd", a command],
["out", tool output], ["say", Claude's answer], ["chips", [up to 5 short labels]], ["table", [[header..],[row..]]], ["ok", a 2 to 6 word takeaway]. Start with "win", end with "ok".
Only describe what the README says the project does.`;
async function writeCard(full, md, desc) {
  const r = await fetch("https://models.github.ai/inference/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify({ model: process.env.FOLDWISE_MODEL || "openai/gpt-4.1", max_tokens: 1500, response_format: { type: "json_object" },
      messages: [{ role: "system", content: PROMPT }, { role: "user", content: `Repo: ${full}\nDescription: ${desc}\n\nREADME (start):\n${md.slice(0, 9000)}` }] }),
  });
  if (!r.ok) throw new Error(`GitHub Models answered ${r.status}`);
  return { repo: full, ...JSON.parse((await r.json()).choices?.[0]?.message?.content || "{}") };
}

const days = iso => (Date.now() - Date.parse(iso)) / 864e5;
async function main() {
  const feed = JSON.parse(fs.readFileSync(FEED, "utf8"));
  let shelf = [];
  for (const r of feed.repos || []) {
    let e = { ...r };
    if (TOKEN) {
      const m = await api(`repos/${r.repo}`);
      if (!m || m.archived || days(m.pushed_at) > STALE_DAYS) { console.log("dropped:", r.repo, m ? (m.archived ? "archived" : "no updates in a year") : "gone"); continue; }
      e = { ...e, repo: m.full_name, stars: m.stargazers_count, pushed: m.pushed_at.slice(0, 10) };
    }
    Object.assign(e, await picture(e.repo, await readme(e.repo)));
    shelf.push(e);
  }
  if (TOKEN && shelf.length < MIN) {
    const have = new Set(shelf.map(r => r.repo.toLowerCase()));
    const since = new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10);
    for (const q of ["topic:claude-code", "topic:mcp-server claude", "topic:claude-skills", "claude code in:name,description"]) {
      const res = await api(`search/repositories?q=${encodeURIComponent(`${q} stars:>800 pushed:>${since} archived:false`)}&sort=stars&per_page=20`);
      for (const m of res?.items || []) {
        if (shelf.length >= MIN) break;
        if (have.has(m.full_name.toLowerCase())) continue;
        have.add(m.full_name.toLowerCase());
        try {
          const md = await readme(m.full_name);
          const card = await writeCard(m.full_name, md, m.description || "");
          const [ok] = odCheckRepos([{ ...card, stars: m.stargazers_count, pushed: m.pushed_at, ...(await picture(m.full_name, md)) }]);
          if (ok) { shelf.push(ok); console.log("added:", m.full_name); }
        } catch (e) { console.warn("skipped", m.full_name, e.message); }
      }
    }
  }
  shelf = odCheckRepos(shelf);
  if (shelf.length < FLOOR) throw new Error(`only ${shelf.length} repos passed; keeping last week's shelf`);
  if (DRY) return console.log(JSON.stringify(shelf.map(r => [r.repo, r.stars, r.pushed, r.img]), null, 1));
  const today = new Date().toISOString();
  fs.writeFileSync(FEED, JSON.stringify({ ...feed, repos: shelf, reposUpdated: today.slice(0, 10), generated: today }, null, 2) + "\n");
  console.log(`${shelf.length} repos, ${shelf.filter(r => r.img).length} with a README picture`);
}
main().catch(e => { console.error(e.message); process.exit(1); });
