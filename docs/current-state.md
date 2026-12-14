# Clockout website: current state

Verified December 14, 2026 (America/Chicago). This page is the starting point for website work. Clockout is a founder-led operations and AI consultancy serving established local businesses in the Stateline. The site is in maintenance, not redesign.

| Area | Current baseline |
| --- | --- |
| Production | [clockout.us](https://clockout.us) served revision [`6bee62c`](https://github.com/donovinsims/clockout-website/commit/6bee62cea67a1a8cb68b0eda165ea0edcfcb8500), matching `origin/main`. Vercel project `clockout-framer-export`, production deployment `dpl_BUhW6Cwr87vMdyJvi8rEgCeSGWNP`. READY. These are verified references, not reset targets. |
| Releases | [#30](https://github.com/donovinsims/clockout-website/pull/30) integrated [#28](https://github.com/donovinsims/clockout-website/pull/28) and [#29](https://github.com/donovinsims/clockout-website/pull/29) by ancestry; [#31](https://github.com/donovinsims/clockout-website/pull/31) fixed Resources alignment and [#32](https://github.com/donovinsims/clockout-website/pull/32) fixed mobile Contact embed layout shift. All are merged. Do not recreate them. |
| Routes | Astro static site: 29 content routes and one 404, including 18 blog articles. Preview excludes Community from indexing and sitemap; production includes it. |
| Commercial offers | [Catalog](../src/data/catalog.ts) is authoritative: Free Business Audit, seven paid offers, and two optional care plans. [Pricing](https://clockout.us/pricing) and Contact carry the approved purchase and inquiry paths. ClockoutHQ owns business commitments and quote authority. |
| Separate conversion paths | [Commercial Contact](https://clockout.us/contact) → Tally, [Community](https://clockout.us/community) → free Whop membership, newsletter → Cloudflare Worker → Sequenzy double opt-in. Clicks, inquiries, memberships and confirmed subscribers are not interchangeable. |
| Verification | Before maintenance: 13 automated tests, clean Astro diagnostics across 54 files, 30 HTML outputs, passing 23-check preview and production gates. Production #31 navigation passed; #32 measured 0.000 CLS on three direct 390 px Chrome runs (lab, not field). |

## Where to look

- [Architecture and verification](architecture.md) owns component and command references; [workspace handoff](workspace-handoff.md) owns local paths and recovery history.
- [Operations closeout and runbook](operations.md) owns current provider evidence, the remaining checklist, controlled tests, and deployment/rollback.
- [Measurement policy](cro/measurement.md) owns consent, conversion definitions, and reporting; [proof policy](cro/proof-requirements.md) owns publication criteria.
- [PR #30 production handoff](https://github.com/donovinsims/clockout-website/blob/04c89c6efd3dc0b1eaa66e5fc902fd8254ead3fd/docs/release/acceptance-2026-12-14.md#final-production-handoff) and [release evidence](release/) are dated records. The [previous current-state snapshot](https://github.com/donovinsims/clockout-website/blob/6bee62cea67a1a8cb68b0eda165ea0edcfcb8500/docs/current-state.md) retains historical implementation context and superseded blockers. The old macOS Bash failure was resolved; it is not a current blocker.

## Scope for future work

No new redesign or funnel rebuild. Close the real delivery and onboarding checks, then use real traffic and user evidence to decide what needs maintenance. Do not alter offers, signup terms, provider settings, or analytics consent as part of routine QA. Fetch main and confirm the live deployment before treating any recorded revision as current.
