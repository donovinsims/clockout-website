# Clockout Website: current Astro architecture and Codex runbook

**Snapshot:** 2026-11-25 (America/Chicago). **Source:** `donovinsims/clockout-website` `main`, merged [PR #16](https://github.com/donovinsims/clockout-website/pull/16), current [workspace handoff](workspace-handoff.md), and relevant HQ operational sources. This document supersedes old *instructions* for the live site; it does not erase their historical evidence. **Status:** documentation/agent guide, not deploy or customer-action permission.

## Start here: what actually runs

- **Live-site source:** this repository's Astro 5 `src/`, not the legacy Framer export at repository root. Assets: `public/`; Markdown blog: `src/content/blog/`; generated static output: `dist/`.
- **Active owner-machine checkout:** `~/clockout-website`. HQ business/sales/automation repository: `~/ClockoutHQ` → [`donovinsims/clockouthq`](https://github.com/donovinsims/clockouthq). Historical `~/clockout-export` and nested website checkouts are archived. This local path may not exist in a cloud clone.
- **Vercel production:** `clockout.us` is documented as served by project `clockout-framer-export`, whose historical name does **not** mean it still serves Framer. `main` can trigger a production deploy, including a docs-only merge. A GitHub merge is not a verified live QA pass.
- **Approved public offer catalog:** [`src/data/catalog.ts`](../src/data/catalog.ts), **v7** after merged PR #16. No v3 price list or prior “Flat/Scoped” copy may overwrite it.
- **Business strategy and protected operations:** [HQ canonical operating context](https://github.com/donovinsims/clockouthq/blob/main/Clockout%20Context/docs/CANONICAL-OPERATING-CONTEXT.md) after that documentation PR merges. HQ's `config/offers.yaml` remains an *authorization gate*, not the public catalog. Signed terms and explicit founder approval govern particular contracts.
- **Current site status:** [`docs/current-state.md`](current-state.md), with the newer November 25 preface taking precedence over older v3 and pre-Astro statements below it. Verify actual deployment and browser behavior independently.

## 1. What was changed and why

The original website moved from static/Framer-derived files to a standalone **Astro static site**. Astro made the current implementation maintainable, reproducible and compatible with bounded deployment verification. An old static checkout inside HQ and a separate older Astro checkout drifted apart, causing agents to work in the wrong source. On November 25 the synchronized Astro checkout was consolidated at `~/clockout-website` and old copies archived, not silently deleted.

The November 23 website pricing plan was `v3` ($750 website founding, $1,495 10-page, $695 Fix Sprint, $2,495 automation, three care plans). That plan has been executed historically and is **not** the current specification.

[PR #16](https://github.com/donovinsims/clockout-website/pull/16) merged the founder-approved **v7 commercial catalog** on November 24 US Central, added both [AI Assessment](../src/pages/services/ai-assessment.astro) and [AI Concierge](../src/pages/services/ai-concierge.astro) detail pages, reconciled nav/footer/home/services/pricing content, expanded the sitemap and added catalog consistency checks and keyboard-nav adjustments. Newer November 25 merges documented workspace separation but did not establish a new pricing or CRO redesign.

## 2. Current public business positioning and routes

**Public positioning:** “Find the bottleneck. Fix the process. Automate the rest.” Clockout is a founder-led business optimization and practical AI implementation company from Roscoe, serving Winnebago County and relevant adjacent Stateline customers. Sell the business problem and outcome first, use existing customer tools, and keep human review and client ownership. Websites are independently purchasable, but do not redefine Clockout as a website-only agency.

**Primary customer paths:** (1) free audit → optional paid Blueprint → optional build; (2) direct bounded System Build; (3) direct standalone AI Concierge; (4) direct Website/Fix. Neither the Concierge nor a website project requires a paid assessment. A clearly scoped implementation does not require one either.

| Public route | Code owner | Main job |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Outcome-first homepage, entry audit and service paths |
| `/services` | `src/pages/services.astro` | Relevant problems and clear route to each offer |
| `/services/ai-assessment` | `src/pages/services/ai-assessment.astro` | $995 Blueprint, paid-vs-free distinction and standalone scope |
| `/services/ai-concierge` | `src/pages/services/ai-concierge.astro` | $1,000/month independent done-with-you product |
| `/pricing` | `src/pages/pricing.astro` | Catalog-based price/terms comparison and service CTAs |
| `/how-it-works` | `src/pages/how-it-works.astro` | Audit/optimize/implement process, **not** a compulsory sales funnel |
| `/contact` | `src/pages/contact.astro` | Actual Tally inquiry path and contact fallbacks |
| `/about` | `src/pages/about.astro` | Founder identity and credible, substantiated experience |
| `/blog` and `/blog/[...slug]` | `src/pages/blog/*` and `src/content/blog/*` | Editorial material; historical pricing in dated posts is not the rate card |
| `/sitemap.xml`, `/rss.xml` | `src/pages/sitemap.xml.ts`, `src/pages/rss.xml.ts` | Index/feed outputs |

Do not invent `/examples` or another service route simply because an old plan referred to it. Preserve existing navigation, desktop/mobile behavior, `Nav.astro` and `Footer.astro`.

## 3. Finalized v7 price reference

*These are public site figures in* [`catalog.ts`](../src/data/catalog.ts), *not pre-approval of any specific customer scope.*

| Offer | Published price | Scope distinction |
| --- | --- | --- |
| Free Business Audit | **Free** | About an hour and written bottleneck/fix-first findings |
| Business & AI Blueprint | **$995 one time** | Deeper written diagnosis/roadmap, tools/cost/risk and 30-minute walkthrough; no automatic build |
| Done-for-You System Build | **From $2,995** | Bounded implementation, tests and owner handoff; separately scoped |
| AI Concierge | **$1,000/month** | **Standalone done-with-you**, two 45-minute working sessions/month, one priority, shared notes and up to 60 min async support; **not** an AI receptionist |
| Website Fix Sprint | **$695** | Bounded existing-site corrections; no mandatory rebuild |
| Founding Website Launch | **$750 conditional** | First **three verified eligible paid projects** only; remaining availability unknown |
| Five-Page Website | **$995** | Standard standalone five-page launch |
| Business Website | **$1,495** | Up to ten useful pages |
| Website Care | **$99/month** | Optional, bounded |
| System Care | **From $249/month** | Optional, bounded |

Extra standard website page $150; researched service/location page from $225, when scoped. Provider subscriptions and usage fees are separate unless agreed. No fabricated testimonials, revenue guarantees, “live” AI receptionist claims, unlimited support, full automatic Blueprint refund or 100% rollover credit. The free audit remains **approximately one hour**, not 15 minutes. Keep Assessment and Concierge directly discoverable from home, Services, navigation, footer and Pricing.

**Founding availability gap:** The $750 rate exists in the public catalog but there is no verified remaining-slot count in reviewed records. Avoid confidently presenting “Websites from $750” as generally available until confirmed. Preserve existing signed contracts.

## 4. Where to edit, and what not to touch

| Area | Current code / policy |
| --- | --- |
| Rates, included work, exclusions, payment language, CTA intent | `src/data/catalog.ts` is canonical for **website-displayed** content. Run `scripts/check-catalog.mjs` after changing it. |
| Rendered prices | `src/pages/pricing.astro`; do not hardcode divergent prices on other pages. |
| Header, footer and accessible dropdown | `src/components/Nav.astro`, `Footer.astro`, `src/scripts/ui.ts` and `src/styles/system.css`. |
| Visual language | Existing `src/styles/site.css`, `system.css`, page-scoped styles and Astro components; no new CSS/UI framework without approval. |
| Forms | `src/pages/contact.astro` Tally iframe `e5QDAO`. Actual external form settings require independent provider access and testing. |
| Tracking | `src/scripts/analytics.ts` and [`docs/cro/measurement.md`](cro/measurement.md). GA4 disabled by default without `PUBLIC_GA4_ID`; privacy/consent decision required before enabling. |
| Social/customer proof | [`docs/cro/proof-requirements.md`](cro/proof-requirements.md). Use only permitted, measured evidence. |
| Site build and identity | `astro.config.mjs` (static, dev/preview 4400), `package.json`, `scripts/site-status.mjs`. |
| Quality gate | `.ai/cezar/verify-site.sh` and `scripts/check-catalog.mjs`. |
| Skills | 53 tracked marketing skills in `.agents/skills/` per `.agents/skills/README.md`; the much larger locally installed skill library is not necessarily present in cloud clones. |
| Active marketing-context file | `.agents/product-marketing.md` should describe current **v7**; previous Nov 23 version was pre-v7 and incorrectly claimed prices were unpublished. |
| Parallel agent methods | `.ai/cezar/`, tracked Superpowers skills and current `AGENTS.md`. Verify provider availability; no parallel writes to one worktree. |
| SEO | Actual local SearchOS 1.1.1 runtime and HQ SEO workflow; not a blanket license to install/unpin tools or run paid crawls. |

Legacy root `index.html`, `subpages/`, `styles/`, `assets/` and `serve.js` remain **reference-only** until an independently approved cleanup is reviewed. `docs/vercel-cutover.md` is explicitly historical; do not repeat domain moves or create a “new” project from its older instructions. Use current code and release evidence.

## 5. Build, gate and release

Run from a verified Website checkout:

`npm ci`

`npm run build`

`npm run preview`

`node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro`

`bash .ai/cezar/verify-site.sh`

`node scripts/check-catalog.mjs dist`

**Important:** November 25's handoff records a successful 29-page local build, but an unmatched-quote shell error when running the full verification script. PR #16 reported a prior 20/20 pass in its branch; both are dated observations. Reproduce the gate issue locally, separate environment/script failure from runtime defects, and don't declare a fresh pass without rerunning. Render changed pages at desktop and mobile widths and test navigation, pricing, keyboard controls, anchors, and actual contact flow. Earlier WebKit/Firefox VM failures were tool/environment limitations, not validated browser passes.

**Production:** the current Vercel project has historical name `clockout-framer-export`. GitHub main can trigger production builds. Create a review branch, check changes and approve deployment separately. “Merged,” “Vercel READY,” and “verified the customer journey” are distinct claims. Never promise an asynchronous review or silently deploy.

## 6. Tally, leads, analytics and consent

`/contact?service=blueprint` and `/contact?service=concierge` are expected to pass a service identifier into the embedded Tally form. PR #16 configured a corresponding hidden field, and the iframe's query propagation was observed. **A real, approved test submission capturing the intended service was not completed** because automated testing encountered reCAPTCHA. A verified successful receipt is required before asserting end-to-end intent capture. Check individual website-package CTAs too: as of this inspection several still use plain `/contact` and cannot identify their package on their own.

Never submit a production lead without authorization or bypass reCAPTCHA. No card collection on this site. Customer inquiries are not automatically qualified prospects or permission for direct marketing.

`src/scripts/analytics.ts` records bounded `cta_click` and Tally `form_submit` events only when `PUBLIC_GA4_ID` is configured. [Measurement policy](cro/measurement.md) states measurement is off in production pending privacy/consent decision. Do not invent a `generate_lead` event or infer submit from an iframe load.

## 7. Documentation conflict register

- **`docs/superpowers/plans/2026-11-24-pricing-catalog.md`:** historical completed **v3** plan; its $2,495 automation and $299 care figures were superseded by merged PR #16.
- **`docs/current-state.md`:** read newest Nov 25 preface; old UI checklists, v3 catalog statements and previous deployment observations below it are date-bound.
- **`.agents/product-marketing.md` (Nov 23 edition):** active cloud-agent context with pre-v7 “no published price list” and “flat Diagnosis” text; must be updated in the same documentation workstream.
- **`docs/vercel-cutover.md`:** historical rollback/cutover narrative. Its old “What is live now” block is not current production guidance.
- **`docs/superpowers/plans/*`, design-audit files, root Framer artifacts:** dated work and evidence, not instructions to rerun old implementation plans.
- **`AGENTS.md`:** much of the routing and tooling remains useful, but dated `2026-11-22` provider availability, counts and plans are **not** proofs of current availability or pending work.
- **HQ `config/offers.yaml`:** operational quote authority is still not synchronized to the published rate card. Do not sidestep approval gates or remove public prices to make the files match.

**Open Website PRs as observed Nov 25:** [#10 legacy/docs cleanup](https://github.com/donovinsims/clockout-website/pull/10), [#11 redirect fixes](https://github.com/donovinsims/clockout-website/pull/11), [#14 cloud skill lookup fixes](https://github.com/donovinsims/clockout-website/pull/14), [#15 microinteraction changes](https://github.com/donovinsims/clockout-website/pull/15). All are separate review work; no assumption they are on main. HQ [#7](https://github.com/donovinsims/clockouthq/pull/7) (runtime offers/lifecycle/Katie), [#10](https://github.com/donovinsims/clockouthq/pull/10) (proposed v7.1 guide), [#9](https://github.com/donovinsims/clockouthq/pull/9) (commit-watch) are likewise unmerged as of this snapshot.

## 8. Codex operating contract

1. Identify actual task and owner repo. Read `AGENTS.md`, this file, workspace handoff and only relevant code/policy.
2. Verify `main`, checkout, existing worktree, current PRs, generated vs source directories and external-tool readiness. Never reconstruct a stale nested website or edit legacy HTML as the live site.
3. Locate primary source: public pricing in `src/data/catalog.ts`; ops permissions in HQ `config/*`; signed client promises in approved agreements; actual proof in dated receipts.
4. Apply minimal changes to existing Astro components and style tokens. Never let a whole skill bundle redesign unrelated pages or replace tested functionality.
5. Preserve accessibility, SEO fundamentals, typed content, privacy and explicit consent. Verify CTAs and forms at actual widths; static source presence alone proves little.
6. Build, serve, run catalog and site gates, inspect browser output. Report exact commands, environment, branch/SHA, pass/fail and unverified gaps.
7. Make a reviewable, scoped commit/PR; do not auto-merge or deploy. Never activate billing, prospect outreach, customer data transfers or analytics without the relevant approval.

## 9. Immediate priorities after these documentation PRs

1. Repair/reproduce the local shell gate issue and perform new rendered QA on the current v7 Website checkout.
2. Check Pricing mobile decision density, offer order and repeated terms, especially AI Assessment and Concierge prominence. Make a targeted CRO change only after observing the actual screens.
3. Verify Tally service-intent capture with an **authorized** real submission and fix missing package-specific CTA routing.
4. Reconcile HQ commercial/runtime policies and pending PRs against the merged public v7 catalog; preserve signed scope and founder approval.
5. Verify founding slot count, real testimonials/case studies, optional care delivery capacity, and analytics/privacy decision before stronger claims or tracking.
6. Treat the website's old marketing notes and any v3 pricing plan as superseded historical evidence, not approved instructions.

**Stop line:** This is a documentation and implementation-context update, not permission to deploy, merge, change pricing, alter legal/financial terms or operate customer-facing agents. If a current system is inaccessible, report the precise missing evidence instead of guessing.
