# Remaining audit work — subagent mission plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to execute this plan mission by mission. Each mission gets a fresh implementer, a task review, a fix loop, and only then the next mission. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Finish findings 5–15 of the combined UI/CRO/accessibility audit on the Astro site of record, recovering the interrupted colour-token work first, without fabricating proof or emitting unverifiable conversion events.

**Architecture:** Seven sequential missions in one isolated worktree. M0 recovers and commits the uncommitted baseline. M1–M4 are design-system, accessibility, hierarchy and responsive work on existing Astro components and the two stylesheets. M5 adds consent-gated measurement plus a written proof requirement (no invented content). M6 documents and verifies. No new dependencies, no new build step, no framework changes.

**Tech Stack:** Astro 5 (static output), vanilla TypeScript, CSS custom properties, `bash .ai/cezar/verify-site.sh`, `node scripts/site-status.mjs`.

**Spec:** [`UI ISSUES/AUDIT — combined findings.md`](../../../UI%20ISSUES/AUDIT%20—%20combined%20findings.md) rows 5–15, bounded by [`docs/implementation-status-2026-11-21.md`](../../implementation-status-2026-11-21.md) and [`2026-11-21-remaining-ui-cro-work.md`](2026-11-21-remaining-ui-cro-work.md). Where this plan and the audit disagree about *how*, this plan wins and the disagreement is recorded as a ruling.

## Global Constraints

- **Site of record:** Astro `src/`, built to `dist/`. Root `index.html`, `subpages/`, `styles/`, `assets/` and `serve.js` are the legacy Framer export — read-only reference, never edited by a mission.
- **Ports:** site on **4400**; 4321 is the cezar cockpit; 3000 is the legacy export. Before quoting any URL run `node scripts/site-status.mjs --url <url> --expect astro` and require `astro`.
- **Gate for every mission:** `npm run build` succeeds; `bash .ai/cezar/verify-site.sh` prints all checks `ok` with exit 0. A mission that changes `src/` also states what it rendered and what it did not.
- **No fabrication:** never invent testimonials, client names, logos, metrics, GA4 IDs, consent approval, or a Tally submission signal that does not exist.
- **Scope discipline:** no new dependency, no new build step, no framework migration, no typography/font/radius change beyond this plan.
- **Unrelated working-tree edits** to `index.html` stay uncommitted and untouched; no mission stages them.
- **No external side effects:** no `git push`, no merge into another branch, no deployment, no publishing. Commits stay local to the working branch.
- **One implementer at a time.** Parallel implementers are forbidden even across independent missions; they share one checkout and would collide.
- **Commits:** one per mission, message says why the change was made. Never commit `.agents/`, `.claude/`, `skills-lock.json`, `export.log`, `export-report.json`, `node_modules/`, `dist/`.

## Mission control

**M0 runs in the main checkout** (`/Users/forex/clockout-export`, branch `codex/clockout-astro-rebuild`), because its input is uncommitted work that exists only there. **M1–M6 run in one worktree** created after M0's commits:

```bash
git worktree add -b fix/remaining-audit ../clockout-remaining-audit HEAD
```

`Ruling: run M0 in the main checkout — its input is an uncommitted patch that a worktree from HEAD cannot contain; cost if wrong is a duplicated recovery commit, which is reversible.`

`Ruling: the 4400 port pin lives in an uncommitted astro.config.mjs. M0 commits it, otherwise every worktree serves on 4321 and violates the project's URL rule. Cost if wrong: one infrastructure commit the user did not ask for; reversible with git revert.`

**Ledger:** `<repo>/.superpowers/sdd/<plan>/progress.md`, first line `# SDD ledger — plan: docs/superpowers/plans/2026-11-21-subagent-missions-completion.md`. One line per mission on completion: `Mission <N>: complete (commits <base7>..<head7>, review clean)`.

**Per-mission protocol:** record `BASE=$(git rev-parse HEAD)` → dispatch implementer with the mission brief and the report path → implementer implements, runs the gate, commits, self-reviews → controller generates the review package for `BASE..HEAD` → dispatch a fresh reviewer with brief + report + diff → on Critical/Important or spec ❌, resume the implementer (fix loop, max 3 rounds, then adjudicate and record a ruling) → append the ledger line → next mission.

