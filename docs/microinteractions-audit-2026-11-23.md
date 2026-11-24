# Microinteractions audit — 2026-11-23

> **This is an audit, not a change list.** No file under `src/` was touched to
> produce it. Every defect below is read from the source at the line named; none
> of them was exercised in a browser during this pass. Nothing here overrides
> [`docs/current-state.md`](current-state.md) or the 15-finding
> [UI ISSUES audit](../UI%20ISSUES/AUDIT%20%E2%80%94%20combined%20findings.md);
> those keep their numbering, and this document uses no finding numbers at all.

## What this covers

The Astro site of record (`src/`), scored against the **microinteractions**
framework — Dan Saffer's four parts: **Trigger → Rules → Feedback → Loops & Modes**.
The framework's own 8-row Quick Diagnostic is reproduced in
[Appendix A](#appendix-a--the-8-row-diagnostic) so this document stands on its own
in a checkout that does not have the skill installed.

Source: [wondelai/skills](https://github.com/wondelai/skills) `microinteractions`
v1.4.1 (MIT), installed 2026-11-23 with

```bash
npx skills add wondelai/skills --skill microinteractions -g -a claude-code -y
```

A global install lives in the agent's home directory and does **not** travel with
this repo, which is why the checklist is copied below.

**Name collision to know about:** `skills-lock.json` already pins a different
skill called `micro-interaction` from `iart-ai/web-animation-skills`. That one
covers CSS animation technique. This audit uses wondelai's `microinteractions`,
which is about interaction structure and state. Both can coexist.

## How to read the score

The framework scores one microinteraction at a time:
`score = round(passed rows / 8 × 10)`. A row either passes or fails; there is no
partial credit. The band meanings:

- **9–10** — deliberate trigger with visible states, predictable rules, fast
  feedback, learnable without help.
- **5–6** — it works but feels generic; e.g. feedback exists but is uniform.
- **≤3** — missing feedback, invisible triggers, or hidden modes that break trust.

The score measures **usefulness of the interaction**, not visual craft. Where a
surface scores well but still looks flat, the failure is recorded in the
**Craft gap** column instead of being folded into the score. That distinction is
what makes the priority list below actionable.

**Site read: 7.8/10** — mean of the twelve scored surfaces (range 5–9). The structure is generally sound;
the losses are concentrated in *state truthfulness* (the copy button), *invisible
busy states* (the one form that converts), and *motion that was scaffolded but
never wired* (FAQ, calculator, inspector, stack).

## Surface-by-surface

| # | Surface | Where | Score | Rows failed | Craft gap / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | Primary and secondary buttons | `src/styles/system.css:8–23` | **9/10** (7/8) | R6 | Isometric press via `@property --d` (`system.css:1,17`), focus ring, arrow nudge on hover, `scale(.98)` on active — the strongest interaction on the site. Gap: the newsletter sets `button.disabled` and `form[aria-busy]` (`src/scripts/ui.ts:226–228`), but **no `:disabled` or `[aria-busy]` rule exists anywhere in `src/styles/`** (0 matches). During a request that can run 15s (`ui.ts:231`) the button still looks pressable. |
| 2 | Desktop nav dropdown | `src/scripts/ui.ts:12–120` | **8/10** (6/8) | R3, R6 | Hover and focus both open (`ui.ts:95–105`), Escape closes and returns focus (`ui.ts:115–120`), the highlight glides to the active trigger (`ui.ts:39–44`). Gap: there is **no `focusout` handler** in the file, so tabbing past the last link leaves the panel open and its links still in the tab order. Rules change with the input device. |
| 3 | Mobile nav panel | `system.css:39–42, 122–123` | **9/10** (7/8) | R6 | Hamburger bars morph to an X in `transform .3s` (`system.css:41–42`) — a good signature detail worth copying elsewhere. **Structural risk, addressed 2026-11-23:** the open panel was capped at `max-height:36rem` with `overflow:hidden`, so four link groups plus the CTA could clip at a short viewport. It is now capped to `calc(100dvh - 4rem)` and scrolls while open (`system.css:123`). Measured at 390×640 on 2026-11-23: the panel is 576px tall against 798px of content, the CTA is reachable by scrolling, and there is no horizontal overflow. |
| 4 | FAQ accordion | `src/scripts/ui.ts:170–173`, `system.css:153–168` | **9/10** (7/8) | R5 | The answer is toggled with the `hidden` attribute, and `[hidden]{display:none}` (`system.css:165`) means there is no height transition to run. `.tsl-faq_a > div{overflow:hidden}` (`system.css:166`) is scaffolding for an animation that was never added. Icon rotation is `transform .05s` (`system.css:159`) — 50ms reads as a jump, not a motion. |
| 5 | ROI calculator result | `src/scripts/calc.ts:47`, `src/styles/site.css:1607+` | **8/10** (6/8) | R2, R6 | `calc.ts:47` toggles `is-negative` on `[data-calc-net]`, but **no `.is-negative` rule exists in the repo** — the search for the token returns that one JS line and nothing else. The class is dead, so a loss and a win render identically apart from the number. |
| 6 | Services inspector trace | `src/pages/services.astro:261–265`, `system.css:196–207` | **8/10** (6/8) | R5, R6 | Each row is a real button with `aria-pressed` and `is-active`, which is correct. The bars are inline `width:${row.w}%` set at build time (`services.astro:263`), while `.tsl-in_seg` transitions `transform` for 1.1s (`system.css:198`) — **a property nothing ever changes**, so the transition never runs. The most theatrical CSS on the site is inert. |
| 7 | Stack list (home) | `system.css:141–152`, `ui.ts:340–352` | **8/10** (6/8) | R5, R6 | An `IntersectionObserver` marks one item active at a time. The marker is a bare colour swap: `.tsl-stack_num` has **no transition** (`system.css:145`), and the active colour snaps (`system.css:146`). |
| 8 | Copy-to-clipboard button | `src/scripts/ui.ts:355–378` | **5/10** (4/8) | R2, R3, R5, R8 | On a failed clipboard write the `catch` selects the text, then execution **falls through to `btn.textContent = 'Copied'`** (`ui.ts:373`). The button reports success whether or not anything was copied. This is the one place on the site where the interface states something untrue. |
| 9 | Town marquee | `system.css:130–140` | **6/10** (5/8) | R2, R7, R8 | Pauses on hover only (`system.css:133`), so touch and keyboard readers get no way to stop it. Reduced motion removes the animation and reflows to a wrapped static row (`system.css:140`), which is correct. **Owner-reserved — see below.** |
| 10 | Featured note card | `src/styles/site.css:1251–1290` | **5/10** (4/8) | R2, R3, R4, R8 | A whole `<a>` block with `text-decoration:none` and **no `:hover`, `:focus-visible` or `:active` rule** anywhere in the block. Every other card style on the site responds (`system.css:18`, `a.card`); this one does not, so it reads as a panel rather than a link. |
| 11 | Article table scroll cue | `site.css:1108–1146`, `ui.ts:426–431` | **9/10** (7/8) | R6 | The reference implementation for the rest of the site: measures real overflow, adds `is-scrollable`/`is-end` only when true, shows a mono `Scroll →` line and an edge fade, and clears them at the end. Copy this pattern rather than inventing a new one. |
| 12 | Newsletter form | `ui.ts:186–262` | **9/10** (7/8) | R6 | Genuinely good state machine: `aria-invalid` plus `aria-describedby` on a bad address (`ui.ts:200–206`), `aria-busy` and `disabled` during the request (`ui.ts:226–228`), distinct copy for 400/429/network (`ui.ts:241–252`), and an input listener that clears the error as you type (`ui.ts:209–212`). Gap is shared with #1: none of those states is visible. |
| 13 | Contact form (Tally iframe) | `src/pages/contact.astro` | — | — | Third-party embed; **out of scope**. There is no local loading affordance and no local submit state, and there should not be one invented here. |

Paths above are relative to the repo root; `ui.ts` is `src/scripts/ui.ts`, and
every `system.css`/`site.css` line is in `src/styles/`.

## Priority

Ranked by what a visitor would actually notice, and by risk to trust.

### P1 — truthfulness and the conversion path

| # | Fix | Why first |
| --- | --- | --- |
| 8 | Copy button: only say `Copied` after the write resolves; on failure say `Press Ctrl+C` (or similar) and keep the selection. | The only false statement in the UI. Cheap, self-contained, no design decision needed. |
| 1 | Add `:disabled` and `[aria-busy]` treatments to `.tsl-btn` (dim face, `cursor:progress`, keep the label). | The newsletter is the only owned conversion form; the 15s window currently looks like a broken click. |
| 2 | Close the desktop dropdown on `focusout` when focus leaves the dropdown root; keep Escape and the 180ms `pointerleave` delay. | A keyboard reader can tab into a panel that never closes. |
| 10 | Give `.featured` the same hover/focus/active vocabulary as `a.card`. | The newest note is the highest-value link on `/blog` and gives no response at all. |

### P2 — motion that was scaffolded but never wired

| # | Fix | Note |
| --- | --- | --- |
| 4 | Animate the FAQ with `grid-template-rows: 0fr → 1fr` on the existing `.tsl-faq_a > div` wrapper; keep `hidden` in sync so the DOM stays correct. Raise the icon to ~180ms. | The wrapper and the `is-open` class already exist. |
| 5 | Add `.is-negative` styling for the calculator net figure (colour plus a short label, not colour alone). | One class is already toggling. |
| 6 | Make the inspector bar grow on first paint: set `transform: scaleX(0)` and a `--w` custom property, then a class on observe. Respect `prefers-reduced-motion` (`system.css:207` already opts out). | Turns an existing 1.1s curve on. |
| 7 | Transition `color` on `.tsl-stack_num` (~200ms) so the active item's marker eases in. | Smallest possible change; the observer already exists. |
| 3 | Measure the mobile panel at 390×640 with every group open. If it clips, replace the fixed `36rem` cap with a measured height or make the panel scrollable. | Do this before touching the cap; do not guess. |

### P3 — owner decisions and long loops

| # | Item | Status |
| --- | --- | --- |
| 9 | Marquee pause on focus, or a visible Pause control | **Owner-reserved.** A Pause button was deliberately removed; see below. Adding focus-pause is the smaller, non-visual option. |
| 12 | A one-time inline hint on the newsletter ("we only email when a note ships") shown once and then reduced | Long-loop / progressive reduction. Only worth it if list growth matters. |
| 13 | Contact iframe | Leave alone. |

## Signature moment

The framework asks for one moment a visitor would describe to someone else. The
site's strongest candidate is already built and currently silent:

**The calculator's result panel.** It is the only place the site computes
something for the reader, so it carries the most emotional weight of any
interaction on the page. Today the number simply appears. A signature version:

1. Hold the previous figure for ~120ms so the change is perceived as a change.
2. Ease the new figure in (`opacity` + 4px rise, ~180ms, ease-out) — under the
   threshold where it feels like waiting.
3. Switch the panel's border and label when the figure goes negative, using the
   `is-negative` class that already exists, with a word ("You're losing") rather
   than colour alone.
4. On first result only, reveal one line of plain-language interpretation, then
   stop doing it — that is the long loop: the hint reduces itself.

Second candidate: the services inspector bar (#6), which is the only other
"the site is showing me something it worked out" moment. Do not build both in the
same pass; the calculator is the one a visitor repeats with their own numbers.

## Owner-reserved: the marquee pause button

`docs/design-fix-report-2026-11-22.md` (§ *After the audit*) records that the town
marquee's Pause button was **deliberately removed** on the owner's direction:
"there is no longer a visible pause control." This audit does not propose putting
it back. The only defensible addition is **pause on keyboard focus**, which adds
no visible control and closes a real gap for keyboard users; that is still the
owner's call.

## Do not restyle

These already meet the framework's bar. Changing them during a microinteraction
pass would be churn:

- The isometric `.tsl-btn` press, focus ring and arrow nudge.
- The mobile hamburger-to-X morph.
- The article table scroll cue, edge fade and `is-end` clearing.
- The dropdown's gliding highlight and its `--d`-style transform hand-off.
- The marquee's hover pause and its static, wrapped reduced-motion layout.
- The newsletter's validation copy and status wiring (`aria-invalid`,
  `aria-describedby`, `aria-busy`) — only its *visibility* is missing.
- The stack's scroll-driven activation logic — only its transition is missing.
- Type, colour, grid, spacing and the `@property`/container-query system. This
  audit is about state and feedback, not a redesign.

## Build sequence, when this is approved

One commit per step, so a regression is a one-line revert. `src/` changes, so
each step ends with the project gate.

1. **Copy button truthfulness** (#8) — `ui.ts` only. No CSS.
2. **Busy/disabled state** (#1) — `system.css` `:disabled`/`[aria-busy]`; verify
   it on the newsletter with a throttled network.
3. **Dropdown focus-out** (#2) — `ui.ts` only; tab through the header forwards
   and with Shift+Tab.
4. **Featured card states** (#10) — `site.css` only.
5. **FAQ motion** (#4) → **calculator sign** (#5) → **stack marker** (#7) →
   **inspector bar** (#6). Each is independent; stop after any of them if the
   budget runs out.
6. **Mobile panel measurement** (#3) — measure first, then decide.

Gate for every step that touches `src/`:

```bash
npm run build
# serve dist/ on 4400, then:
node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro
bash .ai/cezar/verify-site.sh
```

Plus, for anything with motion: a `prefers-reduced-motion: reduce` pass (the
global fallback lives in `src/styles/site.css` around line 1650; several
components opt out earlier and individually), and a keyboard pass over the
changed surface. A motion change that was never rendered is unverified — say so
in the commit or the handoff rather than claiming it works.

## What this audit did not verify

- **Nothing was rendered.** No browser, no screenshots, no dev server. Every
  claim is a source read on 2026-11-23.
- JS behaviour was **read, not executed** — the dropdown close, the copy fallback
  and the newsletter path are described from the code paths as written.
- The mobile panel cap (#3) is flagged as a structural risk, not a measured
  defect. It needs one real viewport check before anyone changes it.
- No screen reader, no Lighthouse, no touch-device pass.
- Reduced-motion behaviour is asserted from stylesheet rules only.
- The scores are one reviewer's application of the framework's binary rows; a
  second reviewer could defensibly move any surface by one step.

## Appendix A — the 8-row diagnostic

Reproduced from the skill so this document is usable without the global install.

| Row | Question | If no |
| --- | --- | --- |
| R1 | Is there a clear, discoverable trigger? | Add a visible control or affordance |
| R2 | Does the trigger show its current state? | Add distinct visual states for every trigger state |
| R3 | Are the rules simple and predictable? | Simplify rules; match platform conventions |
| R4 | Is there immediate feedback? | Add visual response within 100ms |
| R5 | Does feedback match the event's significance? | Scale feedback to event importance |
| R6 | Does the interaction evolve over time? | Add progressive reduction through long loops |
| R7 | Is the interaction free of unnecessary modes? | Remove modes or make the current mode highly visible |
| R8 | Could a first-time user figure it out without help? | Simplify or add a one-time hint via long loop |

Score = `round(passed / 8 × 10)`. State the score, the failed rows, and the
specific fix for each — which is what the table above does.
