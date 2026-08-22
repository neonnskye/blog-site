# AGENTS.md

## Overview
Static blog site: a single entry point `index.php` (plain HTML rendered through PHP). No PHP backend logic, no database, no tests, no build step beyond Tailwind.

## Environment
- Runs under XAMPP; must be served from `http://localhost/blog-site/` (project lives in `C:\xampp\htdocs\blog-site`). Apache must be running for anything to work.
- Requires Node deps: `npm install` after clone.

## Commands
- `npm run dev` — starts Tailwind watch + browser-sync concurrently (uses `concurrently`).
- `npm run tailwind` — `npx @tailwindcss/cli -i ./tailwind.css -o ./style.css --watch`.
- `npm run serve` — browser-sync proxy to `http://localhost/blog-site`.

## Conventions & gotchas
- Tailwind v4 CSS-first config: `tailwind.css` is just `@import "tailwindcss";`. There is **no** `tailwind.config.js`; configure via `@theme` in `tailwind.css` if needed.
- `style.css` is **generated output** (committed to the repo, not gitignored). Edit `tailwind.css`, never `style.css`.
- Known bug in `serve` script: the watch glob is `.style.css` (leading dot), so browser-sync does not reload on CSS changes. Don't "fix" this silently; note it if editing.
- No test/lint/typecheck tooling exists; don't invent one.
- Existing PHP markup is minimal/static; if adding PHP features (auth, DB), you'd introduce them—nothing backend exists yet.