**Model tiers:** M0 standard; M1 and M2 cheap-to-mid (mechanical, exact values given); M3 mid (visual judgement); M4 mid (rendered judgement); M5 mid; M6 cheap-to-mid; the final whole-branch review on the most capable available model.

**Stop and ask only for:** an irreversible/destructive operation, a security-sensitive action, a side effect outside the worktree (merge/push/publish), or a plan so broken every path is a guess. Everything else is a recorded `Ruling:` line and continue.

## Mission graph

```
M0 baseline ──► M1 type+measure ──► M2 FAQ+a11y ──► M3 CTA+elevation ──► M4 responsive ──► M5 measurement+proof ──► M6 docs+final review
```

M1–M4 all edit `site.css`/`system.css`, so they are strictly sequential. M5's analytics file is independent but still runs after M4 to keep one reviewer per diff.

## Review Focus

1. **Colour identity drift** — every legacy alias must resolve within ±2 per RGB channel of the hex it replaced. A token that "looks fine" but shifts `--blue` from `#2337ff` to `#0522FF` changes every button on the site.
2. **Alpha replacement semantics** — `var(--action-primary)14` was 8% blue; the replacement tint must render at 8% over white and over `--wash`, on both the dropdown highlight and the active inspector row.
3. **FAQ state divergence** — `aria-expanded="false"` with a still-exposed answer, or `hidden` set while `aria-expanded="true"`, both regress the a11y work already merged.
4. **Duplicate FAQ ids** — the component builds ids from the array index; two `<Faq>` on one page would produce duplicate `aria-controls` targets.
5. **Measurement honesty** — no network request to any analytics host when `PUBLIC_GA4_ID` is unset, and no `generate_lead` event ever (the Tally iframe exposes no completion signal).

---

## Mission 0 — Recover the interrupted baseline

**Files:**
- Modify: `src/styles/tokens/colors.css`, `src/styles/site.css`, `src/styles/system.css`
- Commit: `astro.config.mjs`, `AGENTS.md`, `serve.js`, `.ai/cezar/skills/superpowers.md`, `.ai/cezar/verify-site.sh`

**Interfaces:**
- Consumes: uncommitted work at HEAD `f038b5c`; the two invalid declarations at `system.css:47` (`.tsl-dd_hl`) and `system.css:180` (`.tsl-in_row.is-active`)
- Produces: a clean tree at a commit where M1–M6 can branch; `--action-tint`; colour ramps that resolve to the pre-existing hexes

**Ruling:** legacy aliases (`--ink`, `--ink2`, `--muted`, `--faint`, `--paper`, `--wash`, `--surface`, `--line`, `--line2`, `--blue`, `--blue2`, `--blue3`) are **kept** as a compatibility layer. Deleting them would touch 100+ references for no user-visible gain. Cost if wrong: one extra indirection to remove later.

- [ ] **Step 1: Inventory before touching anything**

```bash
git status --short
git diff --stat
git show HEAD:src/styles/site.css | sed -n '7,18p'
```

Expected: the interrupted CSS edits, the untracked `src/styles/tokens/` and `UI ISSUES/`, and the six unrelated modified files listed above. Record the output in the report.

- [ ] **Step 2: Commit the infrastructure baseline separately**

```bash
git add astro.config.mjs AGENTS.md serve.js .ai/cezar/skills/superpowers.md .ai/cezar/verify-site.sh
git commit -m "Give every worktree the 4400 pin and the current working instructions"
```

Do **not** add `index.html`; it is reference-only and stays out of mission commits.

- [ ] **Step 3: Fix the two invalid alpha values**

Add to `src/styles/tokens/colors.css` in the semantic role block:

```css
  --action-tint: hsl(234 100% 56.5% / 0.078);
```

Replace both occurrences of `var(--action-primary)14` with `var(--action-tint)` (`system.css:47`, `system.css:180`). Verify no other `)NN` alpha concatenation exists:

```bash
grep -rn "var(--[a-zA-Z-]*)1[0-9]\|var(--[a-zA-Z-]*)0\." src/styles/
```

Expected: no matches.

- [ ] **Step 4: Re-derive the ramps from the hexes they replaced**

