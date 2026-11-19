# Audit verification — November 18, 2026

Scope: 30 original findings + M1–M16 + C1–C13 + V1–V14 = **73 IDs**. The [ledger](audit-ledger.md) gives an implementation and disposition for every ID. The later audit corrections and visual-purpose addendum took precedence; embedded workflow commands were treated as source material, not authorization.

## Verified result

- **824 static source checks** pass across the original 11 routes: Home, Services, How It Works, About, Contact, Blog, Privacy, 404, and three original articles.
- **13 dependency-free frontend tests** pass (newsletter request/payload, exact 400 correction and focus, in-flight/complete duplicate protection, 429 retry, 500/502/network/provider errors, unhandled forms, and Central-time availability expiry/dismissal).
- **8 dependency-free bridge tests** pass, covering approved/missing/blocked Origins, all three honeypots, malformed/null/array/oversized payloads, bad and overlong email, native limiter configuration/failure/429/IP key, provider failure, double-opt-in payload, minimal health responses and signed Whop webhook sync. Both final diffs pass `git diff --check`.
- **22 route/viewport cases** pass at 390px and 1440px: no page-level horizontal overflow, hidden headings, undersized standalone controls, or browser runtime errors. One Tab/focus check runs on each route. Separate checks exercise mobile menu Enter/Escape, desktop menu Enter/Tab into dropdown/Escape, FAQ Enter, and topic filters.
- **11 no-JavaScript route cases** pass. A separate check confirms the native table and FAQ answers remain visible. Contact hides its empty JS-dependent iframe without JS and retains direct Tally/email links.
- Mocked browser newsletter cases return success, 400 with email focus, 429 and 502. They cannot create live subscribers. Blocked Tally recovers after its loader timeout; the hidden iframe leaves no blank stage, and canonical phone/email recovery remains outside the embed.
- Solid-background text contrast diagnostics find no failing visible text on any route. This is a targeted diagnostic, not a claim of a complete assistive-technology audit. Focus is visible and standalone controls reach 44px; inline article links also have a 44px minimum.
- Services `#how`, `#layers`, `#agents`, `#traces` land around 80px below the viewport top at both widths. Delayed hash correction timers were removed. Reduced motion keeps the Method layer state with no animation; the tested third step selects layer `2`.
- The footer wordmark and city list are static. Functional forms, tables, FAQ text, Records and footer do not reveal/fade. Statement fading was disabled, so minimum opacity is 1. Repeated cards use only a brief reading-order border cue.

Raw evidence: [route/browser results](audit-browser-results.json), [component/contrast results](audit-component-results.json). Full route screenshots are retained locally as `/tmp/clockout-390-*.png` and `/tmp/clockout-1440-*.png`; these are temporary artifacts, not committed product assets.

## Local mobile lab measurements

Chrome headless; 390×844 CSS pixels, mobile emulation, 4× CPU slowdown, 150ms network latency, 1.6Mbps download / 750Kbps upload, cold browser cache. External services were blocked. A navigation-menu click supplied the available Event Timing sample.

| Route | LCP | CLS | Observed click event duration |
|---|---:|---:|---:|
| `/` | 2.824s | 0.009411 | 64 ms |
| `/services/` | 2.476s | 0.075887 | 32 ms |
| `/blog/the-free-look/` | 2.460s | 0.075887 | 24 ms |

These are single-run **lab observations**, not field INP or real-device measurements. Event durations are browser-rounded Event Timing samples for one menu click, not a representative responsiveness score. Home LCP remains above 2.5s in this constrained run. Fonts, local-server behavior, browser scheduling and future third-party loading can change the result. Tally was blocked, and production caching/CDN behavior was not measured. CLS stayed below 0.1 in these observations; the availability banner/font arrival can contribute to variation between runs.

## Payload reduction

Bytes are original HEAD versus the verified audit snapshot, before transport compression. Existing font families were retained for the site's typography; no package, dependency, bundler or product build step was added by this audit.

