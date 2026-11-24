# Completion & conversion audit — clockout.us

**Date:** 2026-11-20
**Scope:** production `https://clockout.us` and this export at `e77e564`
**Status:** audit complete. No site code changed. This document is the plan.

---

## Verdict

The visual and verbal layer is already world-class. The conversion layer is not.

This is not a redesign problem. The type system, grid, colour discipline and copy are stronger than most local-service sites. The site fails at the three things that turn that craft into booked work:

1. The forms do not submit.
2. The site tells Google the canonical is a Framer staging domain.
3. There is no proof — no photo, no testimonial, no case study, no review.

Fix those before adding another section, animation or page.

## Scorecard

| Dimension | Score | Basis |
| --- | --- | --- |
| Visual craft | 10/10 | Refactoring UI diagnostic, 8/8: hierarchy, grayscale, whitespace, labels, spacing scale, measure, contrast, elevation |
| Copy & offer | 8.5/10 | Specific, local, plainspoken, objection-aware; free look is strong risk reversal |
| Conversion mechanics | 2/10 | Forms inert; 7 required fields; no scheduling; no measurement |
| Trust & proof | 3/10 | No testimonials, case studies, reviews, client names or photos |
| Mobile UX | 7/10 | Strong layout, but 10–44px horizontal overflow at 320/390 depending on build |
| Accessibility | 7.5/10 | Contrast passes, labels, skip link, main landmark, good headings; small targets and unlabeled navs remain |
| Performance hygiene | 6/10 | 114 stylesheet links for 2 files; 831 font faces / 563KB fonts; 685KB HTML |
| Technical SEO | 5/10 | Good titles/descriptions/sitemap/404; wrong canonical and no structured data |
| Measurement | 0/10 | No analytics, no events, no baseline |

**Overall:** approximately 55% of "complete". The remaining 45% is almost entirely conversion and trust, not design.

---

## What is already world-class — protect it

- **Editorial identity.** Fraunces display + Inter Tight body + Martian Mono labels; cream, ink and one blue accent; visible grid rules, hard offset shadows, numbered section tabs. It reads like a designed publication, not a template.
- **Copy.** Concrete local detail ("Roscoe, Rockford, the Stateline"), real objections, a fit/not-fit section, honest limits ("one person, on purpose"), and a free look with a written deliverable. Do not rewrite this voice.
- **Structure.** Hero → method → problems → cost math → why → services → founder → fit → pricing → FAQ → final CTA → footer. The funnel is legible.
- **Accessibility foundations.** One `h1`, correct `h1 → h2 → h3` nesting, `main` landmark, skip link, labelled fields, `aria-expanded` on FAQ items, 40 `prefers-reduced-motion` guards, contrast scan returning zero failures.
- **Local SEO basics on production.** `robots.txt`, `sitemap.xml` (25 URLs), working 404, unique titles and descriptions, 1200×630 OG image, correct favicons.
- **No broken internal links.** All `href`s in the export resolve.

---

## Evidence log

| Check | Result |
| --- | --- |
| Canonical on live `/` and `/contact` | `https://tender-let-495466.framer.app/...` (wrong host) |
| Runtime site URL | `siteCanonicalURL: https://tender-let-495466.framer.app` |
| `og:url` on live home | staging Framer domain |
| Form endpoint | `formSaveId` occurrences: 0 (local home, local contact, live contact); `action` attribute absent |
| Synthetic submit, home newsletter | `defaultPrevented: true`; 0 fetch, 0 XHR, 0 beacon; no success/error state |
| Synthetic submit, contact form | `defaultPrevented: true`; 0 fetch, 0 XHR, 0 beacon; no success/error state |
| Required contact fields | 7 (first, last, email, business, team size, message, consent) |
| Autocomplete on identity fields | none |
| Team-size options | "More than 20 people" appears twice |
| Metric counters after 2.6s in view | `0`, `0`, `0%` on live and in the export |
| Live sitemap | 25 URLs, including `/privacy` and 21 blog posts |
| Repo routes | 8 pages, 3 blog posts, no `/privacy`, no sitemap, no robots, no 404 |
| Live raw blog HTML | 1 `h1`, 6 `h2` |
| Repo raw blog HTML | 0 `h1`, 0 `h2` (headings appear only after React renders) |
| JSON-LD | 0 blocks on live and in repo |
| Stylesheet links | 114 `<link rel="stylesheet">`, 2 unique files (112 redundant) |
| Fonts | 6 files, ~563KB, 831 `@font-face` rules, no preload |
| HTML | 685–687KB raw; 77KB gzipped |
| Preview network | 154 requests, ~3MB uncompressed; 125 CSS requests |
| Reflow, live 320px | 13px overflow (wordmark marquee) |
| Reflow, export 320px | 44px overflow (footer "START HERE" column) |
| Reflow, contact 390px | 10px overflow |
| Contrast scan, home 1280 | `[]` — no failures |
| Tap targets | Footer links 20px tall; menu button 38×38 |
| Nav landmarks | 5 `<nav>` elements, 1 labelled "Primary" |
| Testimonials / case studies / reviews / photos | none; founder block uses "DS" initials |

