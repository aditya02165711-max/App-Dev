"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useStore } from "@/components/store";
import { TopBar } from "@/components/TopBar";

type Msg = { role: "user" | "assistant"; content: string };

export default function Lab() {
  const { track } = useStore();
  const [chat, setChat] = useState<Msg[]>([]);
  const [say, setSay] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => { setChat([]); setError(""); }, [track]);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [chat]);

  async function send(e: FormEvent) {
    e.preventDefault();
    const text = say.trim();
    if (!text || busy) return;
    const history: Msg[] = [...chat, { role: "user", content: text }];
    setChat([...history, { role: "assistant", content: "…" }]); setSay(""); setBusy(true); setError("");
    try {
      const res = await fetch("/api/roleplay", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ track: track.id, messages: history }) });
      if (!res.ok || !res.body) throw new Error((await res.json().catch(() => ({}))).error || "Claude couldn’t answer.");
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += dec.decode(value, { stream: true });
        setChat([...history, { role: "assistant", content: reply }]);
      }
    } catch (err) {
      setChat(chat); setSay(text); setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <TopBar title="Practice lab" />
      <div className="wrap">
        <h1 className="h1 sm">Practice lab</h1>
        <div className="card">
          <span className="pill self-start">Claude plays: {track.partner}</span>
          <p className="note">{track.scenario}</p>
          <div className="chat" ref={box} aria-live="polite">
            {chat.length === 0 && <p className="note">Open with your question. Tip from the workbench: “{track.sample.result.question}”</p>}
            {chat.map((m, i) => <div key={i} className={`msg ${m.role === "user" ? "me" : "them"}`}>{m.content}</div>)}
          </div>
          <form className="row" onSubmit={send}>
            <label htmlFor="say" className="lbl full">Your turn</label>
            <input id="say" className="field" value={say} maxLength={1500} onChange={(e) => setSay(e.target.value)} placeholder="Ask your question…" autoComplete="off" />
            <button className="btn dark" disabled={busy}>Send</button>
            <button type="button" className="btn ghost" onClick={() => setChat([])} disabled={busy}>Start over</button>
          </form>
          {error && <p className="note" role="alert">{error}</p>}
        </div>
      </div>
    </>
  );
}
