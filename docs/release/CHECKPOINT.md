# Recovery checkpoint

Last updated: 2026-12-14

## State

- Branch: `release/clockout-final-recovery`
- Head: `9314c7c` (evidence commit)
- Measured source candidate: `be7db5e`; source and configuration are identical between the two
- Base: `main` at `3de5558`
- Integrated: PR #29 `34b12e1`, PR #28 `63932b3`, merged with `721d53c` (`--no-ff`)
- Release PR: #30, open, draft, mergeable

## Completed

- Ancestry verified: `3de5558`, `34b12e1` and `63932b3` are ancestors of the candidate.
- `npm ci`, production build (30 pages), catalog guard (7 offers, 2 care plans).
- Full gate 23/23 in preview mode and 23/23 in production mode.
- Layout matrix: 150 checks across 30 routes and five widths, no findings.
- Fourteen desktop and mobile captures reviewed.
- Performance comparison against `3de5558`: three cold runs per route and profile, no regression, CLS 0.
- Functional journeys: navigation, dropdown, mobile menu, skip link, pricing terms, Tally attribution, Whop links, FAQ, sticky join, sitemap, RSS, reduced motion.
- Evidence written under `docs/release/`.
- Harnesses tracked as `scripts/release-audit.mjs` and `scripts/manual-checks.mjs`.

## Remaining

1. Consent pass on `clockout.us` (or local with `PUBLIC_POSTHOG_LOCAL_TEST=true`): no request before choice, none after decline, none after withdrawal, one pageview after allow.
2. Optional authorized Tally submission and real Whop signup.
3. Physical device and assistive-technology pass.
4. Owner authorization to merge, deploy and close PR #28 / PR #29.

## Blockers

- The VM browser cannot open `localhost` and the preview host is not `clockout.us`, so the hostname-gated consent runtime cannot be exercised here.
- Chromium system libraries are missing and there is no root, so the tracked harnesses ran through the cloud browser instead.

## Evidence

- `docs/release/acceptance-2026-12-14.md` — acceptance report, gates, release and rollback sequence.
- `docs/release/evidence/render.json` — layout matrix summary.
- `docs/release/evidence/performance.json` — baseline and candidate runs.
- `docs/release/evidence/journeys.json` — functional results and unverified items.
- `docs/release/evidence/screenshots/` — 14 captured views.

## Next action

Run the consent pass from the Remaining list, then have the owner authorize the merge commit in §9 of the acceptance report.
