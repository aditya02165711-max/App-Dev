import { z } from "zod";

// What Claude returns for a translated update. Also the shape of the built-in samples.
export const TranslationSchema = z.object({
  summary: z.string(),
  terms: z.array(z.object({ term: z.string(), quote: z.string(), meaning: z.string() })),
  question: z.string(),
  gaps: z.array(z.string()),
  check: z.string(),
  answer: z.string(),
});
export type Translation = z.infer<typeof TranslationSchema>;

const track = z.enum(["pm", "mkt"]);
const text = (max: number) => z.string().trim().min(1).max(max);

// Request bodies: validated at the API boundary.
export const TranslateRequest = z.object({ track, goal: text(120), update: text(4000) });
export const CheckRequest = z.object({ question: text(400), model: text(600), answer: text(600) });
export const RoleplayRequest = z.object({
  track,
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: text(1500) }))
    .min(1)
    .max(30)
    .refine((m) => m[0].role === "user" && m[m.length - 1].role === "user", "must start and end with a user turn"),
});
