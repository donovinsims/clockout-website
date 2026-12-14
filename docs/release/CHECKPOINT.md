# Recovery and production checkpoint

December 14, 2026 · [PR #30](https://github.com/donovinsims/clockout-website/pull/30) merged with both original histories on explicit owner authorization.

- Accepted PR head: `1630b6845610286225055a9320efa998be2caa8e`; measured source: `f91618b20e5e1374ca58c5d5b905fdc964a1630b`. The inherited Mac worktrees and stashes remain untouched.
- The actual merge is `f2df7ffe7801ee077b878d3004cdfef9c5b5c8fc`. Vercel deployment `dpl_3ghUbpw9Ps9eDmCs5XGEDwVKXsZ1` is READY and is the verified deployment serving `clockout.us`. Previous rollback deployment is `dpl_2xQH9KSgytusK2TTMNayhoAv8hMV`. No rollback was needed.
- 11 production smoke checks passed from the Mac. The real production consent UI was run in normal Chrome with PostHog ingestion mocked, without writing synthetic events to the live project. Tally and Whop paths were read-only; no record, account, subscriber or email was created.
- GitHub recognized both original PRs as merged by ancestry. No separate merge, manual closure, branch removal or stash change.
- See [release report](acceptance-2026-12-14.md), [production smoke](evidence/production-smoke.json), [production laboratory performance](evidence/production-performance.json), [pre-merge consent](evidence/consent.json), and [pre-merge layout](evidence/render.json).
- Follow-ups requiring separate approval or later real-user data: one real Tally delivery check, one Whop activation and membership attribution check, a live newsletter confirmation check, physical-mobile and full screen-reader testing, and field performance assessment. Do not initiate another production deployment for this evidence update.
