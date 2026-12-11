export type Segment = { text: string; n?: number };

// Splits `text` into plain and highlighted parts: the first match of each term's quote,
// case-insensitive, numbered by term order. Overlapping or missing quotes are skipped.
export function highlight(text: string, quotes: string[]): Segment[] {
  const lower = text.toLowerCase();
  const hits: { start: number; end: number; n: number }[] = [];
  quotes.forEach((q, i) => {
    const needle = q.trim().toLowerCase();
    if (!needle) return;
    const start = lower.indexOf(needle);
    if (start < 0) return;
    const end = start + needle.length;
    if (hits.some((h) => start < h.end && end > h.start)) return;
    hits.push({ start, end, n: i + 1 });
  });
  hits.sort((a, b) => a.start - b.start);
  const out: Segment[] = [];
  let at = 0;
  for (const h of hits) {
    if (h.start > at) out.push({ text: text.slice(at, h.start) });
    out.push({ text: text.slice(h.start, h.end), n: h.n });
    at = h.end;
  }
  if (at < text.length) out.push({ text: text.slice(at) });
  return out;
}
