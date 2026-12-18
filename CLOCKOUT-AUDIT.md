# Clockout — Merged Interface, CRO & Visual Audit

> **Historical audit, November 21, 2026.** Findings predate the Dec 15 restore and fix batches; recheck against [current state](docs/current-state.md) before acting.

> **This is a later re-audit, not the audit of record.** It uses a different finding order from the 15-finding [UI ISSUES audit](<UI ISSUES/AUDIT — combined findings.md>). Plan items and remaining-work numbering refer to the UI ISSUES audit, never to this file's sections. Keep this file as a second opinion; do not renumber either one.

**Date:** 21 November 2026  
**Site of record:** Astro build in `dist/`, served at `http://127.0.0.1:4400`  
**Canonical host:** `https://clockout.us`  
**Scope:** All 26 generated URLs — 7 primary pages, the 404 page, and 18 blog articles  
**Mode:** Read-only audit. No source files were changed.

**Overall result**

| Skill | Score / verdict | One-line reason |
| --- | --- | --- |
| **Refactoring UI** | **8 / 10** | Strong hierarchy, spacing and type system. Two gaps: small-text contrast and narrow-width white space. |
| **CRO Methodology** | **5 / 10** | Clear offer and strong risk reversal, but no customer proof, no price anchor, a seven-field form, and no funnel measurement. |
| **better-interface** | **Block** | Five `HIGH` findings remain: two contrast failures, two keyboard/collapse failures, and one systemic 320px layout failure across three components. |

**Highest-value fixes, in order**

1. Darken small text: `--faint` is 3.02–3.29:1 on white/wash, and `--ink2` on the dark band is 2.13:1.
2. Make navigation keyboard-operable: dropdown links are permanently `tabindex="-1"`, and the closed mobile menu keeps controls in the tab order.
3. Give the 320px layouts real breakpoints: the homepage stack, the services workflow inspector, and the how-it-works comparison table all keep desktop structures on a phone.
4. Add proof: named local testimonials or case studies with specific outcomes. This is the single biggest CRO constraint.
5. Reduce contact friction and publish a price anchor.

---

## 1. What was audited

The site is a statically generated Astro rebuild. The legacy Framer export at the repo root was **not** treated as the site. The URL was confirmed with:

```bash
node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro
# -> astro (expected astro) OK
```

### 1.1 Primary URLs

| URL | Status | H1s | Words | Main audit note |
| --- | --- | --- | --- | --- |
| `/` | 200 | 1 | 1,424 | Strong offer; five sections carry the argument. Faint-label contrast, dark-band label, mobile stack, marquee. |
| `/about` | 200 | 1 | 646 | Best trust page: founder, photo, Uber/Walgreens, local roots. Same global contrast issue. |
| `/services` | 200 | 1 | 995 | Strong objection handling and guardrails. Workflow inspector breaks at 320px. |
| `/how-it-works` | 200 | 1 | 824 | Strongest CRO page: scope, comparison, costs, acceptance checks. Comparison table breaks at 320px. |
| `/contact` | 200 | 1 | 407 | Personal, low-pressure copy. Seven-field Tally form and 1,260px iframe at 320px are friction. |
| `/blog` | 200 | 1 | 938 | 18 posts, featured post, category filters, newsletter. Filter count is not announced. |
| `/privacy` | 200 | 1 | 267 | Clear, plain-language privacy copy. Same global contrast issue. |
| `/404` | 200 direct; unknown paths 404 | 1 | 40 | Good recovery page; `noindex, nofollow`; excluded from sitemap. |

### 1.2 Blog URLs

All 18 articles return 200, carry one `<h1>`, a canonical URL, a 151–158 character meta description, and no missing image alt text.

| URL | Words | In-body `/contact` links | Note |
| --- | ---: | ---: | --- |
| `/blog/ai-agents-for-small-business` | 2,284 | 0 | Long guide; author-block CTA only. |
| `/blog/ai-automation-for-small-business` | 2,362 | 0 | Long guide; author-block CTA only. |
| `/blog/ai-automation-roi-small-business` | 2,433 | 0 | Strong sourced argument (NIST, FTC); author-block CTA only. |
| `/blog/ai-chatbot-small-business` | 2,414 | 0 | Long guide; author-block CTA only. |
| `/blog/ai-crm-automation-small-business` | 2,422 | 0 | Long guide; author-block CTA only. |
| `/blog/ai-estimate-automation-service-business` | 2,451 | 0 | Long guide; author-block CTA only. |
| `/blog/ai-for-property-management` | 2,423 | 0 | Long guide; author-block CTA only. |
| `/blog/ai-with-a-person-in-charge` | 290 | 1 | Short post; direct CTA. |
| `/blog/google-business-profile-service-area-business` | 2,400 | 0 | Long guide; author-block CTA only. |
| `/blog/lead-follow-up-automation-service-business` | 2,444 | 0 | Long guide; author-block CTA only. |
| `/blog/local-service-business-website-conversion` | 2,655 | 0 | Long guide; author-block CTA only. |
| `/blog/missed-calls-are-a-process-problem` | 345 | 2 | Short post; two direct CTAs. |
| `/blog/property-management-maintenance-workflow` | 2,311 | 0 | Long guide; author-block CTA only. |
| `/blog/property-management-vendor-management-workflow` | 2,375 | 0 | Long guide; author-block CTA only. |
| `/blog/service-business-scheduling-workflow` | 2,397 | 0 | Long guide; author-block CTA only. |
| `/blog/small-business-sop-template` | 2,303 | 0 | Long guide; author-block CTA only. |
| `/blog/small-business-workflow-audit` | 2,456 | 0 | Long guide; author-block CTA only. |
| `/blog/the-free-look` | 330 | 1 | Short post; direct CTA. |

### 1.3 Checks run

