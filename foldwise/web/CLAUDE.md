# Engineerish (formerly Foldwise, before that Plain AI)

The Mac app wraps this page; see ../README.md. Extra pieces: `feed-check.js` (checks weekly ideas), `weekly.js` (adds them to the idea list), `specscene.js` (draws their pictures with the paper kit), `foldwise.js` + `foldwise.css` (home dashboard, streak, weekly goal, recall card, milestones, ⌘K jump, keyboard moves, feed refresh). Progress is still stored under the old `plainai.v1` key so nobody loses it.

Added 2026-12-14: `unfold.js` (each of the 3 steps opens into its own view: a step rail, one lens per step (picture it / engineers say / QuickCart + ask your team), linked words, and a check that explains every answer), `practice.js` (PM practice: 3 modules, 9 exercises, each Learn, Try, Write; progress in `S.pm`), `motion.css` (design tokens primitive > semantic > component, plus motion for every tile and toggle) and `motion.js` (sliding ink for nav and toggle groups, staggered tiles). All motion is off under prefers-reduced-motion.

Added 2026-12-14, Overdrive (third pathway, for Claude Pro owners): view `od` (`#od`, `#od-missions`, `#od-m-<slug>`, `#od-toolkit`, `#od-lab`, `#od-key`). `od-core.js` (pure logic: key format, cost, prompt gap audit and upgrade, content check), `overdrive-data.js` (14 missions, toolkit of connectors/repos/skills, 6 Prompt Lab examples, the key walkthrough), `od-scenes.js` (a small player that acts out each scene script), `overdrive.js` (views, mode toggle with the tri-fold transition, coach, Prompt Lab), `overdrive.css` (dark tokens under `body.od` only). Progress in `S.od`; missions also land in `S.doneAt` so they count toward the weekly goal. Tests: `node --test test/*.test.mjs` and `node test/od-shots.mjs [outdir]` (Playwright).

A single-page website that teaches tech, data and AI ideas to people who don't code.
Two user stories drive it:
1. A SaaS project manager with no AI or data fluency: foundations first, then ideas tied to their work.
2. A humanities MBA marketing student curious about PM and AI roles, happy to go deep.

## What's in it
- 111 ideas in 10 groups, each explained in 3 plain steps with a three.js picture that changes per step.
- Neutral example company "QuickCart" (no real company); an optional "about your work" line tailors examples.
- Two guided paths (pro: 18 ideas, learner: 20), a hint bar and a short tour on every page.
- Pages: Home (3D island map), Learn, Ask (drop a document, get a plain explanation), Play (build-the-machine puzzle), Fit check, Insights.

## Files
- `index.html`: the built site (open it in a browser).
- `src/`: the source pieces. `style.css`, `body.html`, `mid.js` (state, 3D scenes, routing, tours), `extra.js` (QuickCart examples, new ideas, paths), `steps.js` (3 steps per idea), `paper-kit.js` (paper cut-out kit: stickers, notes, hand-drawn lines, boxes) and `scenes-01-parts.js` … `scenes-10-people.js` (one unique paper scene per idea, registered as `PAPER[id]`; renderLesson uses it instead of the old shared visuals).
- `legacy/index.v2b.html`: the older build that still supplies the idea data and the Ask/Play/Fit/Insights code.
- `src/assemble.py`: rebuilds `index.html` from the pieces. Run from this folder: `python3 src/assemble.py`.
- `src/t4.mjs`: Puppeteer screenshot test (`node src/t4.mjs <width> <all|few> <x|tour> <ids>`).

## Notes
- Libraries and fonts are local in `vendor/` (three.js 0.160.0, pdf.js 3.11.174, Google Fonts latin subsets), so the app works offline.
- The Ask page calls Claude through `window.claude` when it runs as a claude.ai artifact, and falls back to built-in answers elsewhere.
- Design: warm paper #f5f1ea, ink #172033, orange #e2552b, teal #0e7c6b; Bricolage Grotesque and Plus Jakarta Sans; no violet.
- Live copy: https://claude.ai/artifact/DtUVZrykezKCenUuJw3Fdp
