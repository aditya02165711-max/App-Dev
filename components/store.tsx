"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { TRACKS, isTrackId, type Track, type TrackId } from "@/lib/tracks";

export interface Note { id: string; question: string; source: string; savedAt: string }

interface Store {
  track: Track;
  setTrack: (id: TrackId) => void;
  notes: Note[];
  addNote: (question: string, source: string) => void;
  removeNote: (id: string) => void;
}

const Ctx = createContext<Store | null>(null);

// shortcut: progress and notes live in this browser's localStorage; move to a database once accounts exist.
function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, v: unknown) {
  try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage full or blocked */ }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [trackId, setTrackId] = useState<TrackId>("pm");
  const [notes, setNotes] = useState<Note[]>([]);
  useEffect(() => {
    const t = load<unknown>("relay.track", "pm");
    if (isTrackId(t)) setTrackId(t);
    const n = load<unknown>("relay.notes", []);
    if (Array.isArray(n)) setNotes(n as Note[]);
  }, []);

  const store: Store = {
    track: TRACKS[trackId],
    setTrack: (id) => { setTrackId(id); save("relay.track", id); },
    notes,
    addNote: (question, source) => setNotes((prev) => {
      const next = [{ id: crypto.randomUUID(), question, source, savedAt: new Date().toLocaleDateString() }, ...prev];
      save("relay.notes", next);
      return next;
    }),
    removeNote: (id) => setNotes((prev) => {
      const next = prev.filter((n) => n.id !== id);
      save("relay.notes", next);
      return next;
    }),
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside StoreProvider");
  return s;
}