| Check | Result |
| --- | --- |
| `npm run build` | Pass — 26 pages generated. |
| `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro` | Pass — `astro`. |
| `bash .ai/cezar/verify-site.sh` | Pass — 11/11 checks, including all primary routes, CSS asset, Astro marker, and a bogus-path 404. |
| Full crawl of 26 URLs | Pass — every internal page link resolves 200; no broken internal links. |
| Heading audit | Pass — exactly one `<h1>` per page. |
| Metadata audit | Pass — canonical on every page; descriptions 64–165 chars; 404 is `noindex`. |
| Image alt audit | Pass — no `<img>` without an `alt` attribute. |
| Sitemap | 25 URLs; includes all indexable pages; excludes 404. |
| Rendered width checks | Chromium at **320×800** and **1280×900**; no document-level horizontal scroll at either width. |
| Contrast measurement | Rendered colors and backgrounds sampled from the DOM; ratios calculated against the actual rendered pair. |

The document-level `scrollWidth` equals `clientWidth` at 320px on every page. The 320px failures below are **clipped or collapsed content inside containers**, not a page-wide horizontal scrollbar.

---

## 2. Merged findings

One table across all three skills. Severity uses `better-interface`'s shared scale: `HIGH` blocks a task, misleads, hides content, or creates a repeated systemic failure; `MEDIUM` meaningfully harms comprehension, efficiency or conversion; `LOW` is isolated polish.

| # | Severity | Skill / domain | Location | Before | After | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **HIGH** | Colors / Accessibility | `src/styles/site.css:10`; used by `.tsl-mono`, `.card_num`, `.post_meta`, `.plan_unit`, `.footer_label`, `.note`, `.tsl-coord`, `.sec_tab` across all pages | 9–11px text in `#8D8D95` on white = **3.29:1**, on `#F5F5F3` = **3.02:1**; the 22px mobile pull-quote also uses it at **3.29:1** | Add `--faint-text: #66666F` for text under 24px, or darken `--faint` to `#66666F`; keep 12px as the small-label floor | WCAG 1.4.3 requires 4.5:1 for normal text. This is the site's most repeated accessibility failure. |
| 2 | **HIGH** | Accessibility | `src/components/Nav.astro:162`, `:175`, `:212`; `src/scripts/ui.ts:29–68` | Every dropdown link, feature link, and mobile submenu link is hard-coded `tabindex="-1"`. Opening a panel never restores it. | Remove `-1` from links; on open set visible links to `0`, on close set `-1` (or make the closed panel `inert`) | Keyboard users can focus “Services”, open it, and then cannot reach any link inside. Pointer-only path; WCAG 2.1.1. |
| 3 | **HIGH** | Accessibility | `src/styles/system.css:114–116` and `:156–158`; `src/components/Nav.astro:203–212`; `src/components/Faq.astro:14–18` | The closed mobile panel and collapsed FAQ answers are hidden only with `grid-template-rows:0fr` + `overflow:hidden`. The panel's three group buttons and CTA remain `tabIndex=0`; FAQ answers remain in the accessibility tree. | Add `inert`/`hidden` to the closed panel and toggle it; add `aria-hidden="true"` to closed FAQ answers or use `<details>` | Focus lands in invisible menu controls at 320px; screen readers hear collapsed answers as if open. This is one root cause: CSS-only collapse. |
| 4 | **HIGH** | Layout | `src/styles/system.css:134`; `src/pages/index.astro:195`; `src/pages/services.astro:271`; `src/pages/how-it-works.astro:222`, `:308–315` | At 320px: homepage stack = **106.7px text column**; services inspector = **35px / 0px / 72px** row tracks with step names clipped; comparison table = **640px inside a 286px scroller** with no cue | At `max-width: 900px`: stack to one column; inspector to one column with full-width row names; comparison to stacked plan cards (or a scroll region with a visible “scroll to compare” cue and sticky row header) | WCAG 1.4.10; content is compressed, clipped, or off-screen on the most common mobile width. |
| 5 | **HIGH** | Colors | `src/styles/site.css:193` (`.sec_aside { color: var(--ink2) }`) and `:581–610` (`.night` has no `.sec_aside` override) | `#47474E` on `#0B0B0D` = **2.13:1** for the 11px aside labels “Measurement” (home) and “Yours” (services) | `.night .sec_aside { color: #B9B9C0; }` | WCAG 1.4.3; the labels are nearly invisible on the dark band. |
| 6 | **MEDIUM** | Colors / Accessibility | `src/styles/site.css:1086–1095` | Newsletter input border is `1px rgba(11,11,13,.22)` on white = **1.65:1** | Use `1px solid #8D8D95` or `rgba(11,11,13,.45)` | WCAG 1.4.11 requires 3:1 for the boundary of a control. The field is white on white. |
| 7 | **MEDIUM** | Motion / Accessibility | `src/styles/system.css:124–125` | Town-name marquee runs 38s infinitely; only `:hover` pauses it | Add a visible pause/play control; keep the existing reduced-motion stop | WCAG 2.2.2 requires a pause mechanism for moving content that runs over 5 seconds. Keyboard and touch users cannot hover. |
| 8 | **MEDIUM** | Accessibility | `src/pages/blog/index.astro:83`; `src/scripts/ui.ts` filter logic | Filter result count has no `role` and no `aria-live` | `<span class="filter_count" data-count role="status" aria-live="polite">` | Filtering changes the visible set; screen-reader users get no result count. |
| 9 | **MEDIUM** | CRO | Site-wide; the only quote block is `src/pages/index.astro:359–374` | No named customer testimonials, case studies, client logos, or specific client results anywhere in `src` | Add 3 named local case studies or testimonials with a specific before/after outcome and a photo; place one near the hero, one near pricing, one near the form | “Why should I believe you?” is the largest unanswered objection. The founder story is credible but is not customer proof. |
| 10 | **MEDIUM** | CRO | `src/pages/privacy.astro:21`; `/contact` Tally iframe | Privacy page describes seven request fields: first name, last name, work email, business name, team size, where work gets stuck, description, permission | Cut to three: name, email, one sentence about the problem. Move team size and qualifiers to the free-look call | Effort objection. A free consultation should not feel like a procurement form. |
| 11 | **MEDIUM** | CRO | `src/pages/how-it-works.astro:10–28`; home plans | Prices are `$0`, “Flat”, and “Scoped”; no range, starting point, or typical project size | Add a realistic range or “typical diagnosis $X–$Y; builds start at $Z” with a scope note | Price objection. “Flat” and “Scoped” still require a call before the visitor can self-qualify. |
| 12 | **MEDIUM** | CRO / Distribution | `src/layouts/Base.astro:43`; `public/img/` | `og:image` points to `/img/og-clockout.png`, which returns **404**; `public/img/` contains only `founder-photo.jpg` | Add a 1200×630 `public/img/og-clockout.png`; add `og:image:alt` and `twitter:image` | Every social share currently has a broken image. This hurts click-through and perceived legitimacy. |

