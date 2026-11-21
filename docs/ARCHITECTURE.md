# Architecture

How clockout.us is put together, and why. Everything below is traceable to a
file in this repo or to a check run on 2026-11-21; anything that could not be
verified here is marked **unverified**.

## Shape

A static site built by Astro 5.16 (`package.json`) and served by Vercel.

- `astro.config.mjs`: `site: 'https://clockout.us'`, `output: 'static'`,
  `build.format: 'directory'`, `trailingSlash: 'never'`, and dev/preview pinned
  to `127.0.0.1:4400`.
- No framework runtime, no database, no server code at request time. The only
  non-page route is `src/pages/sitemap.xml.ts`, which runs at build time.
- `npm run build` reported 26 pages and wrote 42 files to `dist/`: 26 HTML
  documents (25 routes plus `404.html`), `sitemap.xml`, one stylesheet and four
  client scripts under `/_astro/`, and the 10 files copied from `public/`
  (6 fonts, 2 images, favicon, `robots.txt`).

## Tree

```
src/
  pages/        index, about, services, how-it-works, contact, privacy,
                blog/index, blog/[...slug], 404, sitemap.xml.ts
  layouts/      Base.astro — head, metadata, page shell
  components/   Nav, Footer, Faq, Btn, Glyph, HeroArt, Marquee, Wordmark
  content/blog/ 18 Markdown articles
  content.config.ts
  styles/       system.css, site.css, tokens/
  scripts/      ui.ts (progressive enhancement), analytics.ts (optional GA4)
public/         fonts/, img/, favicon.svg, robots.txt
scripts/        verify-site.sh, site-status.mjs
```

## Routes and the 25-URL surface

Seven primary routes: `/`, `/about`, `/services`, `/how-it-works`, `/contact`,
`/blog`, `/privacy`. Eighteen articles sit at `/blog/<slug>`.

`src/pages/sitemap.xml.ts` is the canonical list: it hard-codes the seven
routes, maps every entry in the `blog` collection to `/blog/<id>`, and emits
`https://clockout.us` + path. The sitemap therefore contains exactly **25**
`<loc>` entries. `404` is rendered with `noindex` by `Base.astro` and is
correctly absent from the sitemap.

Article slugs are the Markdown filenames minus `.md`
(`blog/[...slug].astro`), carried over from the live Framer site so old
`/blog/...` links keep working without a redirect table. `the-free-look.md`
therefore serves at `/blog/the-free-look`.

## `<head>`, metadata and the build marker

`src/layouts/Base.astro` owns every head tag:

- `<title>` and description defaults, overridable per page; `canonical` built
  from the `site` constant plus the page path, so it is always absolute.
- Open Graph and Twitter tags, using `/img/og-clockout.png` at 1200×630.
- `favicon.svg`, plus preloads for the Fraunces and Inter Tight woff2 files.
- `<meta name="clockout-build" content="astro" />` — the marker. Both
  `scripts/verify-site.sh` and `scripts/site-status.mjs` look for it to prove
  which artifact is being served, so a correct-looking page from an old export
  cannot pass.
- A skip link, `Nav`, `<main id="main">`, `Footer`, and one inline module that
  imports `ui.ts` and calls `initAnalytics()`.

## 404 and robots

`src/pages/404.astro` renders the not-found page with `noindex` and emits
`dist/404.html`. `public/robots.txt` is static: allow everything, and point at
`https://clockout.us/sitemap.xml`.

## `vercel.json` and legacy URLs

`cleanUrls: true` and `trailingSlash: false` mean the served shape is `/about`,
not `/about/` and not `/about.html`. Ten redirects keep the old Framer
addresses alive:

| Source | Destination |
| --- | --- |
| `/m/subpages/blog_:slug` | `/blog/:slug` |
| `/m/subpages/blog` | `/blog` |
| `/m/subpages` | `/` |
| `/m/subpages/:page` | `/:page` |
| `/m/:path*` | `/:path*` |
| `/m` | `/` |
| `/subpages/blog_:slug` | `/blog/:slug` |
| `/subpages/blog` | `/blog` |
| `/subpages` | `/` |
| `/subpages/:page` | `/:page` |

The sources are deliberately extensionless. `cleanUrls` normalises `.html`
*before* redirect rules are evaluated, answering `308 /x.html → /x`, so a rule
whose `source` ends in `.html` never matches. `/index.html` therefore needs no
rule at all — cleanUrls sends it to `/` by itself.

The same normalization makes `…/index.html` collapse to its directory
(`/subpages/index.html` → `/subpages`, not `/subpages/index`). That is why
`/subpages` and `/m/subpages` have exact rules of their own instead of relying
on `:page`.

**Verified on preview `dpl_3Pbdc3nfRt6dYaBaeyCDgChvPAK3`, 2026-11-21.** Every
legacy URL below returned a `200` at the effective URL shown. The checks ran in
a signed-in browser against the branch preview; anonymous requests never reach
the redirects because preview protection answers first. Each URL is one
`cleanUrls` `308` plus at most one rule from the table.

