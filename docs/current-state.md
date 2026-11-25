# Website current state

Verified November 25, 2026. See [architecture](architecture.md) for technical ownership and the [workspace handoff](workspace-handoff.md) for checkout history and local dependencies.

| Layer | Status and evidence |
| --- | --- |
| Source | **MERGED** Astro on GitHub main at [`d9dfabe`](https://github.com/donovinsims/clockout-website/commit/d9dfabec937de329d00189cd4778fc426dc75968). [#16](https://github.com/donovinsims/clockout-website/pull/16) merged the approved v7 catalog and the Blueprint and Concierge pages. [#17](https://github.com/donovinsims/clockout-website/pull/17) merged the workspace handoff. |
| Production | **DEPLOYED** and READY on Vercel project `clockout-framer-export`, deployment [`dpl_5tmb5fBWgX9FRvKBWUnkcUzmSDe1`](https://vercel.com/teamdonovin/clockout-framer-export/5tmb5fBWgX9FRvKBWUnkcUzmSDe1). GitHub’s Vercel status for the baseline points to this deployment. |
| Public offers | **FINALIZED** [v7](../src/data/catalog.ts). [Live pricing](https://clockout.us/pricing) rendered all seven paid packages, two optional care plans and the approximately one-hour free audit. AI Concierge is permanent and standalone. [HQ](https://github.com/donovinsims/clockouthq/blob/main/Clockout%20Context/docs/04-offers-and-sales/website-offer.md) owns quote authorization. |
| Build and routes | **VERIFIED** Astro 5.18.2 build and catalog check. The build reports 29 pages. [Production sitemap](https://clockout.us/sitemap.xml) has 28 URLs and 19 last-modified entries. [RSS](https://clockout.us/rss.xml) has 18 items. Home, pricing, Blueprint, Concierge and contact responded successfully. Representative legacy URLs redirected, and a missing route returned 404. |
| Contact and measurement | **VERIFIED** the Concierge CTA reaches contact and passes its service slug into the rendered Tally iframe at 390 px and 1440 px browser widths. Submission delivery and persisted attribution are **UNVERIFIED**. No GA4 script was observed on the sampled live pages. [Measurement and consent](cro/measurement.md) govern activation. Newsletter provider delivery was not checked. |
| QA | **FAIL** tracked shell gate on the macOS Bash parser. Build, catalog and targeted smoke checks passed separately. Full browser parity remains **UNVERIFIED**. |

## Open follow-up: shell verification gate

**Severity: high for repeatable release verification.** The inline Node footer link check in [`.ai/cezar/verify-site.sh`](../.ai/cezar/verify-site.sh) uses `/href="([^"]*)"/g` inside a heredoc embedded in command substitution. macOS Bash reports an unmatched double quote and unexpected EOF. On November 25, the syntax check and full gate both returned 2 on macOS Bash 3.2.57. The full run passed the build, ten route checks, Astro marker, services anchor and pricing checks before the parser error. The approved base still builds and its standalone catalog test passes.

A local-only edit rewrites the regex using `/href=\x22([^\x22]*)\x22/g` and passes syntax. In a separate tooling change, apply the equivalent one-line fix, verify syntax with the deployed Bash versions, then run the complete gate on a clean worktree. Confirm the footer check examines all ten routes and catches self-links. Record the actual count and browser receipts. Previous gate reports belong to their tested revisions.

## UI and CRO follow-ups

- Use the [combined audit](<../UI ISSUES/AUDIT — combined findings.md>) for its original finding numbers and [implementation status](implementation-status-2026-11-21.md) for dated verification of the early fixes. [The later audit](../CLOCKOUT-AUDIT.md) uses different numbering.
- The targeted Concierge inquiry flow passed at 390 px and 1440 px. Broader pricing, mobile usability and browser parity remain open. Confirm the Tally hidden-field setup and actual routing with a scoped, authorized submission test.
- Proof is **BLOCKED** pending substantiated, permissioned client evidence. Funnel measurement is **BLOCKED** pending the consent and activation decision. See [proof requirements](cro/proof-requirements.md) and [measurement policy](cro/measurement.md).
- [#15](https://github.com/donovinsims/clockout-website/pull/15) proposes microinteraction fixes. [#14](https://github.com/donovinsims/clockout-website/pull/14) concerns Freebuff cloud tooling. [#11](https://github.com/donovinsims/clockout-website/pull/11) concerns legacy redirect cleanup, and [#10](https://github.com/donovinsims/clockout-website/pull/10) proposes legacy export removal. Each needs its own scope and review.

## Historical and proposed records

- The [v3 catalog plan](superpowers/plans/2026-11-24-pricing-catalog.md) records the earlier pricing rollout. The [pre-cutover runbook](vercel-cutover.md) describes the legacy host and proposed migration. Both are superseded for execution. The earlier Vercel observation and consolidation receipts remain in [workspace history](workspace-handoff.md).
- [Framer briefs](superpowers/briefs/), [early plans](superpowers/plans/), the [design pass report](design-fix-report-2026-11-22.md) and [previous release snapshot](https://github.com/donovinsims/clockout-website/blob/d9dfabec937de329d00189cd4778fc426dc75968/docs/current-state.md) preserve design reasoning, measured results and earlier state. The cube and wordmark proposals are not implemented on reviewed main.
- [Docs PR #18](https://github.com/donovinsims/clockout-website/pull/18) closed unmerged. Its check records a Vercel Preview build for a documentation branch. Review Vercel behavior before authorizing a push. A main merge can deploy to production even for documentation changes.
