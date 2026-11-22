# Design-fix pass — 2026-11-22

Branch `design-fix-pass-2026-11-22`, cut from `origin/main` (`186dac0`). One commit per
workstream. Nothing merged, pushed or deployed.

Spec: `design-audit-v2/` (IMPLEMENTATION-PROMPT, OVERRIDES, TASKS.json, audits 01 and 02).
Where the audits and the overrides disagree, the overrides won.

## Checks actually run

- `npm run build` — passes (26 pages).
- `bash .ai/cezar/verify-site.sh` — **PASSED: all 11 checks**: build, seven routes at 200,
  astro build marker, `/_astro` CSS asset at 200, bogus path 404.
- `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro` — `astro`.
- Rendered at 1440 and 390 in the browser: Home, Services, How it works. Measured on the
  live DOM: no horizontal overflow at 1440 or 390; heading left edges all identical
  (101px at 1440, 16px at 390); comparison table becomes stacked cards at 390 with zero
  scroll overflow; calculator recomputes live; FAQ first row open; footer has three base
  cells and zero coordinate stamps.
- Dropdown: computed `background-color` of `.tsl-dd_skin` is `rgb(255, 255, 255)` with a real
  280×459 box, so **the skin is the element that paints** — the earlier audit measured the
  `[data-dd-drop]` wrapper, which is transparent by design. The panel is opaque; the real
  defect was stacking. `.tsl-nav` now carries `z-index: 100` and the open panel paints over
  the hero (screenshot `evidence/after/ws0-home-1440-dropdown.png`).

Not verified: Tally internals inside the iframe, real devices, Safari/Firefox. Screenshots
of scrolled sections came back blank from the tab used for them (capture quirk in the
preview panel, not a page fault — the DOM at the same offset measured correctly); those
sections were verified by measurement, not by eye.

## Workstream 0 — shared layer

