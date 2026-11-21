# Fix the four HIGH accessibility blockers — 2026-11-20

## Context

The combined audit at `/Users/forex/clockout-export/UI ISSUES/AUDIT — combined findings.md` (§2 rows 1–4) found four HIGH-severity blockers in the Astro site of record. Three are source-verified: faint text fails WCAG AA contrast, nav links are pointer-only, and inactive stack body text is washed out by `opacity:.35`. This plan fixes exactly those four and nothing else. The remaining findings (design-system scale, analytics, social proof, button weight, FAQ exposure, copy) are out of scope.

There is no test suite in this repo. Each task therefore uses a concrete shell assertion as its RED→GREEN gate, followed by `npm run build`. The full site gate (`verify-site.sh`, served-route check) runs once after all three tasks.

Source of truth: the audit rows 1–4 above. No separate spec file exists; the audit is the authority.

## Global Constraints

- The site of record is the Astro app in `src/`. Do **not** touch root `index.html`, `subpages/`, `styles/`, `assets/`, `serve.js`, or anything about port 3000 — that is the legacy reference export.
- No new dependencies, frameworks, build steps, or test framework.
- Preserve progressive enhancement: with JavaScript disabled, every nav link must still exist in the DOM and be reachable. `inert` is applied only by JS, never hard-coded in markup.
- Faint-text replacement value is exactly `#6c6c75`. Do not substitute another hex value.
- Keep existing `aria-expanded`, `aria-hidden`, `aria-controls`, and hover/focus/escape behaviour intact unless a step explicitly changes it.
- One commit per task. Commit messages explain *why* the change was made, not just what changed.
- Never commit `.agents/`, `.claude/`, `.superpowers/`, `node_modules/`, `dist/`, or `export.log`.

---

## Task 1 — Raise faint text to WCAG AA contrast (audit #1)

**Files:** `src/styles/site.css`, `src/styles/system.css`, `src/components/Footer.astro`, `src/pages/index.astro`, `src/pages/how-it-works.astro`

The token `--faint: #8d8d95` measures 3.29:1 on white (AA needs 4.5:1 for the small labels it styles). It is also duplicated as a raw `#8D8D95` literal in 14 places. Redefine the token to a value that clears 4.5:1 on white, `--wash`, and `--surface`, and make every consumer use the token so there is one place to change it.

### Steps

1. RED gate — run both commands and record that they fail the criteria:
   ```
   grep -RniE '8d8d95' src/ | wc -l
   ```
   Expected before the fix: `15`.
   ```
   node -e 'const lin=c=>{c/=255;return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4)};const L=h=>{const[r,g,b]=h.match(/../g).map(x=>parseInt(x,16));return 0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b)};const R=(a,b)=>{const x=L(a),y=L(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)};for(const bg of ["ffffff","f5f5f3","f0f1f5"])console.log(bg,R("8d8d95",bg).toFixed(2))'
   ```
   Expected before the fix: all three ratios below `4.50`.

2. In `src/styles/site.css`, change only the token on line 10:
   ```
     --faint: #6c6c75;
   ```
   Do not change `--muted` or any other token.

3. Replace every raw `#8D8D95` literal with `var(--faint)` in these exact places:
   - `src/styles/system.css` lines 67, 78, 122, 139, 170, 177, 189, 191, 195, 199, 208 — `color:#8D8D95` → `color:var(--faint)`.
   - `src/components/Footer.astro` line 89 — inline `style="color:#8D8D95"` → `style="color:var(--faint)"`.
   - `src/pages/index.astro` line 225 — `fill={i === 3 ? '#fff' : '#8D8D95'}` → `fill={i === 3 ? '#fff' : 'var(--faint)'}`.
   - `src/pages/how-it-works.astro` line 159 — `fill={i === 2 ? '#fff' : '#8D8D95'}` → `fill={i === 2 ? '#fff' : 'var(--faint)'}`.

4. GREEN gate — run all three:
   ```
   grep -RniE '8d8d95' src/ | wc -l
   ```
   Expected: `0`.
   ```
   node -e 'const lin=c=>{c/=255;return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4)};const L=h=>{const[r,g,b]=h.match(/../g).map(x=>parseInt(x,16));return 0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b)};const R=(a,b)=>{const x=L(a),y=L(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)};for(const bg of ["ffffff","f5f5f3","f0f1f5"])console.log(bg,R("6c6c75",bg).toFixed(2))'
   ```
   Expected: all three ratios `>= 4.50`.
   ```
   npm run build
   ```
   Expected: exits 0, reports 26 pages built.

