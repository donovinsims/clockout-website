# Recovery checkpoint

> **Historical, December 14, 2026.** Superseded by the Dec 15 restore and PR #37; see [current state](../current-state.md) and the [Dec 15–17 handoff](../handoff-2026-12-15-to-17.md). Do not act on the approval gate below as written.

Updated December 14, 2026 · integrated release [PR #30](https://github.com/donovinsims/clockout-website/pull/30). Stop at the owner approval gate; do not merge, deploy, close source PRs or submit live provider tests without authorization.

- Mac-only recovery: both original worktrees inspected and left intact; 48 unstaged tracked and six untracked recovery files accounted for from a private backup. Isolated candidate based on fetched PR head `577a79e`; `34b12e1`, `63932b3` and `3de5558` are preserved as ancestors.
- Measured production source: `f91618b20e5e1374ca58c5d5b905fdc964a1630b`. The synced review branch can gain evidence-only commits without changing that measured source. The PR records the reviewed head.
- Completed: 12 unit tests, clean Astro diagnostics, 30 HTML pages, catalog, both 23-check gates, 150 automated layout checks, 23 scripted journeys and seven local mocked-network consent scenarios. The consent pass exercised the built SDK and pinned replay recorder, including decline, withdrawal, opt-in, host restriction, diagnostic masking and conversion event handling.
- Production remains on the pre-release deployment. Tally and Whop public paths rendered; no new receipt, newsletter confirmation, or Whop signup was sent. Prior delivery evidence is not evidence of current end-to-end delivery. Physical-device and full screen-reader tests remain follow-ups.
- Evidence and exact next steps: [acceptance report](acceptance-2026-12-14.md), [consent](evidence/consent.json), [journeys](evidence/journeys.json), [layout](evidence/render.json), and [historical lab performance](evidence/performance.json).
