# Blog UX redesign — audit and outcome

Branch `blog-ui`, cut from `5544030`. Two parallel agents (`blog-index` @ `2d41a3f`, `blog-article` @ `fe65603`) in separate worktrees, merged here, then corrected by hand.

## Why

A reader's audit of `/blog` scored 4/10 on the Refactoring UI diagnostic. The index was 8,940px tall on a phone — 10.6 screens of 17 near-identical cards — with six competing asks around 17 links of content. Articles opened with ~720px of scaffolding and put a Share block before the first sentence, and the H1 sat on the page gutter while the body started after the sidebar.

## What changed

**Index (`src/pages/blog/index.astro`, `ui.ts`, `.notes*` in `site.css`)**

- Hero padding trimmed; the "Start with the free look" sales link replaced with `18 notes · Updated November 2026 · Roscoe, Illinois`.
- Featured story uses the post's own `description` (the hardcoded paragraph that would drift to the next post is gone); "See the fix" → "Read the note".
- 3-column card grid → grouped hairline list: month labels (`November 2026`, `October 2026`), no per-card glyph, no repeated dates, two columns from 900px.
- Visible `<h2 id="all-notes">All notes</h2>` so the 17 `<h3>` titles have a parent.
- Category filters, the in-grid CTA tile and the "Want this run on your business?" band removed. The newsletter band is the only in-page ask; the footer keeps the free-look CTA.
- One read-time label everywhere: `N min read`.

**Article (`src/pages/blog/[...slug].astro`, `.article*`/`.related*`/`.share_row` in `site.css`, `.tsl-toc*` in `system.css`)**

- Header moved inside the content column: headline, deck, meta and body share one left axis.
- Article headline `clamp(2rem, 3.4vw, 3rem)`; decorative glyph band deleted.
- One meta row with `<time datetime="…">`; "Donovin Sims, Founder" → "Donovin Sims".
- Share moved below the article, after the author strip, at every width.
- TOC renders at ≥3 sections, sidebar 18rem at ≥1100px; below that the collapsible bar under the deck is the only contents, so it can never print above the headline.
- Related: three text rows inside the article measure instead of three cards at the full 82rem wrap, with the "All notes →" return link restored.
- Author bio cut to two lines with "About Donovin →" (was a 293-character paragraph repeated on all 18 articles).

## Measured (served build on :4400)

| Measure | Before | After |
| --- | --- | --- |
| `/blog` at 390 | 8,940px | **6,215px** (−31%) |
| `/blog` at 1440 | 4,259px | **3,738px** (−12%) |
| `/blog` list block at 390 / 1440 | — | 3,304px / 1,935px, 2 × 472px columns |
| Article at 390 | 16,778px | 15,533px |
| Chrome above the first paragraph, 390 | ~720px | **440px** |
| H1 vs body left edge, 1440 | 101px / 381px | **453px / 453px** |
| Article H1 at 1440 | 72px, ~230px tall | **48px**, 161px tall |
| Related block width, 1440 | 1,312px | **704px** |
| Horizontal overflow, either route | — | 0px at 390 and 1440 |

Heading outline: one `h1`, three `h2` (featured title, All notes, newsletter), 18 `h3` — no orphaned card headings.

## Targets missed

- **`/blog` under ~5,500px at 390: not met (6,215px).** The estimate assumed a leaner footer than the site has. The list itself is 3,304px; the rest is hero (500), featured story (~540), newsletter and footer (~1,870), none of which this brief covered.
- 17 rows still average ~178px on a phone. Dropping the 2-line deck would reach the target, at the cost of the "what is this about" hook.

## Verification

- `npm run build` — 26 pages.
- `bash .ai/cezar/verify-site.sh` — PASSED, 11/11.
- `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro` — `astro`.
- Structure checked in the served HTML: no `data-post`/`filters`/`lookband`/`post_cta`/`article_art`, one `<time datetime>`, share after the author, related rows at the body measure.
- Rendered at 390 and 1440 in the preview browser: geometry and computed styles above, plus screenshots of both page tops.

**Not verified:** the list rows below the fold were never seen rendered — the preview panel does not repaint after scroll, and its screenshots come back blank. Layout was confirmed from computed geometry instead. No real screen reader, Safari or Firefox check. No real newsletter submission.

## Left for the owner

- Publish dates: 13 of 18 posts carry November 19, 2026, and the tiebreak is alphabetical by filename, so "latest" is not meaningful inside that group.
- Title case is inconsistent across the 18 titles.
- The `/blog` height target above.
