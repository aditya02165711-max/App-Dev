"use client";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useStore } from "@/components/store";
import { TopBar, postJson } from "@/components/TopBar";
import { Icon } from "@/components/Icon";
import { highlight } from "@/lib/highlight";
import type { Translation } from "@/lib/schemas";

export default function Workbench() {
  const { track, addNote } = useStore();
  const [update, setUpdate] = useState(track.sample.text);
  const [goal, setGoal] = useState(track.goals[0]);
  const [editing, setEditing] = useState(false);
  const [result, setResult] = useState<Translation & { sample?: boolean }>({ ...track.sample.result, sample: true });
  const [source, setSource] = useState(track.sample.text);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  // switching track loads that track's sample
  useEffect(() => {
    setUpdate(track.sample.text); setSource(track.sample.text); setGoal(track.goals[0]);
    setResult({ ...track.sample.result, sample: true }); setEditing(false); setStatus("");
  }, [track]);

  async function translate(e: FormEvent) {
    e.preventDefault();
    const text = update.trim();
    if (!text) { setStatus("Paste an update first."); return; }
    setEditing(false);
    if (text === track.sample.text) { setSource(text); setResult({ ...track.sample.result, sample: true }); return; }
    setBusy(true); setStatus("Claude is reading your update…");
    try {
      const r = await postJson<Translation>("/api/translate", { track: track.id, goal, update: text });
      setSource(text); setResult(r); setStatus("");
    } catch (err) {
      setStatus((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <TopBar title="Workbench" />
      <div className="wrap">
        <section className="intro">
          <h1 className="h1">{track.title}</h1>
          <p className="lede">{track.lede}</p>
        </section>

        <div className="grid">
          <form className="src" onSubmit={translate}>
            <div className="row-between">
              <span className="lbl">Your update</span>
              <button type="button" className="btn ghost-dark small" onClick={() => setEditing(!editing)}>{editing ? "Done" : "Edit"}</button>
            </div>
            <h2 className="h2">Decode a team update</h2>
            <p className="soft-on-dark">From Slack, a ticket or meeting notes. Remove customer names and data first.</p>
            {editing ? (
              <label className="stack"><span className="lbl">Paste your update</span>
                <textarea rows={6} value={update} maxLength={4000} onChange={(e) => setUpdate(e.target.value)} autoFocus />
              </label>
            ) : (
              <blockquote className="view" aria-label="Your update, with explained terms underlined">
                {update === source
                  ? highlight(source, result.terms.map((t) => t.quote)).map((s, i) =>
                      s.n ? <mark key={i}>{s.text}<sup>0{s.n}</sup></mark> : <span key={i}>{s.text}</span>)
                  : update}
              </blockquote>
            )}
            <label className="stack"><span className="lbl">What do you need to do?</span>
              <select value={goal} onChange={(e) => setGoal(e.target.value)}>
                {track.goals.map((g) => <option key={g}>{g}</option>)}
              </select>
            </label>
            <div className="row">
              <button className="btn lime" disabled={busy}>Translate with Claude <Icon name="spark" size={16} /></button>
              <span className="soft-on-dark small" role="status">{status}</span>
            </div>
          </form>

          <Result key={result.question} r={result} onSave={() => addNote(result.question, source)} />
        </div>

        <section className="next">
          <div>
            <span className="lbl green">Up next · 4 min roleplay</span>
            <h3 className="h3">{track.nextTitle}</h3>
            <p className="note">Claude plays the {track.partner} and reacts to your question.</p>
          </div>
          <Link className="btn dark" href="/lab">Start roleplay <Icon name="arrow" size={16} /></Link>
        </section>
      </div>
    </>
  );
}

function Result({ r, onSave }: { r: Translation & { sample?: boolean }; onSave: () => void }) {
  const [copied, setCopied] = useState("Copy question");
  const [saved, setSaved] = useState(false);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");

  async function check(e: FormEvent) {
    e.preventDefault();
    if (!answer.trim()) { setFeedback("Write a line first, then check it."); return; }
    setFeedback("Claude is reading your answer…");
    try {
      const res = await postJson<{ feedback: string }>("/api/check", { question: r.check, model: r.answer, answer });
      setFeedback(res.feedback);
    } catch {
      setFeedback(`A good answer: ${r.answer}`);
    }
  }

  return (
    <article className="card" aria-live="polite">
      <div className="row-between">
        <span className="lbl green">Claude coach</span>
        <span className="pill">{r.sample ? "Sample explanation" : "Based on your update"}</span>
      </div>
      <h2 className="h2">What it means for you</h2>
      <p className="summary">{r.summary}</p>
      <dl className="terms">
        {r.terms.map((t, i) => (
          <div key={t.term}><dt><b>0{i + 1}</b>{t.term}</dt><dd>{t.meaning}</dd></div>
        ))}
      </dl>
      <div className="duo">
        <div className="ask">
          <span className="lbl green">Ask next time</span>
          <p>“{r.question}”</p>
          <div className="row">
            <button type="button" className="btn ghost small" onClick={async () => {
              try { await navigator.clipboard.writeText(r.question); setCopied("Copied"); } catch { setCopied("Select the text to copy"); }
            }}>{copied}</button>
            <button type="button" className="btn ghost small" disabled={saved} onClick={() => { onSave(); setSaved(true); }}>{saved ? "Saved" : "Save to notes"}</button>
          </div>
        </div>
        {r.gaps.length > 0 && (
          <aside className="gaps">
            <span className="lbl">{r.gaps.length} gap{r.gaps.length > 1 ? "s" : ""} in this update</span>
            <ul>{r.gaps.map((g) => <li key={g}>{g}</li>)}</ul>
          </aside>
        )}
      </div>
      <form className="selfcheck" onSubmit={check}>
        <label htmlFor="ans"><span className="lbl green">Quick self-check</span><br />{r.check}</label>
        <div className="row">
          <input id="ans" className="field" value={answer} maxLength={600} onChange={(e) => setAnswer(e.target.value)} placeholder="Type a one-line answer" />
          <button className="btn ghost">Check my answer</button>
        </div>
        <p className="note" role="status">{feedback}</p>
      </form>
    </article>
  );
}
