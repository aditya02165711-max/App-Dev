// Overdrive's only door to the Claude API. Runs in the main process, so the key never reaches the page.
const { Anthropic, APIError, APIConnectionError, AuthenticationError, PermissionDeniedError, RateLimitError, BadRequestError } = require("@anthropic-ai/sdk");

const KEY_RE = /^sk-ant-[A-Za-z0-9_\-]{20,200}$/;
const MODELS = new Set(["claude-haiku-5-5"]); // the page may only ask for the cheap model
const keyOk = k => typeof k === "string" && KEY_RE.test(k);
const client = key => new Anthropic({ apiKey: key, maxRetries: 1 });

function friendlyError(e) {
  const msg = String((e && e.message) || "");
  if (e instanceof AuthenticationError) return "That key was turned down. Check it or make a new one.";
  if (e instanceof PermissionDeniedError) return "This key isn't allowed to use that model. Check its workspace in the Console.";
  if (e instanceof RateLimitError) return "Too many runs at once. Wait a minute.";
  if (e instanceof BadRequestError && /credit|billing|balance/i.test(msg)) return "Your API account has no credits. Add some under Billing.";
  if (e instanceof APIConnectionError) return "Couldn't reach Claude. Check your internet.";
  if (e instanceof APIError) return "Claude didn't answer. Try again.";
  return "Something went wrong. Try again.";
}

// one tiny request to prove the key works before saving it
async function verify(key, make = client) {
  if (!keyOk(key)) return { ok: false, error: "That doesn't look like an API key. It should start with sk-ant-." };
  try { await make(key).messages.create({ model: "claude-haiku-5-5", max_tokens: 1, messages: [{ role: "user", content: "hi" }] }); return { ok: true }; }
  catch (e) { return { ok: false, error: friendlyError(e) }; }
}

// streams text through onText, resolves with {usage} or {error}
async function run(key, opts, onText, make = client) {
  if (!keyOk(key)) return { error: "No key saved." };
  const o = opts || {};
  if (!MODELS.has(o.model)) return { error: "That model isn't allowed here." };
  const prompt = String(o.prompt || "").slice(0, 8000);
  if (!prompt.trim()) return { error: "Empty prompt." };
  try {
    const stream = make(key).messages.stream({
      model: o.model, max_tokens: Math.min(+o.max_tokens || 800, 800),
      thinking: { type: "disabled" }, // short demo answers; Haiku 5.5 accepts this at its default effort
      system: String(o.system || "").slice(0, 2000) || undefined,
      messages: [{ role: "user", content: prompt }],
    });
    stream.on("text", t => onText(t));
    const msg = await stream.finalMessage();
    if (msg.stop_reason === "refusal") return { usage: msg.usage, error: "Claude declined this one. Try a different prompt." };
    return { usage: { input_tokens: msg.usage.input_tokens, output_tokens: msg.usage.output_tokens } };
  } catch (e) { return { error: friendlyError(e) }; }
}

module.exports = { keyOk, friendlyError, verify, run };