### 2.1 The five `HIGH` findings in detail

#### H1 — Small-text contrast is systemic

`--faint` is `#8D8D95`. On white it measures **3.29:1**; on the warm wash `#F5F5F3` it measures **3.02:1**. It is used at 9px, 10px, and 11px for:

- section tabs (`01 · The stack`, etc.)
- card numbers and metadata
- plan badges (`font-size:.5625rem` = 9px)
- blog post metadata
- footer labels and coordinates
- the “Built for your business” card feet
- the privacy overline
- the `.dim` half of the 22px pull-quote at 320px

The large `.dim` spans in `h1`/`h2` are 32–40px and pass the 3:1 large-text threshold. The failure is text **under 24px**. The fix is one token, not a page-by-page patch:

```css
:root {
  --faint: #8d8d95;        /* keep for large/decorative text */
  --faint-text: #66666f;   /* 5.68:1 on white, 5.2:1 on wash */
}
```

Then use `--faint-text` wherever `--faint` is used for text below 24px. Raise the 9px plan badge and 10px post metadata to at least 12px if the layout allows.

#### H2 — Dark-band aside labels disappear

`.sec_aside` sets `color: var(--ink2)` (`#47474E`). `.night` changes headings, body text, tabs, rows, and glyphs, but never `.sec_aside`. The rendered pair on `#0B0B0D` is **2.13:1** for 11px text. It affects:

- home, section 04: “Measurement”
- services, section 05: “Yours”

```css
.night .sec_aside { color: #b9b9c0; }
```

#### H3 — Dropdown navigation is pointer-only

`Nav.astro` hard-codes `tabindex="-1"` on every `.tsl-dd_link`, `.tsl-dd_feature`, and `.tsl-dd_mlink`. `showPanel()` toggles `aria-hidden` and `aria-expanded` but never touches `tabindex`, and the mobile submenu handler at `ui.ts:120–126` only toggles `aria-hidden`. A keyboard user can Tab to “Services”, press Enter, see the panel, then Tab again — and the next stop is “Company”, not the first link. The entire dropdown content is unreachable without a pointer.

Fix in the project's existing pattern:

- Remove `tabindex="-1"` from the markup.
- When a panel opens, set `tabindex="0"` on its links; when it closes, set `tabindex="-1"`.
- For the mobile submenu, do the same on open/close.
- Alternatively, keep the links in the DOM with `tabindex="-1"` and make the panel a real disclosure with `inert` when closed; but the links must become focusable when open.

#### H4 — CSS-only collapse leaves controls and answers behind

The mobile menu is hidden with `grid-template-rows:0fr` and `overflow:hidden` (`system.css:114–116`). At 320px the panel has height `0`, but four controls inside remain `tabIndex=0`:

- Services group button
- Company group button
- Resources group button
- “Find my bottleneck” CTA

Tabbing from the menu toggle moves focus into that zero-height panel. The browser has no visible focus target, so keyboard users appear to lose focus.

The FAQ uses the same pattern (`system.css:156–158`). `aria-expanded` flips, but the answer is never `hidden` or `aria-hidden`, so screen readers can read every collapsed answer.

Fix: add `inert` to the closed mobile panel and remove it on open; set the panel's `aria-hidden` at the same time. For FAQ, use `<details>/<summary>` or toggle `aria-hidden`/`hidden` on the answer wrapper. Keep the existing height transition by toggling `aria-hidden` after the close transition, or accept an instant close.

#### H5 — Three complex components have no 320px layout

| Component | 320px measurement | What breaks | Fix |
| --- | --- | --- | --- |
| Homepage stack (`/`) | Grid columns **106.7px / 117.3px**, 64px gap; section 2,066px tall | Every paragraph wraps to one or two words per line; the decorative visual takes more width than the copy | `@media (max-width: 900px) { .tsl-stack { grid-template-columns: 1fr; gap: 2rem; } .tsl-stack_visual { display: none; } }` |
| Services inspector (`/services`) | `.tsl-in` 288px; columns **180px / 106px**; row tracks **35px / 0px / 72px** | Step-name track collapses to zero; names are clipped; detail panel is 106px wide | Single column: rows full width, detail below; remove the fixed `15rem` and `4.5rem` tracks at narrow widths; put the time under the step name |
| How-it-works comparison (`/how-it-works`) | Table **640px** inside a **286px** scroller; `overflow-x:auto`; no visible cue | “Diagnosis” and “Implementation” columns are off-screen; mobile users may not know to scroll | At `max-width: 900px`, render each plan as a stacked card group, or add a visible scroll hint + sticky row header and make the scroller keyboard-focusable with `role="region"` and a label |

The document itself does not overflow horizontally at 320px, so this is not a page-wide scroll bug. It is content that is compressed, clipped, or hidden inside its own container.

### 2.2 Medium findings at a glance

