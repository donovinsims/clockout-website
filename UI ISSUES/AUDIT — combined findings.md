> **Status update, 2026-11-21:** This is the original audit, not a current verification report. Findings 1–4 were addressed in Git; the interrupted token work and remaining findings are tracked in [the implementation status](../docs/implementation-status-2026-11-21.md) and [remaining-work plan](../docs/superpowers/plans/2026-11-21-remaining-ui-cro-work.md). Recheck prior findings against the current site before changing it.

# Clockout website audit — combined findings

**Date:** 2026-11-20
**Scope:** The site of record — the Astro app in `src/`, served at `http://127.0.0.1:4400/` (verified `astro`). Public routes: `/`, `/about`, `/services`, `/how-it-works`, `/contact`, `/blog`, blog article route, `/privacy`, `/404`.
**Excluded:** the legacy Framer export at repo root (`index.html`, `subpages/`, `styles/`, `assets/`) and port 3000 — reference only.
**Auditors:** `refactoring-ui`, `cro-methodology`, `better-interface` (the latter ran all seven `better-*` domain skills). All three ran independently and in parallel against the same source. This document merges their findings; agreement and disagreement between them are preserved below.

---

## 1. Executive summary

| Audit | Verdict | Score / blockers |
| --- | --- | --- |
| refactoring-ui | **FAIL** | No design-system token layer — spacing, color, type and shadow scales are all off-system. Start at `src/styles/site.css:6-27`. |
| cro-methodology | **FAIL** | **3/10** on the 7-row quick diagnostic. No customer research, no funnel instrumentation, no social proof. |
| better-interface | **Block** | **4 HIGH** findings (2 contrast, 2 keyboard-navigation), plus 2 MEDIUM. |

**Three findings were confirmed independently by more than one auditor** — treat these as the highest-confidence problems:

1. **`--faint: #8d8d95` fails text contrast site-wide** (refactoring-ui HIGH + better-interface HIGH). Measured 3.29:1 on white, 3.02:1 on `--wash`, 2.92:1 on `--surface`; AA needs 4.5:1 for the small labels it is used on.
2. **Navigation paths are reachable by pointer but not keyboard** (better-interface HIGH, escalation trigger). `tabindex="-1"` is static on dropdown/submenu links, and the collapsed mobile panel keeps hidden controls in the tab order.
3. **Too many solid primary actions compete visually** (refactoring-ui HIGH/MEDIUM). CRO reaches the opposite conclusion on *conversion focus* — see the reconciliation in §2.

**Top single fix, by reach:** replace the `:root` token block at `src/styles/site.css:6-27` with a proper scale + semantic-role layer. That one change addresses the off-system spacing, color, type and tertiary-contrast findings across every component at once.

**Top single fix, by business impact:** instrument the funnel before changing copy. Every CTA converges on `/contact`, and no stage emits an event today, so no A/B result can be trusted yet.

---

## 2. Combined prioritized findings

Deduplicated across the three audits, ranked by severity then reach. `Sources` shows which auditor(s) raised it.

