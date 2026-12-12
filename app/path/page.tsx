"use client";
import Link from "next/link";
import { useStore } from "@/components/store";
import { TopBar } from "@/components/TopBar";

export default function LearningPath() {
  const { track } = useStore();
  return (
    <>
      <TopBar title="Learning path" />
      <div className="wrap">
        <h1 className="h1 sm">{track.trackName}</h1>
        <ol className="list card">
          {track.skills.map((s, i) => (
            <li key={s}>
              <span>
                <b className="lbl green">{i < track.done ? "Done" : i === track.done ? "In focus" : "Up next"}</b><br />
                <strong>{s}</strong>
              </span>
              {i === track.done && <Link className="btn dark small" href="/">Continue</Link>}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
