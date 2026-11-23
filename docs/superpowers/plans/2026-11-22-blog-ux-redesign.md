# Blog UX redesign — audit and outcome

Branch `blog-ui`, cut from `5544030`. Two parallel agents (`blog-index` @ `2d41a3f`, `blog-article` @ `fe65603`) in separate worktrees, merged here, corrected by hand, then closed out at `e0c7df4`.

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
- Share sits below the article, after the author strip, at every width.
- Contents is the desktop sidebar only, 18rem at ≥1100px. The collapsible bar under the deck was removed: below 1100px there is **no on-page contents at all**, and nothing — TOC, Share, glyph, metadata — sits between the deck and the first sentence. The alternative was inventing a new home for a control the approved plan did not place.
- Related: three text rows inside the article measure instead of three cards at the full 82rem wrap, with the "All notes →" return link restored.
- Author bio cut to two lines with "About Donovin →" (was a 293-character paragraph repeated on all 18 articles).

## Defects found in the first full-page render pass, and fixed

The first true full-page captures (not viewport shots) exposed five things measurements had missed. All five are fixed in `f29e8a5` and `e0c7df4`:

1. **Featured card lost its category on a phone.** A ≤600px rule hid `.cat` and every dot, leaving `12 MIN READ · LATEST`. Now the dot and the word "Latest" carry a `.latest` class and only that pair is hidden, so the card reads `PRACTICAL AI · 12 MIN READ`.
2. **"All notes" sat flush against the featured card.** `.notes_title` now carries `1.5rem` above and `0.75rem` below, and the first month label's top margin is zeroed.
3. **The 1440 list was 320px narrower than the card above it** (`.notes{max-width:62rem}` against a 1,312px featured card). The cap is gone; both columns and the month dividers now run flush with the card.
4. **Article meta wrapped with a dangling separator on mobile.** The mono `·` spans carry a `.dot` class and are hidden at ≤600px.
5. **Lazy images captured as grey discs.** The capture script now flips every image to `loading="eager"`, awaits `decode()`, and polls until `complete && naturalWidth > 0` (8s ceiling) before `Page.captureScreenshot`, and prints each image's natural width. The founder photo reports `nat 1254, complete true` at both widths.

Spacing-only tightening closed the rest of the height gap: masthead top padding 3.5→2rem, hero stack gap 2→1rem, featured margin 2.5→1.5rem with 1.25rem padding and a 7rem art band on mobile, month labels 2→0.75rem, row padding 1.25→0.75rem at ≤600px, newsletter 4→2rem padding on mobile with 2/3rem section margins. No required content was removed: the featured deck, both deck lines per card and the newsletter band all remain.

## Measured (served build on :4400, final tree `e0c7df4`)

> **2026-11-23 — the heights moved after this capture.** The 44px tap-target pass (`c6e8507`) took every footer link from 29px to 44px and the footer wordmark from 22px to 44px, so `/blog` now measures **5,915px at 390** and **3,513px at 1440**. The tables below are the `e0c7df4` record and stay as measured. Only `<footer>` changed: hero, featured, notes and newsletter keep the same tops and heights, the footer's own top stays at 4,303 / 2,988, and the whole +208 / +41 is footer height. The article route moved above the footer as well — 15,469 → 15,762 at 390 and 10,217 → 10,338 at 1440 — because the 44px breadcrumb and "All notes" link make the header and related rows taller; prose height is unchanged. Both routes are now gated: `--expect blog-390=5915,blog-1440=3513,article-390=15762,article-1440=10338`.

| Measure | Before | Shipped |
| --- | --- | --- |
| `/blog` at 390 | 8,940px | **5,707px** (−36%) |
| `/blog` at 1440 | 4,259px | **3,472px** (−18%) |
| `/blog` list block at 390 / 1440 | — | 2,723px / 1,801px, 2 × 632px columns flush with the featured card |
| Article at 390 | 16,778px | 15,469px |
| Chrome above the first paragraph, 390 | ~720px | **452px** |
| H1 vs body left edge, 1440 | 101px / 381px | **453px / 453px** |
| Article H1 at 1440 | 72px, ~230px tall | **48px**, 161px tall |
| Related block width, 1440 | 1,312px | **704px** |
| Horizontal overflow, either route | — | 0px at 390 and 1440 (`sw == cw`) |

### `/blog` at 390 — 5,707px

| Block | Height | Gap before |
| --- | --- | --- |
| masthead (nav → hero) | 65 | — |
| hero | 428 | — |
| featured story | 522 | 24 |
| notes list (17 rows, 2 dividers) | 2,723 | 60 |
| newsletter | 401 | 32 |
| footer | 1,404 | 48 |

