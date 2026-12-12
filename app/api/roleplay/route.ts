import { client, MODEL, FALLBACK, errorResponse } from "@/lib/claude";
import { RoleplayRequest } from "@/lib/schemas";
import { TRACKS } from "@/lib/tracks";

// Streams Claude's in-character reply as plain text.
export async function POST(req: Request) {
  const body = RoleplayRequest.safeParse(await req.json().catch(() => null));
  if (!body.success) return Response.json({ error: "Write a message first." }, { status: 400 });
  const t = TRACKS[body.data.track];
  const system = `Roleplay to help a ${t.role} practise talking with a ${t.partner}. You are the ${t.partner}.
Scenario: ${t.scenario}
Reply in character in 1-3 sentences, realistically, with a little jargon. If their question is vague, push back gently.
After the learner's 4th message, step out of character and add one line of coaching starting with "Coach:".`;
  try {
    const stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: 2000,
      ...FALLBACK,
      output_config: { effort: "low" },
      system,
      messages: body.data.messages,
    });
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(ctrl) {
        stream.on("text", (delta) => ctrl.enqueue(encoder.encode(delta)));
        try {
          await stream.finalMessage();
        } catch {
          ctrl.enqueue(encoder.encode("\n(Claude couldn’t finish. Try again.)"));
        }
        ctrl.close();
      },
      cancel() {
        stream.abort();
      },
    });
    return new Response(readable, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
  } catch (err) {
    return errorResponse(err);
  }
}
