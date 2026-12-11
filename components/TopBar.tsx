export function TopBar({ title }: { title: string }) {
  return (
    <header className="top">
      <nav aria-label="Breadcrumb"><span className="lbl">Relay ›</span> <strong>{title}</strong></nav>
    </header>
  );
}

export async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
  return data as T;
}
