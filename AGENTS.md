# AGENTS.md

## Overview
Static-ish blog site served via PHP under XAMPP. `index.php` is the single entry point; auth is handled by small PHP endpoints that return JSON and are called via `fetch` from `app.js`.

## Environment
- Runs under XAMPP; must be served from `http://localhost/blog-site/` (project lives in `C:\xampp\htdocs\blog-site`). Apache **and** MySQL must be running for auth to work.
- Requires Node deps: `npm install` after clone.

## Commands
- `npm run dev` — starts Tailwind watch + browser-sync concurrently (uses `concurrently`).
- `npm run tailwind` — `npx @tailwindcss/cli -i ./tailwind.css -o ./style.css --watch`.
- `npm run serve` — browser-sync proxy to `http://localhost/blog-site`.
- No test/lint/typecheck tooling exists; don't invent one.

## Architecture & auth
- DB: `blog_site` (MySQL). `users` table: `id, username (UNIQUE, ≤50), email (UNIQUE), password (plain text for now), role`. `db.php` is the mysqli connection (root, no password).
- Endpoints (all return JSON, all require `Content-Type: application/x-www-form-urlencoded`):
  - `signup.php` — validates username ≤50, unique username/email, password ≥8; inserts; **sets cookies on success (auto-login)**.
  - `login.php` — verifies username + plain-text password; sets cookies.
  - `logout.php` — clears cookies.
- Auth state is carried in cookies `user_id` and `username` (24h, httponly). `index.php` renders nav buttons server-side based on `$_COOKIE['user_id']`: login/signup when logged out, profile/logout when logged in.
- Client: `app.js` binds `#nav-signup`/`#nav-login` to toggle `#auth-form` (hides email + signup button in login mode), hides the form on outside click, and `location.reload()`s after successful signup/login/logout so PHP re-renders nav. Alerts are shown **only on errors**.
- Security posture is intentionally minimal (forgeable plain `user_id` cookie, plain-text passwords). Don't harden without being asked; if asked, a signed cookie or PHP session is the small next step.

## Conventions & gotchas
- Tailwind v4 CSS-first config: `tailwind.css` is `@import "tailwindcss";` + `@theme`/`@utility`. There is **no** `tailwind.config.js`; configure via `@theme` in `tailwind.css` if needed.
- `style.css` is **generated output** (committed to the repo, not gitignored). Edit `tailwind.css`, never `style.css`.
- Known bug in `serve` script: the watch glob is `.style.css` (leading dot), so browser-sync does not reload on CSS changes. Don't "fix" this silently; note it if editing.
- Form buttons use `type="button"` to avoid native form submission; `fetch` handles everything.
