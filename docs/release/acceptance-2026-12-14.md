# Release candidate acceptance — integrated commercial and community work

December 14, 2026 · branch `release/clockout-final-recovery` · final head `9314c7c` · measured source candidate `be7db5e` · base `main` at `3de5558`

Every gate below ran against the source tree of `be7db5e`. The evidence commit `9314c7c` changes documentation and audit scripts only: `src/`, `public/`, `package.json`, `package-lock.json`, `astro.config.mjs` and `vercel.json` are identical between the two commits.

This record closes the interrupted recovery session. It separates what was verified against the final candidate from what was verified earlier against the source branches, and from what could not be checked here.

## 1. Integrated candidate

| Item | Value |
| --- | --- |
| Base | `3de5558be8164e540de1688494bec610d5962f68` (main) |
| Commercial implementation | `34b12e1f4513ed2b7fc3fab64d92e747694bda27` (PR #29) |
| Community implementation | `63932b3733573f9f2a56e2b6249ab0a125438b84` (PR #28) |
| Integration | `721d53c` — ancestry-preserving `--no-ff` merge |
| Measured source candidate | `be7db5e` |
| Evidence commit | `9314c7c` — this package |
| Release PR | [#30](https://github.com/donovinsims/clockout-website/pull/30) |

`git merge-base --is-ancestor` confirms that `3de5558`, `34b12e1` and `63932b3` are all ancestors of the candidate. No history was rewritten, squashed or copied by hand.

## 2. Requirement status

| Requirement | Status |
| --- | --- |
| Commercial offer accuracy, seven paid packages and two care plans | IMPLEMENTED AND VERIFIED — `scripts/check-catalog.mjs` passed for 7 offers, 2 care plans and 30 built pages |
| Free Business Audit kept as the commercial call to action | IMPLEMENTED AND VERIFIED |
| Selected service and source page carried into Tally | IMPLEMENTED AND VERIFIED — `service=web-five`, `originPage=/pricing` in the rendered embed |
| Consent-aware analytics | IMPLEMENTED BUT NOT VERIFIED against this candidate — the runtime is gated to `clockout.us` or an explicit local test (see §6) |
| Community page redesign, own header and footer | IMPLEMENTED AND VERIFIED |
| Free Whop destination and five approved UTM keys | IMPLEMENTED AND VERIFIED — 5 of 5 join links reach the free listing, no extra parameters |
| Community sticky join behaviour | IMPLEMENTED AND VERIFIED — visible mid-page, hidden at the hero and near the closing section |
| Accessibility: landmarks, heading order, skip link, focus, reduced motion | IMPLEMENTED AND VERIFIED for automated and scripted checks; a full assistive-technology pass remains open |
| Responsive layout | IMPLEMENTED AND VERIFIED — 150 page/viewport checks at 320, 390, 768, 1024 and 1440 px with no horizontal overflow |
| SEO: canonical, sitemap, RSS, preview/production indexing difference | IMPLEMENTED AND VERIFIED |
| Deployment safeguards for review branches | IMPLEMENTED AND VERIFIED — `vercel.json` keeps Git deployments disabled |
| Real customer proof, community activity or membership availability | NOT IMPLEMENTED BY DESIGN — no claim is published without owner evidence |

## 3. Final release gates (final candidate)

| Gate | Command | Result |
| --- | --- | --- |
| Dependency integrity | `npm ci --no-audit --no-fund` | exit 0 from the committed lockfile; no `package.json` or lockfile change in this work |
| Build | `VERCEL_ENV=production npm run build` | exit 0, 30 pages |
| Page inventory | `find dist -name '*.html'` | 30 files: 29 content routes plus `404.html` |
| Catalog | `node scripts/check-catalog.mjs dist` | passed, 7 offers, 2 care plans, 30 pages |
| Full gate, preview | `VERCEL_ENV=preview bash .ai/cezar/verify-site.sh` | 23/23 passed, `/community` noindex and absent from the sitemap |
| Full gate, production | `VERCEL_ENV=production bash .ai/cezar/verify-site.sh` | 23/23 passed, `/community` indexable and in the sitemap |
| Feed and map | gate assertions | sitemap 19 `lastmod` entries, RSS 18 items |
| Missing route | gate assertion | `/__verify_missing_page__` returns 404 |
| Whitespace | `git diff --check` | clean |

Astro diagnostics (`astro check`) were **not run here**: the checker is not a project dependency and adding it would change the lockfile. The source branches reported zero errors, warnings and hints across 52 files, and both final builds compile without warnings.

## 4. Visual verification

Fourteen viewport captures at 1440 × 900 and 390 × 844 are in [screenshots](evidence/screenshots/). I reviewed Home, Pricing, Community and Contact at both widths. The commercial header, the Community header, the founder image, the pricing grid and the live Tally form render as designed, and no layout breaks appear.

The capture set covers seven representative routes, not all 30. The remaining routes were checked by the layout matrix and the gate, not by eye.

## 5. Performance comparison

Same host, same browser, three cold runs per route and profile, median reported. Full data in [performance.json](evidence/performance.json).

| Route | Desktop LCP, baseline → candidate | Throttled mobile LCP, baseline → candidate | CLS |
| --- | --- | --- | --- |
| `/` | 156 → 168 ms | 252 → 240 ms | 0 |
| `/pricing` | 156 → 160 ms | 228 → 232 ms | 0 |
| `/contact` | 160 → 160 ms | 240 → 236 ms | 0 |
| `/blog/small-business-workflow-audit` | not measured on baseline | not measured on baseline | 0 |

Every difference is smaller than the spread between runs. This is a laboratory comparison on a local host, not field data. It shows no regression; it does not show an improvement, and it says nothing about conversions.

## 6. Analytics and privacy

The consent notice only renders when `PUBLIC_POSTHOG_PROJECT_TOKEN` and `PUBLIC_POSTHOG_HOST` are valid at build time, and the runtime only starts on `clockout.us`, or on `localhost` with `PUBLIC_POSTHOG_LOCAL_TEST=true`. That is a deliberate guard against analytics on review hosts.

Consequences for this release:

- The banner does **not** appear on a Vercel preview domain. Do not treat its absence there as a defect.
- This VM cannot open `localhost` in its browser, so allow, decline and withdrawal were not re-run. `src/scripts/posthog-site.ts`, `src/scripts/analytics.ts`, `src/layouts/Base.astro` and `src/pages/contact.astro` did change in PR #29, so the earlier fixture result does not carry over automatically.
- **Required before release:** one consent pass on `clockout.us` after deployment, or locally with the local-test flag. Check: no request before choice, none after decline, none after withdrawal and reload, one pageview after allow.

No analytics request was observed before consent on the candidate build, which is consistent with the guard.

## 7. Tally and Whop

| Item | Status |
| --- | --- |
| Tally embed renders with attribution | VERIFIED on the candidate |
| Tally receipt, owner email, delivery | NOT VERIFIED here — needs an authorized submission |
| Whop free listing destination | VERIFIED — every join link resolves to `whop.com/clockout-59ae/clockout-local-business-owners-10` |
| Whop listing is free and spaces assigned | VERIFIED earlier by the owner on December 14 |
| First-time membership activation and attribution | NOT VERIFIED — needs a real signup |

## 8. Remaining external dependencies and owner approvals

1. One consent pass on the production domain (§6).
2. Optional: one authorized Tally submission to confirm receipt fields.
3. Optional: one real Whop signup to confirm activation.
4. A physical mobile device and assistive-technology pass.
5. Owner authorization for merge, production deployment and closing PR #28 / PR #29.

## 9. Release sequence

Merge method: **Create a merge commit**. Do not squash and do not rebase. A merge commit keeps `34b12e1` and `63932b3` as ancestors of `main`, which is the property this recovery exists to preserve.

1. Confirm the head of `release/clockout-final-recovery` is the reviewed commit and that CI is green.
2. Convert PR #30 from draft to ready.
3. Merge PR #30 into `main` with **Create a merge commit**.
4. Vercel builds `main` with the production environment. Confirm the deployment reaches READY and that `clockout.us` serves it.
5. Smoke check on production: `/`, `/pricing`, `/services`, `/contact?service=web-five`, `/community`, `/sitemap.xml`, `/rss.xml`, and one missing path for 404.
6. Check the consent banner on `clockout.us`, then complete the allow, decline and withdrawal pass.
7. Confirm the Whop join links on the live Community page.
8. Only then close PR #28 and PR #29 as merged, and keep their branches until the production check passes.

## 10. Rollback

The live site is deployed from `main`. If production shows a defect:

1. Revert the merge on `main` with `git revert -m 1 <merge-sha>` and push, or use the Vercel dashboard to promote the previous deployment.
2. Promoted-deployment rollback is fastest and does not touch Git; note the deployment that was live before the merge.
3. Re-run the smoke list from §9 after the revert.
4. Keep the release branch; do not force-push `main`.

## 11. Readiness

The candidate builds, passes both full gates and the catalog guard, has no layout regressions across five widths, and keeps every commercial and community commitment intact. The only release-blocking gap is the consent pass in §6, which cannot be completed in this environment. Merge and deployment still need explicit owner authorization.
