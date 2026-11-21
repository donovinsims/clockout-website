# Repo rescue, ship-readiness, and cleanup — implementation plan

> **For execution:** Use `superpowers:executing-plans` in this session. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Protect the unpushed Astro work, close every remaining P1 audit defect, reconcile the audit docs and stale branches, and produce a deployable cutover branch and PR.

**Architecture:** One sequential branch (`codex/clockout-astro-rebuild`) with one commit per logical fix. At the end, a separate `astro-cutover` branch is created from `origin/main` and given the codex tree as a single commit, so production history is preserved and Vercel can build a normal fast-forward. No merge, domain move, or production deploy happens without separate approval.

**Tech Stack:** Astro 5 (static output), vanilla TypeScript, CSS custom properties, `bash .ai/cezar/verify-site.sh`, `node scripts/site-status.mjs`.

**Spec:** `UI ISSUES/AUDIT — combined findings.md` (findings numbered 1–15; the plans use this numbering). `CLOCKOUT-AUDIT.md` is a later re-audit with different numbering and is context, not the task list.

## P2 on hold

Do not touch: customer proof/testimonials, Tally field reduction, price anchor, end-of-article CTAs, blog titles/case, card line-height, footer self-link, hover gating. P2 needs business input and is explicitly deferred.

## Locked decisions

- **Measurement:** remove the dead `form_start`; listen for Tally's official `Tally.FormSubmitted` postMessage (origin `https://tally.so`, formId `e5QDAO`), emit `form_submit`; keep `cta_click`; never emit `generate_lead`; `PUBLIC_GA4_ID` stays unset. Enabling measurement needs a separate consent/privacy decision.
- **320 comparison:** keep table semantics; add a labelled, focusable scroll region and a visible cue. No sticky first column — at 320 it would cover most of the viewport.
- **Cutover:** one commit on `astro-cutover` from `origin/main` whose tree equals `codex/clockout-astro-rebuild`; production history preserved. No merge or domain move without approval.
- **Constraints:** no new dependency, no new build step, no framework change. The legacy export is untouched except the committed build marker.

## Phase 0 — protect

- [ ] **0.1 Commit the audit record.** Save this plan at `docs/superpowers/plans/2026-11-21-repo-rescue-and-shipping.md`. Commit `UI ISSUES/` (audit + six PNGs), this plan, `docs/superpowers/plans/2026-11-21-remaining-ui-cro-work.md`, and the superseded note in `2026-11-21-ui-system-and-cro.md`. Commit message: `Record the audit of record and the remaining-work handoff`.
- [ ] **0.2 Commit the legacy marker.** `index.html` adds `<meta name="clockout-build" content="legacy-export">`; `site-status --expect legacy` needs it. Commit `index.html` alone: `Mark the legacy export so the site gate can identify it`.
- [ ] **0.3 Tag and push.** `git tag -a astro-rebuild-2026-11-21 -m "Astro site of record before cutover"`, then push `codex/clockout-astro-rebuild` and the tag. Approval authorizes these pushes only — not a merge, domain move, or production deploy.

## Phase 1 — remaining shipping defects

Each task ends with `npm run build && bash .ai/cezar/verify-site.sh`, a rendered check on 4400, and one commit.

