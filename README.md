# Website Starter Kit

Astro starter for Jafar's local-business websites: the engineering of a finished site with no design in it.
Read `START.md` to begin a new site. Agent rules: `CLAUDE.md` (Claude Code) and `AGENTS.md` (Codex).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # builds to dist/ and runs the page checks
npm run build:demos   # builds every trade in trades/ into dist/<trade>/ (TRADES.md)
```

Content (text, photos, videos) lives in one folder per trade, `trades/<trade>/`; the code in `src/` holds none.
See `TRADES.md`.
