# Commercial website review

> **Historical verification, December 14, 2026.** Superseded by Dec 15–17 changes; see [current state](../../current-state.md) and the [Dec 15–17 handoff](../../handoff-2026-12-15-to-17.md).

December 14, 2026 · Local Astro preview · Commercial work only

## Verification results

| Check | Result |
| --- | --- |
| Build and route gate | Astro built 30 pages. All 23 checks in `bash .ai/cezar/verify-site.sh` passed. |
| Published terms | `node scripts/check-catalog.mjs dist` passed for 7 offers and 2 care plans. The catalog's prices, payment terms, scope, availability, timelines and service commitments match the starting revision. |
| Automated accessibility | axe-core 4.14.1 passed 58 page/viewport scans across all 29 commercial/public non-Community pages, including the missing-page response, at 390 and 1440 CSS px. Cross-origin iframe checks require separate verification. |
| Responsive and keyboard | No horizontal reflow regressions at 320, 720, 991 or 1024 CSS px on the primary routes and a representative article. Space opens the mobile menu. Escape closes it and returns focus. |
| Live Tally render | The Five-Page Website heading and first input were visible on desktop and mobile. The first input began at 458 px on mobile and 516 px on desktop. A single embed request and the standalone URL both carried `service=web-five` and `originPage=/pricing`. |
| Prior authorized delivery test | The matching Tally receipt and owner notification held both fields. PostHog recorded the consented `enquiry_submitted` event with `offer=web-five`. The current review loaded the live form for inspection only. |
| Performance | The planning smoke pass on a throttled mobile profile measured first-party LCP from 0.77 to 1.10 s across Home, Pricing, Contact and one article. The follow-up desktop Home sample measured 0.164 s LCP and 0.001 CLS. Contact now starts the attributed Tally embed with a single request. |

## Screenshots

The before images show the implemented commercial baseline at the start of this QA pass. The after images show the local QA patch. Screenshots are from desktop Chromium at 1440 × 900 and mobile viewport emulation at 390 × 844.

| Page | Desktop | Mobile |
| --- | --- | --- |
| Home | [Before](home-desktop-before.jpg) · [After](home-desktop-after.jpg) | [Before](home-mobile-before.jpg) · [After](home-mobile-after.jpg) |
| Pricing | [Before](pricing-desktop-before.jpg) · [After](pricing-desktop-after.jpg) | [Before](pricing-mobile-before.jpg) · [After](pricing-mobile-after.jpg) |
| Five-Page Website inquiry | [Before](contact-desktop-before.jpg) · [After](contact-desktop-after.jpg) | [Before](contact-mobile-before.jpg) · [After](contact-mobile-after.jpg) |

## Remaining checks

- Complete the three-cold-run performance comparison on desktop and throttled mobile, including live Tally readiness and interaction timing. Field Core Web Vitals remain unmeasured.
- Resolve axe's manual contrast items in gradient-backed articles and scrollable tables. Finish the assistive-technology pass for the consent dialog and the live Tally error and recovery paths. The live labels were checked during this pass.
- Review on the intended deployed revision and on a physical mobile device before release. This review used localhost and browser emulation.

Vercel Git deployments are disabled for the commercial draft branch. PR #28 covers Community separately.