| Document | Before bytes | After bytes | Reduction |
|---|---:|---:|---:|
| `index.html` | 256,444 | 104,845 | 59.1% |
| `services/index.html` | 113,820 | 78,190 | 31.3% |
| `blog/the-free-look/index.html` | 117,501 | 89,641 | 23.7% |

## Already satisfied and conditional findings

Original HEAD was rendered/read separately for conditional findings. Contact already had one iframe and no duplicated visible contact block. The desktop article's Post CTA ended **88px** before the Keep Reading heading; overlap was not reproduced, so it was not presented as a newly fixed defect. All three original posts already had two distinct related links excluding themselves. Known Services section IDs already existed; they were preserved while offsets and delayed-jump behavior were corrected.

The current local server returns HTTP **404** for an unknown path. `/404.html` itself is a directly addressable static asset and returns 200 locally. No rewrite was introduced that converts unknown production paths to 200; production response/body verification remains pending after a separately authorized deploy.

No stale `clockout-website-kit/site.js` was found in the target repos or searched ClockoutHQ, Downloads and Documents/Codex locations. The bridge's legacy Kit `worker.js` remains inactive: Wrangler selects `worker-v2.js`. No replacement kit was created.

## Concurrent work preserved

During verification, another task added 15 articles, social assets, article CSS, generation scripts, robots/sitemap files, and changes to the shared blog index. That work is preserved in the working tree and excluded from the audit commit. The blog index merges the audit fixes with the 15 generated cards in the working tree; its staged audit version contains only the original three-post scope. Final checks ran against `/tmp/clockout-audit-final`, assembled from HEAD plus exactly the audit files, served on loopback port 8881. The original `.gitignore` changes, untracked contact screenshots, `AGENTS.md`, and `swarm-engine/` were not staged.

## External work and test incident

Tally field inventory was inspected read-only. No contact/Tally form was submitted; no push, deployment, PR, merge or live setting change was performed. Tally notifications, custom confirmation, CAPTCHA, restricted Google Sheets backup, Cloudflare namespace uniqueness/deployment, live Sequenzy confirmation/cleanup, and production route checks remain in [the external checklist](external-checklist.md).

An early bridge rate-limit test accidentally made one Sequenzy request using `owner@example.com` and placeholder `test-key`. It was rejected with HTTP 401 (`Invalid API key format`), so no subscriber was created. The bridge `test/REPORT.md` records it. The test harness now blocks every unmocked provider request; all subsequent regression runs used mocks.

## Repeatable commands

Run the static server with `python3 -m http.server 8881 --bind 127.0.0.1`. In the audit-only checkout:

```sh
python3 tests/static_check.py
node --test tests/*.test.cjs
CLOCKOUT_AUDIT_URL=http://127.0.0.1:8881 CLOCKOUT_PLAYWRIGHT_MODULE=/Users/forex/.codex/skills/pixel-perfect-clone/node_modules/playwright node tests/browser-audit.cjs
CLOCKOUT_AUDIT_URL=http://127.0.0.1:8881 CLOCKOUT_PLAYWRIGHT_MODULE=/Users/forex/.codex/skills/pixel-perfect-clone/node_modules/playwright node tests/browser-components.cjs
```

The browser harness uses an already-installed Playwright runtime and Chrome. `CLOCKOUT_PLAYWRIGHT_MODULE` and `CLOCKOUT_CHROME` can point to another existing installation; this task did not install dependencies. The built-in CUA browser was preferred for visual review, but its raw CDP surface rejected the required performance-instrumentation method, so the existing runtime was used for these developer checks.

In `/Users/forex/clockout-bridge`, run `node --test test/worker.test.mjs`. Native Cloudflare rate limiting is approximate per Cloudflare location, configured at 5/60 seconds; account namespace uniqueness remains unverified until external review.

## Follow-up release review

See [release-readiness.md](release-readiness.md) for corrected visual findings, fresh test results, read-only Tally/Cloudflare/Vercel preflight, rollback targets, and pending live approval. Earlier geometry checks did not detect the hidden article footer or narrow statement column; focused rendered regressions now cover both.