**Not verified:** a real live form submission (that would send a lead), keyboard Tab traversal (the preview surface did not deliver Tab focus), mobile visuals at 320/390 (screenshot capture returns the desktop window, not the emulated viewport), Lighthouse/field Core Web Vitals, and two-account behaviour (not applicable).

---

## Ranked findings

### P0 — the site cannot convert yet

**1. Both forms are inert.**
The home newsletter and the contact form cancel submit and make no network request. Live contact HTML contains no `formSaveId`, so the Framer form component has no destination. A visitor can fill the entire form, press "Find my bottleneck" and nothing happens: no success message, no error, no email.

*Fix:* reconnect the destination in Framer (forms → email/webhook) and republish, or add a serverless form endpoint for the Vercel deployment. Add a visible success state, an error state, spam protection, and a real end-to-end submission test.
*Acceptance:* one real test lead arrives by email; the page shows a confirmation; the event is recorded.

**2. The canonical points at the staging domain.**
Live `/` and `/contact` both declare `https://tender-let-495466.framer.app` as canonical; `og:url` does too. The source export contains `clockout.us` canonicals, but the Framer runtime config hardcodes the staging URL and wins.

*Fix:* set the Framer site URL to `https://clockout.us`, republish, re-export, and verify every route. Do not hand-edit only the HTML; the runtime will overwrite it.
*Acceptance:* zero `tender-let` strings on any live page; canonical and `og:url` match the route.

**3. This repo is behind production.**
Production has `/privacy` and 21 blog posts; this export has no privacy page and 3 posts, no `robots.txt`, no `sitemap.xml`, no 404. Deploying this working copy as-is would delete content and SEO files.

*Fix:* treat the Framer project (or the current production build) as the source of truth, refresh the repo, and add a deploy check that compares the built route set against the live sitemap. Do not start content/CSS edits from this snapshot.
*Acceptance:* repo route set matches live; a diff gate fails the deploy if routes disappear.

**4. There is no measurement.**
No analytics script, no conversion events, no baseline. There is no way to know whether the free-look CTA, the form or the phone number produces leads.

*Fix:* add cookie-free analytics and these events: `cta_click` (with location), `form_start`, `form_submit_success`, `form_error`, `phone_click`, `email_click`, `calculator_complete`, `faq_open`.
*Acceptance:* events visible in real time; a baseline week recorded before redesigning anything else.

**5. The "know what improved" section reports zero.**
All three metric counters render `0`, `0`, `0%` after 2.6 seconds in view, on live and in the export. The section is meant to prove outcomes.

*Fix:* set real targets (likely `1` bottleneck, `3` steps, `100%` documented) or replace the counters with static numbers. Provide a server-rendered fallback so crawlers and reduced-motion users see the value, not zero.
*Acceptance:* the correct values are visible on first paint and after animation.

### P1 — trust and friction

**6. No proof layer.**
No testimonial, case study, named client, review, rating or photo exists anywhere. The founder block uses "DS" initials. For an owner-led local service, this is the largest remaining persuasion gap.

*Fix:* one real portrait of Donovin; two or three named quotes with town and business type; one mini case with before/after numbers (leads recovered, hours saved, response time); a Google Business Profile link and review count. If there are no clients yet, label pilot results honestly — never invent proof.
*Placement:* second screen, pricing section and beside the contact form — at the point of doubt, not buried in an FAQ.
*Acceptance:* proof visible without scrolling past the pricing section; every claim traceable to a real person.

**7. The contact form is long and friction-heavy.**
Seven required fields, no `autocomplete`, a duplicated team-size option, and two responsive copies of the same form.

*Fix:* require only first name, email and "what keeps slipping"; make business, team size and topic optional. Add `given-name`, `family-name`, `email`, `organization` autocomplete tokens. Remove the duplicate option. Add inline validation and a success state.
*Acceptance:* three required fields; autocomplete present; one test submission from a phone.

**8. Mobile horizontal overflow.**
Live 320px overflows 13px (wordmark marquee not clipped); the export overflows 44px at 320 (footer "START HERE" column) and 10px on contact at 390. Sideways scroll on a phone reads as broken.

*Fix:* clip the wordmark track with `overflow: hidden`; stack the footer columns below 480px and again below 360px; test every route at 320 and 390. Keep every fix in the `.tsl-*` layer so a re-export cannot silently drop it.
*Acceptance:* `scrollWidth === innerWidth` on every page at 320 and 390, with CTA labels intact.

