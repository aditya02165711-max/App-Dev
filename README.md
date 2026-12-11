# Relay

Tech and AI literacy for people who work with engineers. Paste a real team update, and Claude explains the jargon, points out what's missing, and suggests one sharp question to ask. Then rehearse the conversation in a roleplay.

Built from the "Relay — PM workbench (optimised)" Figma design.

## What's in it

- **Workbench** (`/`): paste an update, choose your goal, and **Translate with Claude**. Explained terms are underlined and numbered in your text. Copy or save the suggested question, and check your understanding with a self-check that Claude marks.
- **Practice lab** (`/lab`): a streamed roleplay where Claude plays the engineering lead or a skeptical buyer.
- **Learning path** (`/path`) and **Saved notes** (`/notes`).
- **Two tracks:** SaaS project manager (engineering literacy) and Product marketing (AI literacy). Switch tracks in the sidebar.

## Run it

```bash
npm install
cp .env.example .env.local   # add your ANTHROPIC_API_KEY
npm run dev                  # http://localhost:3000
```

Without a key, the built-in samples still work and the Claude features show a clear error.

## Deploy

Import the repo into Vercel, set `ANTHROPIC_API_KEY` as an environment variable, and deploy.

## Code map

| Path | What it does |
|---|---|
| `app/api/translate` | Claude explains an update; structured output checked with Zod |
| `app/api/roleplay` | Streams the in-character reply |
| `app/api/check` | Short feedback on a self-check answer |
| `lib/tracks.ts` | Track content: goals, skills, samples, roleplay scenario |
| `lib/schemas.ts` | Request validation and the translation shape |
| `components/store.tsx` | Current track and saved notes, kept in the browser |

Claude calls use `claude-opus-5-5` at low effort, with server-side refusal fallbacks turned on.

## Known limits

- No accounts yet: progress and notes are stored in each browser's localStorage.
- No rate limiting on the API routes, so anyone with the URL can spend API credit. Add auth or a rate limit before sharing it publicly.
- Learning-path progress is fixed sample data.

## Scripts

`npm run dev`, `npm run build`, `npm test` (Vitest), `npm run lint` (type check).
