# Website current state

**Production released December 14, 2026.** [PR #30](https://github.com/donovinsims/clockout-website/pull/30) merged at `f2df7ffe7801ee077b878d3004cdfef9c5b5c8fc`. Vercel deployment `dpl_3ghUbpw9Ps9eDmCs5XGEDwVKXsZ1` is READY on `clockout.us`; both original PR histories are on main. See [production verification and follow-ups](release/acceptance-2026-12-14.md#final-production-handoff).

The release table below records the November 25, 2026 verification. See [architecture](architecture.md) for technical ownership and the [workspace handoff](workspace-handoff.md) for checkout history and local dependencies.

| Layer | Status and evidence |
| --- | --- |
| Source | **MERGED** Astro on GitHub main at [`d9dfabe`](https://github.com/donovinsims/clockout-website/commit/d9dfabec937de329d00189cd4778fc426dc75968). [#16](https://github.com/donovinsims/clockout-website/pull/16) merged the approved v7 catalog and the Blueprint and Concierge pages. [#17](https://github.com/donovinsims/clockout-website/pull/17) merged the workspace handoff. |
| Production | **DEPLOYED** and READY on Vercel project `clockout-framer-export`, deployment [`dpl_5tmb5fBWgX9FRvKBWUnkcUzmSDe1`](https://vercel.com/teamdonovin/clockout-framer-export/5tmb5fBWgX9FRvKBWUnkcUzmSDe1). GitHub’s Vercel status for the baseline points to this deployment. |
| Public offers | **FINALIZED** [v7](../src/data/catalog.ts). [Live pricing](https://clockout.us/pricing) rendered all seven paid packages, two optional care plans and the approximately one-hour free audit. AI Concierge is permanent and standalone. [HQ](https://github.com/donovinsims/clockouthq/blob/main/Clockout%20Context/docs/04-offers-and-sales/website-offer.md) owns quote authorization. |
| Build and routes | **VERIFIED** Astro 5.18.2 build and catalog check. The build reports 29 pages. [Production sitemap](https://clockout.us/sitemap.xml) has 28 URLs and 19 last-modified entries. [RSS](https://clockout.us/rss.xml) has 18 items. Home, pricing, Blueprint, Concierge and contact responded successfully. Representative legacy URLs redirected, and a missing route returned 404. |
| Contact and measurement | **VERIFIED** the Concierge CTA reaches contact and passes its service slug into the rendered Tally iframe at 390 px and 1440 px browser widths. Submission delivery and persisted attribution are **UNVERIFIED**. No GA4 script was observed on the sampled live pages. [Measurement and consent](cro/measurement.md) govern activation. Newsletter provider delivery was not checked. |
| QA | **FAIL** tracked shell gate on the macOS Bash parser. Build, catalog and targeted smoke checks passed separately. Full browser parity remains **UNVERIFIED**. |

## Commercial worktree review

The December 14, 2026 commercial worktree is based on Astro commit `3de5558`. It groups services and prices by buyer need, uses Free Business Audit on commercial pages, and passes the selected service and source page to the embedded and standalone Tally URLs. The catalog remains the source of public prices and commitments. The home page audit sample is fictional and labeled as an example.

One authorized Five-Page Website test verified the selected service and source page in the Tally receipt and the owner notification. PostHog recorded the corresponding consented submission in the local test environment. See the [commercial review](review/commercial-site/verification.md) for browser evidence and remaining checks, and [measurement and consent](cro/measurement.md) for the analytics contract.

## Integrated release candidate

On December 14, 2026, branch `release/clockout-final-recovery` integrated PR #29 (`34b12e1`) and PR #28 (`63932b3`) over `origin/main` (`3de5558`) with an ancestry-preserving merge. Conflicts in `Nav.astro` and `vercel.json` were resolved around the shared commercial navigation and Community's own header and footer slots. Deployment stays disabled for both source branches and the recovery branch.

The preview and production-equivalent builds each passed all 23 checks in `.ai/cezar/verify-site.sh`, and `scripts/check-catalog.mjs` passed for 7 offers, 2 care plans and 30 built pages (29 content routes plus the 404 page). Preview builds mark `/community` noindex and omit it from the sitemap; production builds include it. Local browser checks at 1440 and 390 CSS px found no horizontal overflow and confirmed the shared dropdown, mobile menu and Community page render. These were pre-merge checks; see the production handoff above for the released state.

The subsequent Mac reconciliation recovered unpublished implementation and the 12-test suite from the original recovery checkout. The measured source is `f91618b`; the [final acceptance report](release/acceptance-2026-12-14.md) records local network-level PostHog verification, updated browser evidence and the distinction between this candidate and historical measurements. Live Tally delivery was not rerun; Whop signup and membership attribution were not performed. See [PR #30](https://github.com/donovinsims/clockout-website/pull/30) for the approved head and actual merge commit.

## Community migration

The local Astro implementation ports the [community source at `99aa130`](https://github.com/donovinsims/clockout-community-landing/tree/99aa13069bdcbf7249d5614403b3dfd2857ef7ec) to `/community`. The shared header and footer use the main site’s branding. The page retains its editorial styling, browser-only assessment, free Whop destination, and five allowed campaign parameters.

The community repository’s [skill manifest](https://github.com/donovinsims/clockout-community-landing/blob/99aa13069bdcbf7249d5614403b3dfd2857ef7ec/.agents/skill-manifest.md) guided visual refinement, copy and signup review, accessibility, and SEO. The local verification gate passes 23 checks in both preview and production build modes. Browser checks covered desktop and mobile navigation, keyboard focus through the assessment, native FAQ disclosure, the JavaScript-disabled fallback, the sticky CTA, and handoff to the free Whop listing.

Preview builds emit `noindex` and omit the community route from the sitemap. The Vercel production build includes the canonical route in the sitemap. After deploying, verify the new live page and Whop entry and update any public links still using the old address. In the old AI Studio app, check for unsynced changes, disconnect its GitHub sync, and unpublish it. Keep the original GitHub history as the archive. Verify the old address signed out.

### Community page redesign

The redesign puts the free offer first and follows it with membership benefits, three resource previews, the founder, five FAQs and a closing invitation. The route uses its own header and footer with a privacy preference link. The assessment component, styles and logic remain available for reuse. The redesign does not publish an assessment route.

On December 14, 2026, the [Whop listing](https://whop.com/clockout-59ae/clockout-local-business-owners-10/) showed **Clockout Local Business Owners** and a Free checkout that required an email and verified phone number. The owner dashboard confirmed **Free access** and showed Start Here, Introductions, Workflows & Resources, General Discussion, Wins & Lessons and Ask Clockout assigned to the product. The resource previews use the published estimate follow-up templates, one-page answer sheet and AI tool evaluation scorecard. The Start Here space contains onboarding and house rules. Check that future resource claims match published posts assigned to the free product. Verify a completed first-time signup separately before relying on new-member activation or cross-platform attribution.

Join links go directly to the listing and preserve the five approved UTM keys. See [measurement](cro/measurement.md#events) for consented pageviews, outbound clicks and disclosure opens.

## Open follow-up: shell verification gate

**Severity: high for repeatable release verification.** The inline Node footer link check in [`.ai/cezar/verify-site.sh`](../.ai/cezar/verify-site.sh) uses `/href="([^"]*)"/g` inside a heredoc embedded in command substitution. macOS Bash reports an unmatched double quote and unexpected EOF. On November 25, the syntax check and full gate both returned 2 on macOS Bash 3.2.57. The full run passed the build, ten route checks, Astro marker, services anchor and pricing checks before the parser error. The approved base still builds and its standalone catalog test passes.

The community worktree incorporates the quote-safe regex and adds the new route to the footer check. The full gate now passes on macOS Bash across 11 routes, including the community canonical, signup link, and preview/production indexing checks. The earlier failure above describes the November 25 baseline.

## UI and CRO follow-ups

- Use the [combined audit](<../UI ISSUES/AUDIT — combined findings.md>) for its original finding numbers and [implementation status](implementation-status-2026-11-21.md) for dated verification of the early fixes. [The later audit](../CLOCKOUT-AUDIT.md) uses different numbering.
- The targeted Concierge inquiry flow passed at 390 px and 1440 px. Broader pricing, mobile usability and browser parity remain open. Confirm the Tally hidden-field setup and actual routing with a scoped, authorized submission test.
- Proof is **BLOCKED** pending substantiated, permissioned client evidence. Funnel measurement is **BLOCKED** pending the consent and activation decision. See [proof requirements](cro/proof-requirements.md) and [measurement policy](cro/measurement.md).
- [#15](https://github.com/donovinsims/clockout-website/pull/15) proposes microinteraction fixes. [#14](https://github.com/donovinsims/clockout-website/pull/14) concerns Freebuff cloud tooling. [#11](https://github.com/donovinsims/clockout-website/pull/11) concerns legacy redirect cleanup, and [#10](https://github.com/donovinsims/clockout-website/pull/10) proposes legacy export removal. Each needs its own scope and review.

## Historical and proposed records

- The [v3 catalog plan](superpowers/plans/2026-11-24-pricing-catalog.md) records the earlier pricing rollout. The [pre-cutover runbook](vercel-cutover.md) describes the legacy host and proposed migration. Both are superseded for execution. The earlier Vercel observation and consolidation receipts remain in [workspace history](workspace-handoff.md).
- [Framer briefs](superpowers/briefs/), [early plans](superpowers/plans/), the [design pass report](design-fix-report-2026-11-22.md) and [previous release snapshot](https://github.com/donovinsims/clockout-website/blob/d9dfabec937de329d00189cd4778fc426dc75968/docs/current-state.md) preserve design reasoning, measured results and earlier state. The cube and wordmark proposals are not implemented on reviewed main.
- [Docs PR #18](https://github.com/donovinsims/clockout-website/pull/18) closed unmerged. Its check records a Vercel Preview build for a documentation branch. Review Vercel behavior before authorizing a push. A main merge can deploy to production even for documentation changes.
