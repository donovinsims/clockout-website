# Vercel cutover runbook

> **Historical, pre-cutover.** The cutover happened: `clockout.us` now serves the Astro build from `main` on Vercel. The "What is live now" section below describes the legacy Framer project before the move and is kept as the rollback record. For the current state use [`current-state.md`](current-state.md).

Making the Astro build the live `clockout.us` site. Nothing in this document
runs automatically; every step is manual and reversible.

## What is live now

- Project **`clockout-framer-export`** (team `teamdonovin`) serves the repo root
  as static files, with `framework`, `buildCommand` and `outputDirectory` unset.
- It owns **`clockout.us`** (primary) and **`www.clockout.us`**, which answers
  `307` to `https://clockout.us/`.
- DNS is on Vercel nameservers, so moving domains between projects in the same
  team needs no DNS edit.
- The repository remote is **`origin`** —
  `https://github.com/donovinsims/clockout-website.git`. `main` is the
  production branch; Vercel's Git integration only builds committed files.

> **Stop line.** This runbook does not authorize merging the PR or moving
> domains. Review the `astro-cutover` preview first; merge and the domain move
> are separate approvals.

## Branch model

| Ref | What it is |
| --- | --- |
| `origin/main` | Production history: the legacy export plus the docs that describe it. This is what Vercel's production branch points at today. |
| `codex/clockout-astro-rebuild` | The full Astro rebuild history. It has no common ancestor with `origin/main`. Tagged `astro-rebuild-2026-11-21`. |
| `astro-cutover` | One commit cut from `origin/main` whose tree equals `codex/clockout-astro-rebuild`. This is the review/PR branch; do not merge it until the preview is approved. |

The cutover is intentionally **not** a merge: the two histories are unrelated.
The `astro-cutover` commit is created with `git read-tree` from the rebuild, so
its parent is `origin/main` and its tree is identical to the rebuild.

## Project settings

Create a **new** project (do not change `clockout-framer-export`; it is the
rollback) and set:

| Setting | Value |
| --- | --- |
| Framework Preset | **Astro** |
| Root Directory | repository root (leave default) |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm ci` |
| Node.js Version | **22.x** |
| Production Branch | `main` |

Environment variables: **none required**. `PUBLIC_GA4_ID` is optional and only
enables the two funnel events in `src/scripts/analytics.ts`; leave it unset to
ship with measurement off. The Sequenzy key stays in the `clockout-bridge`
Worker and must never be set here.

`.vercelignore` keeps the legacy Framer export, screenshots, agent skills and
docs out of CLI uploads. A Git-integration deploy only sees committed files
anyway.

## First deploy — verify before touching domains

Deploy the branch and open the `*.vercel.app` URL:

- `/`, `/about`, `/services`, `/how-it-works`, `/contact`, `/blog`, one
  `/blog/<slug>`, `/privacy` all render with styles.
- `/sitemap.xml` and `/robots.txt` load; a missing path returns the 404 page.
- The home page carries `<meta name="clockout-build" content="astro">` — if it
  does not, Vercel served the legacy export, so stop.
- A built stylesheet at `/_astro/*.css` returns `200` with a CSS content type,
  and `/img/og-clockout.png` returns `200` at 1200×630. The social metadata
  points at that file.
- Legacy URLs redirect permanently: `/m/subpages/blog.html` → `/blog`,
  `/subpages/<page>.html` → `/<page>`, `/index.html` → `/`.
- **The newsletter form will not work on `*.vercel.app`.** The bridge Worker
  only allows `clockout.us` and `www.clockout.us`, so it returns
  `403 {"error":"origin"}` and the form shows its unavailable message. That is
  expected; test it after the domain move.

## Domain move

Do this only after the PR is merged and the preview has been reviewed. It is
not part of the rescue/cutover branch work.

1. New project → **Settings → Domains → Add** `clockout.us`.
2. Vercel reports it is used by `clockout-framer-export`; choose **Move**.
   Do not remove it from the old project first — moving keeps the record and
   leaves DNS untouched.
3. Set `clockout.us` as **Primary** for the new project.
4. Add `www.clockout.us` and choose **Move** as well.
5. Wait for the certificate, then check:
   - `curl -sI https://www.clockout.us` → `307`, `location: https://clockout.us/`.
   - `https://clockout.us/` serves the Astro marker above.
   - A legacy redirect still lands on the Astro page.
   - Submit a newsletter address from `https://clockout.us`; the Worker now
     accepts the origin and the success copy asks for the confirmation email.

## Rollback

Old project → **Settings → Domains → Add** `clockout.us`, choose **Move** back,
set it primary again, then move `www` back. DNS is unchanged, so the swap takes
effect at the edge within a couple of minutes.
