# Website audit implementation status — 2026-11-21

> **Historical snapshot.** This records the 2026-11-21 work, not current state. `UI ISSUES/` is tracked now, and later commits closed more items. Use [`current-state.md`](current-state.md) for what is live and what remains open.

Implementation is paused at the user's request. The [combined audit](../UI%20ISSUES/AUDIT%20%E2%80%94%20combined%20findings.md) is historical evidence; the [remaining-work plan](superpowers/plans/2026-11-21-remaining-ui-cro-work.md) is the handoff for future execution.

## Verified checkout facts

- Site of record is Astro in `src/`; the Framer export is reference only. Branch: `codex/clockout-astro-rebuild`; HEAD at inspection: `f038b5c`.
- Merge `2ee2259` includes `fix/a11y-high-blockers`: its commits address audit findings 1–4. Their current rendered behavior was not rechecked during this documentation pass.
- `f038b5c` adds spacing-token definitions, but the previous run expressly deferred mapping consumers. Finding 5 is partial, not complete. That commit also contains the older implementation plan and site-status script.
- The working tree has uncommitted edits to `src/styles/site.css` and `src/styles/system.css`, plus untracked `src/styles/tokens/colors.css`. These are interrupted color-token work, not a finished or verified implementation. In particular, `system.css` contains invalid `var(--action-primary)14` values on the dropdown highlight and active inspector row. Color ramp comments and contrast must be checked against actual computed values; the old accessible faint-color baseline must be preserved.
- Other pre-existing modifications are present in `.ai/cezar/skills/superpowers.md`, `.ai/cezar/verify-site.sh`, `AGENTS.md`, `astro.config.mjs`, `index.html`, and `serve.js`. Preserve them and establish ownership before any operation that would overwrite them. The `UI ISSUES/` directory is untracked. No stash was listed at inspection.
- The prior cezar attempts reported missing Claude Code credentials; no matching cezar-run process was found at inspection. This does not prove every external task state; check the task records before restarting anything.

## Remaining scope

Audit findings 5–15 remain open or partially implemented: spacing, color, typography, measurement, genuine proof, CTA hierarchy, FAQ accessibility, orphan labels, elevation, prose width and responsive behavior. The audit's proposed remedies are hypotheses to validate, not proof that every broad refactor improves the site. Customer research and actual results remain unavailable; do not invent them.

No build, browser rendering, accessibility-tree inspection, analytics validation, or end-to-end check was run in this documentation-only pass. Prior test claims are historical and do not validate the current uncommitted CSS.

## Executed after this status was written — 2026-11-21

Work resumed from this handoff and ran through the seven missions in
[`2026-11-21-subagent-missions-completion.md`](superpowers/plans/2026-11-21-subagent-missions-completion.md).
Commits `e01d72b..ac4c9d9` on `codex/clockout-astro-rebuild` (not pushed, not merged).

| Finding | Outcome |
|---|---|
| 5 — spacing scale | **Deliberate exception.** `--space-1..12` exist; most consumers keep their current values. The audit's line numbers predate the a11y merge and the cited values no longer exist at those lines; changing working geometry to satisfy a stale list was not justified. |
| 6 — colour ramps | **Done.** HSL ramp + semantic roles in `src/styles/tokens/colors.css`. Every ramp token resolves within 1/255 per channel of the hex it replaced; `--action-tint` replaces the two invalid `var(--action-primary)14` values. Legacy aliases retained. |
| 7 — type scale | **Done, scoped.** `--text-*` tokens; fixed 10/11/15/17/19/21px declarations now use them. `clamp()` display headings deliberately left fluid. |
| 8 — measurement | **Gated implementation.** `src/scripts/analytics.ts` returns before injecting anything unless `PUBLIC_GA4_ID` is set. Emits `cta_click` and `form_start` only. No `generate_lead` exists in code. |
| 9 — proof | **Documented, nothing rendered.** [`docs/cro/proof-requirements.md`](cro/proof-requirements.md) lists what a publishable result requires; no placeholder exists. |
| 10 — CTA hierarchy | **Done.** Exactly one primary `Btn` per content page; nav, footer and closing bands are secondary. |
| 11 — FAQ semantics | **Done.** Answer panels toggle native `hidden` with `aria-expanded`; ids are per-instance. |
| 12 — orphan labels | **Done.** Both `<p>` labels removed from `/contact`. |
| 13 — elevation | **Done, scoped.** `--shadow-1..3` in `src/styles/tokens/elevation.css`; applied to the dropdown skin only. Hairline grids remain by choice. |
| 14 — prose measure | **Done.** `--measure: 34em` applied at paragraph level (`.sec_body > p`, `.article_body p`, `.tsl-faq_a p`, the two `.lead` inline widths). |
| 15 — responsive | **Static review only.** No fixed px widths that can overflow 320px and mobile breakpoints already exist. The rendered route-by-route matrix did **not** run: the preview bridge wedged and the Playwright MCP was unavailable. |

## Rendered verification — 2026-11-21 (after the P1 fixes)

