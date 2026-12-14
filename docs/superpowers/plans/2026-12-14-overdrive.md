# Overdrive Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add "Foldwise Overdrive", a dark, terminal-styled third pathway that teaches Claude Pro owners to get far more out of Claude: 14 animated missions, a curated Toolkit of connectors/repos/skills, an animated API-key walkthrough and an optional-key Prompt Lab.

**Architecture:** One new hash view `od` (sub-routes `#od`, `#od-missions`, `#od-m-<id>`, `#od-toolkit`, `#od-lab`, `#od-key`) inside the existing one-page app, themed by `body.od` tokens scoped to `.od-*` components. Pure logic lives in `od-core.js` (Node-testable); content lives in `overdrive-data.js`; rendering in `overdrive.js` + `od-scenes.js`. The Mac app stores the key with `safeStorage` and makes all API calls from the main process; the page sees only `{hasKey,last4}` and streamed text.

**Tech Stack:** Vanilla JS/CSS assembled by `web/src/assemble.py`; Electron 39 (`mac/`); `node --test` for unit tests; Puppeteer for screenshots (as in `web/src/t4.mjs`).

**Spec:** `docs/superpowers/specs/2026-12-14-overdrive-design.md` (branch `claude/project-thread-g7t0zh`). Executors read both.

## Global Constraints
- Work on a new branch off `claude/project-thread-rkkbus` (PR #5); open a PR stacked on it. All paths below are under `foldwise/`.
- Name in UI: "Foldwise Overdrive"; tagline "Get 10x more out of your Claude plan." Never "Claude" in the track name; no Claude/Anthropic logos. Footer line verbatim: "Independent guide. Not made by or affiliated with Anthropic."
- Dark tokens: bg #0f1115, surface #171a21, text #e8e6e1, muted #9aa0ab, accent #e2552b, success #2bb39a. Mono stack `ui-monospace, "SF Mono", Menlo, monospace`. No violet, no new font files.
- Dark styles only apply under `body.od` to `.od-*` selectors; no legacy view changes colour.
- Toggle fold ~650ms using `--ease-fold`; under `prefers-reduced-motion` a 150ms crossfade; no other motion.
- The key: never in localStorage, logs, URLs, the feed, or any request except `https://api.anthropic.com`. Format check at IPC boundary: `/^sk-ant-[A-Za-z0-9_\-]{20,200}$/`.
- Prompt Lab: cheapest current Haiku model, `max_tokens: 800`; confirm once session spend passes $0.25.
- Everything except live Lab runs works with no key. In the claude.ai artifact, Lab uses `window.claude` (no key UI shown).
- Progress keys: `S.od = {on:false, last:"start", done:{}, spend:0}`; storage key stays `plainai.v1`.

## Review Focus
1. Pasted key with surrounding whitespace/newline → trimmed then validated; a wrong prefix shows "That doesn't look like an API key" (test in Task 1).
2. Key valid but account has no credits / 401 / 429 → plain message, Lab falls back to recorded examples, nothing crashes (test in Task 7).
3. Reloading on a deep link `#od-m-<id>` with an unknown id → lands on `#od-missions`, body stays dark (test in Task 3).
4. Rapid double toggle mid-fold → ends in the last requested mode, no stuck overlay (test in Task 3).
5. Empty or one-word prompt in Lab → audit lists every gap, upgrade still produces a usable prompt (test in Task 1).

---

### Task 1: Pure logic core (`od-core.js`)

**Files:**
- Create: `web/src/od-core.js`, `web/test/od-core.test.mjs`, `web/test/load.mjs`

**Interfaces:**
- Produces (globals in page, also loadable in Node via `vm`):
  - `odKeyCheck(raw: string) -> {ok: boolean, key?: string, error?: string}`
  - `odCost(usage: {input_tokens:number, output_tokens:number}, price: {in:number, out:number}) -> number` (USD; price per million tokens)
  - `odAudit(prompt: string) -> Array<{gap: "role"|"audience"|"context"|"example"|"format"|"done", ask: string, why: string}>`
  - `odUpgrade(prompt: string, answers: {[gap:string]: string}) -> {text: string, parts: Array<{gap: string, text: string}>}`
  - `odCheckData(d: {missions:any[], toolkit:any[], lab:any[]}) -> string[]` (list of problems; empty = valid)
  - `OD_PRICE = {model: string, in: number, out: number}`
- `web/test/load.mjs`: `loadPage(...files: string[]) -> object` runs the files in one `vm` context and returns it.

- [ ] **Step 1: Write failing tests** in `web/test/od-core.test.mjs`:
  - `odKeyCheck("  sk-ant-" + "a".repeat(40) + "\n")` → `{ok:true, key:"sk-ant-"+"a".repeat(40)}`; `odKeyCheck("sk-proj-123")` → `ok:false`, `error === "That doesn't look like an API key. It should start with sk-ant-."`; `odKeyCheck("")` → `ok:false`.
  - `odCost({input_tokens:1e6, output_tokens:0},{in:1,out:5}) === 1`; `odCost({input_tokens:200,output_tokens:800},{in:1,out:5})` ≈ `0.0042`.
  - `odAudit("write a blog post")` gaps include `role, audience, format, done`; `odAudit("")` returns all six gaps; `odAudit("You are a CFO. For my board, using the table below, write 5 bullets. Done when each has a number. Example: ...")` returns `[]`.
  - `odUpgrade("write a blog post", {role:"a senior editor", audience:"first-time founders"}).text` contains both answers and the original ask; `parts.map(p=>p.gap)` equals `["role","audience"]`; `odUpgrade("", {})` returns non-empty `text`.
  - `odCheckData({missions:[{id:"x"}],toolkit:[],lab:[]})` returns problems naming missing fields.
- [ ] **Step 2:** Run `node --test web/test/` → FAIL (functions undefined).
- [ ] **Step 3: Implement** in `web/src/od-core.js`. Gap detection is regex-based per gap (e.g. role: `/\b(you are|act as|as an?)\b/i`; format: `/\b(bullets?|table|list|\d+\s+words|json|steps)\b/i`; done: `/\b(done when|success|must include|so that)\b/i`; example: `/\b(example|e\.g\.|like this)\b/i`; audience: `/\b(for (my|our|a|an)|audience|readers?)\b/i`; context: prompt length ≥ 120 chars or contains "below"/"attached"). Upgrade assembles in fixed order role, context, original ask, audience, example, format, done. `odCheckData` required fields: mission `id,level(1-5),title,goal,steps[3]{see,try,up},link(https),scene`; toolkit `id,tab("connectors"|"repos"|"skills"),name,publisher,unlocks,for[],where[],install{kind:"link"|"cmd",value},safety`; lab `id,prompt,better,outA,outB`. Fill `OD_PRICE` from the current Claude models/pricing page (cheapest Haiku), and note the date in a comment.
- [ ] **Step 4:** `node --test web/test/` → PASS.
- [ ] **Step 5:** Commit `Overdrive: pure logic core with tests`.

### Task 2: Content (`overdrive-data.js`)

**Files:**
- Create: `web/src/overdrive-data.js`, `web/test/od-data.test.mjs`

**Interfaces:**
- Consumes: `odCheckData` (Task 1).
- Produces: globals `OD_MISSIONS` (14, ids prefixed `od-`), `OD_TOOLKIT` (12–15 per tab), `OD_LAB` (6), `OD_KEY_STEPS` (array of `{title, text, url?}` for the walkthrough, in spec order: sign in, API keys page `https://platform.claude.com/keys/api-keys`, Create key, "Continue with an API key", name/expiry/linked account/scope, copy once, add credits under Billing, the ANTHROPIC_API_KEY trap with `/status`).

- [ ] **Step 1:** Write `od-data.test.mjs`: `loadPage("src/od-core.js","src/overdrive-data.js")`; assert `odCheckData({missions:OD_MISSIONS,toolkit:OD_TOOLKIT,lab:OD_LAB})` is `[]`, mission count 14 matching the spec table order, each tab has 12–15 items, every `link`/`install.value` of kind link starts with `https://`, ids unique.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Re-verify every repo in the spec shortlist with `gh api repos/<owner>/<repo> --jq '[.stargazers_count,.pushed_at,.license.spdx_id,.archived]'`; drop archived or >9-month-stale ones; connectors from the claude.com marketplace list. Write the data, plain-word copy, each item's `safety` line (e.g. "Runs scripts on your machine: read SKILL.md first"). awesome-claude-code is link-only.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `Overdrive: missions, toolkit and lab content`.

### Task 3: Shell, theme, toggle and fold transition

**Files:**
- Create: `web/src/overdrive.css`, `web/src/overdrive.js`, `web/test/od-shots.mjs`
- Modify: `web/src/body.html` (toggle `#odToggle` in header; `#odNav` beside `#mainNav`; `<div data-view="od" class="view od-root">`; third card in Home `.how`/paths area linking `#od`; footer line), `web/src/mid.js:229` (add `"od"` to `VIEWS`), `web/src/assemble.py` (append `overdrive.css` to styles; `od-core.js`, `overdrive-data.js`, `od-scenes.js`, `overdrive.js` after `motion.js`), `web/src/foldwise.js` (`doneCount()` adds `Object.keys(S.od.done).length`; goal label "steps this week"; palette rows for missions, toolkit, lab).

**Interfaces:**
- Produces: `odRoute(sub: string)` (called from `route()` when view is `od`; `sub` is the hash after `od-`), `odSetMode(on: boolean)` (runs the fold, sets `body.od`, swaps nav, stores `S.od.on`/`S.od.last`), `odRenders = {home, missions, mission, toolkit, lab, key}` registry later tasks fill.

- [ ] **Step 1:** Write `od-shots.mjs` (copy `t4.mjs` setup; serve `web/`): visit `#start` → 3 path cards; click `#odToggle` → after 900ms `document.body.classList.contains("od")` and `location.hash === "#od"`; screenshot mid-fold at 320ms; click toggle twice within 100ms → ends light with no `.od-fold` element left; `#od-m-nope` → hash becomes `#od-missions`, body dark; reload keeps dark; `#learn` background stays `rgb(245, 241, 234)`; zero page errors.
- [ ] **Step 2:** `python3 src/assemble.py && node test/od-shots.mjs` → FAIL.
- [ ] **Step 3:** Implement. Fold: a fixed `.od-fold` overlay with two panels hinged on vertical creases from the toggle's x, animated via `clip-path` + `transform` with `--ease-fold`; swap `body.od` at 50%; remove overlay on `animationend` and on any new toggle (cancel). Use `document.startViewTransition` when present. Status line at bottom of `.od-root`. Home (`odRenders.home`): next mission, Toolkit, Lab, key status cards.
- [ ] **Step 4:** Rerun → PASS; `node --test test/` still PASS.
- [ ] **Step 5:** Commit `Overdrive: dark view, toggle and fold transition`.

### Task 4: Missions and bespoke scenes

**Files:**
- Create: `web/src/od-scenes.js`
- Modify: `web/src/overdrive.js`, `web/test/od-shots.mjs`

**Interfaces:**
- Consumes: `OD_MISSIONS`, paper kit (`paper-kit.js`), `odRenders`.
- Produces: `OD_SCENES[sceneId](el: HTMLElement, step: 1|2|3) -> {stop(): void}`; `odComplete(id)` (sets `S.od.done[id]`, calls existing `markLearnDay()`, toast).

- [ ] **Step 1:** Extend shots: `#od-missions` lists 14 grouped by 5 levels; open each mission, click steps 1–3, assert scene root has children and no errors; "Try it" calls `FOLD.open` (stubbed) with the mission `link`, or `window.open` on web; finishing the check marks done and the Home count rises by 1.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement mission view reusing the 3-step rail pattern from `unfold.js` (See it / Try it / Level up) and its explained check. One scene per mission (14), dark paper palette, typed-text + cursor helper shared in `od-scenes.js`; every scene renders its final frame instantly under reduced motion. "Try it" also opens the coach: `FOLD.coach.show(...)` on Mac, otherwise a sticky `.od-coach` panel in the page with the same Next/Back/Done (shots assert it appears on web).
- [ ] **Step 4:** Rerun → PASS.
- [ ] **Step 5:** Commit `Overdrive: 14 missions with animated results`.

### Task 5: Toolkit

**Files:** Modify `web/src/overdrive.js`, `web/src/od-scenes.js`, `web/test/od-shots.mjs`

**Interfaces:**
- Consumes: `OD_TOOLKIT`.
- Produces: `OD_TEMPLATES.{connectors,repos,skills}(el, item, step) -> {stop()}`.

- [ ] **Step 1:** Shots: 3 tabs with counts matching data; search "drive" shows Google Drive only; filter tag "student" narrows list; card opens 3-step unfold with template scene; `cmd` installs show a Copy button that writes `item.install.value` to clipboard.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement grid (box-drawing frame cards), search, tag filter, unfold. **Step 4:** PASS. **Step 5:** Commit `Overdrive: toolkit of connectors, repos and skills`.

### Task 6: Key walkthrough and Prompt Lab (page side)

**Files:** Modify `web/src/overdrive.js`, `web/src/od-scenes.js`, `web/test/od-shots.mjs`

**Interfaces:**
- Consumes: `OD_KEY_STEPS`, `OD_LAB`, `odAudit`, `odUpgrade`, `odCost`, `odKeyCheck`, `OD_PRICE`; Mac bridge from Task 7 (`FOLD.key`, `FOLD.lab`) when `window.FOLD?.key` exists, else `window.claude?.complete`, else playback only.
- Produces: `odLabRun(promptA: string, promptB: string) -> void` (renders two streaming panes).

- [ ] **Step 1:** Shots, no key, plain browser: `#od-key` animates a cursor through all `OD_KEY_STEPS` with an "Open this page" button per step that has `url`; no key input shown when neither `FOLD.key` nor desktop. `#od-lab`: typing "write a blog post" lists the gaps; answering two shows highlighted upgrade; "Run both" plays a recorded `OD_LAB` example. With stubbed `window.claude.complete` resolving "A"/"B": both panes show text, no cost line. With stubbed `FOLD.key.status → {hasKey:true,last4:"abcd"}` and `FOLD.lab` emitting chunks + `{usage:{input_tokens:200,output_tokens:800}}`: cost line shows "$0.0042" (with test price); after spend exceeds 0.25 the next run asks to confirm.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. Key screen (Mac only): input, Save (`FOLD.key.save`), status "Key ending abcd", Remove; errors from Task 7 shown verbatim. **Step 4:** PASS. **Step 5:** Commit `Overdrive: key walkthrough and prompt lab`.

### Task 7: Mac main process: key, API streaming, coach card, ⌘O

**Files:**
- Create: `mac/anthropic.js`, `mac/test/anthropic.test.mjs`, `mac/coach.html`
- Modify: `mac/main.js`, `mac/preload.js`, `mac/package.json` (`"test": "node --test test/"`), `mac/build.mjs` (copy `coach.html`)

**Interfaces:**
- `mac/anthropic.js` (no Electron imports): `buildRequest(key: string, {model, system, prompt, max_tokens, stream}) -> {url: "https://api.anthropic.com/v1/messages", init: RequestInit}` (headers `x-api-key`, `anthropic-version: 2023-06-01`, `content-type`); `parseSSE(buffer: string) -> {events: object[], rest: string}`; `friendlyError(status: number, body: string) -> string` (401 "That key was turned down. Check it or make a new one.", 400 with "credit" → "Your API account has no credits. Add some under Billing.", 429 "Too many runs at once. Wait a minute.", else "Claude didn't answer. Try again.").
- Preload adds to `FOLD`: `key: {save(k) -> Promise<{ok,last4?,error?}>, status() -> Promise<{hasKey,last4?}>, remove() -> Promise<void>}`, `lab: {run(runId: string, opts) -> void, onChunk(cb(runId, text)), onDone(cb(runId, {usage?, error?}))}`, `coach: {show({title, text, i, n}), hide()}`, `onCommand` gains `"od:toggle"`.

- [ ] **Step 1:** Tests: `buildRequest` puts the key only in headers (`JSON.stringify(init.body)` lacks it; url exact); `parseSSE` splits two `data:` events across a chunk boundary and returns the partial tail in `rest`; `friendlyError` maps the four cases.
- [ ] **Step 2:** `cd mac && npm test` → FAIL. **Step 3:** Implement. `main.js`: `ipcMain.handle("key:save")` → `odKeyCheck`-equivalent regex, 1-token verify call (`max_tokens:1`), `safeStorage.encryptString` to `userData/od-key.bin`; `key:status` returns last4 only; `key:remove` deletes file. `lab:run` streams via `net.fetch` and sends `lab:chunk`/`lab:done`; refuse if no key. Coach: frameless `BrowserWindow` 360×220, `alwaysOnTop`, bottom-right of primary display, loads `coach.html`, Next/Back/Done relay to main window via `cmd`; hide on main window focus or mission end. Menu: "Overdrive" ⌘O → `go("od:toggle")`. Never log the key or request headers.
- [ ] **Step 4:** `npm test` PASS; `npm start` manual: save/verify/remove key, live Lab run, coach open/close, ⌘O.
- [ ] **Step 5:** Commit `Overdrive: Mac key storage, streaming and coach card`.

### Task 8: Docs, full check and PR

**Files:** Modify `README.md`, `web/CLAUDE.md`; rebuild `web/index.html`.

- [ ] **Step 1:** Add an Overdrive section to both docs (files, key handling, how to refresh the toolkit).
- [ ] **Step 2:** `python3 src/assemble.py`, `node --test test/`, `node test/od-shots.mjs`, existing `t4.mjs` with `few` → all pass, no page errors; screenshots at 1440 and 390 widths reviewed by eye.
- [ ] **Step 3:** Commit, push, open PR stacked on PR #5 with screenshots; republish the artifact and build Mac zips into `/mnt/project-files/foldwise/` only after aditya approves the PR.
