# Website audit implementation status — 2026-11-21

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