This section supersedes the static-only claims in rows 7, 8 and 15 above. It was produced from the running build at `http://127.0.0.1:4400` with headless Chrome, a fixed 1× device scale factor and an explicit viewport per route. `npm run build` passed (26 pages); `bash .ai/cezar/verify-site.sh` passed 11/11; `site-status 4400` reported `astro`.

### Route matrix

Nine routes were loaded at each width. `document.documentElement.scrollWidth` was compared with `clientWidth`; every route had exactly one `h1`. `720` is the 200% zoom proxy requested by the audit.

| Route | 320 | 375 | 768 | 720 | 1440 |
| --- | --- | --- | --- | --- | --- |
| `/` (fixed stack) | clean | clean | clean | clean | clean |
| `/about` | clean | clean | clean | clean | clean |
| `/services` (fixed inspector) | clean | clean | clean | clean | clean |
| `/how-it-works` (comparison) | clean | clean | clean | clean | clean |
| `/contact` (FAQ) | clean | clean | clean | clean | clean |
| `/blog` | clean (fixed) | clean (fixed) | 1px | 1px | clean |
| one blog post | clean | clean | clean | clean | clean |
| `/privacy` | clean | clean | clean | clean | clean |
| `/404` | clean | clean | clean | clean | clean |

`/blog` was 7px over at 320/375 before the fix because the full-width newsletter button's isometric pseudo-element extended 8px past its box. The button now uses `calc(100% - 8px)` with tighter padding, so 320 and 375 are clean. A single rounding pixel remains at 720/768 (`721/769` against `720/768`): it is the two-column post grid, no card is clipped and no usable horizontal scroll appears. It is recorded here rather than hidden.

### Component checks

- **Home stack (1.2).** At 320/375/768/720 the stack is one column, the paragraph is full width (≥280px), the visual is hidden and the page does not scroll horizontally. At 1440 it is two columns. The 320 paragraph rendered 4 lines.
- **Services inspector (1.3).** At 320/375/768/720 the rows are `name ms / track track`, the head is hidden, the name track is non-zero and names wrap inside the row. At 320 the inspector was 318px wide, row track `220.6px 41.4px`; at 1440 it returns to the three-column desktop grid.
- **Comparison (1.4).** At 320/375/768/720 the scroller is `role=region`, `aria-label="Plan comparison, scroll horizontally"`, `tabindex=0`, and the `Scroll to compare →` cue is visible. The table stays 640px at 320/375 and the scroller stays within the viewport. Pointer focus on the scroller produced a solid 2px `rgb(33,55,255)` outline in the preview browser; `:focus` is used because `:focus-visible` did not match there. At 1440 the table is 1310px inside a 1312px scroller and the cue is hidden.
- **Contrast (1.1).** `.night .sec_aside` rendered `rgb(185,185,192)` (10.08:1); newsletter and footer email borders rendered `rgb(141,141,149)` (3.29:1).
- **Social card (1.5).** `public/img/og-clockout.png` is 1200×630. `curl` returned 200; `Base.astro` emits `og:image:alt`, `og:image:width/height`, `twitter:image` and `twitter:image:alt`. The temporary `/og-preview` route returned 404 after removal and is absent from `dist`.
- **Marquee and filter count (1.6).** The Pause/Play button is 44px, starts `Pause`/`aria-pressed=false` with the track running, and becomes `Play`/`aria-pressed=true` with `animation-play-state: paused` after a click. The blog count starts `17 notes`, becomes `7 notes` after `Practical AI`, and keeps `role=status aria-live=polite`.
- **Keyboard/disclosure behavior.** At 320 the mobile panel starts `inert` with `aria-expanded=false`, opens to `inert=false`/`aria-expanded=true`/197px, and closes inert. At 1440 the Services dropdown opens `aria-expanded=true`, `inert=false`, `aria-hidden=false` and closes on Escape to inert/`aria-hidden=true`. The first FAQ starts closed (`hidden`, 0px), opens to 120px with `aria-expanded=true`, and closes back to hidden.
- **Measurement (1.7).** The unset build contains zero `gtag` references. Four synthetic `MessageEvent`s (wrong origin, wrong Tally form, then the same valid event twice) produced exactly one `form_submit` when the ID was supplied. `cta_click` remains; `form_start` and `generate_lead` are gone. No real Tally submission was made, because that would create a real enquiry.

### Corrections and limits

- **Row 7 is too broad.** The token migration is real but not complete: fixed 9px, 11px and 15px declarations remain in the comparison grid and small labels. They were not part of the approved P1 set and are not claimed as migrated here.
- **Row 8 is superseded.** Measurement now emits one `form_submit` from a real Tally `Tally.FormSubmitted` message, not `form_start`; it is still off unless `PUBLIC_GA4_ID` is set. Enabling it still needs the consent/privacy decision in [`cro/measurement.md`](cro/measurement.md).
- **Row 15 is superseded** by the route matrix above, including the intentional 1px note at 720/768.
- **Not verified:** a real screen reader, Safari/Firefox rendering, a real Tally submission, the Vercel preview build. The P2 list (proof, Tally fields, price anchor, long-post CTAs, blog titles/case, card line-height, footer self-link, hover gating) remains untouched.
