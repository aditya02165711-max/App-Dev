# Foldwise

Tech and AI, unfolded. A Mac app that teaches the ideas engineers talk about to people who don't code:
114+ ideas, each in three plain steps with a paper cut-out picture that builds up step by step.
New ideas arrive every Monday, written from that week's tech news.

## Folders
- `web/` the learning app itself (one page). Build with `python3 src/assemble.py` from `web/`. Fonts, three.js and pdf.js are in `web/vendor/`, so it works offline.
- `mac/` the Mac app (Electron). `npm install`, then `npm start` to run it, `npm run dist` to make the downloadable zips in `mac/dist/`.
- `feed/concepts.json` the weekly ideas. The Mac app downloads this file from GitHub a few times a day and shows new ideas as soon as they land.
- `updater/` the Monday job: reads Hacker News, Lobsters and arXiv (cs.AI), asks a free GitHub Models model (GPT-4.1, via the Action's own token) to pick up to 3 new ideas and write each one in the app's format (3 steps, QuickCart example, picture plan), checks every field, and updates the feed.
- `brand/` the mark (`mark.svg`) and the app icon (`icon.svg`, `icon-1024.png`).

## Turning on the Monday update
The workflow `.github/workflows/foldwise-weekly.yml` runs every Monday at 06:00 UTC and can also be started by hand from the Actions tab.
It needs no API key and costs nothing: the workflow asks for `models: read`, so the built-in `GITHUB_TOKEN` can call GitHub Models' free tier. Each run is one request.
Test locally with `GITHUB_TOKEN=<a token with Models read access> node updater/update.mjs --dry --force` (prints the new ideas without saving).

## How a weekly idea becomes a lesson
Each feed item has the same fields as a built-in idea (`n`, `one`, `an`, `s` for the 3 steps, `ex`, `eng`, `ask`, `deep`, `kw`, `rel`) plus `src` (the headlines it came from) and `scene`:
2 to 4 cards (icon, text, colour, step), arrows between cards, small value chips and handwritten notes, each tied to the step where it appears.
`web/src/specscene.js` draws that plan with the same paper kit the built-in pictures use. `web/src/feed-check.js` checks every field (lengths, icons, https links) before the app shows it.

## Installing the downloaded app
Unzip, drag Foldwise to Applications and open it. The app is signed ad hoc, not by an Apple developer account, so the first time macOS says it can't check it:
open System Settings > Privacy & Security, scroll down and click **Open Anyway**. Pick the zip that matches your Mac: `apple-silicon` for M1 and later, `intel` for older Macs.