| Legacy request | Final URL |
| --- | --- |
| `/index.html` | `/` |
| `/m/index.html` | `/` |
| `/m/about.html` | `/about` |
| `/m/subpages/index.html` | `/` |
| `/m/subpages/about.html` | `/about` |
| `/m/subpages/contact.html` | `/contact` |
| `/m/subpages/how-it-works.html` | `/how-it-works` |
| `/m/subpages/services.html` | `/services` |
| `/m/subpages/blog.html` | `/blog` |
| `/m/subpages/blog_the-free-look.html` | `/blog/the-free-look` |
| `/subpages/index.html` | `/` |
| `/subpages/about.html` | `/about` |
| `/subpages/contact.html` | `/contact` |
| `/subpages/how-it-works.html` | `/how-it-works` |
| `/subpages/services.html` | `/services` |
| `/subpages/blog.html` | `/blog` |
| `/subpages/blog_the-free-look.html` | `/blog/the-free-look` |

The older `.html`-shaped rules were removed rather than kept beside these:
they could never fire, and their presence hid the 404s. The redirect table is
the whole of the change to `vercel.json`; the routes themselves are unchanged.

## Content model

`src/content.config.ts` defines one collection with Astro's glob loader over
`src/content/blog/**/*.md`:

```ts
title: string
description: string   // default ''
date: string          // a display string, e.g. "November 9, 2026"
category: string
readTime: number      // minutes
```

`date` is kept as the string the site displays; the blog index sorts on
`new Date(date)`. `category` drives the filter buttons on `/blog` and the
related-posts ordering.

`blog/[...slug].astro` builds paths at build time, renders the Markdown, and
uses the `h2` headings for an on-page table of contents when there is more than
one. It also emits share links, an author box, and three related posts (same
category first, then the rest).

## Newsletter flow

```
footer form / blog form
  └─ src/scripts/ui.ts  (validation: email regex, ≤254 chars, 15 s abort)
       └─ POST https://whop-kit-bridge.emaildonovin.workers.dev/subscribe
            body: { email, website, company, title }   // website/company are honeypots
              └─ Cloudflare Worker (separate project, not this repo)
                   ├─ origin allowlist  → 403 {"error":"origin"} if not listed
                   ├─ honeypot fields   → silently dropped
                   └─ Sequenzy list     → double opt-in, answers {"ok":true}
```

Client handling: `{"ok":true}` shows "Almost done — check your inbox and click
the confirmation link"; `400` marks the email invalid; `429` asks the reader to
wait a minute; anything else (including `403`, `5xx`, timeout) shows the
service-unavailable message that offers `donovin@clockout.us` as a fallback.

Consequences worth knowing:

- `clockout.us` is on the Worker's allowlist; **preview origins are not**, so a
  newsletter POST from a preview returns `403 {"error":"origin"}`. That is the
  design working.
- The Worker's source, its allowlist, and the Sequenzy configuration are
  **unverified** from this repo — none of it lives here.

## Tally flow

`src/pages/contact.astro` embeds `https://tally.so/embed/e5QDAO` in an iframe
whose `src` is eager on purpose (a `data-tally-src` iframe waits on Tally's lazy
observer), loads `https://tally.so/widgets/embed.js`, and offers
`https://tally.so/r/e5QDAO` plus the email as fallbacks. Tally owns the form's
fields, storage and notifications; none of that is in this repo (**unverified**
here). `analytics.ts` listens for Tally's `Tally.FormSubmitted` postMessage,
accepts it only from `https://tally.so` and only for form id `e5QDAO`.

## Deploy and rollback model

Vercel project `clockout-framer-export`
(`prj_LXceTDy682DWuZBIUH9MyXNQ7sUw`, team `teamdonovin`) builds the repo:

- Git link: `donovinsims/clockout-website`, production branch `main`.
- No build, install or output-directory override; framework `null`; Node
  `26.x`. Vercel runs the repo's own `npm` scripts and serves the static build.
- Production aliases: `clockout.us`, `www.clockout.us`.
- Previews are created per branch and are SSO-protected
  (`all_except_custom_domains`), so only a signed-in owner sees them.
- Retention: 10 deployments, 30 days. Older ones expire and can no longer be
  promoted.

Rollback promotes a previously built production deployment; it does not rebuild
from git. That is why the pre-Astro deployment `dpl_DWtH9EY8YVaSZNTjhughLfWxpv9C`
(commit `84e0cf7`) still works even though the Framer files were deleted from
`main` — the build already exists on Vercel. Rolling back does not rewrite
history: the next push to `main` builds and promotes again.

The project name is historical (it was created for the Framer export); the
project itself serves the Astro build.

## Build determinism

`astro build` is **not** byte-reproducible. `src/components/Faq.astro` derives a
per-instance id prefix from `Math.random()`, so `faq-xxxxxx-0-a` changes on
every build. Page content, the sitemap and every asset are otherwise stable:
after normalising `faq-<id>-` the cleaned tree and `pre-cleanup-2026-11-21`
produced identical `dist/` output (42 files, sitemap byte-identical).

## Constraints that shaped all of this

- No client-side framework: pages are HTML + one small module. `ui.ts` degrades
  — nav, FAQ, filters and the newsletter all work only after JS, but nothing
  depends on measured text or timed repairs.
- One person's business: no invented proof, no metrics, one contact address.
- Analytics is opt-in at build time and currently off, so no consent surface is
  needed.