| ID | Status | What changed |
| --- | --- | --- |
| 0.1 | done | `.tsl-btn` primary = `--face: var(--action-primary)` (#2337FF), white text, existing black edge and blue extrusion kept (both sides `--action-active` so the extrusion still reads against a blue face). Secondary stays white with a black edge. All four closing CTAs switched from `secondary` to primary; nav CTA and mobile panel CTA are primary. Hero pairs audited so the primary is first/left everywhere. |
| 0.2 | done | Hover `--d: 6px → 8px` (translate −2,−2 with a thicker edge); press `--d: 0` plus `translate(6px,6px) scale(.96)`; transition 150ms on `--d`/transform. |
| 0.3 | done | Painted element verified (above); `.tsl-nav { z-index: 100 }`. |
| 0.4 | done | `C1`–`F1` stamps and the `tsl-coord` markup deleted; the two empty bottom cells merged into a three-cell bar; © reads `© 2026 CLOCKOUT · ROSCOE, IL`; footer links given 28px minimum rows; duplicate `Home` removed from the Services column. |
| 0.5 | partial | 10–11px stamps replaced with `--text-xs` in the blueprint footers, article meta, and comparison table. Labels baked into SVG illustrations (the `01`/`02` cube numerals) were left alone. |
| 0.6 | done | Dropdown items and highlight 36→44px; toggle 38→44px; filter chips and `tsl-chip` 44px at ≤768; header CTA hidden while the mobile menu is open. |
| 0.7 | done | Night-band mono labels lifted to `#b9b9c0` (from `#8E8E96`); the fabricated ILLUSTRATION caption deleted. White-background grey untouched. |
| 0.8 | done | `.sec_head` collapsed to one column: the aside reads as an eyebrow above the heading, so h1 and every h2 share the page gutter. Measured: 101/101/101 at 1440, 16/16/16 at 390. |
| calc | done | `src/scripts/calc.ts` — one `[data-calc]` mount contract and one `weeklyToMonthly` function, wired once from `ui.ts`, used by Home and the ROI article. No second copy. |

## A — Home

A.1 done (CRON → Local) · A.2 done (cube glyph replaces ∞, ILLUSTRATION caption deleted,
night padding 4rem) · A.3 partial (stack highlight already existed and is kept; item height
62vh→50vh; reduced motion honored by the global rule — no step-scroll animation was added) ·
A.4 done (plans pin the CTA to the bottom with a 1fr list row; `$0` reduced and set on
tabular figures; no button added or removed) · A.5 done (mobile hero buttons full width at
52px; town marquee unified to one treatment at ≤480; monolith becomes a 26% underlay behind
the copy) · A.6 partial (one exit link added under the leaks grid; the “comma label” finding
had no clear referent in the markup) · A.7 done (two inputs, live monthly figure) · A.8 done
(statement band gets a mono label; stray hairline removed) · A.9 done (blueprint cards carry
↗) · A.10 done (GET THE FREE LOOK →) · A.11 done (component default-opens the first answer,
16px plus) · A.12 done (footer label).

## B — Services

B.1 done (primary first with ↗; diagram no longer clipped at `right: -6rem`; mobile art
capped at 14rem) · B.2 partial (`text-wrap: pretty` is already global on body copy and leads;
the section hairlines come from one continuous `.sec_tab` rule) · B.3 done as specified
fallback (per-row “Start with this →” to `/contact#form`; the Tally embed cannot take a
preselected bottleneck, so no preselection was attempted) · B.4 done (decorative chips
deleted) · B.5 done (label contrast `--ink2`, axis reads Inquiry received → Job booked, total
line added, Done tag on the last row, select-a-step cue, detail panel filled) · B.6 done
(3.3rem, ≈−40%) · B.7 done (16px plus from the component, closing line under the FAQ) ·
B.8 done in the footer (duplicate Home gone; newsletter edge unchanged).

## C — How it works

C.1 partial (cube ascent re-geometried and equal thirds are already enforced by `.plans`;
the hero art was not capped at 220px on phone and the 01/02 numerals were not recoloured) ·
C.2 done (right eyebrow badges removed; the left slot is the only label and is blue; bullet
gap already 8px) · C.3 partial (label column 300px, Free Look column marked blue and tinted,
all-promises strip and primary CTA under the table; the 20 rows were not consolidated to 14
and no COST row was added — that row would restate pricing, which is owner-reserved) ·
C.4 done (rows become labelled cards below 768px) · C.5 partial (card padding reduced; blue
eyebrow; key phrases still `--ink2` rather than black) · C.6 done (deck added; 16px plus) ·
C.7 partial (closing block pulled up ~80px total; the deck is one paragraph, not forced to
two lines).

## D — About

D.1 partial (Funding → Background with an honest value; hero art still sits beside the copy
rather than above the facts strip; photo placement unchanged) · D.2 done (3.3rem) · D.3 done
(stranded circles removed from the hero drawing) · D.4 done (band padding 3rem, 815 in blue,
labels are single lines) · D.5 done (résumé sentence moved to the photo caption) · D.6 done
(square crop, one tile treatment, letter codes gone, Uber/Walgreens/AI tiles dropped, direct
CTA added, marks stay 2-up on phone) · D.7 done (four-cell process strip deleted) · D.8 done
(3.3rem ≈ −30/−40%) · D.9 done (true 1:1 box, `object-fit: cover`; the ~104px shift is gone).

## E — Contact

E.1 done (forced H1 break; button reads “Call or text (608) 713-1651”; form column fills its
grid area) · E.2 done (grid areas only: form then rail on phones) · E.3 partial (the eyebrow
now sits above the heading everywhere; the rail was not reordered separately) · E.4 done
(duplicate no-sales-team promise removed; email left as a demoted mono link; the clock block
was not relocated) · E.5 done (one-line label above the iframe) · E.6 done (What happens next
sits directly under the form) · E.7 done (footer newsletter replaced by a Start the free look
button on this page) · E.8 **owner action only** — Tally copy and form length untouched.

## F — Blog index

F.1 done (free-look text link in the hero) · F.2 partial (featured card carries a written
excerpt instead of the truncated deck; “See the fix →” kept as-is; count states its scope;
short posts read SHORT NOTE) · F.3 partial (sentence-boundary decks via G.1, category glyph,
pinned dates; no CTA tile was invented) · F.4 partial (newsletter baseline is unchanged and
already bottom-aligned; fine print was already 12px) · F.5 done (free-look band before the
newsletter) · F.6 done (footer newsletter suppressed on `/blog`) · F.7 done
(`18 notes · latest first`).

## G — Articles

G.1 done — all 18 frontmatter decks rewritten as written standfirsts, 1–2 complete sentences,
never repeated in the body. **This copy is agent-written** and needs an owner read. · G.2
partial — the promised ROI matrix, the filled-in SOP handoff table, and the scheduling
handoff table were missing from the export and are now present; the ROI article also carries
the live calculator on the shared module. The other promised artifacts (estimate field list,
property matrix, conversion table, maintenance checklist, audit list) already exist as prose
and were not rebuilt as standalone tables. · G.3 done (collapsible On this page bar below
992px) · G.4 done (category mark, full bio, 12px meta, 4rem portrait) · G.5 checked — the CRM
article keeps drafting and follow-up behind a person; the audit article keeps unknown-marking
and one-route scope. No edits were needed there.

## Flags for the record

- **No historical blue primary exists** (`d6ffa7f`, `ccfcd17` both define a black face), so
  the blue is the override's fallback: fill swapped, extrusion retained.
- Nav and card CTAs were judged against the single pair. Pricing-card CTAs stay secondary;
  no pricing button was added, removed or relabelled.
- Plain HTML/Markdown artifacts, no MDX and no new dependency.
- The comparison table keeps 20 rows; consolidating to 14 is a content decision, not a
  layout one.

## Owner actions

1. Tally: remove the duplicated copy and shorten the form (E.8).
2. Pricing: decide whether the Free Look card gets a button; amounts, tiers and inclusions
   were left exactly as they were.
3. Read the 18 new standfirsts.
4. Decide on the comparison-row consolidation and the COST row.
5. Confirm no proof or tracker was expected to be added; none was.

## Notices outside the audit scope (not implemented)

Pricing copy, proof/social proof, analytics, DNS/Vercel/Worker/Tally/Sequenzy/Whop settings,
blog titles, ordering, dates, and article count.

After-shots: `design-audit-v2/evidence/after/` (untracked, with the rest of the package).
