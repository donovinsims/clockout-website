# Clockout — clockout.us

The website for Clockout, Donovin Sims' process and automation practice in
Roscoe, Illinois. A static Astro build served from Vercel at
<https://clockout.us>.

## Source of truth

This folder is a **working copy**. The canonical repository is GitHub
`donovinsims/clockout-website` (private), branch `main`. Vercel builds `main` on
push; production is whatever deployment that build promoted.

Nothing about DNS, domains, or Vercel project settings lives in this repo, and
nothing here can change them.

## What is in here

| Path | What it is |
| --- | --- |
| `src/pages/` | The seven pages, the blog index, `blog/[...slug].astro`, `404.astro`, and `sitemap.xml.ts` |
| `src/components/` | Nav, Footer, FAQ, buttons, hero art, marquee, wordmark |
| `src/layouts/Base.astro` | `<head>` (metadata, OG tags, canonical, build marker) and the page shell |
| `src/content/blog/` | 18 Markdown articles with front matter |
| `src/content.config.ts` | The blog collection schema |
| `src/styles/` | `system.css`, `site.css`, and design tokens |
| `src/scripts/` | Progressive enhancement (`ui.ts`) and optional analytics (`analytics.ts`) |
| `public/` | Fonts, favicon, OG image, founder photo, `robots.txt` |
| `astro.config.mjs` | Static output, `dist/`, port 4400 |
| `vercel.json` | Clean URLs and the redirects that keep old Framer URLs alive |
| `scripts/verify-site.sh` | The release gate |
| `scripts/site-status.mjs` | Says which app is answering on a local port |

The repo previously carried the original Framer export (`index.html`,
`subpages/`, `m/`, `styles/`, `assets/`) plus audit notes, agent tooling and a
CEZAR cockpit under `.ai/`. All of it was reference material that no build ever
read, and it was deleted on 2026-11-21. The pre-deletion tree is preserved by
the tag `pre-cleanup-2026-11-21`.

## Run it

```bash
npm install
npm run dev       # http://127.0.0.1:4400
npm run build     # writes dist/
npm run preview   # serves dist/ on 4400
```

Port 4400 is pinned in `astro.config.mjs` for both dev and preview. Astro's
default 4321 belongs to another local tool, and the pin means a bare
`npm run dev` cannot take that address by accident.

## Check it before it ships

```bash
./scripts/verify-site.sh
node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro
```

`verify-site.sh` installs if needed, builds, serves `dist/` on a free port, and
fails unless the seven routes return real HTML, the home page carries the
`clockout-build` marker, a `/_astro/*.css` file resolves, and a bogus path
returns 404. It reported 11/11 passing on 2026-11-21.

A 200 is not the standard. The standard is a **settled-state render**: fonts
loaded, scripts run, nothing shifting, and the page looking right. See
[`docs/RUNBOOK.md`](docs/RUNBOOK.md).

## Deploy

Merge to `main` through a pull request; the owner merges. Vercel builds and
promotes the result to the production aliases (`clockout.us`, `www.clockout.us`).
There is no CLI deploy step and no build output to upload.

Two constraints that have already bitten this repo:

- **Commit identity.** Vercel refuses a build whose commit author is not the
  linked GitHub account (`COMMIT_AUTHOR_REQUIRED`). Commit as
  `Donovin Sims <159774519+donovinsims@users.noreply.github.com>`, e.g.
  `git -c user.name='Donovin Sims' -c user.email='159774519+donovinsims@users.noreply.github.com' commit`.
- **Preview access.** Preview URLs are SSO-protected. A preview returning 401
  in an anonymous client is the protection working, not a broken build.

**Rollback** promotes an earlier production deployment; it does not rebuild.
The last pre-Astro production build is `dpl_DWtH9EY8YVaSZNTjhughLfWxpv9C`
(commit `84e0cf7`). Vercel retains 10 deployments for 30 days. Details in
[`docs/RUNBOOK.md`](docs/RUNBOOK.md).

## The two forms, and where their backends live

**Contact** is a Tally form, id `e5QDAO`, embedded at
`https://tally.so/embed/e5QDAO` with `https://tally.so/r/e5QDAO` as the
fallback link. Tally owns the form definition, its fields and its
notifications. Nothing about it is editable from this repo.

**Newsletter** is two copies of the same form (`Footer.astro` and the blog
index), handled by `src/scripts/ui.ts`. Each POSTs

```json
{ "email": "…", "website": "", "company": "", "title": "" }
```

to `https://whop-kit-bridge.emaildonovin.workers.dev/subscribe`. That is a
separate Cloudflare Worker in the owner's account; the name `whop-kit-bridge`
is historical and does not indicate a Whop dependency. The Worker validates
the request, drops submissions that fill its hidden honeypot fields, adds the
address to a Sequenzy list with double opt-in, and answers `{"ok":true}` on
success. From an origin outside its allowlist it answers `403 {"error":"origin"}`
— so a newsletter POST from a Vercel preview returning 403 is correct
behaviour, not a site bug. The Worker's code is not in this repository
(unverified here).

## Analytics

`src/scripts/analytics.ts` loads Google Analytics **only** when the build has
`PUBLIC_GA4_ID` set. It is unset, so the built site ships no analytics tag and
no GA code (0 matches for `googletagmanager` across all 42 files in `dist/`,
checked 2026-11-21). The only two events it will ever send are `cta_click` and
a verified `form_submit` from the Tally form; there is deliberately no
`generate_lead`.

Turning analytics on is an owner decision: set `PUBLIC_GA4_ID` at build time.

## Documentation

| Document | Read it when |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | You are an agent working in this repo and need the rules |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | You need to know how routing, content, redirects and deploys fit together |
| [`docs/RUNBOOK.md`](docs/RUNBOOK.md) | You are shipping, checking, or rolling back a change |