| # | Severity | Area | Finding | Evidence | Fix | Sources |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **HIGH** | Color / a11y | Faint small text fails 4.5:1 contrast across the whole site | `src/styles/site.css:10` (`--faint:#8d8d95`); used at `site.css:168,250,373,427,471,726,790,936,957,1054,1108,1184,1212`, `system.css:67,78,122,139,170,177,189,191,195,199,208`, `contact.astro:81,86`, `blog/[...slug].astro:38,43,45,57,72`, `blog/index.astro:105`, `404.astro:9`, `how-it-works.astro:159,191,192,205,323,362`, `about.astro:243`, `index.astro:225,347,419,420`, `Footer.astro:89`, `Wordmark.astro:35` | Delete `--faint` and its `#8D8D95` duplicates; reuse `--muted` (`#66666f` = 5.68:1 on white, 5.21:1 on wash, 5.04:1 on surface), or redefine `--faint` to pass 4.5:1 on every background used | refactoring-ui + better-interface |
| 2 | **HIGH** | Accessibility | Dropdown and mobile submenu links are permanently out of the keyboard tab order; pointer users can reach paths keyboard users cannot | `Nav.astro:162` and `:175` and `:212` (`tabindex="-1"`); open-state code `ui.ts:29-52` and `:120-127` never clears it | Delete the three `tabindex="-1"` attributes; use native `inert`/`hidden` on closed panels, removed when opened | better-interface (trigger) |
| 3 | **HIGH** | Accessibility | Collapsed mobile nav panel leaves controls focusable while visually hidden | `Nav.astro:198-228`; `system.css:114-116` (`grid-template-rows:0fr`, `overflow:hidden`); `ui.ts:114-118` toggles only class/ARIA | Toggle native `inert` on `#tslNavPanel` in the same handler | better-interface (trigger) |
| 4 | **HIGH** | Color / a11y | Inactive stack items render body text at 1.44–2.32:1 via `opacity:.35` | `system.css:136` (`.tsl-stack_item{opacity:.35}`), `:138-142`; `index.astro:195-202` | Delete the default `opacity:.35`; keep full opacity and use the existing top border + active blue number as the state cue, or color inactive copy with `--muted` at full opacity | better-interface (trigger) |
| 5 | **HIGH** | Design system | No scale-based token layer — spacing and sizing values are ad hoc across the site | `site.css:20-21` (37px/40px), `:151` (88px), `:156` (52px), `:187` (245px), `:418` (28/24/32px), `:764` (104px); `system.css:4` (44px/6px) | Add `--space-*` from the skill's `tokens.css:8-11`; map 37→32, 40→48, 88→96, 52→48, 245→256, 28→32, 104→96, 6→8 | refactoring-ui |
| 6 | **HIGH** | Design system / color | Color is raw hex/rgba, not HSL ramps with semantic roles; a fourth text color is added ad hoc | `site.css:7-18` (12 raw tokens), `:249-251` (`.dim`); `system.css:3,16,21,25,30,42` hardcode `#0B0B0D`, `#2337FF`, `#F5F5F3` | Add the HSL ramp + semantic role layer (`tokens.css:29-110`); replace raw values with `--text-primary/secondary/tertiary`, `--surface`, `--border`, `--action` | refactoring-ui |
| 7 | **HIGH** | Typography | Type sizes and weights are off-scale (10/11/15/17/19/21/40/56px; weights 360/380/420) | `site.css:178,369,423,468,529,637,684,1026,1181` (11px); `:723,933,954,1051,1105,1209` (10px); `:378,543,671,738,948` (15px); `:535,821` (17px); `:260` (19px); `:837` (21px); `:233` (40px); `:237` (56px); `system.css:25,129,141` (weights) | Adopt `tokens.css:14-20`; map 10/11→12, 15→16, 17→18, 19→20, 21→24, 40→36, 56→60; weights →400 or 500 | refactoring-ui |
| 8 | **HIGH** | CRO / measurement | No analytics or funnel instrumentation; no stage can be measured, so no test result can be trusted | No analytics in `Base.astro` (only `import '../scripts/ui.ts'` at `:59`) or `ui.ts`; "analytics" only in blog copy, e.g. `content/blog/local-service-business-website-conversion.md:101` | Instrument every CTA click, free-look form start and completion as `generate_lead`, plus stage transitions. Fix sample size/duration up front before any test | cro-methodology |
| 9 | **HIGH** | CRO / proof | No social proof on the conversion path — no testimonials, named client results, case studies, logos or reviews | Genuine gap across `src/**/*.astro`. Present instead: risk reversal (`index.astro:461`, `how-it-works.astro:13`) and credentials on `/about` (`about.astro:29-49`). Proof that exists sits in FAQs (`index.astro:443-446`), not at friction points | Request 2–3 verified, named client results from real past clients; place beside the primary CTA and the form. **Do not fabricate** | cro-methodology |
| 10 | **HIGH/MEDIUM** | Visual hierarchy | Every `<Btn>` defaults to solid primary, so multiple solid actions compete on each page | `Btn.astro:10-11`; `Nav.astro:138`, `index.astro:175,464`, `Footer.astro:63`, `blog/index.astro:112`, `services.astro:135,350`, `about.astro:81,262`, `how-it-works.astro:141,299` | Keep one solid primary per view; make nav/footer/newsletter actions `secondary` or link/tertiary. **Note:** CRO scores conversion focus as a Pass (all primary CTAs route to `/contact`) — this is a visual-weight problem, not a conflicting-action problem | refactoring-ui (CRO disagrees on impact) |
| 11 | **MEDIUM** | Accessibility | Collapsed FAQ answers stay exposed to assistive tech despite `aria-expanded="false"` | `Faq.astro:14,18-21`; `system.css:156-159`; `ui.ts:145-148` toggles only class + ARIA | Toggle native `hidden` with the button state; if the transition must stay, also toggle `aria-hidden` and use `visibility:hidden` when collapsed | better-interface |
| 12 | **MEDIUM** | Writing | Two orphan labels with no values read as unfinished copy | `contact.astro:81` ("Existing work"), `:86` ("Based") | Delete both `<p>` elements — surrounding headings already carry the meaning | better-interface |
| 13 | **MEDIUM** | Design system | No elevation system; layout is built from `0 0 0 1px` shadows and 1px grid gaps | No `--shadow-*` tokens; `system.css:60,71,75,80-81`; `site.css:398-403,613-619,695-701,908-923,1143-1216` | Define `--shadow-1..5` (`tokens.css:69-74`); replace 1px-gap grids with surface shifts or spacing; keep 3:1 functional borders on controls | refactoring-ui |
| 14 | **MEDIUM** | Typography / layout | Prose measures are too wide (40–44rem vs 20–35em) | `site.css:206,806`; `system.css:159`; `how-it-works.astro:294`; `blog/[...slug].astro:49` | Add `--measure: 34em` and apply to paragraphs, not layout containers | refactoring-ui |
| 15 | **LOW/MEDIUM** | Responsive | Desktop-first cascade — multi-column is the base, single-column lives in `max-width` overrides | `site.css:185-188,404-411,566-570,695-700,908-913` (base multi-column); `max-width` at `:154,209,324,384,434,501,548,572,644,751,809,900,960,999,1122,1131,1220,1244`; only one `min-width` at `:308` | Make single-column the base; add `min-width:48rem`/`62rem` layers for multi-column | refactoring-ui |

