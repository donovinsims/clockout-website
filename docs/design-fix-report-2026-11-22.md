# Design fix pass — final report

> **Historical branch review, November 22, 2026.** The observations below refer to the branch at the time of the audit. Later design work merged in [PR #12](https://github.com/donovinsims/clockout-website/pull/12). Use [current state](current-state.md) for today’s source, production and open items.

Branch `design-fix-pass-2026-11-22`, cut from `origin/main` @ `186dac0`.
Scope: `design-audit-v2/TASKS.json` under `design-audit-v2/OVERRIDES.md`.
Nothing pushed, merged, or deployed.

This file was rewritten after a line-by-line re-audit of the branch. Every row below
was checked against the built site (`npm run build` → `dist/` → `127.0.0.1:4400`)
in headless Chrome over CDP at 1440, 1280, 1024, 768, 390 and 320px. Measurements
quoted here are the values the render returns, not intentions.

The preview tab in the editor is occluded, so it never produces frames and
`IntersectionObserver`/CSS transitions do not advance there. All scroll, hover,
reduced-motion and canvas checks below were run in a visible headless Chrome
instance instead.

## Gates

| Check | Result |
| --- | --- |
| `npm run build` | 26 pages built |
| `bash .ai/cezar/verify-site.sh` | PASSED, all 11 checks |
| `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro` | `astro` |
| Horizontal overflow, 1440 / 1280 / 1024 / 768 / 390 / 320 | 0px on every page tested |
| Heading left edge, per template | 101px at 1440, 16px at 390 (all `.sec h2`; the closing CTA panel is centred by design) |
| Trackers in build | none: no `gtag`/`googletagmanager` in `dist/` |

## What changed in this pass

The earlier workstream commits stood. This pass closed the gaps the audit found in
that work, plus one real defect the rendered check exposed:

- **Mobile menu never opened.** `.tsl-nav_panel > div{overflow:hidden}` inside a
  `grid-template-rows: 0fr → 1fr` track collapsed the track to `0px` in Chrome, so
  the panel measured 0px tall while `aria-expanded` said open. Replaced with an
  explicit `max-height` transition. Panel now measures 295px open, 0 closed.
- **The stack's tray highlight was not driven.** The layout and tray fills were
  already in `system.css`, but the markup had no tray hooks and the script only
  marked copy rows, so the blue tray never moved. Wired `data-stack-tray` to the
  active index and added the reduced-motion static fallback with its halved step
  track. Verified: sticky holds at 96px, trays go 1→2→3→4 as each step crosses the
  viewport middle; reduced motion leaves no tray lit, all four steps active, 25vh
  apart. (This pass first duplicated the stack CSS; that duplicate was removed in
  the simplification review below, and the earlier claim that the component had no
  styling was wrong.)
- **Services blueprint grid overlapped the stat strip by 198px.** Capped the desktop
  art height; overlap is now −7/−21/−34px at 1024/1280/1440.
- **How It Works staircase** redrawn as one shared-floor staircase; art top now 225px
  against an H1 top of 226px.
- **Comparison table** rebuilt for mobile as three stacked cards; desktop label column
  pinned to 300px with a fixed layout, FREE LOOK header blue with a tinted column,
  all-✓ rows moved into a strip line, and the CTA folded into the table footer.
- **Contact** swapped to `form info` (form at the H2 axis, 101px), added the hero steps
  rail, moved the email under the form, dropped the duplicate promise, moved the
  first FAQ answer under the form and removed it from the accordion.
- **About** photo now fills the tile column (both columns 467px), tiles reduced to the
  five personal ones with a blue extruded edge on the first, `815` set blue, résumé
  line moved to the photo caption, mobile heading break added.
- **Blog index** gained the hero art, the 18th CTA tile, per-card cube glyphs,
  bottom-pinned dates, the "New here?" link, and a scoped filter count.
- **Articles** got the missing artifacts (estimate field table, property decision
  matrix, website fix/rebuild table, maintenance stage map, CRM permission-boundary
  table, SOP copy block with a working copy button), a per-category header diagram,
  and a 44px TOC bar at ≤768px.
- Footer link rows raised to 28px, services FAQ glyph set to 20px in ink, night-band
  padding trimmed on Services and About, blog newsletter fine print at 12px.
- **Article tables scroll on phones.** A four-column matrix at 390px was shrinking
  columns until words broke every two letters. Tables now keep a 9rem cell minimum
  and scroll inside their own block: the ROI matrix measures 358px visible over
  576px of content with the page still at 0px overflow.

### Fresh-eyes simplification

Re-reading the diff found that the Home stack was already fully styled in
`system.css`; this pass had duplicated it in `site.css` with conflicting values
(a fixed 26rem visual instead of the responsive `min(100vh − 8rem, 46rem)`, an
Inter heading that overrode the intended Fraunces 24px, an opacity rule not in the
original). The duplicate is deleted and the original layer restored; the only
addition kept is the reduced-motion fallback that halves the 50vh step track to
25vh. Also removed: the superseded mobile comparison-table CSS (60 lines, dead once
the table is hidden in favour of the cards), a duplicate `.post` rule block, and
redundant borders on the blog CTA tile.

Measured after the cleanup: sticky holds at 96px, heading Fraunces 24px, step track
450px desktop / auto mobile, trays light 1→4, reduced motion 25vh with no tray lit.

## WS-0 — shared layer

| ID | Status | Evidence |
| --- | --- | --- |
| 0.1 | Done | Closing CTA computes `rgb(33,55,255)` fill and `rgb(255,255,255)` text with the pseudo-element extrusion; secondary is white/black; blue is first in every hero pair (Services hero: blue "Find my bottleneck", white "See the services"). |
| 0.2 | Done | `--d` 6px → 8px on hover, `translate(-2px,-2px)`, press `scale(.96)` with `--d:0`; 150ms transform transition; linked cards translate on hover. |
| 0.3 | Done | `.tsl-dd_skin` computes `rgb(255,255,255)` and is the painting element; the `[data-dd-drop]` wrapper is the transparent positioning box. `.tsl-nav` z-index 100. Panel measures 280×459 open. |
| 0.4 | Done | No `C1–F1` codes in footer text; `© 2026 CLOCKOUT · ROSCOE, IL`; 17 footer links, shortest row 29px (was 24px). |
| 0.5 | Done | Stamps and footer/art labels at `--text-xs` (12px): `.tsl-flinks`, wordmark labels, comparison cells, plan badges. |
| 0.6 | Done | Dropdown item 44px; mobile toggle 44×44; menu rows 60px, menu links 48px, menu CTA 44px; blog filter chips 44px at 390 and 768. Header CTA computes `display:none` while the menu is open. |
| 0.7 | Done | `.night` body/mono at `#B9B9C0`, headings at `#F3F3F1`; white-background greys untouched. |
| 0.8 | Done | One left axis per template: 101px at 1440 and 16px at 390 on Home, Services, How It Works, About, Contact, Blog, articles. Closing CTA panels stay centred as a deliberate component. |
| calc | Done | One module `src/scripts/calc.ts`, mounted once from `ui.ts`; Home `[data-calc]` and the ROI article use the same contract. |

## WS-A — Home

| ID | Status | Evidence |
| --- | --- | --- |
| A.1 | Done | Quote strip reads Builder / Local / Process; values unchanged. |
| A.2 | Done | No `∞` glyph, no `ILLUSTRATION:` caption; cube SVG marks the stat; numeral→caption gap measures 12px. |
| A.3 | Done | Sticky visual at `top:96px`, 736px tall at 1440; trays highlight 1→2→3→4 with scroll; step track 450px (50vh) desktop, auto on mobile where the visual is hidden; reduced motion leaves 0 trays on, 4 steps active, and halves the track to 25vh. |
| A.4 | Done | Cards 434px each; every CTA bottom sits 396px from its card top; prices all 34px. No button added to the Free Look card. |
| A.5 | Done | Mobile hero CTAs 352×52 (full copy column); static cube composition ships as `.hero_static` under the canvas; canvas paints 77,708 pixels at 1440; marquee towns all Martian Mono caps. |
| A.6 | Done | Comma kickers, `0N · meta` label grammar, mono link "Two or more sound familiar? → Find my bottleneck" under the grid. |
| A.7 | Done | 2 jobs × $750 renders `$6,000`. |
| A.8 | Didn't reproduce | The old statement band no longer exists after the section restructure, so there is no stray hairline or unlabelled band to fix. |
| A.9 | Done | Blueprint cards are links with `↗` at the stamp row, blue on hover. |
| A.10 | Done | Third fit card carries "Get the free look →"; stamps standardised. |
| A.11 | Done | First FAQ open and it is "Am I committing to a paid project?"; icon 24px with a 12px cross, blue on hover; "Prefer to talk first?" phone line in the left column. |
| A.12 | Done | Footer link reads `clockout.us`. |

## WS-B — Services

| ID | Status | Evidence |
| --- | --- | --- |
| B.1 | Done | Blue primary first with arrow; blueprint grid clipped above the strip (−34px at 1440, −7px at 1024); mobile art 251px wide (70%) and 192px tall in a 390px viewport. |
| B.2 | Done | Five steps; one 1px hairline on the container, 0 on each step; `text-wrap: pretty` on step copy. |
| B.3 | Done | Cube glyph in a fixed right column, small glyph kept on mobile (24px); right-aligned mono-blue "Start with this →" per row. Deep link goes to `/contact#form`; the Tally embed takes no preselected bottleneck, so no parameter is invented (best-effort per plan). |
| B.4 | Done | No outline chips remain; headline and deck column uses `align-content:center` against the grid. |
| B.5 | Done | Bar labels share `#F3F3F1`; axis reads IN / WORKING / DONE; panel shows each step's "what" line (`data-trace-what` updates); last tag is `Done`; footer total "Total · 6 min · inquiry to booked"; `›` cue on rows 2–7. |
| B.6 | Done | Black band trimmed: card bottom padding 1.25rem, section bottom 1.9rem. |
| B.7 | Done | FAQ glyph 20×20 with `rgb(12,12,14)` border and 8px cross; closing line "Something else? Ask it on the free look →" links to Contact. |
| B.8 | Done | Newsletter button `calc(100% - 14px)` inside the field; `Home` removed from the SERVICES column. |

## WS-C — How It Works

| ID | Status | Evidence |
| --- | --- | --- |
| C.1 | Done | One shared-floor staircase; numerals 01/02 `#2337FF`, 03 white on blue; art top 225 vs H1 top 226; trust strip 412/412/412px; mobile band 220px. |
| C.2 | Done | Sub-labels removed from the step cards; prices remain `$0` / `Flat` / `Scoped`, all 34px. |
| C.3 | Done, one owner item | Label column 300px; FREE LOOK header `rgb(33,55,255)` with an 8% blue column tint; checks 18px blue, dashes as middots; all-✓ rows moved into "Every step: built in your accounts · access you can revoke · same person throughout"; group bands `#F5F5F3`; footer row carries the blue primary CTA. The optional COST row was **not** added: it duplicates pricing copy, which the overrides reserve to the owner. |
| C.4 | Done | Under 768px the table is hidden and three stacked cards render with 3 / 8 / 14 rows — only what each step adds. |
| C.5 | Done | Card padding 28/32px; key phrases in ink (`.body strong`); eyebrows `#2337FF`; the tint now appears only on the two sections that already had it, so §03 no longer differs. |
| C.6 | Done | Deck line plus "Start with the free look →" in the left column; accordion top-aligned; 24px square glyph, blue when open. |
| C.7 | Done | Closing top padding 2.5rem; deck capped at 36rem (two lines). |

## WS-D — About

| ID | Status | Evidence |
| --- | --- | --- |
| D.1 | Done | Hero art bottom 769 vs facts top 771 (−2px overlap); strip reads Based → Roscoe, IL / People → 1 person · Your builder / Background → Uber + Walgreens; 56px square founder photo under the deck. |
| D.2 | Done | Statement padding 3.6rem. |
| D.3 | Done | No `.row_glyph` in the deal rows (0 found); row gap 32px; headings on the 101px axis. |
| D.4 | Done | Night band padding 48px (2.1rem); `815` in `#2337FF`; "Steps in every job" stays on one line with "Audit · Optimize · Automate" as a sub-line. |
| D.5 | Done | The Hononegah/NIU/highway sentence is the photo caption; the founder card no longer carries it; mobile break after "experience." |
| D.6 | Done | Photo column and tile column both 467px tall; five personal tiles at one treatment, blue extruded edge on the first; CTA under the grid; mobile tiles 2-column (177.5px each). |
| D.7 | Done | No "How the work gets done" 4-cell strip; the right local card's mono line is now a serif quote. |
| D.8 | Done | Closing padding 4.55rem top / 5rem bottom (−30%). |
| D.9 | Done | Portrait ships 560×560 with `object-fit: cover`, so the reserved box is square and matches the loaded box. |

## WS-E — Contact

| ID | Status | Evidence |
| --- | --- | --- |
| E.1 | Done | H1 breaks after "gaps." at all widths; hero right column carries a three-step rail on desktop; secondary button reads "Call or text (608) 713-1651". |
| E.2 | Done | 390px order: H2 1087 → form 1276 → rail 2849. |
| E.3 | Done | Grid areas `"form info"`; form left edge 101px equals the H2 edge; rail begins at 1019px. |
| E.4 | Done | Duplicate "reply personally" promise removed from the rail; client block moved to the footer; email moved under the form ("Or email donovin@clockout.us."). |
| E.5 | Done | Label above the embed reads exactly "Two minutes. One example is enough." |
| E.6 | Done | Four FAQ items; the first answer sits under the form; glyph is a bordered square in the tile language. |
| E.7 | Done | Contact footer renders the free-look CTA, not the newsletter. |
| E.8 | **Owner** | Tally dashboard: instruction placement, field copy and form length. Not code, untouched. |

## WS-F — Blog index

| ID | Status | Evidence |
| --- | --- | --- |
| F.1 | Done | Mono link "New here? Start with the free look →"; right column filled with the cube-steps art. |
| F.2 | Done | Hand-written featured excerpt, no ellipsis; SEE THE FIX is 16px with underline offset; count reads "18 NOTES"; mobile meta drops the category and dot. |
| F.3 | Done | 17 grid cards + 1 CTA tile; 0 ellipses on the page; 17 cube glyphs; dates bottom-pinned (29px from card bottom on all sampled cards); 2-minute pieces label "Short note"; final cell is the free-look CTA tile. |
| F.4 | Done | Newsletter columns start on the same line; fine print 12px. |
| F.5 | Done | Free-look band with the blue primary sits between the grid and the newsletter. |
| F.6 | Done | Blog footer suppresses the newsletter and carries the CTA. |
| F.7 | Done | "7 Operations notes · latest story stays above"; 7 cards shown; featured card stays visible. |

## WS-G — Articles

| ID | Status | Evidence |
| --- | --- | --- |
| G.1 | Done | 18 written standfirsts (one per article), none repeated as the first body paragraph. |
| G.2 | Done | ROI decision matrix + one calculator shared with Home (5 × $40 − $150 renders `$800` / `$650`); estimate field table (7 rows); property matrix (4 rows); website fix/rebuild table (6 rows); maintenance stage map (8 rows); SOP copy block with a copy button; CRM permission-boundary table (6 rows). |
| G.3 | Done | TOC hidden above 768, "On this page" bar 44px and closed at 768 and below. |
| G.4 | Done | Per-category cube header diagram on every article; full author bio (293 characters) and founder photo. |
| G.5 | Done | The CRM "looks like this:" sentence is now followed by the boundary table; the Workflow Audit Step-5 list is intact (First through Fifth) and skips nothing. |

## WS-V — Verification

| ID | Status | Evidence |
| --- | --- | --- |
| V.1 | Done | 165 screenshots in `design-audit-v2/evidence/after/` (indexed in its `INDEX.md`): 92 page-section captures at 1440 and 390 across Home, Services, How It Works, About, Contact, Blog and the ROI article, 57 article captures covering all 18 headers plus every new table, SOP block and calculator at both widths, and 16 state captures (dropdown open, mobile menu open, reduced-motion stack, hero pointer, static hero, Tally in view). |
| V.2 | Done | In a visible headless browser: Tally's `embed.js` and form document both return 200, the iframe is 356×1306 at 390 and paints its fields (name, email, business, team size) under the form label; the hero canvas paints and its pixel hash changes after pointer movement; under reduced motion the canvas is `display:none` and the static cube composition renders; the footer wordmark paints 29,550 pixels without interaction. The form was not submitted. |
| V.3 | Done | 0px overflow at 1440/1280/1024/768/390/320 across the changed pages after the cleanup; no pricing amount, tier, inclusion or button was added or changed; no proof, review or testimonial copy exists; build contains no analytics. |
| V.4 | Done | This file. |

## After the audit

Two owner-directed changes landed after this report's pass:

- The town marquee's Pause button is gone from the homepage, leaving the label and
  the moving row. The row still pauses on hover and does not animate at all under
  reduced motion. Trade-off to know: there is no longer a visible pause control.
- Article tables now say when they scroll. A script wraps each table in its own
  scroll box, adds `tabindex="0"` and a region label, and shows a small mono
  `Scroll →` line plus a fade on the right edge. Both cue and fade appear only when
  the table really is clipped and clear at the end; a two-column table that fits
  shows neither. Measured at 390: four-column matrix 358px visible over 576px,
  page overflow 0.

## Owner-reserved, deliberately untouched

- Tally form copy, field set and length (E.8) — dashboard work.
- The Free Look pricing card's button (A.4) — no button added.
- The COST row in the How It Works comparison (C.3) — would restate pricing copy.
- Pricing amounts, tier names, inclusions and buttons — unchanged; layout only.
- The standfirst read-through (G.1) — 18 written decks are in place and await the owner's read.
- Proof, testimonials, trackers — none added.

## Known limitations

- The editor's preview tab is occluded and never paints frames; scroll-driven and
  transition behaviour was verified in a separate visible headless Chrome instead.
- The Tally embed renders and was screenshotted in view, but the form was not
  submitted and no test entry reached the dashboard.
- Hover and pointer motion (button lift, canvas response to the pointer) was checked
  through computed styles and canvas pixel hashes, not recorded as video.
- Article tables scroll horizontally on phones; the cue appears with script on.
  Without JavaScript the table still scrolls, but without the fade and label.