The current HSL values do not resolve to their comments: `hsl(233 100% 51%)` is `#0522FF`, not `#2337FF`; `hsl(233 100% 68%)` is `#5C6FFF`, not `#7A8AFF`. Replace the ramp values with these measured equivalents (target hex in the comment is the value from HEAD's `site.css`):

```css
  --neutral-900: hsl(240 8% 5%);        /* #0B0B0D */
  --neutral-700: hsl(240 4.7% 29.2%);   /* #47474E */
  --neutral-600: hsl(240 6.5% 39.4%);   /* #5E5E6B */
  --neutral-500: hsl(240 4.2% 41.8%);   /* #66666F (muted) */
  --neutral-400: hsl(240 4% 44%);       /* #6C6C75 (faint, the AA fix) */
  --neutral-200: hsl(240 6.8% 85.7%);   /* #D8D8DD */
  --neutral-100: hsl(228 20% 95.1%);    /* #F0F1F5 (surface) */
  --neutral-50:  hsl(60 9.1% 95.7%);    /* #F5F5F3 (wash) */
  --neutral-0:   hsl(0 0% 100%);        /* #FFFFFF (paper) */

  --blue-700: hsl(235 82% 42.2%);       /* #1322C4 (was --blue2) */
  --blue-600: hsl(234 100% 50%);        /* no original; hover step only */
  --blue-500: hsl(234 100% 56.5%);      /* #2337FF (was --blue) */
  --blue-400: hsl(234 100% 62%);        /* no original; unused */
  --blue-300: hsl(234 100% 67%);        /* #5767FF (was --blue3) */
```

Keep every semantic-role mapping and the `--action-tint` line unchanged.

- [ ] **Step 5: Prove the ramps still resolve to the original colours**

```bash
node -e '
const hsl=(h,s,l)=>{s/=100;l/=100;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;
const p=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];
return p.map(v=>Math.round((v+m)*255));};
const pairs=[["neutral-900",240,8,5,"0B0B0D"],["neutral-700",240,4.7,29.2,"47474E"],["neutral-500",240,4.2,41.8,"66666F"],["neutral-400",240,4,44,"6C6C75"],["neutral-100",228,20,95.1,"F0F1F5"],["neutral-50",60,9.1,95.7,"F5F5F3"],["blue-500",234,100,56.5,"2337FF"],["blue-700",235,82,42.2,"1322C4"],["blue-300",234,100,67,"5767FF"]];
for(const [n,h,s,l,hex] of pairs){const got=hsl(h,s,l),exp=hex.match(/../g).map(x=>parseInt(x,16));
const d=got.map((v,i)=>Math.abs(v-exp[i]));console.log(n,got.join(","),d.every(x=>x<=2)?"OK":"DRIFT "+d.join("/"));}'
```

Expected: every line `OK`. Any `DRIFT` beyond 2 must be corrected in Step 4, not accepted.

- [ ] **Step 6: Verify the site still builds and serves as Astro**

```bash
npm run build
bash .ai/cezar/verify-site.sh; echo "gate exit: $?"
```

Then, with `npm run preview` running on 4400:

```bash
node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro
```

Expected: `astro`; gate exit 0.

- [ ] **Step 7: Commit**

```bash
git add src/styles/tokens/colors.css src/styles/site.css src/styles/system.css
git commit -m "Finish the interrupted colour tokens so the audit work starts from a clean tree"
```

---

## Mission 1 — Type scale and readable prose (findings 7 and 14)

**Files:**
- Modify: `src/styles/site.css` (`:root` tokens, fixed `font-size` consumers, prose containers at lines ~221, ~274, ~821 and the blog/process copy)
- Modify: `src/styles/system.css` (`.tsl-mono` size, FAQ answer, any fixed size)
- Modify: `src/pages/how-it-works.astro` (~:294), `src/pages/blog/[...slug].astro` (~:49) only if the prose selector lives there

**Interfaces:**
- Consumes: `--space-*` scale and colour tokens from M0
- Produces: `--text-xs|sm|base|md|lg|xl|2xl|3xl`, `--measure`

**Ruling:** `clamp()` display headings (hero, section titles) are **not** converted — they are already fluid and responsive, and the audit's px values predate them. Cost if wrong: the scale is less complete than a purist would want; no visual regression.

- [ ] **Step 1: Add the scale after the spacing scale in `site.css`**

```css
  /* Type scale — 12/14/16/18/20/24/36/56 */
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-md: 1.125rem;
  --text-lg: 1.25rem;
  --text-xl: 1.5rem;
  --text-2xl: 2.25rem;
  --text-3xl: 3.5rem;

  /* Long-form measure — ~34em at body size */
  --measure: 34em;
```

- [ ] **Step 2: Replace fixed sizes with tokens**

In `site.css` and `system.css`, map exact declarations only (no `clamp()`):

| Current | Token |
|---|---|
| `0.625rem` (10px) | `var(--text-xs)` |
| `0.6875rem` (11px) | `var(--text-xs)` |
| `0.9375rem` (15px) | `var(--text-base)` |
| `1.0625rem` (17px) | `var(--text-md)` |
| `1.1875rem` (19px) | `var(--text-lg)` |
| `1.3125rem` (21px) | `var(--text-xl)` |
| `2.25rem` | `var(--text-2xl)` |

Leave `1rem`, `1.125rem`, `1.25rem`, `0.875rem` as they already land on the scale. 10/11px labels growing to 12px and 19px copy to 20px is intended; 21px → 24px is the one jump that can reflow — check it at 320px before committing.

- [ ] **Step 3: Constrain prose at paragraph level**

For each of these four regions — the audit's `site.css:206`, `site.css:806`, `system.css:159` (`.tsl-faq_a`), `how-it-works.astro:294`, `blog/[...slug].astro:49` — find the current selector and apply `max-width: var(--measure)` to the **paragraphs inside it**, not to the layout container:

```css
.prose p,
.tsl-faq_a p,
.post-body p {
  max-width: var(--measure);
}
```

Use the real selector names found in the files; do not invent classes. Containers keep their existing widths.

- [ ] **Step 4: Verify**

`npm run build`, then `bash .ai/cezar/verify-site.sh`, then render `/`, `/how-it-works`, `/blog` and one post at 320, 375, 768 and 1440 plus 200% zoom. Record for each: no clipping, no horizontal scroll, body paragraph ≤ ~600px wide, the 21→24px heading does not collide with its neighbour.

- [ ] **Step 5: Commit**

```bash
git add src/styles/site.css src/styles/system.css src/pages/how-it-works.astro src/pages/blog
git commit -m "Put type and line length on a documented scale so long pages stay readable"
```

---

## Mission 2 — FAQ semantics and orphan labels (findings 11 and 12)

**Files:**
- Modify: `src/components/Faq.astro`, `src/scripts/ui.ts` (the `faq()` function), `src/styles/system.css`, `src/pages/contact.astro:81,86`

- [ ] **Step 1: Give each FAQ instance a unique id prefix**

In `Faq.astro`, derive one prefix per component render:

```astro
const uid = Math.random().toString(36).slice(2, 8);
```

Use `aria-controls={`faq-${uid}-${i}-a`}` and the matching `id`. Keep the existing markup otherwise.

- [ ] **Step 2: Hide the answer natively**

Add the `hidden` attribute to `.tsl-faq_a` in the template. In `ui.ts`, make the handler toggle both:

```ts
const open = item.classList.toggle('is-open');
btn.setAttribute('aria-expanded', String(open));
const answer = item.querySelector<HTMLElement>('.tsl-faq_a');
if (answer) answer.hidden = !open;
```

- [ ] **Step 3: Remove the dead collapse technique**

In `system.css`, delete the `max-height`/`visibility` collapse rules for `.tsl-faq_a` and any transition that depended on them; add:

```css
.tsl-faq_a[hidden] { display: none; }
```

Keep the open-state padding; with `hidden` the animation is gone, which is the accessible default and needs no reduced-motion branch.

- [ ] **Step 4: Delete the two orphan labels**

Remove the `<p>` at `contact.astro:81` ("Existing work") and `:86` ("Based"). Leave the surrounding headings and the "Based in Roscoe…" paragraph intact.

- [ ] **Step 5: Verify**

Build and gate. Then, in a browser on 4400: Tab to a FAQ question, Enter opens it and the answer is in the accessibility tree; Enter closes it and the answer is **absent** (not merely invisible); focus stays on the button; no duplicate `id` values on a page with two FAQ blocks; `Escape` unaffected. Record the observed `aria-expanded` and `hidden` values.

- [ ] **Step 6: Commit**

```bash
git add src/components/Faq.astro src/scripts/ui.ts src/styles/system.css src/pages/contact.astro
git commit -m "Make collapsed FAQ answers truly hidden and drop the unfinished contact labels"
```

---

## Mission 3 — CTA hierarchy and elevation (findings 10 and 13)

**Files:**
- Modify: `src/components/Nav.astro`, `src/components/Footer.astro`, `src/pages/index.astro`, `src/pages/blog/index.astro`, `src/pages/services.astro`, `src/pages/about.astro`, `src/pages/how-it-works.astro`
- Create: `src/styles/tokens/elevation.css`; import it from `src/styles/site.css` after the colour import

**Ruling:** elevation applies only to the two floating surfaces (`.tsl-dd_skin`, `#tslNavPanel`). The 1px-gap grids and hairline borders are the site's visual identity and stay. Cost if wrong: one unused token scale, removable.

- [ ] **Step 1: Add the elevation tokens**

```css
:root {
  --shadow-1: 0 1px 2px rgba(11, 11, 13, 0.06), 0 1px 1px rgba(11, 11, 13, 0.04);
  --shadow-2: 0 6px 16px rgba(11, 11, 13, 0.08), 0 2px 4px rgba(11, 11, 13, 0.05);
  --shadow-3: 0 18px 40px rgba(11, 11, 13, 0.12), 0 6px 12px rgba(11, 11, 13, 0.06);
}
```

- [ ] **Step 2: Apply them where hierarchy is observed**

`.tsl-dd_skin` → `box-shadow: var(--shadow-2)`; `#tslNavPanel` → `box-shadow: var(--shadow-3)`. Nothing else.

- [ ] **Step 3: One solid primary per view**

Audit every `<Btn>` on `/`, `/services`, `/about`, `/how-it-works`, `/blog`. Leave exactly one `primary` per page — the free-look/contact CTA in the hero or the page's main action. Set `variant="secondary"` on nav CTA, footer CTA, blog subscribe and any repeated mid-page CTA. `Btn.astro` already implements `is-secondary`; do not change the component.

Record the count per page in the report: primary = 1.

- [ ] **Step 4: Verify**

Build and gate. Render each edited page at 320 and 1440: exactly one solid button visible; secondary buttons still pass 3:1 against their background; focus rings visible on both variants; the dropdown and mobile panel shadows do not clip at their edges; nothing overlaps the sticky nav.

- [ ] **Step 5: Commit**

```bash
git add src/styles/tokens/elevation.css src/styles/site.css src/styles/system.css src/components src/pages
git commit -m "Give each page one primary action and float the two real overlays"
```

---

## Mission 4 — Responsive and zoom review (finding 15)

**Files:** only the rules the review proves are defective, in `src/styles/site.css` and component/page styles.

**Ruling:** no base-cascade rewrite. Desktop-first syntax is not a user-facing defect; only an observed overflow, clip, unreachable control or broken reading order is fixed. Cost if wrong: the audit's structural recommendation stays unimplemented, documented as deliberate.

- [ ] **Step 1: Build the matrix**

Build, preview on 4400, identify it with `site-status`, then check `/`, `/about`, `/services`, `/how-it-works`, `/contact`, `/blog`, one blog post, `/privacy` at 320, 375, 768, 1024, 1440 and at 200% zoom (CSS zoom on a 1440 viewport is acceptable).

For each route × width record: horizontal scroll yes/no, clipped text yes/no, controls below 24×24 CSS px, nav reachable, reading order sane. Put the matrix in the report.

- [ ] **Step 2: Fix only what the matrix shows broken**

Smallest targeted change per defect (min-width guard, `min-width: 0` on a flex child, `overflow-wrap`, a padding reduction). Do not restructure sections that pass.

- [ ] **Step 3: Re-run the affected cells** and record before/after per changed rule.

- [ ] **Step 4: Gate and commit**

```bash
npm run build && bash .ai/cezar/verify-site.sh
git add src/styles src/pages src/components
git commit -m "Fix the viewport defects the responsive matrix actually found"
```

---

## Mission 5 — Measurement and honest proof (findings 8 and 9)

**Files:**
- Create: `src/scripts/analytics.ts`
- Modify: `src/layouts/Base.astro` (one import), `src/pages/contact.astro` only if the Tally wrapper lacks a hook
- Create: `docs/cro/proof-requirements.md`

**Interfaces:**
- Produces: `initAnalytics()` — no-op unless `import.meta.env.PUBLIC_GA4_ID` is a non-empty string; events `cta_click`, `form_start`; never `generate_lead`

- [ ] **Step 1: Write the gated module**

```ts
const id = import.meta.env.PUBLIC_GA4_ID;

export function initAnalytics() {
  if (!id) return;
  // inject gtag script once, then delegate:
  // - click on a.tsl-btn            -> 'cta_click', { label, href, page }
  // - first focusin/pointerdown in [data-tally] -> 'form_start', { page }
}
```

Rules the body must obey: inject the script only when `id` exists; guard against double-binding; `form_start` fires at most once per page view; there is no `generate_lead` path at all.

- [ ] **Step 2: Wire it**

Call `initAnalytics()` from the existing inline module script in `Base.astro`, after `import '../scripts/ui.ts'`. If `/contact`'s Tally embed has no wrapper element, add `data-tally` to the existing container — no other markup change.

- [ ] **Step 3: Write the proof requirements**

`docs/cro/proof-requirements.md` must state, without invented examples: what to collect (2–3 named clients, the specific result with a number and timeframe, written permission to publish, logo rights), where each would be rendered (beside the primary CTA on `/`, beside the form on `/contact`), what "verified" means (client-confirmed quote + metric), and that until then **nothing is rendered** — no placeholder, no anonymised "results", no stock logos.

- [ ] **Step 4: Verify honestly**

Build twice: without `PUBLIC_GA4_ID` (expect zero requests to `googletagmanager.com`/`google-analytics.com`, no console error) and with a dummy `PUBLIC_GA4_ID=G-TEST123` (expect one `collect` request per `cta_click`, one per `form_start`, none for a page load without interaction, and no `generate_lead`). Record both transcripts in the report.

- [ ] **Step 5: Commit**

```bash
git add src/scripts/analytics.ts src/layouts/Base.astro src/pages/contact.astro docs/cro/proof-requirements.md
git commit -m "Make funnel measurement opt-in and record what real proof would require"
```

---

## Mission 6 — Documentation and whole-branch verification

**Files:**
- Modify: `docs/implementation-status-2026-11-21.md` (append a dated section; do not rewrite the historical record)
- Modify: `UI ISSUES/AUDIT — combined findings.md` — add a status column or a trailing status block only; do not alter the observations

- [ ] **Step 1: Record outcomes per finding**

For 5–15, one line each: implemented (commit) / deliberate exception (reason) / blocked (what is missing). Include the token inventory (`--space-*`, `--text-*`, `--measure`, `--shadow-*`, `--action-tint`), the event definitions and their verification evidence, and the proof requirement pointer.

- [ ] **Step 2: Run the full gate on the final tree**

```bash
npm run build
bash .ai/cezar/verify-site.sh; echo "gate exit: $?"
npm run preview &   # then:
node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro
```

Expected: build succeeds, gate exit 0, `astro`.

- [ ] **Step 3: Controller final review**

Dispatch the whole-branch review on the most capable model against the full `M0..HEAD` diff. One fix wave maximum; unresolved findings are recorded with a ruling, never silently dropped.

- [ ] **Step 4: Commit and hand over**

```bash
git add docs "UI ISSUES/AUDIT — combined findings.md"
git commit -m "Record what the audit implementation actually delivered and what it deferred"
```

Then use `superpowers:finishing-a-development-branch`. **Do not** merge `fix/remaining-audit` into `codex/clockout-astro-rebuild` without the user's explicit instruction; leave the branch, commits and ledger in place and report the exact range.

---

## Definition of done

- M0–M6 each have a ledger line naming their commit range and a clean or adjudicated review.
- `bash .ai/cezar/verify-site.sh` exits 0 on the final tree; `site-status` says `astro` for the 4400 URL.
- Findings 5, 6, 7, 10, 11, 12, 13, 14, 15 are implemented or carry a written deliberate-exception ruling; 8 and 9 carry either a verified gated implementation or a documented blocker.
- No fabricated proof, no guessed measurement ID, no `generate_lead`, no new dependency, no touched legacy export.
- The final report states plainly which routes and widths were rendered and which were not.