**Reconciliation — conversion focus vs visual weight.** cro-methodology marks "one clear action" as a **Pass** because the primary CTA (`Find my bottleneck`) is consistent on hero (`index.astro:175`), final CTA (`:464`), nav (`Nav.astro:225`), footer (`Footer.astro:39`) and services (`services.astro:350`), all routing to `/contact`; secondary CTAs are informational. refactoring-ui counts the same buttons and flags the styling, not the routing. Both are correct: the *action* is singular; the *visual treatment* gives too many elements primary weight.

---

## 3. refactoring-ui — full audit

**Scope inspected:** `src/styles/site.css`, `src/styles/system.css`, `src/layouts/Base.astro`, shared components (`Btn`, `Nav`, `Footer`, `Faq`, `Marquee`, `Wordmark`, `Glyph`, `HeroArt`), and all page-level `<style>` blocks. Source is primary evidence; legacy export and port 3000 excluded.

**Not reviewed:** browser-rendered states/contrast, `src/scripts/*`, image assets, blog Markdown body content, accessibility semantics beyond styling.

All 8 findings are in the combined table above (#1, #5, #6, #7, #10, #13, #14, #15).

**Systems verdict — FAIL:** spacing/sizing, color, type scale/weights, shadows/elevation, action hierarchy, line length, responsive strategy. **PASS:** radius (0, with `50%` only for the avatar — `system.css:6`, `site.css:677,1094`), type units observed as rem/px rather than `em`, reduced-motion coverage (`site.css:1276-1287`).

**Next action:** replace the `:root` block at `src/styles/site.css:6-27` with the token layer from `.agents/skills/refactoring-ui/assets/tokens.css:6-111`, retune hues, then refactor consumers to role tokens.

---

## 4. cro-methodology — full audit

**Score: 3/10** — 2 of 7 diagnostic rows pass.

**Method:** `cro-methodology/SKILL.md` plus all six references: `funnel-analysis.md`, `RESEARCH.md`, `PERSUASION.md`, `OBJECTIONS.md`, `COPYWRITING.md`, `testing-methodology.md`.

**Scope inspected:** all `src/pages/` routes, `Base.astro`, components (`Btn`, `Nav`, `Footer`, `Faq`, `Marquee`, `HeroArt`), `src/scripts/ui.ts`, and the 19 blog markdown files. Preview confirmed Astro; live homepage title and H1 verified by curl. Legacy export excluded.

**Gaps:** no browser/mobile QA, no speed measurement, no analytics data, no customer-research artifacts. The Tally form is third-party — field count and drop-off are not inspectable from source. Blog bodies were listed, not read in full. No files edited.

### 4.1 Quick diagnostic

| # | Question | Result | Evidence |
|---|----------|--------|----------|
| 1 | Do we know the ONE action visitors should take? | **Pass** | `Find my bottleneck` on hero (`index.astro:175`), final CTA (`:464`), nav (`Nav.astro:225`), footer (`Footer.astro:39`), services (`services.astro:350`) — all route to `/contact` |
| 2 | Have we researched (not guessed) why visitors don't convert? | **Fail** | No analytics tags; no exit surveys, chat logs, recordings or interviews supplied |
| 3 | Do we have an O/CO table? | **Fail** | No research-grounded table. FAQ blocks (`index.astro:138-159`, `contact.astro:6-27`) are unvalidated copy, not counters placed at friction points |
| 4 | Is the value proposition clear within 5 seconds? | **Pass** | H1 `Find the bottleneck. Fix the process. Automate the rest.` (`index.astro:168`, verified live) + audience/mechanism lead (`:169-173`) |
| 5 | Are persuasion assets visible? | **Fail** | No testimonials, case studies, logos, reviews or result metrics. Risk reversal present (`index.astro:461`); credentials on `/about` (`about.astro:29-49`) but not at the primary CTA |
| 6 | Have we mapped the funnel for blocked arteries? | **Fail** | No funnel map, stage volumes or benchmarks; no instrumentation to produce them |
| 7 | Is the path free of UX blockers? | **Fail — unverified** | Mitigations in source: `About two minutes to fill in` (`contact.astro:69`), Tally/email/phone fallbacks (`:117-121`), `tel:` CTA (`:48`). No rendered mobile/load test; form is a third-party iframe with fixed `height="760"` (`:106-115`) |

Scoring: 2 × 1.4 = 2.8 → **3/10**. Band ≤3 = "no funnel map, claims with no proof" — with the caveat that CTAs are not competing.

### 4.2 Funnel map

```
DISCOVER            EVALUATE              QUALIFY                CONVERT                    FULFIL / EXPAND
blog (19 posts)  →  /  /services  →  fit + FAQ + tiers  →  "Find my bottleneck"  →  Tally form  →  same-day reply
SEO metadata        /about /how-it-works    $0 / Flat / Scoped     (hero/nav/footer)        "Start free look"    free look → list
                                                                                                                → Diagnosis → Build
                                                                                                                → training, "Need to change something?"
```

- **Blocked artery:** the single conversion step. Every primary CTA lands on `/contact`, then on one Tally iframe with no self-serve scheduling and no event on click/start/submit. Highest traffic and value, zero stage data.
- **Missing link:** no path for the visitor not yet ready to book. Only `tel:` and email; site-wide capture is the newsletter. No "not ready yet" asset between *evaluate* and *convert*, and no measurement link anywhere.

### 4.3 Persuasion assets

| Category | Present | Missing (genuine gap) |
|----------|---------|-----------------------|
| Credentials & authority | Named founder, real photo, Uber/Walgreens roles (`about.astro:29-49,196`) | Not surfaced at the primary CTA |
| Risk reversal | `$0 to start`, `No obligation`, `Keep the list` (`how-it-works.astro:10-13`, `index.astro:114,461`) | No outcome guarantee on paid work |
| Process & methodology | 4-step stack, comparison table, acceptance checks (`index.astro:9-30`, `how-it-works.astro:22,36-50`) | — |
| Data & specificity | `about an hour`, `same business day`, `about two minutes` (`index.astro:172`, `contact.astro:9,69`) | Cost-of-delay math uses the reader's numbers (`index.astro:65-81`) — honest, not proof |
| Social proof | None | **No testimonials, case studies, named results, logos or linked reviews — largest verified gap** |

### 4.4 O/CO table — all rows are hypotheses, not researched fact

| Objection | Visitor question | Current counter | Status |
|-----------|------------------|-----------------|--------|
| Trust | "Why believe this will work?" | Named founder, direct email/phone, `I sell implementation, not software seats` (`contact.astro:21`) | Hypothesis — no client proof |
| Price | "Is it worth the money?" | `$0` free look, `Flat price agreed upfront`, `Scoped before we start` (`how-it-works.astro:10-29`) | Hypothesis — no price data, no ROI proof |
| Fit | "Will this work for MY business?" | `A good fit if… / Not a fit if… / Not sure?` (`index.astro:90-106`) | Hypothesis — strongest counter, no similar-customer stories |
| Timing | "Why act now?" | Cost-of-delay math (`index.astro:65-81`) | Hypothesis — self-calculated pain only |
| Effort | "How hard will this be?" | `about an hour`, `Nothing formal`, docs + training (`index.astro:103`, `contact.astro:17`) | Hypothesis — effort never measured |
| Effort / change-risk (implicit) | "Will I depend on you?" | CO-only: `The setup lives in your accounts… you can run it, change it, or turn it off` (`index.astro:157`) | Hypothesis — correct CO-only pattern, unvalidated |

### 4.5 ICE hypothesis backlog

Confidence capped throughout because no research or baseline exists. Instrumentation (#1) is a prerequisite for every other test.

| # | Hypothesis | I | C | E | Mean |
|---|------------|---|---|---|------|
| 1 | If we instrument every CTA click and completed free-look submission (`generate_lead`) plus stage transitions, then attributed free-look starts become measurable, because today no funnel stage emits an event. | 9 | 10 | 8 | **9.0** |
| 2 | If we turn the cost-of-delay copy into an interactive "find your monthly leak" calculator that emails a result, then email captures and later bookings improve, because hesitant visitors get value now and the site has no nurture path. | 8 | 5 | 6 | 6.3 |
| 3 | If we rewrite the hero in researched customer language with a specific outcome beneath it, then CTA click-through improves, because the headline describes the mechanism and has never been 5-second-tested. | 8 | 4 | 7 | 6.3 |
| 4 | If we add a downloadable self-audit behind email capture at the CTA and FAQ, then qualified leads increase, because not-ready visitors have only the blog/newsletter. | 7 | 5 | 7 | 6.3 |
| 5 | If we add self-serve booking alongside the Tally form at `/contact`, then free-look bookings improve, because decided visitors can act without writing a message or waiting. | 9 | 4 | 5 | 6.0 |
| 6 | If we place 2–3 verified, named client results beside the primary CTA and form, then free-look starts improve, because trust is the first objection and no customer evidence exists. | 9 | 6 | 3 | 6.0 |

Metric setup before any test: primary = completed free-look submissions; secondary = CTA click-through; guardrail = same-day reply rate. Fix sample size and duration up front, run one full business cycle, 95% confidence, no peeking.

### 4.6 What needs real customer research

1. One-question exit survey on `/contact`: "What stopped you from starting the free look today?" — and a post-free-look version: "What almost stopped you from booking?"
2. 5–8 interviews with past free-look participants and non-converters; mine email/SMS/call notes for objection language, anonymized with consent.
3. 5-second test on the hero to validate row 4 and rewrite the H1 in visitor language.
4. Real baseline volumes (CTA clicks, form starts/completions, stage transitions) to size samples.
5. Rendered mobile/speed check and form-field drop-off before diagnostic row 7 can pass.

---

## 5. better-interface — full audit

**Verdict: Block** — 4 HIGH findings remain.

**Scope:** all public routes and their source. Stack: Astro components, vanilla TypeScript in `src/scripts/*.ts`, component CSS in `src/styles/system.css`, page CSS in `src/styles/site.css`. `AGENTS.md` found and used as convention context; no `DESIGN.md`. Legacy export and port 3000 excluded. No files edited.

| Domain | Result |
|--------|--------|
| Accessibility | 3 findings: 2 HIGH, 1 MEDIUM |
| Layout | 0 source findings; 320px/200% runtime Not verified |
| Writing | 1 finding: MEDIUM |
| Typography | Clear; small-text contrast tracked under Colors |
| Colors | 2 findings: HIGH |
| UI | Clear at source; rendered visual states Not verified |
| Motion | Clear at source; rendered motion Not verified |

**Coverage:** all seven domain skills loaded; no domain excluded. Runtime narrow-width and rendered visual checks are verification gaps, not domain exclusions.

**Escalation-trigger audit (13 triggers):** confirmed = #3 (pointer-only nav path) and #6 (contrast pair fails). All others not confirmed at source. Rendered-only checks (#2 focus ring, #5 320px/200%) are Not verified.

All 6 findings are in the combined table above (#1, #2, #3, #4, #11, #12).

---

## 6. Verification status

**Checked in this audit**
- `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro` → `astro ... OK` (run at least twice).
- Route check: `/`, `/about`, `/services`, `/how-it-works`, `/contact`, `/blog`, `/privacy`, `/404` all `200`; `/does-not-exist-xyz` `404`.
- Live homepage title and H1 confirmed via curl.
- WCAG contrast recomputed from declared values with relative luminance: faint `3.29/3.02/2.92`; muted `5.68/5.21/5.04`; stack opacity `2.32/1.84/1.44`.
- Source files re-read by all three auditors; `git status` confirms no files were changed by the audits.

**Not verified**
- Rendered 320px width and 200% zoom states (browser emulation unavailable).
- Rendered focus-ring visibility and computed accessibility tree (in-app browser disconnected).
- Visual overlap/clipping and actual animation playback.
- Live newsletter network success/error responses; Tally form field count and drop-off.
- Load time / Core Web Vitals; per-pixel contrast of the two SVG `fill="#8D8D95"` labels.
- Any A/B result, baseline metric, or customer research — none exists.

**Consequence:** findings marked HIGH on source evidence are reliable; the surface is not fully verified visually. A rendered pass at 320px and 200% zoom is still required before shipping.

---

## 7. Next actions

1. Fix the four better-interface HIGH findings (#1–#4 in §2) — contrast and keyboard navigation. These are shipping blockers.
2. Replace `src/styles/site.css:6-27` with a scale + semantic-role token layer, then refactor consumers; this clears findings #5, #6, #7 and most of #1 at once.
3. Add funnel instrumentation (ICE #1) before changing any copy; without it no experiment can be read.
4. Request real client proof for ICE #6 — do not write testimonials that do not exist.
5. Run a rendered 320px / 200% zoom / keyboard-only pass and a 5-second hero test, then close the Not verified list.

---

## Implementation status — 2026-11-21

Rows 1–4 were fixed earlier (`ab33d88`, `e94c864`, merged in `2ee2259`).
Rows 5–15 were addressed in `e01d72b..ac4c9d9`:

- **5** partial by deliberate exception (stale line numbers; geometry unchanged)
- **6, 7, 10, 11, 12, 13, 14** implemented
- **8** implemented behind `PUBLIC_GA4_ID`, two observable events, no `generate_lead`
- **9** documented in `docs/cro/proof-requirements.md`; nothing rendered
- **15** static review only — the rendered viewport matrix was blocked by tooling

The observations above remain the audit's historical record; this block records
what was later implemented, not a re-measurement of the site.
