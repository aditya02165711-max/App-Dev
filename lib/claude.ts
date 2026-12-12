import Anthropic from "@anthropic-ai/sdk";

// Server-only. Reads ANTHROPIC_API_KEY from the environment.
export const client = new Anthropic();
export const MODEL = "claude-opus-5-5";
// Opt in to server-side refusal fallbacks (routes a declined request to a suitable model).
export const FALLBACK = {
  betas: ["server-side-fallback-2026-07-01"] as Anthropic.Beta.AnthropicBeta[],
  fallbacks: "default" as const,
};

export function errorResponse(err: unknown) {
  if (err instanceof Anthropic.RateLimitError) return Response.json({ error: "Claude is busy. Try again in a minute." }, { status: 429 });
  if (!process.env.ANTHROPIC_API_KEY || err instanceof Anthropic.AuthenticationError) return Response.json({ error: "The server's Claude API key is missing or invalid." }, { status: 500 });
  if (err instanceof Anthropic.APIError) return Response.json({ error: "Claude couldn't answer. Try again." }, { status: 502 });
  console.error(err);
  return Response.json({ error: "Something went wrong. Try again." }, { status: 500 });
}