### `/blog` at 1440 — 3,472px

| Block | Height | Gap before |
| --- | --- | --- |
| masthead (nav → hero) | 65 | — |
| hero | 418 | — |
| featured story | 258 | 24 |
| notes list (17 rows, 2 dividers) | 1,801 | 66 |
| newsletter | 276 | 32 |
| footer | 485 | 48 |

### Article `ai-automation-roi-small-business`

| Block | 390 | 1440 |
| --- | --- | --- |
| header (breadcrumb → deck) | 337, starts at 97 | 329, starts at 121 |
| prose (first sentence at 452 / 468) | 12,732 | 8,496 |
| related | 333 | 268 |
| footer | 1,508 | 588 |
| total | 15,469 | 10,217 |

## Targets missed

- **`/blog` under ~5,500px at 390: not met, and not reachable without cutting content.** Shipped height is 5,707px — 207px over. The footer (1,404) and newsletter (401) alone are 1,805px and are not this brief's to trim; the list (2,723) is 17 rows at two deck lines each with two month dividers. The only air left is 164px of inter-section gaps plus 65px of masthead. Reaching 5,500 would mean deleting the decks or shrinking the footer, both of which the brief forbade.
- 17 rows still average ~160px on a phone.

## Verification

- **Reproduce the evidence**: `node scripts/capture-blog.mjs --expect blog-390=5915,blog-1440=3513,article-390=15762,article-1440=10338` (the 2026-11-23 values; the older numbers in the tables above belong to `e0c7df4`) drives headless Chrome over the DevTools protocol, walks the page, waits for every image to decode, writes the four full-page PNGs and their geometry JSON into `review-blog-ui/full/`, and exits 1 if any of the four heights drifts. Requires the site on :4400.
- **Full-page renders, not viewport shots**: `review-blog-ui/full/` holds 390 and 1440 full-page PNGs plus slices for `/blog` and for `ai-automation-roi-small-business`, captured with `--captureBeyondViewport` at `clip.height = scrollHeight`, every image awaited, and read image by image.
  - 390 list: all 17 rows render, none clipped, overlapped, or under the wrong divider (`NOVEMBER 2026` holds 16, `OCTOBER 2026` holds 1).
  - 1440 list: two columns, both edges flush with the featured card; month dividers span the full width.
  - 390 featured card keeps `PRACTICAL AI`; mobile article opens breadcrumb → meta → h1 → deck → first sentence with no TOC and no Share.
  - No page-level horizontal overflow at either width (`sw == cw`); the wide ROI table scrolls inside its own 358px box.
  - Hover/focus proven with forced pseudo-states, not inspection: `:hover` paints the card title `rgb(33,55,255)`; `:focus-visible` gives a 2px solid blue outline at 3px offset.
- **Heading outline, from served HTML**: `/blog` is 1 `h1`, 3 `h2` ("AI agents…", "All notes", newsletter) and 18 `h3`, 17 of them the note cards under "All notes" (the 18th is in the footer). The long article is 1 `h1`, 11 section `h2`, 10 `h3` — all FAQ questions parented by the "Frequently Asked Questions" `h2`, zero orphaned. The article's headings were deliberately not restructured to force a 3-`h2` count; the brief's "one h1 / three h2" describes `/blog`.
- `npm run build` — 26 pages.
- `bash .ai/cezar/verify-site.sh` — PASSED, 11/11.
- `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro` — `astro`.

**Not verified:** no real pointer or keyboard pass over the rows (hover/focus came from forced pseudo-states), no screen reader, Safari or Firefox check, no real newsletter submission. The 1440 capture of the author strip is the proof the founder photo loads; it is the only image on either route.

## Left for the owner

- Publish dates are the editorial order now: 18 unique days from October 26 to November 19, 2026, one per note, grouped into November (13 rows) and October (5), with `ai-agents-for-small-business` newest so the featured card stays put. Filename order survives only as the tiebreak guard for a future same-day pair. Both `/blog` heights are unchanged by the reordering.
- Titles are normalized to Title Case. The 12 that already used it are byte-identical; the 6 sentence-case ones (`ai-agents-for-small-business`, `ai-automation-for-small-business`, `lead-follow-up-automation-service-business`, `the-free-look`, `missed-calls-are-a-process-problem`, `ai-with-a-person-in-charge`) were recased. Five keep every word; `ai-automation-for-small-business` also drops a repeated "what to" ("Decide What to Automate and Keep Manual") because the full phrase tipped its 390 card from two lines to three. Slugs, dates and both `/blog` heights are unchanged.
