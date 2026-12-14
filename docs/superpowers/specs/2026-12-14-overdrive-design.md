# Overdrive: the Claude power-user pathway in Foldwise

Date: 2026-12-14 · Requested by aditya · Status: draft for approval

## Intent and the why
Foldwise has two pathways today: the working PM (`pro`) and the career-switching student (`learner`). Overdrive is a third one, for a different person. They have just bought Claude Pro and still get average, unpredictable answers. They don't know what Claude can do beyond chat: Projects, Claude Code, Claude in Chrome, connectors (MCP), skills and plugins, or the public GitHub repos that extend it.

Overdrive takes them from "I paid for this" to "I'm getting results I couldn't get before". It is meant to be the hook for anyone, including people with no PM or study need, and that is what makes the app hard to replace.

## Goals
1. Teach what a Pro plan unlocks through short, animated, hands-on missions. Each mission ends with the person doing the thing in the real product.
2. Show what good looks like. Every mission shows a mock result of a well-made prompt as an animation (the "rough mock-up" aditya asked for), so people see the payoff before they try.
3. Give a curated, explained shortlist of public repos and MCP connectors, with "who it's for", "what it unlocks" and how to install each one.
4. Teach how to get an Anthropic API key with a step-by-step animated walkthrough, and let people attach a key (optional) to unlock the Prompt Lab.
5. Send people out to Claude, Chrome and GitHub at the right moment, with a coach card that keeps the current step in view.
6. Give the track its own look: dark, terminal and Claude Code-inspired, with a paper-fold transition when the person toggles in and out.

## Non-goals
- No chat client inside Foldwise. People do the real work in Claude. Foldwise teaches and shows.
- No embedding of claude.ai, GitHub or the Chrome Web Store inside the app (embedded browsers break Google sign-in, and these sites block framing).
- Overdrive does not install anything on the person's machine. It shows the exact command or link and explains it.
- No accounts, analytics or server of our own.

## Anti-goals (failure even if it works)
- Requiring a paid API key to get value. A Pro user with no key must get the whole track except live Prompt Lab runs.
- Looking like an official Anthropic product: no Anthropic or Claude logos, no "Claude" in the track name, and a clear line saying it's independent.
- A stale or unsafe shortlist: dead repos, unmaintained servers, or install steps that run untrusted code without a warning.
- Leaking the key: it must never be in localStorage, logs, URLs, the feed or any request other than to api.anthropic.com.
- A wall of text. If a step can be shown, it is animated.

## Constraints and facts (checked 2026-12-14)
- Pro is $20/month ($17 billed yearly). It includes Claude Code, Projects, Research, Claude in Chrome, connectors, Opus, and scheduled tasks. **It does not include API usage.** API keys come from the Claude Console (platform.claude.com) with separate pay-as-you-go billing. Sources: claude.com/pricing, support.claude.com article 8325606.
- Claude Code signs in with the Pro account. If `ANTHROPIC_API_KEY` is set, Claude Code uses the key and bills the API instead. Overdrive must teach this trap, because we are also teaching people to make a key.
- Key steps (platform.claude.com/docs/en/get-api-key): sign in to platform.claude.com, open API keys (`/keys/api-keys`), click Create key (if asked, pick "Continue with an API key"), set the name, expiry, linked account (you) and scope, then copy it. It is shown only once. Billing needs credits added under Billing first.
- The app is one page assembled by `web/src/assemble.py` and wrapped by Electron (`mac/main.js`, sandboxed, contextIsolation on). External https links already open in the default browser via `shell.openExternal`.
- The same page also runs as a claude.ai artifact, where `window.claude` exists and Electron does not.
- Design system: tokens in `web/src/motion.css` (primitive > semantic > component), paper-kit scenes (`paper-kit.js`), motion off under prefers-reduced-motion. Brand colours: paper #f5f1ea, ink #172033, orange #e2552b, teal #0e7c6b. No violet.

## Approaches considered
1. **A dark mode of the same page (chosen).** It adds a new view `#overdrive` and a body class that swaps semantic tokens to a dark set, reusing the paper kit with recoloured "terminal paper". Trade-off: it shares one codebase and ships to the Mac app and the web artifact at once, but the CSS must be disciplined so the dark tokens don't leak.
2. **A second Electron window.** This gives cleaner separation, but it duplicates code and the web artifact loses the track.
3. **A separate sister app.** This gives the strongest standalone brand, but it no longer builds on Foldwise, which works against the moat.

aditya handed over the how ("best judgement, at the intersection of feasibility, desirability and viability"). Approach 1 is my call.

## What the person sees

### Entry and the toggle
- On Home, `#paths` gets a third card, **Overdrive: get 10x more out of Claude**, styled as a dark terminal card.
- The top bar gets a segmented toggle, **Foldwise | Overdrive**. It is always visible, and ⌘O in the Mac Go menu does the same thing.
- **Transition** (about 650ms): the page folds like paper. A dark panel unfolds from the toggle along two creases (the existing `--ease-fold` curve), the tokens swap at the midpoint, and the content fades in with the existing `stagger`. Going back reverses the fold. Under reduced motion it is a 150ms crossfade. Uses the View Transitions API where available, with a clip-path fallback.
- The state persists (`S.od.on`), so the app reopens in the mode the person left it in.

