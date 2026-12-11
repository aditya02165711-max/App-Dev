import type { Translation } from "./schemas";

export type TrackId = "pm" | "mkt";

export interface Track {
  id: TrackId;
  role: string; // the learner's role, sent to Claude
  label: string;
  title: string;
  lede: string;
  trackName: string;
  done: number;
  partner: string; // who Claude plays in the roleplay
  nextTitle: string;
  goals: string[];
  skills: string[];
  scenario: string;
  sample: { channel: string; text: string; result: Translation };
}

export const TRACKS: Record<TrackId, Track> = {
  pm: {
    id: "pm",
    role: "SaaS project manager",
    label: "SaaS project manager",
    title: "Speak engineering.",
    lede: "Paste a real team update. Get the jargon explained and one sharp question to ask.",
    trackName: "Engineering literacy",
    done: 2,
    partner: "engineering lead",
    nextTitle: "Rehearse the release check-in",
    goals: ["Prepare for a release check-in", "Explain it to a customer", "Update a stakeholder", "Decide whether to block the launch"],
    skills: ["Reading a release plan", "APIs and webhooks", "Release readiness", "Incidents and postmortems", "Tech debt trade-offs", "Estimates and scope"],
    scenario: "Release check-in for the webhook change. You want to know when the rollout grows beyond 5% and who decides.",
    sample: {
      channel: "# platform-releases · May 14",
      text: "The webhook consumer is idempotent now. We’ll canary the rollout to 5% of traffic, then watch the error budget before ramping up.",
      result: {
        summary: "The team will release to a small slice of users first, and only widen it if errors stay within an agreed limit.",
        terms: [
          { term: "Idempotent", quote: "idempotent", meaning: "If the same webhook arrives twice, the action still happens only once." },
          { term: "Canary rollout", quote: "canary", meaning: "Release to 5% of traffic first, so a problem reaches fewer users." },
          { term: "Error budget", quote: "error budget", meaning: "How many errors the service can afford before it misses its reliability target." },
        ],
        question: "What signal tells us to go beyond 5%, and who makes that call?",
        gaps: ["No threshold for ramping past 5%", "No named decision owner"],
        check: "In your own words: why not release to everyone at once?",
        answer: "If something is broken, a 5% release limits how many users it hurts, and the team can stop before it spreads.",
      },
    },
  },
  mkt: {
    id: "mkt",
    role: "product marketing manager",
    label: "Product marketing",
    title: "Make AI claims you can defend.",
    lede: "Paste a product or AI update. Learn the concept, then write a claim a skeptical buyer would believe.",
    trackName: "AI literacy",
    done: 1,
    partner: "skeptical buyer",
    nextTitle: "Pitch the copilot to a skeptical buyer",
    goals: ["Write a launch page claim", "Brief the sales team", "Answer a customer question"],
    skills: ["Grounded AI answers", "Hallucinations", "Evaluations", "Privacy and data use", "Model limits", "Pricing AI features"],
    scenario: "You are pitching a support copilot that searches approved help articles before drafting replies. The buyer pushes back on accuracy.",
    sample: {
      channel: "# launch-copilot · June 2",
      text: "The copilot uses RAG over the approved help center, so replies are grounded. Eval pass rate is 92% on our golden set.",
      result: {
        summary: "The copilot looks up approved help articles before it drafts a reply, and it got 92% of a fixed test set right.",
        terms: [
          { term: "RAG", quote: "RAG", meaning: "Retrieval: the AI looks up relevant documents first and answers from them." },
          { term: "Grounded", quote: "grounded", meaning: "The answer is based on a source you can point to, which doesn’t make it always right." },
          { term: "Eval pass rate", quote: "Eval pass rate", meaning: "The share of test questions the system answered acceptably." },
        ],
        question: "What happens when no help article matches, and how was the 92% measured?",
        gaps: ["What the 8% of failures look like", "How old or broad the test set is"],
        check: "Why can’t you write “always accurate” on the launch page?",
        answer: "Grounding gives the AI a source, but sources can be outdated and 8% of test answers still failed, so a guarantee can’t be proven.",
      },
    },
  },
};

export const isTrackId = (v: unknown): v is TrackId => v === "pm" || v === "mkt";