**9. Privacy is missing from the working copy.**
Production has `/privacy` (200); the export does not. The form collects names, email, business and free text, and the consent line has no privacy link.

*Fix:* keep `/privacy` in the repo, link it from the consent line and footer, and add terms if the engagement model needs them.
*Acceptance:* privacy reachable from every form and footer; consent line links to it.

**10. Price and timeline are unanswered.**
The FAQ handles commitment, AI knowledge, fit and dependency, but not "what does it cost?" or "how long?" The pricing cards say "flat price agreed upfront" without a range.

*Fix:* add both FAQs with honest ranges or a "what changes the price" explanation. Add a starting price only if the business is comfortable publishing one.
*Acceptance:* a high-intent visitor can estimate cost and duration before contacting.

### P2 — conversion and craft upgrades

**11. "Run your own numbers" is not runnable.**
The math section promises the visitor can run their own numbers, but it is three static cards. Turn it into a three-input calculator: missed jobs per week × average job value × 4 weeks, with a live monthly figure and a CTA that carries the result into the contact form. This is the strongest missing conversion asset on the page.
*Acceptance:* works on mobile, keyboard accessible, no new dependency, result formatted in USD, CTA after the result.

**12. Performance hygiene.**
114 stylesheet links for 2 unique files; 831 `@font-face` rules; 6 font files (~563KB) with no preload; 685KB HTML. On a phone this is avoidable parse, RTT and font cost.
*Fix:* dedupe the stylesheet links at export time (one link), subset the three families to the glyphs used, preload the hero serif, and drop unused weights/styles. Keep the visual result identical.
*Acceptance:* one CSS link per page; fonts under ~250KB; mobile Lighthouse performance measured on production before/after.

**13. Structured data and local entity.**
Zero JSON-LD. Add `ProfessionalService`/`LocalBusiness` (name, url, telephone, areaServed towns, founder), `Person` for Donovin, `FAQPage` on the FAQ, `BlogPosting` on articles, and `sameAs` for Threads and the Google Business Profile.
*Acceptance:* Rich Results test passes; NAP matches the footer and GBP.

**14. Target size and landmark labels.**
Footer links are 20px tall and the menu button is 38×38; five `<nav>` landmarks exist but only one is labelled. WCAG 2.2 target minimum is 24×24 (44×44 recommended).
*Fix:* give footer links 24px minimum hit areas (padding, not font size), make the menu button 44×44, and label each nav (`Primary`, `Footer — services`, etc.) or remove the duplicate landmark wrappers.
*Acceptance:* axe reports no target-size or landmark-name issues; thumb test on a phone.

**15. Repo blog headings only exist after JavaScript.**
Live blog HTML has `h1`/`h2`; this export has none. Google can render, but AI crawlers and social scrapers often will not.
*Fix:* re-export from Framer so headings are in the served HTML; verify with `curl | grep '<h1'`, not the browser DOM.
*Acceptance:* every article has one raw-HTML `h1` and its section `h2`s.

### P3 — polish, only after the above

- ~~"See the process" points to `/services` in some places and `/how-it-works` in others. Pick one label/destination.~~ **Done 2026-11-24** — all 30 links across the built pages go to `/how-it-works` (`36063a4`); the label is unchanged.
- The newsletter is dead and its value ("Send me the notes") is vague. Wire it or remove it; a dead form is worse than no form.
- At 1280 the hero's right half holds only a faint dashed diamond. A portrait or a compact proof card would earn that space; do not add decoration for its own sake.
- On a 320×700 phone the hero CTA sits below the fold (nav CTA remains visible). Tighten the mobile hero after the proof layer lands.

---

## The plan

### Phase 0 — stop the bleeding (today, ~half a day)

1. Fix the canonical at the Framer source; republish; verify all 25 routes.
2. Restore the form destination; add success/error states; send one real test lead; confirm receipt.
3. Set the three metric counters to real values (or static text).
4. Fix the 320/390 overflow (marquee + footer).
5. Add analytics and the six conversion events; record a baseline.

**Gate:** a real lead arrives by email, the confirmation renders, the canonical is `clockout.us`, and mobile has no sideways scroll.

### Phase 1 — trust (1–2 days)

6. Founder portrait on home and about.
7. Two or three named testimonials + one before/after mini case; place at second screen, pricing and contact.
8. Privacy link in the form consent and footer.
9. Add cost and timeline FAQs.
10. Add Google Business Profile/review link and consistent NAP.

**Gate:** a stranger can answer "who is this, is he real, what did he do for someone like me, what does it cost?" without leaving the page.

### Phase 2 — conversion UX (2–4 days)

