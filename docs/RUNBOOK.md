# Runbook

How to ship a change to clockout.us, check it properly, and undo it. Written
for the owner and for an agent working under `AGENTS.md`.

## 0. Start clean

```bash
git fetch origin
git switch -c <topic> origin/main
```

Never work on `main`; the owner merges. Vercel only builds commits authored by
the linked GitHub identity, so commit like this (no repo config change):

```bash
git -c user.name='Donovin Sims' \
    -c user.email='159774519+donovinsims@users.noreply.github.com' \
    commit -m "…"
```

If the author is wrong, the deployment fails with `COMMIT_AUTHOR_REQUIRED`.

## 1. Build and run the gate

```bash
npm install          # only if node_modules is missing
./scripts/verify-site.sh
```

The gate installs if needed, builds, serves `dist/` on a free port, and checks:
the seven routes return real HTML, the home page carries
`clockout-build="astro"`, an `/_astro/*.css` file resolves, and a bogus path is
404. Expected ending: `PASSED: all 11 checks passed.`

A failure means the build is not shippable. Do not weaken the gate.

## 2. Look at it locally

```bash
npm run preview
node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro
```

`site-status` must print `astro … OK`. It also guards the other direction: if a
Clockout page ever answers on 4321, it reports a collision instead of passing.

Useful spot checks while the preview is up:

```bash
for r in / /about /services /how-it-works /contact /blog /privacy; do
  printf '%-14s %s\n' "$r" "$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:4400$r)"
done
curl -s http://127.0.0.1:4400/sitemap.xml | grep -c '<loc>'        # 25
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:4400/__nope  # 404
```

## 3. Settled-state checklist

Status codes do not prove a page works. Load each route, let fonts and scripts
settle, then look:

| Route | What must be there |
| --- | --- |
| `/` | Nav with dropdowns, hero, the four-step stack, pricing cards, FAQ that opens, footer newsletter |
| `/about` | Founder photo loads, copy and stats intact |
| `/services` | Sections and cards, no collapsed or overlapping blocks |
| `/how-it-works` | Step sequence, workflow inspector switches rows on click |
| `/contact` | Tally iframe renders its form (or the Tally fallback link is visible), phone and `donovin@clockout.us` present |
| `/blog` | Featured post, 18 posts reachable, category filters change the count |
| `/privacy` | Text renders with normal measure and spacing |
| `/blog/the-free-look` | Article body, table of contents, author box, related posts |

Also: no console errors, no layout shift after load, footer clock ticking, and
one narrow width (≈390 px) with the nav toggle working.

If a page is blank, half-styled, or shows unloaded fonts, it is not done —
regardless of a 200.

## 4. Commit, push, preview

```bash
git push -u origin <topic>
```

Open the PR. Vercel builds a preview for the branch; wait for it to reach
`READY` (dashboard, or `VERCEL_GET_DEPLOYMENTS` filtered by `branch`). Then:

1. Open the branch alias while signed in as the owner — previews are
   SSO-protected; a `401` in an anonymous client is expected.
2. Run the same settled-state checklist on the preview. The preview is the
   first place the real build output is served over HTTPS.
3. Newsletter on a preview: a POST answers `403 {"error":"origin"}`. That is
   correct. Do not submit a real address from a preview to "check" it; the
   origin is not allowlisted and the submission is discarded.

If SSO stops you from rendering the preview, report it as **built, not
rendered** and say which checks are missing. A 200 from `curl` is not a
substitute.

## 5. Merge (owner only)

The owner merges the PR. Vercel then builds `main` and promotes it to
`clockout.us`. Wait for the deployment to show `READY` and `PROMOTED`, with the
commit SHA of the merge.

## 6. Post-deploy check on clockout.us

```bash
curl -s https://clockout.us/ | grep -c 'clockout-build" content="astro"'   # 1
curl -s https://clockout.us/sitemap.xml | grep -c '<loc>'                  # 25
curl -s -o /dev/null -w '%{http_code}\n' https://clockout.us/__nope       # 404
curl -s -o /dev/null -w '%{http_code}\n' https://clockout.us/blog/the-free-look  # 200
```

Then render `/`, `/contact`, `/blog` and one article in a real browser. Baseline
measured 2026-11-21: home `200` with the astro marker, sitemap 25 URLs,
`/blog/the-free-look` `200`, unknown paths `404`, `robots.txt` allows all and
names the sitemap.

## 7. Rollback

Rollback promotes an earlier **built** deployment; it does not rebuild from git.

1. Vercel → project `clockout-framer-export` → Deployments.
2. Pick a `READY` production deployment → Promote to Production (or Instant
   Rollback).
3. Reload `clockout.us` and confirm the artifact you meant to restore (the
   `clockout-build` marker identifies Astro vs. the old export).

Known good targets:

| Deployment | Commit | What it is |
| --- | --- | --- |
| `dpl_Hz1dkFsFjBLrbomNMnEHuwGe3oB6` | `186dac0` | First Astro production build (PR #9) |
| `dpl_DWtH9EY8YVaSZNTjhughLfWxpv9C` | `84e0cf7` | Last pre-Astro (Framer export) build |

Retention is 10 deployments / 30 days, so an old target may already have
expired. Rollback does not change the repository; the next push to `main`
builds and promotes again.

## 8. Quirks that look like bugs

- **Preview newsletter `403 {"error":"origin"}`** — the bridge Worker's origin
  allowlist. By design. Never "fix" it in the site.
- **Preview `401`/SSO wall** — Vercel preview protection, not a failed build.
- **`COMMIT_AUTHOR_REQUIRED`** — the commit author is not the linked GitHub
  account. Re-commit with the identity above; do not change Vercel settings.
- **Legacy `.html` URLs need extensionless redirect sources** — `cleanUrls`
  turns `/x.html` into a `308` to `/x` before redirect rules run, so a rule
  whose `source` ends in `.html` is dead. `vercel.json` therefore matches the
  normalized forms (`/subpages/blog`, `/subpages/:page`, `/subpages`, the
  `/m/...` shapes); `/index.html` needs no rule. `…/index.html` collapses to
  the directory (`/subpages/index.html` → `/subpages`), which is why
  `/subpages` and `/m/subpages` have exact rules. After any redirect change,
  re-test the old Framer URLs: `/subpages/blog.html`, `/subpages/about.html`,
  `/subpages/index.html`, `/m/subpages/about.html` and
  `/m/subpages/blog_the-free-look.html` must each end on a `200`.
- **Two builds of the same tree differ** — `Faq.astro` uses a `Math.random()`
  id prefix, so `faq-xxxxxx-*` ids change per build. Normalise
  `faq-[a-z0-9]+-` before diffing `dist/`.
- **Nothing on 4400 / stale page** — `astro preview` serves `dist/` as built.
  Re-run `npm run build`, or run `./scripts/verify-site.sh` which builds first.
- **4321 answers something else** — another local tool's port. The site is
  pinned to 4400; `node scripts/site-status.mjs` will tell you which is which.
