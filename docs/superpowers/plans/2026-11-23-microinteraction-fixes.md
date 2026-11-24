# Microinteraction fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every interaction on the Astro site report its true state, and turn on the four motion rules that already exist but never run.

**Architecture:** Nine independent, one-commit tasks. Four are pure CSS additions, three are small JS state-machine edits, one changes a DOM contract (FAQ), one is a measurement spike. No task depends on another; each is revertible on its own.

**Tech Stack:** Astro 5, TypeScript, hand-written CSS custom properties. No test framework; the gate is `npm run build`, a preview on 4400, `site-status`, and `verify-site.sh`.

**Spec:** [`docs/microinteractions-audit-2026-11-23.md`](../../microinteractions-audit-2026-11-23.md)

## Global Constraints

- No new dependency, framework, build step, or CSS preprocessor.
- Only `src/`, this plan, and the audit doc change. Never `.agents/`, `.claude/`, `skills-lock.json`, `package-lock.json`.
- The audit's **Do not restyle** list is binding: no type, colour, grid, or spacing changes beyond the states named here; the isometric button press, hamburger morph, table cue, dropdown highlight, and marquee behaviour stay as they are.
- **No marquee Pause control.** `docs/design-fix-report-2026-11-22.md` records its deliberate removal.
- One commit per task; the message says why. Do not batch tasks into one commit.
- Gate for every task: `bash .ai/cezar/verify-site.sh` passes, the built site is served from `dist/` on 4400, and `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro` answers `astro`.
- Motion and focus changes are unverified until rendered. Where a browser was unavailable, say so in the handoff instead of claiming the interaction works.

## Review Focus

The five inputs most likely to bite, each owned by a task that checks it:

1. **Clipboard unavailable or denied** (insecure context, permission block) — the button must not claim success. → Task 1.
2. **Focus moving from a dropdown trigger into the panel** — the two live in sibling subtrees, so containment must be checked across both. → Task 3.
3. **A closed FAQ answer** — it must leave the accessibility tree, and must never stay hidden after a reduced-motion or CSS failure. → Task 5.
4. **The inspector with JavaScript blocked or broken** — bars must render full-width, not `scaleX(0)`. → Task 8.
5. **The mobile panel on a short viewport** — four groups plus the CTA must not be clipped by a fixed cap. → Task 9.

---

### Task 1: Copy button reports failure honestly

**Files:** Modify `src/scripts/ui.ts` (`copyBlocks`)

**Interfaces:** Produces nothing consumed elsewhere. Behaviour: success → `Copied`; failure → `Copy failed`; both restore after 1600ms.

- [ ] **Step 1:** Hoist `const label = btn.textContent ?? 'Copy'` outside the click handler and keep one `resetTimer` per button, cleared before each new timeout. A second click inside 1600ms must not capture `Copied` as the label.
- [ ] **Step 2:** Track success in a local flag: set `Copied` only after the clipboard write resolves; on failure select the text, set `Copy failed`, and do not fall through to the success label.
- [ ] **Step 3:** Check both paths. Success: copy the SOP block on `/blog/small-business-sop-template`, label returns after 1.6s. Failure: in the console replace `navigator.clipboard.writeText` with a rejecting function, click Copy, expect `Copy failed` and the block selected.
- [ ] **Step 4:** Gate, then commit: `Tell the truth when a copy fails`.

### Task 2: The newsletter's pending state is visible

**Files:** Modify `src/styles/system.css` (`.tsl-btn` block)

- [ ] **Step 1:** Scope the hover lift and arrow nudge to enabled buttons: `.tsl-btn:not(:disabled):hover` and `.tsl-btn:not(:disabled):hover .tsl-btn_arrow`. A disabled button must not lift or animate.
- [ ] **Step 2:** Add `.tsl-btn:disabled,[aria-busy="true"] .tsl-btn{opacity:.55;cursor:progress}`. Do not flatten `--d` or change the label; the button reads as inert, not broken.
- [ ] **Step 3:** Check on the home newsletter: valid address, then in the console set `window.fetch` to a never-resolving promise before submitting. Expect a dimmed button and `One moment…`; reload to clear.
- [ ] **Step 4:** Gate, then commit: `Show the newsletter's pending state instead of an idle button`.

### Task 3: The dropdown closes when focus leaves it

**Files:** Modify `src/scripts/ui.ts` (`nav`, after the pointer handlers)

- [ ] **Step 1:** Add one `focusout` listener on `root` that returns unless `open` is set, then hides only when `e.relatedTarget` is outside **both** `dd` and `drop`. A null `relatedTarget` (focus left the document) closes.
- [ ] **Step 2:** Keep Escape, `suppressFocusOpen`, the 180ms `pointerleave` delay, and the outside-click handler. `hide()` does not move focus; focus return stays with Escape.
- [ ] **Step 3:** Check with the keyboard: open Services, Tab through all panel links, Tab once more → panel closed and the next stop is outside it. Then Shift+Tab out of a trigger. Then hover into the panel and back out to confirm pointer behaviour is unchanged.
- [ ] **Step 4:** Gate, then commit: `Close the menu when the keyboard leaves it`.

### Task 4: The featured note responds like a link

**Files:** Modify `src/styles/site.css` (`.featured` block)

- [ ] **Step 1:** Mirror `a.card`: `transition: transform .15s ease-out, background-color .25s`; `:focus-visible` and hover (`@media (hover:hover)`) `transform: translate(-2px,-2px); background:#fcfcfa`; `:active{transform:scale(.99)}`.
- [ ] **Step 2:** Do not reset the outline or add new hover colours; the default focus ring must survive.
- [ ] **Step 3:** Check `/blog` at 1440 and 390: hover, keyboard-Tab, and press all move the card, and the focus ring is visible.
- [ ] **Step 4:** Gate, then commit: `Let the newest note answer a pointer and a key`.