5. Commit with a message explaining that faint small text now meets AA and all consumers share one token.

---

## Task 2 — Make nav paths keyboard-reachable (audit #2 and #3)

**Files:** `src/components/Nav.astro`, `src/scripts/ui.ts`

Three links carry a hard-coded `tabindex="-1"`, so they stay outside the tab order even when their panel is open. The collapsed mobile panel and collapsed mobile sublists are clipped with `grid-template-rows:0fr`/`overflow:hidden` but remain focusable. Fix: delete the static `tabindex="-1"` and let JS toggle native `inert` on closed panels. With JS off, the links remain plain anchors in DOM order.

### Steps

1. RED gate:
   ```
   grep -c 'tabindex="-1"' src/components/Nav.astro
   ```
   Expected before: `3`.
   ```
   grep -c 'inert' src/scripts/ui.ts
   ```
   Expected before: `0`.

2. In `src/components/Nav.astro`, remove the three `tabindex="-1"` attributes from the desktop dropdown links (line 162), the desktop feature link (line 175), and the mobile submenu links (line 212). Change nothing else in this file.

3. In `src/scripts/ui.ts` `nav()`:
   - Add a small helper, e.g. `const setInert = (el: Element | null, on: boolean) => el?.toggleAttribute('inert', on);`
   - On init, call `setInert` on every `.tsl-dd_panel`, every `.tsl-dd_mlist`, and `#tslNavPanel` with `true` (all start collapsed).
   - In `showPanel(id)`: when a panel is turned on, `setInert(panel, false)`; for every other panel `setInert(p, true)`.
   - In `hide()`: `setInert(p, true)` for every `.tsl-dd_panel`.
   - In the mobile toggle handler: after computing `isOpen`, `setInert($('#tslNavPanel', root), !isOpen)`.
   - In the `.tsl-dd_mrow` click handler: after computing the new state, `setInert(list, wasOpen)` — a list that just became open gets `inert` removed, a list that just closed gets it added.
   - In the mobile `Escape` handler, after removing `is-open`, set `inert` back on `#tslNavPanel`.
   - Do not add or change any `aria-*` attribute beyond what already exists.

4. GREEN gate:
   ```
   grep -c 'tabindex="-1"' src/components/Nav.astro
   ```
   Expected: `0`.
   ```
   grep -c 'inert' src/scripts/ui.ts
   ```
   Expected: `>= 5` (helper plus every state transition listed above).
   ```
   npm run build
   ```
   Expected: exits 0, 26 pages built.

5. Commit with a message explaining that closed nav regions are removed from the tab order with inert so open paths are keyboard-reachable while the no-JS markup stays intact.

---

## Task 3 — Restore contrast on inactive stack items (audit #4)

**File:** `src/styles/system.css`

`.tsl-stack_item{... opacity:.35}` drops the body text of every inactive stack item to roughly 1.4–2.3:1. The existing top border and blue active number already encode state; full-opacity text is the fix.

### Steps

1. RED gate:
   ```
   grep -c 'opacity:\.35' src/styles/system.css
   ```
   Expected before: `1`.

2. On line 136, delete `opacity:.35;` and the trailing `transition:opacity .5s cubic-bezier(.2,.7,1,1)` from `.tsl-stack_item`. On line 138, delete the now-redundant `.tsl-stack_item.is-active{opacity:1}` rule. Keep line 137 (`:first-child` border) and line 140 (`.is-active .tsl-stack_num{color:#2337FF}`) exactly as they are. Do not change `ui.ts` — the `is-active` class still drives the blue number.

3. GREEN gate:
   ```
   grep -c 'opacity:\.35' src/styles/system.css
   ```
   Expected: `0`.
   ```
   npm run build
   ```
   Expected: exits 0, 26 pages built.

4. Commit with a message explaining that inactive stack copy is no longer dimmed below AA contrast and state is carried by the border and active number.

---

## Final verification (controller, after all three tasks)

- `npm run build`
- `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro` on a preview started from `dist/`
- `bash .ai/cezar/verify-site.sh`
- Whole-branch review from the SDD review package, covering only these four blockers and the global constraints.

Unverified by source-level checks and called out in the final report: real keyboard tab order in a rendered browser, 320px/200% zoom, focus-ring visibility, and computed accessibility tree.
