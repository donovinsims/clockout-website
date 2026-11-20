# T1 — `index.html`

Self-contained brief. You are implementing task T1 of `docs/superpowers/plans/2026-11-20-interface-fixes.md` (read it if you want the reasoning; this brief has everything you need).

**Repo:** `clockout-export`, a static Framer export. `node serve.js` serves it on http://127.0.0.1:3000. No build step, no framework at runtime, no test suite.

## You own exactly one file

`index.html`. Every other file in this worktree is read-only for you. Never touch `.agents/`, `.claude/`, `skills-lock.json`, `export.log`, `export-report.json`.

## Constraints

- **No new dependencies, no build step.** Verification is your browser plus `bash .ai/cezar/verify-site.sh`.
- **CSS fixes go in the hand-written `.tsl-*` layer**, or a new block appended after it. Never edit a `.framer-*` generated rule in place — a Framer re-export regenerates those and drops the change.
- **Do not touch the `#8d8d95` Framer fallbacks.** They are `var(--token-…, #8d8d95)` fallbacks and the token resolves to `#66666f`, so they never render. Only `.tsl-*` rules that set `rgb(141, 141, 149)` directly are live.
- Commit at the end, with a message saying *why*.

## What to fix

### F1 (HIGH) — muted labels fail contrast

`.tsl-logos_label` at `index.html:701` sets `color: rgb(141, 141, 149)` at 11px: **3.29:1** on white, needs 4.5:1.

Change every `.tsl-*` text rule using `rgb(141, 141, 149)` or `#8d8d95` to `rgb(102, 102, 111)` (`#66666f`, 5.68:1). Ignore `color:` on borders, dividers and icons.

### F2 (HIGH) — the page scrolls sideways at 320px

`scrollWidth` is 389 against a 320 viewport (69px). Find the box whose right edge lands past the viewport while its siblings stay inside — as of HEAD the offenders are the auto-sized stats label ("Documentation and training included"), the founder byline, and the wordmark marquee.

Fix in the `.tsl-*` layer: let the offending text box wrap (`white-space: normal`, `text-wrap: wrap`, `width: 100%`), and for the marquee confirm its container clips (`overflow: hidden`) instead of stretching the document. Acceptance: overflow 0 at **320 and 390**.

### F3 (MEDIUM) — header overflows 320 by 5px

The action cluster ends at x=325. The nav sizes itself with container queries (`container-type: inline-size` on `.tsl-nav`). Append:

```css
@container (max-width: 359px) {
  .tsl-nav_actions { gap: 0.375rem; }
  .tsl-nav_actions .tsl-btn { padding-inline: 0.45rem; font-size: 0.6875rem; }
}
```

Then measure at 320. If still > 0, keep reducing the cluster's footprint until it is 0 — **but never hide the CTA and never let its label clip.**

### F4 (MEDIUM) — no main landmark, no skip link

1. First child of `<body>`: `<a class="tsl-skip" href="#content">Skip to content</a>`
2. `id="content" role="main"` on the element that wraps the page's own sections — **after** the header, **before** the footer. Never on `#main`, which wraps everything.
3. Append:

```css
.tsl-skip { position: absolute; left: -9999px; top: 0; z-index: 100; padding: 0.75rem 1rem;
  background: #fff; color: #0b0b0d; font-family: "Martian Mono", ui-monospace, monospace;
  font-size: 0.75rem; letter-spacing: 0.05em; text-transform: uppercase; text-decoration: none;
  border: 1px solid rgba(11, 11, 13, 0.22); }
.tsl-skip:focus-visible { left: 0.5rem; top: 0.5rem; outline: 2px solid #2337ff; outline-offset: 2px; }
```

### F5 (MEDIUM) — heading names run together

The H1 and eight H2s split across sibling blocks, so the accessible name reads "Find the bottleneck.**F**ix the process." Add a trailing space to the first line's text, so the name reads with a sentence break. Headings:

- H1 "Find the bottleneck. / Fix the process. Automate the rest."
- "Busy shouldn't mean / losing the next job."
- "What a week of leaks / actually costs."
- "Where's work getting stuck? / Start with that fix."
- "Find the problem for free. / Approve the fix before you pay."
- "Before you hand over / your time or money."
- "Win the work. / Lose the busywork."
- "Who this is for. / And who it isn't."
- "Know what improved. / Not just what got installed."

### F6 (MEDIUM) — marquee announces the wrong thing

`aria-label="Customer logos"` wraps the marquee of towns. Change it to `aria-label="Service area: towns across the Stateline"`.

### F7 (MEDIUM) — footer email field

Add `autocomplete="email"` to the visible footer `input[type=email]` (`name="email"`). **Do not** touch inputs carrying `autocomplete="one-time-code"` — those are spam traps.

## Verify

Paste into the browser console with the page open. `serve.js` is already running or start it with `node serve.js`.

**A1 — contrast (must print `[]`)**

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

**A2 — reflow (run at 320 and at 390; `overflow` must be `0`)**

```js
(() => {
  const d = document, de = d.documentElement, vw = de.clientWidth;
  const near = [...d.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > vw + 1 && r.width < 700; })
    .map(e => { const r = e.getBoundingClientRect(); return e.tagName + '.' + String(e.className || '').slice(0, 22) + ' w=' + Math.round(r.width) + ' L=' + Math.round(r.left) + ' R=' + Math.round(r.right); }).slice(0, 8);
  return JSON.stringify({vw, scrollW: de.scrollWidth, overflow: de.scrollWidth - vw, near}, null, 1);
})()
```

**A3 — structure (must show `mains: 1`, skip link first, `email:email`)**

```js
(() => JSON.stringify({
  mains: document.querySelectorAll('main,[role=main]').length,
  mainContainsNav: (() => { const m = document.querySelector('[role=main]'); return m ? m.contains(document.querySelector('.tsl-nav')) : null; })(),
  skip: [...document.querySelectorAll('a,button')].slice(0, 3).map(a => (a.innerText || '').trim().slice(0, 22)),
  fields: [...document.querySelectorAll('input,textarea')].filter(i => i.offsetWidth > 0).map(i => i.name + ':' + (i.getAttribute('autocomplete') || '-'))
}, null, 1))()
```

## Done means

- A1 prints `[]`.
- A2 prints `overflow: 0` at 320 **and** 390.
- A3 prints `mains: 1`, `mainContainsNav: false`, a skip link in the first three focusables, `email:email`.
- `bash .ai/cezar/verify-site.sh` exits 0.
- You looked at the page at 1280: muted labels still read as secondary, nav unchanged above 360px.
- One commit on your branch touching `index.html` only, with the before/after A1/A2/A3 JSON in the body.

## Report back

The commit SHA, the three JSON outputs before and after, and anything you chose not to change with the reason.
