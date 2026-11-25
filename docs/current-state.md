# Current state

## Workspace and release update — 2026-11-25

[The workspace handoff](workspace-handoff.md) records the completed separation
from HQ, the rename/consolidation sequence, active SEO routing and recovery.
GitHub main at this inspection is `c0abd2c`, merged PR #16: catalog v7 and the
AI Assessment/AI Concierge pages supersede the earlier pricing narrative below.
Production was observed READY at `dpl_6VefZYt2JRsU62KRUNNqT5SLMEZ9`.
The local consolidation build passed (29 pages); the full shell gate failed and
browser parity remains unverified. These are separate checks.

The remaining release/UI observations below were last verified on their stated
dates. In particular, the earlier `36063a4` deployment and older catalog references
are historical, not the latest release. Do not infer that old open items or
provider states were freshly tested by this documentation update.


> The single current-state record. If another document disagrees about what is
> live or what remains open, this page wins; the audits and plans keep their own
> history. Last verified **2026-11-24**.

## Live now

- **Production:** `https://clockout.us` serves the Astro build from `main` on Vercel. The home page carries `<meta name="clockout-build" content="astro">`.
- **Apex and www:** `clockout.us` is primary; `www.clockout.us` answers `307` to the apex.
- **Routes:** 8 primary pages, `/404`, and 18 notes — 27 generated pages. `/sitemap.xml` lists 26 canonical URLs with `<lastmod>` on the notes and `/blog`; `/rss.xml` carries the 18 notes.
- **Measurement:** off. The live home page loads no `googletagmanager` script; production does not set `PUBLIC_GA4_ID`. See [`docs/cro/measurement.md`](cro/measurement.md).
- **Legacy URLs:** the old export's 18 `.html` URLs (`/index.html`, `/subpages/*.html`, `/m/index.html`, `/m/subpages/*.html`) redirect to their Astro routes and all return `200`; verified 2026-11-23.
- **Pricing:** the four offers and three care plans are published at `/pricing` with fixed prices, deposits, timelines, and exclusions; the home, services and how-it-works pricing surfaces read from `src/data/catalog.ts`. Verified 2026-11-24.
- **Deploy path:** a push to `main` triggers a Vercel production build. Docs-only pushes still rebuild.
- **Deploy verified 2026-11-24:** `main` at `36063a4` is live. Vercel completed a build for each UI commit: `58fe534` (section rhythm, flow, hero note) at 19:18 UTC, `2eed0ec` (this deploy record) at 20:14 UTC, and `36063a4` ("See the process" now points at `/how-it-works` everywhere) at 20:16 UTC. The latest commit status reads `Vercel — Deployment has completed` (success). The live `/_astro/about.ByOA94Ni.css` is byte-identical to the local build of the UI commit (52,761 bytes, sha256 `b54b29cb…`). The homepage hero and `/pricing` rendered clean at 375 and 1440: no horizontal overflow, the hero fine print sits 24px under the buttons, and the price-to-unit gap is 8px. All 30 "See the process" links in the built pages point to `/how-it-works`, and the live home, `/services` and `/pricing` carry that href.

Refresh the facts with:

```bash
curl -s https://clockout.us/ | grep -o 'name="clockout-build" content="astro"'
curl -s https://clockout.us/services | grep -c 'id="agents"'   # 1
curl -s https://clockout.us/sitemap.xml | grep -c '<lastmod>'  # 19
curl -s https://clockout.us/rss.xml | grep -c '<item>'         # 18
curl -sL -o /dev/null -w '%{http_code}\n' https://clockout.us/subpages/services.html  # 200 at /services
bash .ai/cezar/verify-site.sh                                  # 17 checks
```

## What a cloud checkout has

A clean clone of `main` contains:

- `src/` (the Astro site), `public/`, `scripts/`, `docs/`, `UI ISSUES/`, the root Framer export (reference only), and `serve.js`.
- `.ai/cezar/` — the workflow, the `verify-site.sh` gate, and `.ai/cezar/skills/superpowers/` (the tracked Superpowers mirror).
- `.agents/product-marketing.md` — the product marketing context doc.
- `.agents/skills/` — the 53 tracked marketing skills only; `.agents/skills/README.md` names the pinned source SHA.

It does **not** contain:

- The rest of the installed `.agents/skills/` library (523 skills, ~320 MB). `npx skills add` restores it, but 50 skills predate `skills-lock.json`, so the lock cannot rebuild them.
- `.claude/` (gitignored), `node_modules/` (install from `package-lock.json`), or `dist/` (build it).

Every Superpowers route in `AGENTS.md` therefore resolves inside a cloud checkout through `.ai/cezar/skills/superpowers/<name>/SKILL.md`. `.agents/skills/` is the owner-machine library, not the routing target.

## Which record is current

| Record | Role |
| --- | --- |
| [`UI ISSUES/AUDIT — combined findings.md`](../UI%20ISSUES/AUDIT%20%E2%80%94%20combined%20findings.md) | The 15-finding UI/CRO audit. The numbering authority for every plan item. |
| [`CLOCKOUT-AUDIT.md`](../CLOCKOUT-AUDIT.md) | Later re-audit with different numbering. Second opinion only; never renumber either audit. |
| [`docs/implementation-status-2026-11-21.md`](implementation-status-2026-11-21.md) | Historical execution status. Its banner says so. |
| [`docs/vercel-cutover.md`](vercel-cutover.md) | Pre-cutover runbook and rollback record. Its banner points here. |
| [`docs/superpowers/plans/`](superpowers/plans/) | 10 plans, 2026-11-20 to 2026-11-22. History; the two current execution records are the rescue/shipping plan and the remaining P2 plan. |
| [`docs/superpowers/briefs/`](superpowers/briefs/) | 9 Framer page briefs (T1–T9) plus a template and a dispatch script. Legacy Framer content, not the Astro site. |
| `2026-11-22-cube-art-direction.md`, `2026-11-22-framer-wordmark-clone.md` | Proposals only: `WorkArt.astro`, `Wordmark.astro` and `src/scripts/cubes.ts` are not in this tree. |

## UI/CRO open items (audit numbering)

| Item | State |
| --- | --- |
| Findings 1–4 | Done and rendered 2026-11-21 (contrast, keyboard nav, mobile panel). |
| Findings 5–7, 10–14 | Done, scoped; see the implementation status for the deliberate exceptions. |
| Finding 8 — measurement | Gated off. No `PUBLIC_GA4_ID`, no consent UI, no `generate_lead` event. |
| Finding 9 — proof | Blocked. No publishable named client result exists; nothing placeholder is rendered. |
| Finding 15 — responsive | Rendered clean 2026-11-21; one rounding pixel on `/blog` at 720/768, no clipping. |
| P2 — footer self-link | Removed 2026-11-23. On every primary route the logo, nav cells and Elsewhere row render the current page as text, not a link; the gate checks all 7 routes. |
| P2 — blog title case | Already true on all 18 notes. |
| P2 — hover gating | Already true; every `:hover` sits inside `@media (hover: hover)`. |
| P2 — price anchor | **Done** 2026-11-24. The approved catalog v3.0 replaced the "Flat"/"Scoped" labels with four priced offers ($750, $1,495, $695, from $2,495), three optional care plans, and `/pricing`. |

## Blog and feed

- 18 Markdown notes in `src/content/blog/`, dated 2026-10-26 through 2026-11-19.
- `/sitemap.xml` dates each note and `/blog`; `/rss.xml` is linked from every page as the RSS alternate.
