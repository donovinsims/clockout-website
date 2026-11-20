# Interface fixes across clockout-export — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` or `subagent-driven-development` inside a cezar worktree. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Close every accessibility, reflow and copy defect the interface review found on the home page and the eight subpages, without adding a build step or a dependency.

**Architecture:** One agent owns exactly one HTML file. Every page inlines its own copy of the CSS, its own header and its own footer, so the same six edits are replicated per file. That makes the work embarrassingly parallel (nine independent checkouts, zero merge conflicts) at the cost of duplication, which the plan accepts because extracting a shared stylesheet is a refactor nobody asked for.

**Tech Stack:** Static Framer export — `index.html`, `subpages/*.html`, inline `<style>` (Framer presets + hand-written `.tsl-*` layer), `node serve.js`, `bash .ai/cezar/verify-site.sh`. No bundler, no framework at runtime, no test suite.

**Spec:** this document, section **Findings inventory**. It was produced by two interface reviews and re-checked against HEAD `c82d121`. The repo moved during the review (three commits, three new blog pages appeared), so **every task must re-reproduce its finding before editing** — step 1 of every task is the proof, and a finding that no longer reproduces is closed with evidence, not "fixed" a second time.

## Global Constraints

- **No new dependencies and no build step.** No npm install, no Playwright, no bundler. Verification uses the browser you already have plus the repo's own script. (AGENTS.md: "Do not add a build step, framework or dependency to this project without being asked.")
- **Edit only the hand-written layer.** All CSS fixes go in the `.tsl-*` style block, or as a new block appended after it. Never edit a `.framer-*` generated rule in place; override it instead. Framer re-exports regenerate those rules and would silently drop the change.
- **Never touch** `.agents/`, `.claude/`, `skills-lock.json`, `export.log`, `export-report.json`. (AGENTS.md.)
- **One agent per file, one file per worktree.** Two agents must never edit the same HTML file; that is the only conflict axis in this plan.
- **Commit at the end of every task**, with a message saying *why* (AGENTS.md). Nothing merges on its own; a human reviews each diff.
- **The gate is `bash .ai/cezar/verify-site.sh`** — it serves the site, fetches the home page, every `subpages/*.html` and the stylesheets, and requires a bogus path to 404. Exit 0 is necessary, not sufficient: the served result is what counts.
- **Do not "fix" the inert `#8d8d95` Framer fallbacks.** They are `var(--token-0749bdf3…#8d8d95)` fallbacks and the token resolves to `#66666f`, so they never render. Only `.tsl-*` rules that set `rgb(141, 141, 149)` / `#8d8d95` directly are live.

## Before you start — repo state

- The review ran while the repo moved: three commits landed mid-review, the branch is **`afk/2026-11-19`**, not `main`. cezar forks each worktree from `git HEAD` on the branch you are on, so confirm the branch before dispatching, and start every task from a fresh worktree.
- `subpages/_probe-nocss.html` is an untracked scratch file (deliberately CSS-less). It is **not** a page and never a fix target. Delete it before the first task: `verify-site.sh` enumerates `subpages/*.html`, so leaving it in place serves a broken page and makes a red gate ambiguous.
- `.ai/cezar/ui-state.json` is cockpit runtime state. Leave it untracked.

## Review Focus

Five ways this work goes wrong even when every check passes:

1. **The 320px header fix trades overflow for clipping.** Shrinking the CTA to fit can cut its label; the check is `scrollWidth === innerWidth` *and* the button's text still fully visible.
2. **A skip link that is invisible on focus.** It must appear on `:focus`, sit above the nav, and not push layout.
3. **`role="main"` on the wrong element.** The Framer root `#main` wraps header, sections *and* footer; putting the landmark there puts navigation inside it — worse than having none.
4. **The contrast bump flattening hierarchy.** `#66666f` on every muted label can make eyebrows compete with body copy; at 1280 the label must still read as secondary.
5. **Autocomplete on the honeypot fields.** `contact.html` carries hidden traps (`name="website"`, `name="company"` … with `autocomplete="one-time-code"`). Adding real autocomplete tokens to those invites the browser to fill hidden fields; only the visible, labelled fields get them.

---

## Findings inventory

Re-checked against HEAD `c82d121`. Severity is from `better-interface`'s scale; a HIGH is a blocker.

