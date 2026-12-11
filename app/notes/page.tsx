"use client";
import { useStore } from "@/components/store";
import { TopBar } from "@/components/TopBar";

export default function Notes() {
  const { notes, removeNote } = useStore();
  return (
    <>
      <TopBar title="Saved notes" />
      <div className="wrap">
        <h1 className="h1 sm">Saved notes</h1>
        <ul className="list card">
          {notes.length === 0 && <li className="note">Nothing saved yet. Use “Save to notes” on the workbench.</li>}
          {notes.map((n) => (
            <li key={n.id}>
              <span>
                <strong>“{n.question}”</strong><br />
                <span className="note">{n.savedAt} · from: {n.source.length > 90 ? n.source.slice(0, 90) + "…" : n.source}</span>
              </span>
              <button className="btn ghost small" onClick={() => removeNote(n.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
