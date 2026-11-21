# Remaining UI and CRO work — implementation plan

> **For execution:** Use `subagent-driven-development` after the user chooses to resume. This document is a plan, not authorization to continue implementation now. The [status](../../implementation-status-2026-11-21.md) and [combined audit](../../../UI%20ISSUES/AUDIT%20%E2%80%94%20combined%20findings.md) are the starting evidence; the older plan is historical.

**Goal:** Complete and verify the useful remedies for findings 5–15 without losing existing work, degrading accessibility, fabricating proof, or claiming unobservable conversion events.

## Global constraints and execution setup

- Astro `src/` is the site of record. Preserve unrelated working-tree edits and the untracked audit. Before execution, inventory `git status`, `git diff`, untracked files and any cezar task records. Do not reset, stash, overwrite or merge them blindly. An isolated worktree created from HEAD does not contain the interrupted edits: explicitly preserve and carry the relevant patch and `colors.css` into the chosen workspace without carrying unrelated changes. Verify the result against the original diff.
- Use the requested skill's workspace, ledger, preflight, one fresh implementer and independent task reviewer per task, fix loop, and final whole-branch review. Tasks below are sequential; later tasks may depend on earlier changes. Record baseline and any rulings. Commits, merges and other external side effects require the applicable user authorization; do not assume this planning request grants it.
- Do not add dependencies or a new build step without approval. Preserve real content, current visual identity, accessible navigation and contrast; do not introduce fictional testimonials. Validate changes in the rendered Astro site, including keyboard, mobile, and reduced motion where relevant.
- The audit's line numbers and exact proposed token conversions are historical; find current selectors and evaluate visual impact. Avoid wholesale responsive or stylistic rewrites solely to meet a prescribed scale. No GA4 ID, consent policy, form completion signal, or verified proof is assumed to exist.

## Task 1: Recover and stabilize interrupted tokens — findings 5 and 6

**Files:** `src/styles/site.css`, `src/styles/system.css`, `src/styles/tokens/colors.css`.

- [ ] Compare the interrupted diff with HEAD and preserve it. Review spacing definitions and map the audit's actual affected consumers where a scale improves consistency without breaking intended geometry; document any deliberate exceptions.
- [ ] Correct both invalid `var(--action-primary)14` declarations with a valid equivalent translucent color. Check every replacement for valid CSS and equivalent meaning, including custom properties and alpha values.
- [ ] Reconcile HSL values and comments against the intended original colors. Compute contrast for faint and muted text on each used background; retain at least WCAG AA 4.5:1 for normal text and preserve the fixes in commits `ab33d88` and `e94c864`.
- [ ] Build and visually compare the nav, buttons, highlights, inspector and text at desktop and mobile widths. Report actual differences and any unresolved contrast issues. Review the task diff before marking complete.

## Task 2: FAQ and contact accessibility — findings 11 and 12

**Files:** `src/components/Faq.astro`, `src/scripts/ui.ts`, `src/pages/contact.astro`, related styles if needed.

- [ ] Keep collapsed answers out of the accessibility tree and make the displayed state match `aria-expanded`; preserve keyboard operation and sensible focus on both homepage and contact FAQ. Remove the two orphan labels only if still empty.
- [ ] Verify open/close with keyboard and inspect the accessibility tree; verify no hidden answer is exposed and no focus is stranded. Confirm any animation respects reduced motion.

## Task 3: Typography and readable prose — findings 7 and 14

**Files:** `src/styles/site.css`, `src/styles/system.css`, relevant page styles.

- [ ] Establish a small documented type scale and apply it to actual affected text with visual judgment. Preserve variable-font characteristics where they are intentional; do not blindly round all weights.
- [ ] Constrain long prose at paragraph level, including FAQ, process page and blog; do not constrain whole layouts. Verify readable line lengths, wrapping and absence of clipping at mobile and desktop sizes and at 200% zoom.

## Task 4: Surfaces and CTA hierarchy — findings 10 and 13

**Files:** `src/components/Btn.astro`, affected Astro pages and component/site styles.

- [ ] Review the rendered conversion path and distinguish primary, secondary and newsletter actions with existing patterns or a minimal variant. Keep each important action clear and keyboard-accessible; assess hierarchy per viewport rather than imposing an arbitrary site-wide button count.
- [ ] Define and apply elevation or surface tokens only where they solve an observed hierarchy problem; retain intentional dividers and control boundaries. Verify focus visibility, contrast and desktop/mobile appearance.

## Task 5: Responsive review — finding 15

**Files:** affected responsive rules in `src/styles/site.css` and component/page styles.

- [ ] Render all public routes at 320/375px, tablet and desktop; check 200% zoom, overflow, reading order and navigation. Fix observed layout defects with the smallest targeted changes. Convert cascade structure only where needed; desktop-first syntax alone is not a user-facing defect.
- [ ] Repeat the affected viewport checks and record route, viewport and outcome.

## Task 6: Measurement and real proof — findings 8 and 9

**Files:** relevant layout, CTA and form integration files; documentation as needed.

- [ ] Inspect existing analytics configuration, privacy/consent requirements, Tally integration and available documentation. Design event names and placement from signals actually available; distinguish CTA clicks, form starts and confirmed submissions. Never infer a completed lead from an iframe load or click. If a verified completion signal or approved measurement configuration is unavailable, document the blocker and do not emit a false `generate_lead`.
- [ ] Implement only supported, appropriately configured events without embedding a guessed measurement ID. Verify with browser network/event inspection, including no duplicate events and no events when configuration or consent is absent as applicable.
- [ ] Review any real approved proof supplied; render it near relevant friction points only when authentic and authorized. If none exists, document exactly what is needed; do not render placeholders or fictional entries. A CMS or content collection is optional only if real content and scope justify it.

## Task 7: Documentation and final verification

**Files:** `docs/implementation-status-2026-11-21.md`, appropriate design/measurement documentation, audit status note.

- [ ] Record what was implemented, deferred and blocked, token usage, event definitions and evidence, proof-content requirements, and remaining research/experiment hypotheses. Update audit status without rewriting historical observations as current measurements.
- [ ] Run `npm run build`; serve the built `dist/` on port 4400; identify it with `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro`; run `bash .ai/cezar/verify-site.sh`. Inspect the served result and affected interactions, not just command exit codes. Report actual pass/fail results and anything untested.
- [ ] Complete the skill's independent whole-branch review and resolve or explicitly record findings under its rules. Preserve the ledger until its final-review conditions are met.

## Review focus

1. The interrupted alpha-color replacement and color-ramp values must produce valid CSS and preserve contrast.
2. Closed navigation and FAQ content must be unavailable to keyboard and assistive technology while open content remains usable.
3. Responsive and type changes must not clip content or reduce usability at 320px and 200% zoom.
4. Third-party form events must not count a click or iframe load as a confirmed submission; configuration and consent behavior must be verified.
5. Proof and conversion claims must come from real authorized evidence, with empty states handled without fabricated content.
