# Technicals Tower

Finance interview study game. Plain static page, no build step: open `index.html`.

## Files
- `index.html` (~9 KB): markup only. Loads the files below in order.
- `style.css` (~40 KB): all CSS.
- `app.js` (~107 KB): all logic, wrapped in one `{ }` block: topics `T`/`TOP`, `LOCK`, mental math generators (`MM_LEVELS`, `GEN`), short answers `SA`, tiers (`checkTiers`, `tierLadder`), Siege roguelite mode (`siege*` functions, `ENEMIES`, `PERKS`, `COSM`; rides the normal `answer()` engine via `R.siege`), rendering, rounds, lessons UI, saving.
- `data/questions.js` (~116 KB): `Q` (question bank), `PRIMER` (topic primers), `TIERS_PRACTICE` (tier 2+ practice questions).
- `data/lessons.js` (~320 KB): `LESSONS` (tier 1 lessons) and `TIERS_DATA` (tier 2+ topics and lesson units).

## Saved progress
Everything lives in `S` in `app.js`. It loads from localStorage and the `window.claude` db. Never rename or remove existing `S` keys; add new ones with a default in `migrate()`.

## Token-saving rules
- Grep first, then read only the lines you need (`Read` with offset and limit).
- Never read `data/questions.js` or `data/lessons.js` whole. Grep for a topic id or question text, then read that slice. Some lines are huge, so use `cut -c1-300` on grep output.
- Don't read `app.js` whole either. Find the function by name with grep.
- Edit with small targeted replacements, not whole-file rewrites.
- Don't re-read a file you just edited.
- Keep replies short: what changed, how it was checked, what's next.

## Checking changes
Node isn't installed. Test in headless Chrome: set `window.__TT_TEST=1` before the scripts to expose `window.__tt` (state `getS`/`setS`, `T`, `Q`, `LESSONS`, `checkTiers`, `render`, ...), then `--dump-dom`.