- [ ] **1.1 Last contrast failures** — `src/styles/site.css`: `.night .sec_aside { color:#b9b9c0; }` (10.08:1 on `#0B0B0D`); `.news input[type='email'], .footer_news input[type='email'] { border-color:#8d8d95; }` (3.29:1 on white). Verify computed colors. Commit `Raise the last failing contrast pairs above AA`.
- [ ] **1.2 Homepage stack at 320** — `src/styles/system.css`: at `max-width:900px`, `.tsl-stack` one column with `gap:2rem`, `.tsl-stack_visual{display:none}`, `.tsl-stack_item{min-height:auto;padding-block:1.5rem}`. Verify at 320: one column, paragraph at least 280px wide, no horizontal scroll. Commit `Give the homepage stack a real phone layout`.
- [ ] **1.3 Services inspector at 320** — `src/styles/system.css`: at `max-width:900px`, `.tsl-in` one column; rows `grid-template-columns:minmax(0,1fr) auto` with areas `"name ms"` / `"track track"`; hide `.tsl-in_head`; rows get a bottom border; allow `.tsl-in_name span:last-child` to wrap. Verify at 320: name track not 0, no clipped names, detail full width. Commit `Give the services inspector a readable phone layout`.
- [ ] **1.4 Comparison at 320** — `src/pages/how-it-works.astro`: `.compare_scroll` gets `role="region"`, `aria-label="Plan comparison, scroll horizontally"`, `tabindex="0"`; a visible `Scroll to compare →` cue at `max-width:900px`; visible focus ring; keep the 640px table and `overflow-x:auto`. Verify at 320: cue visible, scroller focusable, all columns reachable. Commit `Make the comparison table discoverable on a phone`.
- [ ] **1.5 Social card** — temporary minimal Astro route renders a 1200×630 branded card; screenshot it to `public/img/og-clockout.png`; delete the route. `Base.astro` adds `og:image:alt`, `og:image:width` 1200, `og:image:height` 630, `twitter:image`. Verify the PNG is 200 and 1200×630, and no temp route is in `dist`. Commit `Add the social card the metadata already points at`.
- [ ] **1.6 Motion and live count** — `Marquee.astro`, `ui.ts`, `system.css`: visible Pause/Play button with `aria-pressed`, 44px minimum target, toggling `.tsl-marquee_track.is-paused{animation-play-state:paused}`; hide the button under `prefers-reduced-motion` because motion is already stopped. `blog/index.astro`: `role="status" aria-live="polite"` on `.filter_count`. Verify keyboard toggle, label change, and filter count announcement. Commit `Give the marquee a pause control and announce filter counts`.
- [ ] **1.7 Measurement** — `src/scripts/analytics.ts`: remove `[data-tally]` focusin/pointerdown listeners; add one `window` message listener accepting only `https://tally.so`, `Tally.FormSubmitted`, and formId `e5QDAO`, emitting `form_submit` once per page view; keep `cta_click`; early-return without `PUBLIC_GA4_ID`; no `generate_lead`. Add `docs/cro/measurement.md`: off by default, enabling needs consent/privacy approval, `form_submit` is a real submission not a qualified lead. Verify with a synthetic `MessageEvent` (no real submission): one event for the right payload, none for the wrong origin/form, no analytics request when the env var is unset. Commit `Measure real Tally submissions and remove the dead form-start event`.
- [ ] **1.8 Rendered matrix and status** — `docs/implementation-status-2026-11-21.md`: routes `/`, `/about`, `/services`, `/how-it-works`, `/contact`, `/blog`, one post, `/privacy`, `/404` at 320/375/768/1440 (and 720 as the 200% proxy); record horizontal scroll, clipping, controls, reading order; keyboard pass for nav dropdown, mobile panel, FAQ, marquee, filters, comparison scroller. Append a dated section, correct the finding-15 and type-scale claims, and state what was not checked. Commit `Record the rendered verification of the remaining audit findings`.

## Phase 2 — docs and cleanup

- [ ] **2.1 Audit of record** — declare the 15-finding `UI ISSUES/AUDIT — combined findings.md` the task spec; add a banner to `CLOCKOUT-AUDIT.md` that it is a later re-audit with different numbering; add an "Audit of record" section to `AGENTS.md` linking audit, status, and plan. Commit `Make the audit of record and its numbering unambiguous`.
- [ ] **2.2 Worktrees** — remove only the four clean `.ai/cezar/worktrees/*` checkouts after checking `git status --porcelain` in each; `git worktree prune`. Leave the external t3/opencode worktrees alone.
- [ ] **2.3 Branches** — tag `archive/cez-c8b40995` (four unique legacy-design commits), delete `cez/*` after their worktrees are removed, and delete `afk/2026-11-19` if not checked out. Leave `main`, `codex/*`, `astro-cutover`, external t3/fix worktrees, and all remote branches.
- [ ] **2.4 Cutover doc** — `docs/vercel-cutover.md`: remove the "no git remote" claim; document the codex history plus the `astro-cutover` PR branch, Node 22, preview checks, and the no-merge/no-domain-move rule. Commit `Record the real remote and cutover branch model`.

## Phase 3 — cutover branch and PR

- [ ] **3.1** `git fetch origin`; `git worktree add .ai/cezar/worktrees/astro-cutover -b astro-cutover origin/main`.
- [ ] **3.2** In that worktree: `git read-tree -u --reset codex/clockout-astro-rebuild`; review `git status`; commit `Rebuild the live site in Astro on top of production history`; verify `git diff --quiet codex/clockout-astro-rebuild astro-cutover`.
- [ ] **3.3** Push `astro-cutover`; open a PR to `main` (`gh pr create` if authenticated, otherwise output the compare URL); let Vercel build the preview if configured; check the Astro marker, routes, CSS, OG image, and 404; remove the temp worktree. Stop before merge, domain move, or production deploy.

## Verification

Every source task: `npm run build`, `bash .ai/cezar/verify-site.sh` (11/11), and `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro`. Final: clean `git status`, matrix recorded, PR open, P2 untouched. Rollback: tags `legacy-live` and `astro-rebuild-2026-11-21`; no force-push. Done when Phases 0–3 are complete and the PR is reviewable.