### Scope of the mode *(my call)*
- The dark theme applies only to Overdrive's own views. The tokens are scoped under `body.od` and used only by `.od-*` components, so legacy Learn/Ask/Play views and their three.js scenes are never re-themed.
- While Overdrive is on, the main nav swaps to Overdrive's own nav: **Home · Missions · Toolkit · Prompt Lab · Your key**. Toggling back restores the Foldwise nav and the last Foldwise view.
- The third path card on Home flips the toggle. It is not a `PATHS`/`TRACKS` entry, so `nextUp()`, `track()` and the rail stay idea-only. Overdrive has its own "next mission" logic.
- Progress: missions are stored in `S.od.done`. The streak counts any activity, and the weekly goal label becomes "steps this week", counting ideas + missions (`doneCount()` updated).

### The dark theme ("terminal paper")
- Background #0f1115, surfaces #171a21, text #e8e6e1, muted #9aa0ab. Accent is the existing orange #e2552b (it echoes Claude Code's terminal accent without copying it). Teal #2bb39a for success.
- Headings stay in Bricolage. Code, commands and the "prompt" UI use a monospace stack (`ui-monospace, SF Mono, Menlo`). No new font download.
- Motifs: a `>` prompt caret, a blinking cursor, typed-out text, box-drawing frames (`╭─╮`) around cards, a status line at the bottom of the view (mission, progress, key status), and `/command` style chips.
- Paper-kit scenes render with a dark palette, as cut paper on a dark desk.

### The track: five levels of missions
Each mission has the existing 3-step shape, so it reuses `steps.js` and `unfold.js`: **See it** (the animation), **Try it** (go do it, with the coach card), **Level up** (the pro move). Each one ends with a check that explains every answer. Missions:

| Level | Mission | Ends in |
|---|---|---|
| 1 Prompting | Why your answers are average: context, role, examples, format | Claude chat |
| 1 | Projects: give Claude a permanent brief | Claude Projects |
| 1 | Styles, memory and custom instructions | Claude settings |
| 2 Research and files | Research mode and web search: sourced answers | Claude chat |
| 2 | Artifacts: turn an answer into a tool, page or tracker | Claude chat |
| 2 | Files: analyse a spreadsheet or PDF | Claude chat |
| 3 Connect your world | Connectors (MCP): what they are, then add Google Drive, Gmail and Calendar | Claude settings > Connectors |
| 3 | Claude in Chrome: let Claude use a website for you | Chrome Web Store |
| 3 | Scheduled tasks: a morning brief that writes itself | Claude |
| 4 Build | Claude Code: install, sign in with Pro, first project | Terminal + claude.ai/code |
| 4 | GitHub + Claude: connect a repo, ask for a pull request | GitHub |
| 4 | Skills and plugins: install one, see it change behaviour | Claude Code |
| 5 Your own key | Get an API key (animated walkthrough) and the ANTHROPIC_API_KEY trap | platform.claude.com |
| 5 | Prompt Lab (below) | in app |

The mock outputs are animated, not static. For example, a Research answer types out with citations popping in, an artifact assembles into a working mini-tracker, a connector mission shows Gmail and Calendar tiles feeding a morning brief, and a Claude Code mission shows a terminal session ending in a pull request card. They are built with the paper kit and CSS. No video files.

### Toolkit: the repo and MCP shortlist
A searchable, filterable grid in the dark theme with three tabs: **Connectors**, **Repos**, **Skills & plugins**. Each card shows the name, publisher, a one-line "what it unlocks", who it's for (tags: everyone, PM, student, builder), where it works (Claude app, Claude Code, Desktop), how to install (button or copyable command), and a safety note. Clicking a card unfolds a 3-step "how to use it" with a mock result animation. *(My call)* Toolkit cards use one reusable animation template per tab (connector feeding Claude, repo cloning into a terminal, skill changing a reply), filled from each card's data. Only the 14 missions get bespoke scenes.

Starting shortlist (to be re-verified at build time for stars, last commit and licence):
- Connectors (official directory, claude.com/marketplace): Google Drive, Gmail, Google Calendar, Notion, Slack, Canva, Figma, Microsoft 365, Atlassian, Linear, Zapier, Supabase, Vercel, PubMed, GitHub.
- Repos and skills: anthropics/skills, anthropics/claude-plugins-official, obra/superpowers, anthropics/claude-code-action, hesreallyhim/awesome-claude-code (link only, CC BY-NC-ND), OthmanAdi/planning-with-files, wshobson/agents, alirezarezvani/claude-skills, VoltAgent/awesome-claude-code-subagents, microsoft/playwright-mcp, github/github-mcp-server, upstash/context7.
- Data lives in `web/src/overdrive-data.js` (one array, same validation style as `feed-check.js`), so the weekly job can later refresh it. Refreshing it automatically is out of scope for v1.

