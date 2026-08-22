# AGENTS.md

## Overview
Static-ish blog site served via PHP under XAMPP. `index.php` is the only HTML page; all PHP endpoints return JSON and are called via `fetch` from `app.js`. Posts are rendered client-side by `loadPosts()` in `app.js` into `#posts > div`.

## Environment
- Runs under XAMPP; must be served from `http://localhost/blog-site/` (project lives in `C:\xampp\htdocs\blog-site`). Apache **and** MySQL must be running for auth to work.
- Requires Node deps: `npm install` after clone.

## Commands
- `npm run dev` — starts Tailwind watch + browser-sync concurrently (uses `concurrently`).
- `npm run tailwind` — `npx @tailwindcss/cli -i ./tailwind.css -o ./style.css --watch`.
- `npm run serve` — browser-sync proxy to `http://localhost/blog-site`.
- No test/lint/typecheck tooling exists; don't invent one.

## Architecture & auth
- DB: `blog_site` (MySQL). `db.php` is the mysqli connection (root, no password, `utf8mb4`).
  - `users`: `id, username (UNIQUE, ≤50), email (UNIQUE), password (plain text for now), role`.
  - `posts`: `id, author_id (→ users.id), title (≤255), image (URL), content (≤2048), created_at, updated_at`.
- Endpoints (all return JSON; POST mutation endpoints expect `Content-Type: application/x-www-form-urlencoded`):
  - `signup.php` (POST) — validates username ≤50, unique username/email, password ≥8; inserts; **sets cookies on success (auto-login)**.
  - `login.php` (POST) — verifies username + plain-text password; sets cookies.
  - `logout.php` (POST, no body) — clears cookies.
  - `create_post.php` (POST) — author taken from `$_COOKIE['user_id']` (forgeable, not re-verified against DB); validates title/image/content lengths; inserts into `posts`.
  - `posts.php` (GET) — returns all posts or, with `?author_id=<int>`, one author's posts, joined with `users.username`, ordered by `updated_at DESC`. `app.js loadPosts(authorId?)` calls this and renders into `#posts > div`; `nav-profile` click passes its `data-user-id` to filter.
- Auth state is carried in cookies `user_id` and `username` (24h, httponly). `index.php` renders nav buttons server-side based on `$_COOKIE['user_id']`: login/signup when logged out, profile/logout when logged in. `nav-create` is gated client-side: `app.js` refuses to open the post form unless `#nav-logout` exists (i.e. logged in).
- Client: `app.js` binds `#nav-signup`/`#nav-login` to toggle `#auth-form` (hides email + signup button in login mode), hides the form on outside click (unless inputs have value), and `location.reload()`s after successful signup/login/logout so PHP re-renders nav. Alerts are shown **only on errors / validation failures**, never on success.
- Security posture is intentionally minimal (forgeable plain `user_id` cookie, plain-text passwords, no session). Don't harden without being asked; if asked, a signed cookie or PHP session is the small next step.

## Conventions & gotchas
- Tailwind v4 CSS-first config: `tailwind.css` is `@import "tailwindcss";` + `@theme`/`@utility`. There is **no** `tailwind.config.js`; configure via `@theme` in `tailwind.css` if needed.
- `style.css` is **generated output** (committed to the repo, not gitignored). Edit `tailwind.css`, never `style.css`.
- Known bug in `serve` script: the watch glob is `.style.css` (leading dot), so browser-sync does not reload on CSS changes. Don't "fix" this silently; note it if editing.
- Form buttons use `type="button"` to avoid native form submission; `fetch` handles everything.
