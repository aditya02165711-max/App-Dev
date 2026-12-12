import { describe, expect, it } from "vitest";
import { highlight } from "@/lib/highlight";
import { RoleplayRequest, TranslateRequest } from "@/lib/schemas";
import { TRACKS } from "@/lib/tracks";

describe("highlight", () => {
  it("numbers terms by their order and keeps the rest as plain text", () => {
    const segs = highlight("watch the error budget, then canary it", ["canary", "Error budget"]);
    expect(segs).toEqual([
      { text: "watch the " }, { text: "error budget", n: 2 }, { text: ", then " }, { text: "canary", n: 1 }, { text: " it" },
    ]);
  });
  it("skips missing and overlapping quotes", () => {
    expect(highlight("error budget", ["error budget", "budget", "nope"])).toEqual([{ text: "error budget", n: 1 }]);
  });
  it("finds every sample term in its sample text", () => {
    for (const t of Object.values(TRACKS)) {
      const marked = highlight(t.sample.text, t.sample.result.terms.map((x) => x.quote)).filter((s) => s.n);
      expect(marked).toHaveLength(t.sample.result.terms.length);
    }
  });
});

describe("request validation", () => {
  it("rejects empty or oversized updates", () => {
    expect(TranslateRequest.safeParse({ track: "pm", goal: "g", update: "  " }).success).toBe(false);
    expect(TranslateRequest.safeParse({ track: "pm", goal: "g", update: "x".repeat(4001) }).success).toBe(false);
    expect(TranslateRequest.safeParse({ track: "xx", goal: "g", update: "ok" }).success).toBe(false);
  });
  it("requires roleplay history to start and end with the user", () => {
    expect(RoleplayRequest.safeParse({ track: "pm", messages: [{ role: "assistant", content: "hi" }] }).success).toBe(false);
    expect(RoleplayRequest.safeParse({ track: "pm", messages: [{ role: "user", content: "hi" }] }).success).toBe(true);
  });
});