- **Newsletter input boundary** — 1.65:1 vs the 3:1 minimum. The input is white on white; the border is the only boundary.
- **Marquee** — 38-second infinite scroll, hover-only pause. Add a visible control; the reduced-motion stop already works.
- **Blog filter count** — the number changes but is not announced. Add `role="status" aria-live="polite"`.
- **No customer proof** — the site has founder credibility and risk reversal, but nothing from a customer. This is the biggest conversion gap.
- **Seven-field form** — the privacy page describes seven fields for a free consultation. Reduce to three and qualify on the call.
- **No price anchor** — “Flat” and “Scoped” are honest but leave the visitor guessing. A range or starting point would self-qualify.
- **Broken OG image** — `/img/og-clockout.png` is a 404 on every page. Add the asset and `og:image:alt`.

### 2.3 Lower-priority observations (not counted in the 15-finding cap)

- **Long posts lack an in-body CTA.** 15 of 18 articles have no `/contact` link in the markdown body; every article still has the small author-block CTA at `src/pages/blog/[...slug].astro:100`. Add a contextual end-of-article offer block to the long guides.
- **Blog titles are long.** 12 of 18 rendered `<title>` tags exceed 60 characters; the longest is 129. Search results will truncate. Shorten the frontmatter titles and let the H1 carry the long version.
- **Blog title case is inconsistent.** Some titles use Title Case (“AI Automation ROI for Small Business…”), others sentence case (“Find the work you're losing before you buy another tool”). Pick one policy per element type.
- **Blog card titles are tight.** `.post h3` uses `line-height: 1.28` at 20px (`src/styles/site.css:942–944`). Long titles wrap to 4–5 lines on mobile; the typography floor for three-plus lines is 1.4.
- **Footer self-link.** “Elsewhere → Clockout” opens `https://clockout.us` in a new tab from the site itself. It is not elsewhere and duplicates the current page.
- **Hover styles are not gated.** `.post:hover`, `.row:hover`, `.filter:hover`, and similar rules are plain `:hover`, not `@media (hover: hover)`. On touch, a tap can leave a stuck hover state. This is polish, not a blocker.

---

## 3. Refactoring UI audit — 8 / 10

### 3.1 Quick Diagnostic

| # | Question | Result | Evidence |
| --- | --- | --- | --- |
| 1 | Does hierarchy read when squinting? | **Yes** | Fraunces display headings, Inter Tight body, uppercase mono labels; primary/secondary actions are clearly separated. |
| 2 | Does it work in grayscale? | **Yes** | The blue accent is brand, not the hierarchy. Headings, body, rules, spacing, and the isometric art carry the structure. |
| 3 | Is there enough white space? | **No at 320px; yes at 1280px** | 5.5rem section padding and an 82rem max width on desktop. At 320px the homepage stack's 107px text column creates a wall of one-word lines. |
| 4 | Are labels de-emphasized vs. values? | **Yes, but over-corrected** | Mono labels are 9–11px and `--faint`; they read as secondary. The same choice causes the contrast failure. |
| 5 | Does spacing follow a consistent scale? | **Yes, with a caveat** | A consistent 2px-derived scale: 14, 18, 22, 28, 44, 56, 88, 104. No arbitrary 13/17/23 one-offs. It is not the 4/8/16/24 baseline, but it is a system. |
| 6 | Is text width constrained? | **Yes** | Hero lead 34rem, body 40rem, prose 44rem, article body 44rem. Lines stay in the 45–75 character range. |
| 7 | Do colors have sufficient contrast? | **No** | `--faint` 3.29:1 on white, 3.02:1 on wash; dark-band aside 2.13:1; input border 1.65:1. |
| 8 | Are shadows appropriate for elevation? | **Yes, by deliberate alternative** | The system uses 1px rules, hard offset blocks, and isometric sides instead of shadows. It is consistent; adding shadows would weaken it. |

**Score:** 6 of 8 pass → `round(6 / 8 × 10)` = **8/10**. The two gaps are contrast and mobile white space. Desktop alone would score 9/10.

### 3.2 What the design system gets right

- **A real type hierarchy.** Fraunces at 360 weight gives the headings an editorial voice; Inter Tight keeps body copy neutral; Martian Mono makes metadata feel indexed rather than decorative. The three faces have distinct jobs.
- **Generous, rhythmic spacing.** Section padding, 4rem grid gaps, and the 82rem container give the page room to breathe. The site never feels like a template with the padding turned down.
- **A consistent flat-depth language.** Primary buttons are black faces with blue isometric sides; the cube illustrations repeat the same geometry; borders are hairlines, not shadows. The result is distinctive without being noisy.
- **Constrained measures.** The hero lead, body copy, and article prose all have sensible max widths. Long-form text is comfortable.
- **Disciplined color.** One accent blue, a warm neutral wash, and tinted grays. Blue marks action, links, active states, and category labels; it is not used as decoration.
- **Hierarchy through composition, not just size.** The section tabs, left asides, numbered rows, and 3/4-column card grids create a readable scan path. The eye knows where to go.

### 3.3 What to fix to reach 10/10

1. **Raise small-text contrast.** Use `--faint-text` for all text under 24px. This alone moves the score to 9/10.
2. **Collapse the homepage stack at 900px.** The 107px column is the clearest mobile white-space failure. Hide the decorative visual or move it below the copy.
3. **Raise the 9px plan badges to 12px.** The badge is the smallest text on the site and sits next to a 36px price; it is doing important work at a caption size.
4. **Keep the three-font system.** It exceeds the “two fonts max” guideline, but the mono is a utility face and the hierarchy is coherent. Do not collapse it to two fonts for the sake of the rule.
5. **Keep the flat depth.** Do not add shadows to satisfy a generic “elevation” checklist. The border/offset system is the project's convention.

### 3.4 Typography notes (Refactoring UI + better-typography)

- **Sizes:** 9px plan badges, 10px post metadata, 11px labels, 16–19px body, 20–56px headings, 72px max H1. The 9–11px floor is below the 12px “rarely go below” guidance.
- **Line heights:** headings 1.08–1.3; body 1.5–1.65; lead 1.55. Good.
- **Weights:** body 400/500; headings 360 at 20px+; no sub-400 text under 18px. Good.
- **Measure:** 34rem lead, 40rem body, 44rem prose. Good.
- **Numbers:** footer clock uses `tabular-nums`; metrics use `tabular-nums`. Good.
- **Punctuation:** curly apostrophes and quotes, en/em dashes, no straight `...` in rendered copy. Good.
- **Card titles:** `.post h3` at 1.28 line-height wraps to 4–5 lines on mobile. Set 1.4 for card titles.
- **Dates:** already human-formatted (“November 19, 2026”), not raw ISO. Good.

---

## 4. CRO Methodology audit — 5 / 10

### 4.1 Quick Diagnostic

| # | Question | Result | Points | Evidence |
| --- | --- | --- | ---: | --- |
| 1 | Do we know the ONE action visitors should take? | **Yes** | 1.4 | The free look / “Find my bottleneck” is repeated consistently; secondary actions are visually subordinate. |
| 2 | Have we researched why visitors don't convert? | **Not evidenced** | 0 | No analytics, exit survey, chat logs, or support-ticket analysis in the repo. This is a measurement gap, not proof that no research exists. |
| 3 | Do we have an O/CO table? | **Partial** | 0.7 | The copy answers trust, price, fit, timing, and effort in sections and FAQs, but there is no research-backed table and no proof at the friction points. |
| 4 | Is the value proposition clear within 5 seconds? | **Yes** | 1.4 | “Find the bottleneck. Fix the process. Automate the rest.” plus the local owner-led lead. “Free look” is defined in the same viewport. |
| 5 | Are persuasion assets visible? | **Partial** | 0.7 | Strong credentials and risk reversal; no named customer testimonials, case studies, or client logos. |
| 6 | Have we mapped the funnel for blocked arteries? | **Not evidenced** | 0 | No analytics or funnel instrumentation; the map below is inferred from the site structure, not measured traffic. |
| 7 | Is the path free of UX blockers? | **Partial** | 0.7 | Desktop path is clean. Mobile inspector/comparison breaks, the form is long, and the nav has keyboard failures. |

**Score:** 4.9 → **5/10** (rounded). The copy is stronger than the band suggests; the missing evidence is what holds it at 5.

### 4.2 Funnel map

```
Local search / referral / blog
        |
        v
Home  |  Services  |  How it works  |  About
        |
        v
/contact  ->  Tally form (7 fields)  ->  free look (about 1 hour)
                                             |
                                             v
                                      diagnosis (flat quote)
                                             |
                                             v
                                      implementation (scoped)
```

**Blocked arteries**

- **Blog → offer.** 15 of 18 long guides end with a small author-block CTA and no contextual offer. A reader who finishes 2,400 words has to scroll back to the nav or notice a small text link.
- **Contact form.** Seven fields for a free consultation; the Tally iframe is 1,260px tall at 320px. The fallback links are good, but the primary path asks for a lot before the first conversation.
- **Proof at the decision point.** The hero, pricing section, and form do not carry a customer quote or result. The founder quote is a manifesto, not proof.
- **Price anchor.** “Flat” and “Scoped” are honest, but the visitor cannot estimate whether the project is in their range.

**Missing links**

- No case studies or testimonials page.
- No visible “what happens next” timeline after form submission (Tally's confirmation was not inspected).
- No funnel analytics or exit survey, so drop-off cannot be located.
- No lead magnet beyond the newsletter; the blog is the top-of-funnel asset, and it is strong.

### 4.3 Persuasion asset inventory

| Category | What exists | Strength | What is missing |
| --- | --- | --- | --- |
| **Credentials & authority** | Founder story, Uber product operations, Walgreens digital product, NIU baseball, local Roscoe roots, board member | Strong | A recognizable local client or partner logo would make it concrete. |
| **Social proof** | None | — | Named testimonials, case studies, client logos, review counts, or a “trusted by” strip. |
| **Risk reversal** | Free look, written list yours to keep, no obligation, approve scope/price, own accounts, no tool markup, surprise-invoice policy | Very strong | A guarantee specific to the build (“if it fails the agreed checks, we fix it or stop”) is already in the FAQ; surface it near the CTA. |
| **Data & specificity** | 1 person, 3 steps, 815 area code, 18 articles, example workflow | Partial | Real client outcomes, time saved, response-time improvement, or a named result. The current numbers are about the business, not the customer. |
| **Process & methodology** | Audit → Optimize → Automate, guardrails, approval rules, acceptance checks, handoff | Strong | A one-page visual of the process would help; the current pages explain it in text. |

### 4.4 Objection / counter-objection table

| Objection | What the visitor thinks | Current counter | Where it appears | Gap |
| --- | --- | --- | --- | --- |
| **Trust** | “Why should I believe you?” | Founder story, Uber/Walgreens, local roots, “no invented claims,” ownership, privacy | Home quote/facts, About, footer | No customer proof. Credentials are not the same as results. |
| **Price** | “What will this cost me?” | Free look; diagnosis flat price agreed upfront; implementation scoped; no markup; surprise invoices | Home plans, How it works, Services | No range or starting point; the visitor must call to self-qualify. |
| **Fit** | “Will it work for MY business?” | Who it's for / not for; owner-led local service focus; one person; existing tools | Home fit section, Services, About | No example from a similar local business; no segmented case study. |
| **Timing** | “Why act now?” | “A small number of businesses at a time”; the leak math | Contact, Home math | Mild scarcity; no genuine deadline or seasonal reason. |
| **Effort** | “How hard will this be?” | One hour, one example, no brief, documentation/training, own accounts | Home, Contact, Services, How it works | Seven-field form; Tally iframe; the first step still feels like paperwork. |

### 4.5 ICE-scored experiments

The site has low-to-moderate traffic, so these are **bold sequential changes**, not multivariate micro-tests. Button colors and hero micro-tweaks were deliberately excluded.

| Hypothesis | Change | Impact | Confidence | Ease | ICE |
| --- | --- | --- | ---: | ---: | ---: |
| Named local proof will lift form starts because visitors see a business like theirs | Add 3 case studies/testimonials with a specific outcome, photo, and business name; place one near the hero, one near pricing, one near the form | 9 | 8 | 5 | **7.3** |
| A shorter form will lift submissions because the first step feels smaller | Cut the Tally form to name, email, and one problem sentence; move qualifiers to the call | 7 | 7 | 8 | **7.3** |
| A contextual end-of-article offer will lift blog conversion because the reader has just finished the argument | Add an offer block with the free-look CTA to the 15 long posts | 6 | 7 | 9 | **7.3** |
| A price anchor will lift qualified form starts because visitors can self-select | Publish a diagnosis range and a “builds start at” line with scope notes | 8 | 6 | 7 | **7.0** |
| Research will reveal the real objection because the team is currently guessing | Add a one-question exit survey (“What's preventing you from starting the free look today?”) and funnel events (page → CTA → form start → submit) | 8 | 8 | 5 | **7.0** |

Before testing any of these, fix the mobile layout and keyboard blockers. A test run through a broken path measures the breakage, not the hypothesis.

### 4.6 CRO page notes

- **Home** — The strongest asset is the argument: missed calls → quotes → admin → the math → the fix. The weakest is proof. The “Not customer results” disclaimer on the metrics is honest and should stay; it also makes the absence of real results more visible.
- **About** — The founder story is the best trust asset on the site. Put a short version and a photo on the home page, not only on About.
- **Services** — The guardrails and ownership sections answer the AI-risk and lock-in objections well. The illustrative workflow is clearly labeled, which is good. Add a client example next to it.
- **How it works** — The best CRO page: scope, comparison, tool costs, acceptance checks, and FAQ. The comparison table's mobile failure is the main thing holding it back. A price range would complete it.
- **Contact** — The copy is personal and low-pressure. The form is the friction. The Tally fallback links (“Open it on Tally,” email, phone) are good resilience.
- **Blog** — The content is genuinely useful and specific, with sources in the ROI article. The conversion path is too quiet: 15 long posts have no in-body CTA, and the filter count is not announced.
- **Privacy** — Plain-language and specific about Tally, Sequenzy, Vercel, and deletion. This is a trust asset; link it near the form, not only in the footer.
- **404** — Good recovery: two clear actions and a human line. No changes needed beyond the global contrast token.

---

## 5. better-interface audit — Block

### 5.1 Scope and coverage

**Resolved scope:** the whole repository's public interface — all 26 generated URLs, shared navigation/footer, and the page-level components. Reviewed at 320px and 1280px in Chromium.

**Stack and conventions:** Astro 5, static output, hand-written CSS in `src/styles/system.css` and `src/styles/site.css`, no component library, no Tailwind, no test suite. Project convention documents found: `AGENTS.md` (routing, local URLs, verification gate) and `docs/superpowers/plans/2026-11-20-interface-fixes.md` (prior interface work). No design-system doc, Storybook, or interface ADR was found in the inspected files.

| Domain | Evidence inspected | Result |
| --- | --- | --- |
| **Accessibility** | All 26 URLs; 320/1280 DOM; focusables, `tabindex`, accessible names, labels, `aria-controls`, duplicate IDs, alt text, reduced-motion CSS | Findings: contrast-related (3), keyboard/collapse (2), filter-count (1), marquee (1) |
| **Layout** | All 26 URLs at 320/1280; grid tracks, overflow, scrollers, reading order | 1 systemic finding with 3 confirmed locations (home stack, services inspector, how-it-works table) |
| **Writing** | All page copy, 18 articles, labels, errors, CTA text, titles | Clear; 2 low-priority notes (title case, footer self-link) |
| **Typography** | Computed sizes, line heights, measures, weights, wrapping | Clear except the 9–11px floor and the 1.28 card-title line height |
| **Colors** | Token values, rendered pairs, dark band, input border, accent roles | 3 findings: `--faint`, dark-band aside, input border |
| **UI** | Borders, radius, shadows, icons, hover/pressed states, image treatment | Clear; deliberate flat system; 1 low-priority hover-gating note |
| **Motion** | Marquee, canvas art, dropdown transitions, scroll behavior, reduced motion | 1 finding: marquee pause; reduced-motion handling is otherwise correct |

**Not reviewed:** the interior of the Tally iframe (cross-origin), real screen-reader output, Safari/Firefox, 200% browser zoom, and external destinations. See §7.

### 5.2 Findings

The merged table in §2 is the consolidated, ranked findings table for this review. The five `HIGH` rows are H1–H5 above. The review is capped at 15 findings; 12 are reported, and the lower-priority observations in §2.3 are notes rather than capped findings.

### 5.3 Verification

| Check | Command / method | Observed result |
| --- | --- | --- |
| Build | `npm run build` | Pass; 26 pages. |
| Site identity | `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro` | `astro`; correct app. |
| Project gate | `bash .ai/cezar/verify-site.sh` | 11/11 checks passed, including `/`, `/about`, `/services`, `/how-it-works`, `/contact`, `/blog`, `/privacy`, CSS asset, Astro marker, bogus-path 404. |
| Crawl | 26 URLs fetched; all internal page links resolved | No broken internal links; all 200 except intentional 404s. |
| Metadata | Regex extraction of title, description, canonical, robots, H1 | One H1 per page; canonical on all; 404 noindex; descriptions 64–165 chars. |
| Images | `<img>` tag scan | No missing `alt` attributes. |
| Contrast | Rendered computed colors; effective background walk; WCAG formula | `--faint` 3.29/3.02; night aside 2.13; input border 1.65; all confirmed. |
| 320px reflow | `scrollWidth` vs `clientWidth`; element rects; computed grid tracks | No page-wide overflow; three component-level failures. |
| Keyboard | DOM `tabIndex`, `aria-hidden`, panel height, focusable rects | Dropdown links `-1`; closed mobile panel has 4 `tabIndex=0` controls at 0px height; FAQ answers not hidden. |
| Dynamic content | `role`/`aria-live` on filter count and newsletter status | Newsletter status is live; filter count is not. |
| Reduced motion | CSS and JS inspection | Global reset, marquee stop, canvas still frame, blink stop. Good. |
| Visual pass | Chromium screenshots at 320 and 1280 | Desktop hierarchy strong; mobile stack visibly one-word-per-line; blog desktop layout clean. |

**Not verified**

- The Tally form interior: its cross-origin `contentDocument` is not inspectable. The 1,260px iframe height at 320px and the seven-field description come from the rendered shell and the privacy copy.
- A real screen-reader walk (VoiceOver/NVDA) and a full key-by-key tab walk. Focusability was measured from the DOM (`tabIndex`, rects, `overflow`, `aria-hidden`), not by traversing every stop.
- 200% browser zoom. 320px reflow was tested, which is the stronger layout proxy.
- Safari and Firefox. Chromium only.
- External links: Threads, Tally, NIST, FTC, LinkedIn. They were not fetched.
- Automated axe/Lighthouse audit. The checks above are custom DOM/CSS checks, not a WCAG certification.
- Real traffic, conversion rates, exit surveys, chat logs, and A/B tests. The CRO research rows are “not evidenced,” not “proven absent.”

### 5.4 Verdict

**`Block`** — five `HIGH` findings remain. Do not ship a change that claims accessibility or mobile readiness until H1–H5 are fixed. The `MEDIUM` findings stay in the table as work to do, but they do not block on their own.

All seven domains were reviewed; none are `Not reviewed`. The Tally form interior is a not-verified surface, not an unreviewed domain.

---

## 6. Page-by-page notes

### 6.1 Primary pages

| URL | What works | What to fix |
| --- | --- | --- |
| `/` | Clear promise, local relevance, strong section rhythm, honest “not customer results” disclaimer, repeated free-look CTA | Faint contrast; dark-band “Measurement”; mobile stack; marquee pause; add proof near hero and pricing; OG image. |
| `/about` | Founder story, photo, Uber/Walgreens, local roots, “one builder” positioning | Faint contrast; 22px `.dim` pull-quote at 320px; add a customer proof block or link to case studies. |
| `/services` | Guardrails, ownership, example workflow, “no surprises” framing | Inspector at 320px; dark-band “Yours” at 2.13:1; faint contrast; add a real client example; price anchor. |
| `/how-it-works` | Best CRO page: three steps, comparison, tool costs, acceptance checks, six FAQs | Comparison table at 320px; faint contrast; price range; OG image. |
| `/contact` | Personal reply promise, phone/email, Tally fallback links, low-pressure FAQ | Seven-field form; 1,260px iframe at 320px; faint contrast; add one testimonial or result near the form. |
| `/blog` | 18 substantive posts, featured latest, category filters, newsletter, author block | Filter count not announced; long titles; mixed title case; card title line-height; add in-body CTAs to long posts. |
| `/privacy` | Clear, specific processors and deletion path; plain language | Faint contrast on the overline; link it near the contact form. |
| `/404` | Human copy, two clear recovery actions, noindex | Faint contrast on the “404” overline. |

### 6.2 Blog template

- **Strengths:** one H1, 151–158 char descriptions, canonical, author block with photo, related posts, TOC on desktop, share links, strong long-form content, sources in the ROI article, honest “illustrative, not a client” labels in examples.
- **Weaknesses:** 15 of 18 posts have no in-body `/contact` link; the author-block CTA is the only conversion path. Long titles truncate in search. Card titles are tight at 1.28 line-height. Mixed title case.
- **No broken internal links, no missing alt text, no duplicate IDs.** The article template is structurally sound.

### 6.3 Blog posts — specific notes

- **`/blog/ai-automation-roi-small-business`** — The strongest article: a worked model, NIST/FTC sources, and honest “time value vs cash” framing. It links to the homepage at the end instead of `/contact`; change that to the free-look CTA.
- **`/blog/the-free-look`** — Short, direct, and the clearest conversion path of the set: one `/contact` link. Use it as the model for the end-of-article block.
- **`/blog/missed-calls-are-a-process-problem`** — Two `/contact` links and a concrete opening scene. Good model for the operations posts.
- **`/blog/ai-with-a-person-in-charge`** — Short and linked to both `/contact` and `/services`; good example of a compact post that still routes.
- **The 15 long guides** — Strong content, but the reader reaches the end with no offer block. Add a consistent end-of-article component: one sentence of context, the free-look promise, and a primary CTA.

---

## 7. Fix plan

### P0 — Blockers (fix first, no experiment needed)

| # | Fix | Files | Effort |
| --- | --- | --- | --- |
| 1 | Add `--faint-text: #66666F`; use it for all text under 24px; raise 9–10px labels to at least 12px | `src/styles/site.css`, inline styles in `src/pages/index.astro`, `src/pages/how-it-works.astro` | Small |
| 2 | Add `.night .sec_aside { color: #B9B9C0; }` | `src/styles/site.css` | Tiny |
| 3 | Make dropdown links focusable when open; remove permanent `tabindex="-1"` | `src/components/Nav.astro`, `src/scripts/ui.ts` | Small |
| 4 | Add `inert`/`aria-hidden` to the closed mobile panel; add `aria-hidden`/`hidden` to closed FAQ answers | `src/components/Nav.astro`, `src/components/Faq.astro`, `src/scripts/ui.ts`, `src/styles/system.css` | Small |
| 5 | Add 320–900px layouts for the homepage stack, services inspector, and comparison table | `src/styles/system.css`, `src/pages/how-it-works.astro` | Medium |

### P1 — High-leverage polish

| # | Fix | Files | Effort |
| --- | --- | --- | --- |
| 6 | Newsletter input border to 3:1 (`#8D8D95` or 0.45 alpha) | `src/styles/site.css` | Tiny |
| 7 | Add a visible marquee pause/play control | `src/components/Marquee.astro`, `src/scripts/ui.ts` | Small |
| 8 | Add `role="status" aria-live="polite"` to the blog filter count | `src/pages/blog/index.astro` | Tiny |
| 9 | Add `public/img/og-clockout.png` (1200×630), `og:image:alt`, `twitter:image` | `public/img/`, `src/layouts/Base.astro` | Small |

### P2 — CRO and content

| # | Fix | Owner | Effort |
| --- | --- | --- | --- |
| 10 | Add three named local case studies/testimonials with specific outcomes | Business + copy | Medium |
| 11 | Cut the Tally form to three fields; move qualifiers to the call | Tally + copy | Small |
| 12 | Add a diagnosis range and “builds start at” line | Copy | Small |
| 13 | Add end-of-article CTA blocks to the 15 long posts | Copy + Astro template | Medium |
| 14 | Shorten blog `<title>` tags; pick one title-case policy | Copy | Small |
| 15 | Raise `.post h3` line-height to 1.4; remove the footer self-link; gate hover styles | CSS / copy | Tiny |

**Do not** add a new framework, build step, or dependency for any of these. The existing Astro components and CSS tokens are enough.

---

## 8. What was not verified

- **Tally form interior.** Cross-origin iframe; only the shell, title, height, and fallback links were inspected. The seven-field description comes from the privacy page. Do not claim the form's field labels, validation, or mobile keyboard behavior were tested.
- **Real assistive technology.** No VoiceOver/NVDA session. Accessible names, roles, `aria-*`, tab order, and focusability were inspected in the DOM; that is not the same as a screen-reader walk.
- **Full key-by-key tab traversal.** Focusability was measured from `tabIndex`, rects, overflow, and `aria-hidden`, not by pressing Tab through every page.
- **200% zoom.** 320px reflow was tested; 200% browser zoom was not.
- **Safari and Firefox.** Chromium only.
- **External destinations.** Threads, Tally, NIST, FTC, LinkedIn, and mailto/tel links were not fetched.
- **Performance.** No Lighthouse/Web Vitals run. The site is static and the build is small, but no performance claim is made.
- **Analytics and conversion data.** No traffic, funnel, exit-survey, chat, or A/B data was available. The CRO research and funnel rows are “not evidenced,” not “proven absent.”
- **Customer proof assets.** No testimonials, case studies, client logos, or result data were available to audit. The recommendation is to acquire and verify them, not to invent them.

---

## Appendix — evidence

**Build and serve**

```bash
npm run build
# 26 pages built

node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro
# astro (expected astro) OK

bash .ai/cezar/verify-site.sh
# PASSED: all 11 checks passed
```

**Rendered measurements**

| Measurement | Value |
| --- | --- |
| Document width at 320px | `scrollWidth` 320 / `clientWidth` 320 (no page-wide overflow) |
| Homepage stack at 320px | `106.664px 117.336px`, 64px gap; section 2,066px tall |
| Services inspector at 320px | `.tsl-in` 288px; columns 180.07px / 105.93px; row tracks 35.07px / 0px / 72px |
| Comparison table at 320px | Table 640px; scroller 286px; `overflow-x:auto`; no visible cue |
| Mobile nav panel when closed | Panel height 0; inner height 0; 4 controls with `tabIndex=0` |
| Newsletter input border | `rgba(11,11,13,.22)` over white = `#C9C9CA`; **1.65:1** |
| `--faint` on white | **3.29:1** |
| `--faint` on `#F5F5F3` | **3.02:1** |
| `--ink2` on `#0B0B0D` | **2.13:1** |
| `og:image` | `/img/og-clockout.png` → **404** |

**Source references**

- `src/styles/site.css:10` — `--faint`
- `src/styles/site.css:193` — `.sec_aside`
- `src/styles/site.css:581–610` — `.night` overrides (no `.sec_aside`)
- `src/styles/site.css:942–944` — `.post h3` line-height
- `src/styles/site.css:1086–1095` — newsletter input border
- `src/styles/system.css:114–116` — mobile panel collapse
- `src/styles/system.css:124–125` — marquee
- `src/styles/system.css:134` — homepage stack grid
- `src/styles/system.css:156–158` — FAQ collapse
- `src/styles/system.css:171–190` — services inspector
- `src/components/Nav.astro:162`, `:175`, `:212` — `tabindex="-1"`
- `src/components/Nav.astro:203–212` — mobile submenu
- `src/components/Faq.astro:14–18` — FAQ button/answer
- `src/scripts/ui.ts:29–68` — `showPanel`/`hide`
- `src/scripts/ui.ts:120–126` — mobile submenu toggle
- `src/pages/index.astro:195` — homepage stack
- `src/pages/index.astro:359–374` — founder quote/facts
- `src/pages/index.astro:420` — 9px plan badge
- `src/pages/services.astro:271` — services inspector
- `src/pages/how-it-works.astro:222`, `:308–315` — comparison table
- `src/pages/how-it-works.astro:10–28` — `$0` / “Flat” / “Scoped”
- `src/pages/blog/[...slug].astro:100` — author-block CTA
- `src/pages/blog/index.astro:83` — filter count
- `src/pages/privacy.astro:21` — form field description
- `src/layouts/Base.astro:43` — broken `og:image`
