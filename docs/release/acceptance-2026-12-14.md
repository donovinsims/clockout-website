# Release acceptance: commercial website and free Community

December 14, 2026 · [Draft PR #30](https://github.com/donovinsims/clockout-website/pull/30) · branch `release/clockout-final-recovery` · measured source `f91618b20e5e1374ca58c5d5b905fdc964a1630b`. Subsequent documentation, evidence and verification-only commits do not change the deployed source. Use the PR for the current head, not this document.

## Local reconciliation and scope

On the Mac, the original checkout was on older legacy integration `c5eb072`: one tracked Vercel edit and untracked source, data and generated output. The recovery worktree was at `be7db5e`: 48 modified tracked files, six untracked files, no staged changes or local-only commits. Preserved both originals and reviewed two earlier stashes without applying or dropping them. Captured the original recovery patch and relevant untracked files privately, then used a detached Mac worktree based on fetched remote head `577a79e`. Read the five original planning and audit attachments recovered from OpenCode metadata and relevant transcript excerpts; this is a material-requirements reconciliation, not a claim that every earlier audit suggestion was reimplemented.

The remote-only commits since `be7db5e` had no net production changes. The recovered source does. Recovered the seven-offer commercial path, consistent audit CTAs, pricing/navigation clarity, shared service-area references, article CTAs and metadata, JSON-LD/logo, safe Tally referrer fallback, and Community placement/copy/sticky refinements. Recovered the original 12-test suite and Astro diagnostics, adding only Node type declarations needed to type-check the existing Vercel build gate code. Preserved approved amounts and terms, including care-plan eligibility after a completed project. Excluded the unsupported “No Quotes” title, the redundant env ignore rule, the local catalog-guard removal (which would treat a clearly labeled fictional example as real pricing), and duplicate versions of existing browser harnesses. Excluded unrelated original-checkout/stash material, local processes, build products and private logs. No environment files or credentials were committed.

## Requirements and evidence

| Area | Result | Evidence |
| --- | --- | --- |
| Source integration | Current source PRs #28 `63932b3` and #29 `34b12e1` are ancestors via the ancestry-preserving integration at `721d53c`; base `3de5558` also remains an ancestor. | Local Git and PR metadata |
| Commercial journey | Verified audit entry, seven offer IDs and terms, two optional care plans, pricing jumps, source/offer attribution, mobile/header/footer behavior, 18 article routes and CTAs. No conversion rate or new proof claim. | [Catalog guard](../../scripts/check-catalog.mjs), [unit tests](../../tests/site.test.mjs), [journeys](evidence/journeys.json) |
| Community journey | Free membership distinct from commercial inquiries. Verified five Whop links, allowlisted attribution, FAQ and sticky CTA, noindex in preview and production sitemap inclusion. Actual signup and membership attribution are separate external checks. | [Journeys](evidence/journeys.json), [consent fixtures](evidence/consent.json) |
| Build, inventory, dependencies | Recovered lockfile validated with clean `npm ci`; 30 HTML pages (29 content routes plus 404); catalog passes for seven offers and two care plans. | [Gate summary](evidence/local-gates.json) |
| Automated and diagnostics | 12/12 unit tests. Astro diagnostics: 54 files, 0 errors, 0 warnings, 0 hints. Existing Astro Vercel adapter command-line deprecation notice is not a diagnostic or runtime error. | [Gate summary](evidence/local-gates.json) |
| Preview and production gates | 23/23 each. Production Community indexed and in sitemap, omitted in preview; 18 RSS items, 19 sitemap lastmod entries, real missing route 404. | [Site gate](../../.ai/cezar/verify-site.sh), [gate summary](evidence/local-gates.json) |
| PostHog consent and tracking | 7/7 local browser scenarios using the built SDK, locally served pinned recorder and mocked network endpoints. Fresh, decline and withdrawal do not send PostHog events; opted-in visits send one pageview each. Withdrawal removes recording/session identifiers and leaves only opt-out marker storage. Verified dialog focus/cancel/Escape, host and config restrictions, explicit diagnostic consent, synthetic replay masking/form blocking, heatmap gating and conversion event integrity. Vercel cookieless aggregate measurement is separate, unchanged and disclosed. | [Consent results](evidence/consent.json), [harness](../../scripts/consent-release-check.mjs), [measurement policy](../cro/measurement.md) |
| Browser and visual | 150 local Chrome page/viewport checks, no critical render findings; 23/23 browser journeys. 14 captures across seven routes; first-fold areas of Home, Pricing, Contact and Community reviewed at desktop and mobile widths. Captures use isolated third-party fixtures; live Tally appearance checked independently. No claim of human review of all 30 routes, physical-device verification or full screen-reader coverage. | [Layout matrix](evidence/render.json), [screenshots](evidence/screenshots/), [journeys](evidence/journeys.json) |
| Performance | Historical laboratory baseline remains in the repository for `be7db5e` vs `3de5558`. It is not a measurement of this changed candidate, a field metric, or a conversion claim. | [Historical lab comparison](evidence/performance.json) |
| GitHub / Vercel | Main branch protection API showed unprotected/no required status contexts, no Actions workflows in the candidate, and no checks or runs on the prior PR head. Recheck final head in the PR; no CI does not mean green CI. Merge commits allowed. Release and source branches explicitly skip Vercel Git deployments; production and git-main aliases resolved to the same READY deployment in Vercel. | [PR #30](https://github.com/donovinsims/clockout-website/pull/30), [Vercel config](../../vercel.json) |

## External integrations and release follow-through

- **Tally:** Live embed and standalone destination loaded with HTTP 200. The first form input rendered on both 390 px and 1440 px local Chrome; embed and fallback preserved `service=web-five` and `originPage=/pricing`. Without JavaScript the base Tally, phone and email options remain available; do not infer persisted client-side attribution there. The previous [authorized commercial test](../review/commercial-site/verification.md) verified receipt and owner notification. This release ran a local intercepted provider fixture to exercise invalid/wrong-source and duplicate events, not a new submission or delivery to the current inbox.
- **Whop:** All five CTAs go to the public free Clockout listing. A read-only request resolved HTTP 200 and retained the test UTM through the provider redirect. Local Chrome verified the click event separately. No signup or member attribution was tested; do not count a click as a membership. End-to-end signup/attribution are owner-authorized follow-ups.
- **Newsletter:** Verified the existing bridge success UI and consented newsletter event with a synthetic intercepted response; no subscriber or email was created. Live confirmation and delivery remain optional authorized smoke checks; double opt-in policy is unchanged.
- **Production analytics:** Production advertises configured PostHog token, host, and diagnostics settings; no production values were recorded here. The network and masking tests hit only local fixtures, not the provider project. After authorized deployment, confirm supported live event arrival, withdrawal and page-specific diagnostic behavior; verify actual production routing before drawing traffic or conversion conclusions.
- **Owner gate:** This branch is not to be marked ready, merged, deployed, or used for live provider submissions without the appropriate authorization. No conversion test created customer data. Physical-device testing (especially iOS) and full screen-reader testing are follow-ups, not claimed passes.

## Release and rollback

1. Fetch main and PR #30, confirm exact reviewed head, current mergeability and both original ancestries. Confirm the existing READY production deployment is still active and available for rollback (observed `dpl_2xQH9KSgytusK2TTMNayhoAv8hMV`, `clockout-framer-export-3ojo9q0nc-teamdonovin.vercel.app`).
2. After authorization, mark PR #30 ready and use **Create a merge commit**. Do not separately merge #28/#29, squash, or rebase. Verify both source heads in main.
3. Verify Vercel builds the new main revision and it becomes READY and serves the production domain. Smoke-test home, pricing, services, the Five-Page Website contact path, Community, sitemap, RSS, and a missing URL. Verify consent, navigation and integrations without live writes unless authorized.
4. Only after successful smoke checks, inspect whether GitHub already recognizes #28/#29 as merged. Close any obsolete remaining PRs only as authorized; preserve their branches until the release is verified.
5. If rollback is needed and authorized, restore the previous READY deployment through Vercel and repeat smoke checks. This does not change Git. For source rollback, create a reviewed revert of the actual merge commit using `git revert -m 1 <actual-merge-sha>` and deploy that reverted main normally. Do not redeploy the faulty main revision while Vercel temporarily serves the previous deployment.

## Final production handoff

**GO: deployed and verified.** The owner authorized PR #30 head `1630b6845610286225055a9320efa998be2caa8e` and verified source `f91618b20e5e1374ca58c5d5b905fdc964a1630b`. From the Mac, confirmed an exact head match, base `3de5558be8164e540de1688494bec610d5962f68`, clean mergeability, both original source heads and the active READY rollback target. Marked only #30 ready and merged it as a two-parent merge commit at 20:42:37 UTC. Its first parent is the verified old main and its second is the approved PR head. No production source changed during the merge.

| Item | Verified result |
| --- | --- |
| Merge commit and production revision | `f2df7ffe7801ee077b878d3004cdfef9c5b5c8fc` |
| Vercel | `dpl_3ghUbpw9Ps9eDmCs5XGEDwVKXsZ1`, **READY**, production, Git ref `main`. Vercel reports success on the merged commit and the custom domain resolves to this exact deployment. |
| Production smoke | **11/11** groups passed. Home, Services, Pricing, How it works, Contact and Community served the expected release marker, canonicals and indexability. Sitemap, 18-item RSS, real 404/noindex, desktop and mobile nav, assets, and site JavaScript checks passed. |
| Analytics | Fresh/decline: zero PostHog requests; allow: one pageview; after withdrawal and navigation: zero new requests. Tested the live production SDK in ordinary Mac Chrome, with ingestion intercepted. The SDK's expected WebDriver suppression was not changed. The separate Vercel cookieless aggregate analytics setup remains unchanged. |
| External flows | Live Tally embed/input and fallback passed, with `service=web-five` and `originPage=/pricing`. The five Community links preserved approved attribution and the Whop listing loaded free. Newsletter UI correctly rejected invalid input locally. No live receipt was newly generated, membership activated, subscriber created, or email sent. |
| Original PRs | GitHub marked [#28](https://github.com/donovinsims/clockout-website/pull/28) and [#29](https://github.com/donovinsims/clockout-website/pull/29) merged by ancestry; both source commits verified in main. No separate merge or manual closure. |
| Rollback | Not needed. Last verified rollback deployment `dpl_2xQH9KSgytusK2TTMNayhoAv8hMV` remains the previous READY candidate. |

### Targeted production laboratory performance

The four routes were sampled in cold Chrome contexts on the Mac, with three sequential runs for each desktop (1440 px) and mobile (390 px) viewport. The mobile viewport is emulated, not a physical device. CPU and network were not throttled. PostHog ingestion and beacon submissions to Vercel Web Analytics were intercepted so synthetic visits were not recorded. LCP is reported in milliseconds and CLS is unitless. These runs are not field Core Web Vitals or evidence of a comparative improvement.

| Route | Desktop median LCP / CLS | Mobile median LCP / CLS |
| --- | ---: | ---: |
| Home | 468 ms / 0.0010 | 448 ms / 0.0000 |
| Pricing | 440 ms / 0.0796 | 440 ms / 0.0000 |
| Contact | 416 ms / 0.0078 | 416 ms / 0.1370 |
| Community | 444 ms / 0.0000 | 428 ms / 0.0000 |

**Performance follow-up:** Mobile Contact had median CLS 0.137. A targeted trace found the contact information and fallback/help text moved as the form area settled. The form and fallback remained usable; no critical regression was observed. Avoid claiming this is a new regression without a comparable baseline.

Remaining follow-ups: confirm a real inquiry reaches the current watched inbox, a Whop signup activates and attributes correctly, and a newsletter confirmation arrives only in a separately authorized test. Physical-device and full screen-reader passes and real-user performance are not established by this release. [Production smoke evidence](evidence/production-smoke.json) · [Production laboratory samples](evidence/production-performance.json)