### The API key walkthrough
- An animated recreation of the console flow in Foldwise's own drawing style. It is not a screenshot and has no Anthropic logo. A cursor moves through the steps: sign in, API keys, Create key, "Continue with an API key", name/expiry/linked account/scope, then copy. A "shown once" warning pulses, then the person adds credits under Billing.
- Each step has a "Open this page" button (deep link to `platform.claude.com/keys/api-keys`, etc.). The coach card follows.
- It ends with the trap: "Don't put this in ANTHROPIC_API_KEY on the machine where you use Claude Code with Pro, or Code will bill the key." It also shows how to check with `/status`.

### Prompt Lab (needs a key, everything else doesn't)
- The person types a prompt they'd normally use. Foldwise shows an **upgraded** version with the changes highlighted (role, context, examples, format, success criteria), and each change explains itself on hover.
- *(My call)* The upgrade is **rule-based, in the page**, so it works with no key. It works as a checklist that detects what's missing (no role, no audience, no format, no example, no definition of done), asks one short question for each gap, and assembles the upgraded prompt from the answers. That also teaches the habit. With a key, an extra **Polish with Claude** button runs a real rewrite (one paid call, counted by the spend guard).
- **Run both**: both prompts go to the API in parallel, streaming side by side in two terminal panes, on the cheapest current Haiku model with max_tokens 800. A cost line shows the actual tokens and price per run.
- **Without a key**: a set of 6 built-in examples with pre-recorded outputs, played back as if streaming, so the lesson still lands.
- In the web artifact, Prompt Lab uses `window.claude` (no key needed there). The Mac app uses the person's key.
- A small spend guard: a per-session counter, plus a confirmation once the session passes $0.25.

### Links out and the coach card
- Each "Try it" opens the target in the default browser (`shell.openExternal`), whether that's claude.ai, platform.claude.com, github.com or the Chrome Web Store listing.
- The Mac app then shows a **coach card**: a small, frameless, always-on-top window (360×220, bottom-right, dark theme). It shows the current step, Next/Back and "Done, check me". It closes itself when the mission ends or when the person returns to the main window. On the web, the same coach appears as a sticky panel inside the page.
- There's no automation of the person's browser and no reading of their pages.

## Key storage and security
- Mac app: the key goes to the main process over IPC once and is stored with Electron `safeStorage` (macOS Keychain-backed) in userData. The renderer never reads it back. It only sees `{hasKey, last4}`.
- API calls run in the main process (`net.fetch` to `https://api.anthropic.com/v1/messages` with streaming), and chunks are forwarded to the renderer over IPC. The key never touches the page.
- The key is checked once on save with a 1-token request. Errors are shown in plain words: invalid key, no credits, rate limit.
- A **Remove key** button. No key in logs or crash output.
- Validate the input format (`sk-ant-` prefix, length) at the IPC boundary, and allow only that one host for calls.

## Name
- The track is called **Overdrive**. The tagline is "Get 10x more out of your Claude plan." The app stays **Foldwise** (renamed today). The UI reads "Foldwise Overdrive".
- It must not use the Claude or Anthropic marks. One footer line reads: "Independent guide. Not made by or affiliated with Anthropic."

## Progress, streaks and Home
- Mission completions count toward the existing streak and weekly goal (`S.done` uses ids prefixed `od-`).
- Home in Overdrive mode shows: the next mission, the Toolkit, Prompt Lab, and key status.
- ⌘K palette includes missions and toolkit items.

## Where the code goes
- New: `web/src/overdrive.css` (dark tokens, toggle, fold transition), `web/src/overdrive.js` (view, missions, toolkit, Prompt Lab UI, coach), `web/src/overdrive-data.js` (missions and shortlist), `web/src/od-scenes.js` (animated mock outputs).
- Changed: `body.html` (toggle, Overdrive nav and views, third path card), `assemble.py` (new files), `foldwise.js` (`doneCount()`, weekly goal label, ⌘K entries), `mac/main.js` + `preload.js` (key IPC, API streaming, coach window, ⌘O), `README.md` and `web/CLAUDE.md`.
- Build on the PR #5 branch (`claude/project-thread-rkkbus`, which holds the current Foldwise), as a new stacked PR.

## Left to the builder
- Exact copy for each mission, and the six Prompt Lab examples.
- Picking the exact current Haiku model id at build time (check the models list).
- Scene choreography details within the motion tokens.
- Final 12–15 items per toolkit tab after re-checking repo health.

## Testing
- Extend `t4.mjs` screenshots: Home with three paths, toggle mid-fold, Overdrive home, a mission, the Toolkit, the key walkthrough, and Prompt Lab with no key.
- Unit-style checks: overdrive-data validation, key format validation, the cost calculation.
- A manual Mac check: save, verify and remove a key, a live Prompt Lab run, coach card open/close, and the reduced-motion path.