| ID | Sev | Finding | Where | Status at HEAD |
| --- | --- | --- | --- | --- |
| F1 | HIGH | Muted 11px labels render `rgb(141,141,149)` on white — **3.29:1**, needs 4.5:1 (WCAG 1.4.3) | `.tsl-logos_label` at `index.html:701`; other `.tsl-*` rules per page — reproduce per page | Reproduces on home (9 instances) |
| F2 | HIGH | Document scrolls sideways at 320px: `scrollWidth` 389 vs 320 — **69px** (WCAG 1.4.10) | `index.html`; culprit to be located at execution time | Reproduces |
| F3 | MEDIUM | Header action cluster ends at x=325 in a 320px viewport — **5px** scroll on every page (1.4.10) | `.tsl-nav_actions` / `.tsl-nav_toggle` in all nine files | Reproduces |
| F4 | MEDIUM | No `<main>` landmark and no skip link (1.3.1, 2.4.1) | All nine files: 0 matches for `<main`, 0 for a skip link | Reproduces |
| F5 | MEDIUM | Accessible name concatenates across the line break in the H1 and 8 H2s — "Find the bottleneck.**F**ix the process." | `index.html` only; every heading whose lines are sibling blocks | Reproduces |
| F6 | MEDIUM | `aria-label="Customer logos"` on a marquee whose content is the service-area towns | `index.html` only (0 matches on all subpages) | Reproduces |
| F7 | MEDIUM | Identity fields have no `autocomplete` (1.3.5): contact `first-name`, `last-name`, `email`, `company`, `message`; footer `EMAIL` on every page | `subpages/contact.html:637`-ish; footer input in all nine | Reproduces |