### Task 5: The FAQ opens instead of appearing

**Files:** Modify `src/components/Faq.astro`, `src/styles/system.css` (FAQ block), `src/scripts/ui.ts` (`faq`)

**Note:** the only task that changes a DOM contract; review it alone.

- [ ] **Step 1:** In `Faq.astro`, drop `hidden={!isOpen}` from `.tsl-faq_a`; keep the id, `is-open` on the item, `aria-expanded`, and `aria-controls`.
- [ ] **Step 2:** In `system.css`, replace `.tsl-faq_a[hidden]{display:none}` with the nav's visibility pattern: `.tsl-faq_a{grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .32s cubic-bezier(.2,.7,.1,1),visibility 0s linear .32s}`, `.tsl-faq_item.is-open .tsl-faq_a{grid-template-rows:1fr;visibility:visible;transition:grid-template-rows .32s cubic-bezier(.2,.7,.1,1),visibility 0s}`, and add `min-height:0` to `.tsl-faq_a > div`.
- [ ] **Step 3:** In `ui.ts`, delete the `answer.hidden = !isOpen` line; keep the class toggle and `aria-expanded`. Raise the icon rotation from `.05s` to `.18s`.
- [ ] **Step 4:** Check: open and close three answers, confirm no clipped text mid-animation; force reduced motion and confirm answers appear and disappear immediately but are never stuck hidden; Tab order never reaches closed answers.
- [ ] **Step 5:** Gate, then commit: `Open the answers instead of snapping them`.

### Task 6: A loss looks like a loss in the ROI calculator

**Files:** Modify `src/styles/site.css` (after `.calc_note`)

- [ ] **Step 1:** Add `.calc_note strong.is-negative{color:var(--action-primary);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:2px}`. The minus sign is already text, so colour is the second channel, not the only one. No copy or markup change.
- [ ] **Step 2:** Scope it to `.calc_note strong`; the class is toggled on `<strong data-calc-net>`, not on `.calc_value`.
- [ ] **Step 3:** Check the ROI article: raise the monthly tool cost until net goes negative; expect colour plus underline, and a clean revert when positive. Confirm the home calculator is unchanged.
- [ ] **Step 4:** Gate, then commit: `Mark a negative net in the ROI calculator`.

### Task 7: The stack marker eases between steps

**Files:** Modify `src/styles/system.css` (`.tsl-stack_num`)

- [ ] **Step 1:** Add `transition:color .2s` to `.tsl-stack_num`. Nothing else changes; the observer and `.is-active` rule stay.
- [ ] **Step 2:** Check on the home page while scrolling: the number eases to the accent and back. Under reduced motion it is instant.
- [ ] **Step 3:** Gate, then commit: `Ease the stack marker as the reader moves`.

### Task 8: The inspector bars grow once, at first paint

**Files:** Modify `src/pages/services.astro` (row markup), `src/styles/system.css` (`.tsl-in_seg`), `src/scripts/ui.ts` (`inspector`)

- [ ] **Step 1:** Replace the inline width with `style={`--w:${row.w}%`}` and set `.tsl-in_seg{width:var(--w,100%)}`.
- [ ] **Step 2:** Add `@media (prefers-reduced-motion:no-preference){.tsl-in.is-armed .tsl-in_seg{transform:scaleX(0)}.tsl-in.is-armed.is-ready .tsl-in_seg{transform:none}}`. The `is-armed` gate is what keeps bars visible when JS never runs; never set `scaleX(0)` unconditionally.
- [ ] **Step 3:** In `inspector()`, after the `rows`/`title` guard: when reduced motion is not requested, add `is-armed` to `root`, then two `requestAnimationFrame` calls add `is-ready`.
- [ ] **Step 4:** Check `/services` at 1440 and 390: bars sweep once on load, then stay; block JS and reload → bars full width; force reduced motion → no sweep.
- [ ] **Step 5:** Gate, then commit: `Let the trace bars show the work they already describe`.

### Task 9: The mobile panel fits a short viewport

**Files:** Modify `src/styles/system.css` (`.tsl-nav_panel` rules) only if measurement or the structural argument requires it; record the outcome in the audit's row 3.

- [ ] **Step 1:** At 390×640, open the menu and expand all three groups. Measure `scrollHeight` against `clientHeight` for `#tslNavPanel` and check the CTA's bottom edge.
- [ ] **Step 2:** If the panel clips, cap it to the viewport and make it scroll while open: `max-height:calc(100dvh - 4rem)` and `overflow-y:auto;overscroll-behavior:contain`. Keep `overflow:hidden` while collapsed so the animation still works.
- [ ] **Step 3:** If measurement is impossible in this environment, apply the viewport cap on the structural argument (a fixed 36rem cap cannot fit a 640px viewport), state that it was not rendered, and record the ruling.
- [ ] **Step 4:** Gate, then commit: `Keep the mobile menu inside a short viewport`.

## Deliberately not in this plan

- **Signature result motion** (fade/rise on `.calc_value`, first-result hint). The audit's recommendation, not a defect; needs an owner decision because it changes how the page feels.
- **Marquee pause on focus.** Closes a real keyboard gap with no visible control, but pause behaviour is owner-reserved.
- **Newsletter one-time hint.** Long-loop copy change; only worth it if list growth matters.
- **Tally iframe.** Third-party; no local state to improve.
- **Calculator live-region throttling.** `aria-live="polite"` sits on a figure rewritten on every keystroke, so a screen reader can announce each key. Real, but it changes accessibility behaviour beyond the audit's defects; treat it as its own task.

## Execution

Executed inline, one commit per task, each followed by the project gate. The audit remains the spec; this plan is its argument.
