// Weekly repo refresh for Overdrive's toolkit (runs with the Monday job, so every 7 days).
// 1. For each hand-picked repo in web/src/od-repos.json: stars, last push, archived or gone.
// 2. New finds: the most-starred, recently active Claude Code and MCP repos not already listed.
// Writes the result into feed/concepts.json under "repos"; the app already downloads that file.
// Usage: GITHUB_TOKEN=<any token> node repos.mjs   (add --dry to print instead of writing)
import fs from "node:fs";
import path from "node:path";

const here = path.dirname(new URL(import.meta.url).pathname);
const FEED = path.join(here, "../feed/concepts.json");
const LIST = path.join(here, "../web/src/od-repos.json");
const DRY = process.argv.includes("--dry");
const MAX_EXTRA = 12;

const gh = async p => {
  const r = await fetch("https://api.github.com/" + p, { headers: { accept: "application/vnd.github+json", "user-agent": "clicked-weekly", ...(process.env.GITHUB_TOKEN ? { authorization: "Bearer " + process.env.GITHUB_TOKEN } : {}) } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`GitHub answered ${r.status} for ${p}`);
  return r.json();
};

// what the page needs from a repo; descriptions are trimmed here and checked again in the page
export const pick = d => ({ stars: d.stargazers_count, pushed: String(d.pushed_at || "").slice(0, 10), archived: !!d.archived });
export function extras(items, known, max = MAX_EXTRA) {
  const out = [];
  for (const d of items) {
    if (out.length >= max) break;
    if (!d || d.archived || d.fork || known.has(d.full_name) || !d.description) continue;
    known.add(d.full_name);
    out.push({ repo: d.full_name, name: d.name, desc: String(d.description).replace(/\s+/g, " ").trim().slice(0, 200), ...pick(d) });
  }
  return out;
}

async function main() {
  const list = JSON.parse(fs.readFileSync(LIST, "utf8"));
  const stats = {};
  for (const { r } of list) {
    const d = await gh("repos/" + r);
    stats[r] = d ? pick(d) : { gone: true };
    if (d && d.full_name !== r) stats[r].movedTo = d.full_name; // renamed repos still resolve; the hand-picked list keeps the old name until someone edits it
  }
  const since = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
  const found = [];
  for (const q of ["topic:claude-code", "topic:mcp-server", "claude skills"]) {
    const res = await gh(`search/repositories?q=${encodeURIComponent(`${q} stars:>500 pushed:>${since}`)}&sort=stars&order=desc&per_page=30`);
    found.push(...(res?.items || []));
  }
  found.sort((a, b) => b.stargazers_count - a.stargazers_count);
  const extra = extras(found, new Set(list.map(x => x.r)));
  const repos = { checked: new Date().toISOString(), stats, extra };
  const gone = Object.entries(stats).filter(([, s]) => s.gone || s.archived).map(([r]) => r);
  console.log(`${list.length} repos checked, ${gone.length} gone or archived${gone.length ? ": " + gone.join(", ") : ""}, ${extra.length} new finds`);
  if (DRY) return console.log(JSON.stringify(repos, null, 2));
  const feed = JSON.parse(fs.readFileSync(FEED, "utf8"));
  feed.repos = repos;
  feed.generated = repos.checked; // the app only takes a feed newer than the one it has
  fs.writeFileSync(FEED, JSON.stringify(feed, null, 2) + "\n");
}
if (import.meta.url === `file://${process.argv[1]}`) main().catch(e => { console.error(e.message); process.exit(1); });