Not in scope: focus rings, tap-target geometry, motion and UI polish were verified clear on the home page and were not re-measured per page; the React hydration warning (#418/#422) belongs to a code review, not this plan.

---

## File structure and conflict map

| Task | Owns | Never touches |
| --- | --- | --- |
| T1 | `index.html` | `subpages/**` |
| T2 | `subpages/about.html` | everything else |
| T3 | `subpages/services.html` | everything else |
| T4 | `subpages/how-it-works.html` | everything else |
| T5 | `subpages/blog.html` | everything else |
| T6 | `subpages/blog_the-free-look.html` | everything else |
| T7 | `subpages/blog_ai-with-a-person-in-charge.html` | everything else |
| T8 | `subpages/blog_missed-calls-are-a-process-problem.html` | everything else |
| T9 | `subpages/contact.html` | everything else |
| T10 | verification only | no file edits |

T1–T9 run **in parallel**. T10 runs alone, after every T1–T9 diff is reviewed and merged. If a page is added while this runs, it gets its own task copied from T5's checklist and waits for the next wave.

---

## Appendix A — the three verification snippets

Paste into the browser console (or a DevTools snippet) with the page open. Each prints JSON; record its output in the task's commit body.

**A1 — contrast (fails only).** Returns one row per failing colour/size pair.

```js
(() => {
  const nums = c => { const m = String(c).match(/[\d.]+/g); return m ? m.map(Number) : null; };
  const lum = p => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(p[0]) + 0.7152 * f(p[1]) + 0.0722 * f(p[2]); };
  const d = document;
  const bgOf = el => { let e = el; while (e) { const cs = getComputedStyle(e); const p = nums(cs.backgroundColor); if (p && p.length >= 3 && (p[3] === undefined || p[3] > 0.95)) return p.slice(0, 3); e = e.parentElement; } return [255, 255, 255]; };
  const seen = {}, fails = [];
  const tw = d.createTreeWalker(d.body, 4);
  while (tw.nextNode()) {
    const t = (tw.currentNode.textContent || '').trim(); if (t.length < 2) continue;
    const el = tw.currentNode.parentElement; if (!el) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    if (el.ownerSVGElement || el.tagName === 'text') continue;
    const raw = nums(cs.color); if (!raw) continue;
    const bg = bgOf(el), a = raw[3] === undefined ? 1 : raw[3];
    const fg = [0, 1, 2].map(i => Math.round(raw[i] * a + bg[i] * (1 - a)));
    const size = parseFloat(cs.fontSize), weight = Number(cs.fontWeight) || 400;
    const need = (size >= 24 || (size >= 18.66 && weight >= 700)) ? 3 : 4.5;
    const cr = (Math.max(lum(fg), lum(bg)) + 0.05) / (Math.min(lum(fg), lum(bg)) + 0.05);
    if (cr < need) { const k = cs.color + '|' + size; if (seen[k]) { seen[k].n++; continue; } seen[k] = {n: 1, ex: t.slice(0, 24), cr: +cr.toFixed(2), size, color: cs.color, cls: String(el.className).slice(0, 46)}; fails.push(seen[k]); }
  }
  return JSON.stringify(fails.sort((a, b) => b.n - a.n), null, 1);
})()
```

**A2 — reflow.** Run at 320 and again at 390. `overflow` must be `0`.

```js
(() => {
  const d = document, de = d.documentElement, vw = de.clientWidth;
  const near = [...d.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > vw + 1 && r.width < 700; })
    .map(e => { const r = e.getBoundingClientRect(); return e.tagName + '.' + String(e.className || '').slice(0, 22) + ' w=' + Math.round(r.width) + ' L=' + Math.round(r.left) + ' R=' + Math.round(r.right); }).slice(0, 8);
  return JSON.stringify({vw, scrollW: de.scrollWidth, overflow: de.scrollWidth - vw, near}, null, 1);
})()
```

**A3 — structure and form purpose.**

```js
(() => JSON.stringify({
  mains: document.querySelectorAll('main,[role=main]').length,
  skip: [...document.querySelectorAll('a')].slice(0, 3).map(a => a.innerText.trim().slice(0, 22)),
  fields: [...document.querySelectorAll('input,textarea')].filter(i => i.offsetWidth > 0).map(i => i.name + ':' + (i.getAttribute('autocomplete') || '-'))
}, null, 1))()
```

---

## Task template (T2–T8)

Each of these seven tasks applies the same four edits to one file. T1 and T9 add their own steps on top.

### Task N: `<file>`

**Files:** Modify: `<file>` only.
**Interfaces:** Produces nothing other tasks consume — every task is self-contained by design.

- [ ] **Step 1: Reproduce.** Serve (`node serve.js`), open the page, run A1, A2 at 320 and 390, A3. Save the three JSON outputs. If a sub-check already passes, strike it from this task and say so in the commit body.
- [ ] **Step 2: F1 — muted labels.** In the `.tsl-*` block, find every rule setting `color: rgb(141, 141, 149)` or `#8d8d95` on text, and change the value to `rgb(102, 102, 111)` (`#66666f`, 5.68:1 on white). Leave the inert Framer fallbacks alone. Ignore `color:` declarations on borders, dividers and non-text elements.
- [ ] **Step 3: Verify F1.** Re-run A1. Expected: `[]`. If a new pair appears at a different size, fix that rule too rather than lowering the bar.
- [ ] **Step 4: F3 — header at 320.** The nav sizes itself with container queries (`container-type: inline-size` on `.tsl-nav`). Append a block after the existing `@container (max-width: 991px)` block:

  ```css
  @container (max-width: 359px) {
    .tsl-nav_actions { gap: 0.375rem; }
    .tsl-nav_actions .tsl-btn { padding-inline: 0.45rem; font-size: 0.6875rem; }
  }
  ```

  Then run A2 at 320. If `overflow` is still > 0, keep reducing `.tsl-nav_actions`'s footprint (gap, CTA padding-inline) until it is 0 — **but never hide the CTA and never let its label clip.** The target is `scrollWidth === innerWidth` at 320 with the button text intact.
- [ ] **Step 5: F4 — landmark and skip link.**
  1. Add as the **first child of `<body>`**: `<a class="tsl-skip" href="#content">Skip to content</a>`.
  2. Add `id="content" role="main"` to the element that wraps the page's own sections — the container that comes **after** the header and **before** the footer. Do **not** put it on `#main`, which wraps everything.
  3. Append CSS to the `.tsl-*` block:

  ```css
  .tsl-skip { position: absolute; left: -9999px; top: 0; z-index: 100; padding: 0.75rem 1rem;
    background: #fff; color: #0b0b0d; font-family: "Martian Mono", ui-monospace, monospace;
    font-size: 0.75rem; letter-spacing: 0.05em; text-transform: uppercase; text-decoration: none;
    border: 1px solid rgba(11, 11, 13, 0.22); }
  .tsl-skip:focus-visible { left: 0.5rem; top: 0.5rem; outline: 2px solid #2337ff; outline-offset: 2px; }
  ```

  4. Run A3. Expected: `mains: 1`, and `skip[0]` reads `Skip to content`.
- [ ] **Step 6: F7 — footer email field.** Add `autocomplete="email"` to the visible `input[type=email]` in the footer (`name="email"`). Do **not** touch inputs with `autocomplete="one-time-code"` — those are spam traps.
- [ ] **Step 7: Verify the page.** Re-run A1, A2 (320 and 390), A3. Then run `bash .ai/cezar/verify-site.sh` — exit 0. Look at the page at 1280 with your own eyes: the muted labels must still read as secondary, and the nav must look unchanged above 360px.
- [ ] **Step 8: Commit.**

  ```bash
  git add <file>
  git commit -m "fix: raise muted labels to 4.5:1, fit the header at 320, add a main landmark and skip link

  Commit body: the A1/A2/A3 output before and after."
  ```

### Task 1: `index.html`

Everything in the template, plus:

- [ ] **Step 4b: F2 — kill the 69px reflow.** Run A2 at 320 and use its `near` list plus a targeted query to find the box whose right edge lands past the viewport while its siblings stay inside. As of `c82d121` the offenders sit in the stats/byline band (`Documentation and training included`, the founder byline) and in the wordmark marquee. Fix by allowing the box to wrap in the `.tsl-*` layer — `white-space: normal` / `text-wrap: wrap` and `width: 100%` on the offending auto-sized text box — or, where the box is the marquee track, confirm its container clips (`overflow: hidden`) rather than stretching the document. Acceptance: A2 at 320 **and** 390 returns `overflow: 0`.
- [ ] **Step 4c: F5 — heading names.** For the H1 and each H2 whose lines are sibling blocks, the accessible name concatenates without a space. Add a trailing space to the first line's text so the name reads with a sentence break (`Find the bottleneck. ` → "bottleneck. Fix"). Affected headings: the H1, then "Busy shouldn't mean / losing the next job.", "What a week of leaks / actually costs.", "Where's work getting stuck? / Start with that fix.", "Find the problem for free. / Approve the fix before you pay.", "Before you hand over / your time or money.", "Win the work. / Lose the busywork.", "Who this is for. / And who it isn't.", "Know what improved. / Not just what got installed."
- [ ] **Step 4d: F6 — marquee label.** Change `aria-label="Customer logos"` to `aria-label="Service area: towns across the Stateline"` so the group announces what it actually contains.

### Task 9: `subpages/contact.html`

Everything in the template, plus:

- [ ] **Step 6b: F7 — contact form purposes.** Add `autocomplete` to the visible labelled fields only: `first-name` → `given-name`, `last-name` → `family-name`, `email` → `email`, `company` → `organization`. The `message` textarea has no valid token — leave it. There are two rendered variants (desktop and phone) of the same form; update both.
- [ ] **Step 6c.** Re-run A3 and confirm every visible field either has a token or is deliberately token-less.

---

## Task 10: verification sweep (solo, after all merges)

**Files:** none. Read-only.

- [ ] **Step 1:** `git log --oneline` — nine fix commits merged plus the previous work; nothing uncommitted (`git status` shows only `?? .ai/cezar/ui-state.json`).
- [ ] **Step 2:** `bash .ai/cezar/verify-site.sh` — exit 0.
- [ ] **Step 3:** For all nine pages, with the site served: A1 → `[]`; A2 at 320 and 390 → `overflow: 0`; A3 → `mains: 1` and a skip link first.
- [ ] **Step 4:** Keyboard walk on two pages (home, contact): Tab from the top — the skip link appears first, becomes visible, and jumps to the main landmark; the header CTA still shows a 2px `#2337ff` ring.
- [ ] **Step 5:** Report the numbers as a table (page × finding), and list anything that did not reproduce.

---

## Merge order and review

1. T1–T9 in parallel, one cezar worktree each, each ending in its own commit.
2. Human reviews each diff on its own: file scope respected, `.tsl-*` only, no `.framer-*` edits, A1/A2/A3 numbers in the body.
3. Merge in any order — the files do not overlap.
4. T10 after the last merge.

## Risks

| Risk | Mitigation |
| --- | --- |
| **Framer re-export overwrites every fix.** These files are an export; the Framer project is the source of truth. | Mirror each change in Framer (colour value, `.tsl-*` block, content edits) in the same pass, and say so in the commit body. If mirroring is not possible, the `.tsl-*` layer is the only durable place — keep every fix there. |
| **The repo moves under a running task.** Three commits and three new pages landed during the review. | cezar builds from `git HEAD`; start each task from a fresh worktree and re-run step 1. A page that appears later gets its own task. |
| **Fix A1 by lowering the threshold.** | A1 has no threshold knob: the numbers come from the WCAG ratio, not config. |
| **Nine copies drift.** | T10 compares all nine pages against the same three snippets; any page that reports differently is a follow-up task, not a silent pass. |

## Out of scope

Shared-stylesheet extraction, the hydration warning, per-page focus/tap-target re-verification, motion and UI polish, and any copy rewrite beyond F5 and F6. Each is a separate plan.
