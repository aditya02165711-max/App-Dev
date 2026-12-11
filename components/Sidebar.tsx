"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "./store";
import { isTrackId } from "@/lib/tracks";
import { Icon } from "./Icon";

const NAV = [
  { href: "/", label: "Workbench", icon: "grid" },
  { href: "/path", label: "Learning path", icon: "book" },
  { href: "/lab", label: "Practice lab", icon: "flask" },
  { href: "/notes", label: "Saved notes", icon: "folder" },
] as const;

export function Sidebar() {
  const path = usePathname();
  const { track, setTrack, notes } = useStore();
  return (
    <aside className="side">
      <div className="side-top">
        <Link href="/" className="brand"><i><Icon name="logo" size={22} /></i>relay.</Link>
        <label className="box">
          <span className="lbl">Learning track</span>
          <select value={track.id} onChange={(e) => isTrackId(e.target.value) && setTrack(e.target.value)}>
            <option value="pm">SaaS project manager</option>
            <option value="mkt">Product marketing</option>
          </select>
        </label>
        <nav className="menu" aria-label="Workspace">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>
              <Icon name={n.icon} />{n.label}
              {n.href === "/notes" && notes.length > 0 && <span className="pill count">{notes.length}</span>}
            </Link>
          ))}
        </nav>
      </div>
      <div className="foot box">
        <span className="lbl">Track progress</span>
        <div className="strong">{track.trackName}</div>
        <div className="seg" role="img" aria-label={`${track.done} of ${track.skills.length} skills complete`}>
          {track.skills.map((s, i) => <span key={s} className={i < track.done ? "on" : ""} />)}
        </div>
        <div className="note">{track.done} of {track.skills.length} skills complete</div>
      </div>
    </aside>
  );
}