11. Cut the form to three required fields; autocomplete; inline errors; success state; remove the duplicate option.
12. Make the hero CTA concrete; test "Book the free look" against "Find my bottleneck" (one primary action, not two).
13. Add click-to-call on mobile (header or sticky bar).
14. Build the leak calculator; carry its result into the form.
15. ~~Unify "See the process" label and destination.~~ **Done 2026-11-24** — every instance goes to `/how-it-works` (`36063a4`).

**Gate:** form completion and CTA click-through measurable for one full week; calculator used on mobile.

### Phase 3 — technical (2–3 days)

16. Dedupe stylesheet links; subset fonts; preload the hero face.
17. JSON-LD for LocalBusiness/Person/FAQ/BlogPosting; `sameAs`.
18. Reconcile the repo with production (privacy + 21 posts + robots/sitemap/404) and add a deploy route-diff gate.
19. Re-export so blog headings are in raw HTML; add per-article OG images.
20. Target-size and nav-landmark fixes.

**Gate:** production Lighthouse mobile ≥90 performance/accessibility; Rich Results pass; route count never decreases on deploy.

### Phase 4 — ongoing optimization

21. One bold A/B test per month, not button colours: hero offer, proof placement, form length, calculator CTA. Decide sample size and duration before starting; report the pre-set result.
22. Ask every free-look participant for a Google review; add new proof monthly.
23. Two posts a month aimed at local intent ("missed calls Rockford", "AI automation for HVAC Rockford"), each linking to a service and a proof asset.
24. Quarterly accessibility and Core Web Vitals audit.

---

## Two-week sequence

| Day | Work | Gate |
| --- | --- | --- |
| 1 | Canonical, forms, counters, overflow, analytics | Real lead received; no staging canonical |
| 2 | Portrait, two testimonials, mini case, privacy link | Proof visible above pricing |
| 3–4 | Form reduction, autocomplete, success state, CTA test setup | 3 required fields; test lead from phone |
| 5–6 | Calculator, mobile call CTA, FAQ cost/timeline | Calculator live; CTA tracked |
| 7 | Baseline report | Conversion rate and CTA CTR known |
| 8–10 | Stylesheet dedupe, font subsetting, JSON-LD | Lighthouse + Rich Results pass |
| 11–12 | Repo reconciliation + deploy gate | Route count matches production |
| 13–14 | Content/SEO pass, one A/B test live | Test has hypothesis, sample size, end date |

---

## Measurement plan

**Primary metric:** qualified free-look requests per week (form success + phone calls).

**Secondary:** CTA click-through by location, form start → success rate, calculator completion, mobile vs desktop, contact page conversion, cost/timeline FAQ opens.

**Guardrails:** page performance, bounce on mobile, no increase in spam submissions.

**Baseline before changes.** A conversion "improvement" without a baseline is a story, not a result.

---

## Definition of done

- [ ] A real lead submitted from a phone arrives by email and shows a confirmation.
- [ ] Every canonical and `og:url` is `https://clockout.us/...`; no `tender-let` string anywhere.
- [ ] `robots.txt`, `sitemap.xml`, `/privacy` and a 404 exist in the repo and in production.
- [ ] Repo route set matches production; deploy is blocked if a route disappears.
- [ ] The three metric counters show real numbers, not zero.
- [ ] A founder portrait and at least two named testimonials are live.
- [ ] The contact form has three required fields, autocomplete and a success state.
- [ ] No horizontal scroll at 320 or 390 on any page.
- [ ] Analytics records CTA clicks, form success and phone clicks.
- [ ] JSON-LD validates for LocalBusiness, Person, FAQPage and BlogPosting.
- [ ] Mobile Lighthouse performance and accessibility are both ≥90, measured on production.

---

## Guardrails

- **Do not deploy this export over production until it is reconciled.** It would remove `/privacy`, 18 blog posts and the SEO files.
- **Framer is the source of truth.** Make content and design changes there and re-export; mirror durable CSS in the `.tsl-*` layer. Never edit `.framer-*` rules in place.
- **No new framework, bundler or dependency** without an explicit decision. The calculator and form endpoint can be plain JS/serverless.
- **Do not add more sections.** The page is already ~12,500px tall. Fix proof and conversion before adding length.
- **Do not add popups, chat widgets or fake urgency.** The bottleneck is trust, not attention.
- **Every proof claim must be real and verifiable.** No invented reviews, client names or numbers.

---

## Verification notes

Verified against the served local export and live production on 2026-11-20. Contrast, reflow, forms, canonical, metadata, link integrity, network weight, route counts and rendered semantics were checked as described above. Not verified: a real live form submission, keyboard traversal in the preview surface, mobile visual rendering at 320/390, and field Core Web Vitals. Those are the first things to check after Phase 0.
