// Picks the picture in a README most likely to show the project at work (a demo GIF or screenshot, not a badge or logo).
const BAD = /shields\.io|badge|badgen|travis-ci|codecov|contrib\.rocks|star-history|api\.star|visitor|hits\.|komarev|deepwiki|trendshift|glama\.ai\/mcp\/servers\/.*\/badge|cursor\.com\/deeplink|vscode\.dev|insiders\.vscode|smithery\.ai\/badge|mseep|archestra|discord|twitter|x\.com|youtube\.com\/vi|\.ico(\?|$)|sponsor|buymeacoffee|ko-fi|opencollective|avatars\.githubusercontent|github-readme-stats|forthebadge|app\.fossa|codefactor|sonarcloud|lobehub|install|vercel\.com\/button|deploy|hiring|alipay|wechat|button|placeholder|kiro\.dev|qr[-_.]|supporters|proxy-seller|infistar|\/fire\.png|anthropic\.com\/_next/i;
export function readmeImages(md, repo) {
  const out = [];
  const add = (src, alt = "") => {
    src = src.trim().replace(/^<|>$/g, "").split(/\s+/)[0];
    if (!src || src.startsWith("data:") || src.startsWith("#")) return;
    let url;
    if (/^https?:\/\//.test(src)) url = src.replace(/^http:/, "https:");
    else url = `https://raw.githubusercontent.com/${repo}/HEAD/${src.replace(/^\.?\//, "")}`;
    url = url.replace(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/(?:blob|raw)\/([^?#]+)/, "https://raw.githubusercontent.com/$1/$2");
    if (BAD.test(url) || BAD.test(alt)) return;
    let score = 0;
    if (/\.gif(\?|$)/i.test(url)) score += 3;
    if (/demo|screenshot|screen|preview|example|usage|showcase|in action|ui|interface/i.test(url + " " + alt)) score += 3;
    if (/user-attachments|user-images/.test(url)) score += 2;
    if (/logo|icon|banner|header|title|brand|wordmark|sponsor/i.test(url + " " + alt)) score -= 4;
    if (/\.svg(\?|$)/i.test(url)) score -= 2;
    out.push({ url, alt, score, i: out.length });
  };
  for (const m of md.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) add(m[2], m[1]);
  for (const m of md.matchAll(/<img\b[^>]*>/gi)) { const s = /src=["']([^"']+)/i.exec(m[0]); const a = /alt=["']([^"']*)/i.exec(m[0]); const w = /width=["']?(\d+)/i.exec(m[0]); if (s && !(w && +w[1] < 120)) add(s[1], a ? a[1] : ""); }
  return out.sort((a, b) => b.score - a.score || a.i - b.i);
}
