# Release readiness — November 18, 2026

Local review complete. Live changes, deployment, submissions, and cleanup remain pending approval. This follows the rollout plan final approval gate.

## Appearance and verification

The isolated release contains the audit and original three posts only. Concurrent additions (15 posts), .gitignore, article.css, screenshots, AGENTS.md, and swarm-engine are preserved and excluded.

Review fixed: About counters and empty artwork; newsletter label clipping; ownership cell gaps; hidden article footers; collapsed desktop statements; inconsistent archive card typography; fallback placement above Tally. All 11 routes visually reviewed at 390px and 1440px; corrected statements, cards, archive and desktop articles revisited.

Passed: 824 static checks; 13 frontend unit tests; 8 Worker tests (preflight); 20 focused rendered regressions; 22 responsive cases; 11 no-JavaScript cases; keyboard menu/FAQ, contrast sample, blocked Tally and reduced-motion checks. External requests blocked in browser tests.

The Method test initially timed out because smooth scrolling outlasted its position assertion. Instant test-only scrolling makes the four visible-step checks deterministic; product behavior unchanged.

## Local mobile lab sample

CPU/network emulation from the existing harness; single local runs, not field data or field INP. Font/loading/cache effects can vary.
- /: LCP 2904 ms; CLS 0.00941; largest observed event duration 72 ms.
- /services/: LCP 2496 ms; CLS 0.07589; largest observed event duration 24 ms.
- /blog/the-free-look/: LCP 2480 ms; CLS 0.00006; largest observed event duration 24 ms.

## Tally baseline and exact pending actions

Owner confirmed by user: emaildonovin@gmail.com. Signed in read-only to form e5QDAO (Clockout — Free look request). Self email notifications are off; respondent notifications are off and marked Pro. Google Sheets displays Connect; no connected backup shown. Editor has the verified contact fields and originPage hidden field, no reCAPTCHA block and no custom thank-you page shown. No settings were changed and no form submitted.

1. Settings → Self email notifications: enable; set recipient donovin@clockout.us if custom recipients are available on the current plan. If unavailable without upgrade, retain the account recipient and report the limitation; do not purchase a plan. Set reply-to from Work email if supported. Save only after approval.
2. Editor: add a thank-you page: “Thanks — your request is in. I’ll review what you shared and reply to your work email. Contact submission is not newsletter consent.” Preserve the exact existing consent statement in site copy. Do not enable paid respondent emails.
3. Editor: add the native reCAPTCHA block before Submit, publish after approval. Verify it does not obstruct keyboard access. CAPTCHA completion needs user handoff if challenged.
4. Integrations → Google Sheets → Connect: inspect requested permissions before granting; create private “Clockout contact backup” under the confirmed account, no public sharing. Map all verified fields plus submission ID/time; exclude unrelated forms. New Google access requires action-time confirmation. Keep Tally submissions as primary storage.
5. After approval, submit one clearly labeled owner test; verify inbox notification, on-screen confirmation and one backup row. Record IDs/time, remove only that test through recoverable deletion and remove its backup row; leave existing two submissions untouched.

## Cloudflare preflight and pending rollout

Account c9516320cc7decd6a212db146a3aac6e; Worker whop-kit-bridge. Both active Workers inspected: neither has a rate-limit binding, so namespace 8472639150 has no collision among active Workers. Existing Sequenzy/Whop bindings present (secret values not read); logs enabled; workers.dev enabled, preview URLs disabled.

Deploy local bridge commit 83ca29ec51930e6c11a27bacc65b3063422be386 first, preserving existing secrets and Whop webhook. Add SUBSCRIBE_RATE_LIMITER namespace 8472639150, limit 5 / period 60. Verify deployed binding and GET /health, /health/deep. CLI read-only health requests returned403 in this environment; live health is not verified. Do not interpret this as a diagnosed Worker defect.

Rollback: Worker version 6d014a79-7b65-4185-8ad9-dd07b48a9cb1 (100% current); deployment180e20e5-ef3d-463a-9cc7-a66e6a005347. Confirm baseline immediately before rollout.

## Website deployment and controlled verification

Deploy an isolated copy of the reviewed audit commit, never the dirty workspace. Vercel project prj_NyYoQ6qGvuUtYzbKFYmHZz9JVReR, team team_PpwGPSLyPfmRspwxIVX0pZJl. Current clockout.us alias: dpl_BpRtuyd4khZyfRBhGXe5ndmKC9yu, READY production, source6b55d3e09237c55f5ecc121a0fe0f32663a135d1. Roll back by promoting that deployment if necessary. Confirm alias baseline before deployment.

After bridge verification, deploy reviewed site; check clockout.us and www routes/status404, forms, metadata, anchors and mobile clearance. Use one owner-controlled email for newsletter double-opt-in test; confirm pending status before clicking confirmation, then list membership afterward. Exercise bad-origin, honeypot and rate-limit paths without creating extra real subscribers. Remove only the labeled test subscriber and test artifacts; preserve existing contacts, lists, automation and webhook. Document actual delivery and cleanup evidence.

## Approval required

Approve Tally changes (free features only), bridge deployment, isolated website deployment, owner-only form/newsletter tests and test cleanup as a single live rollout. Google Sheets permission grant and any CAPTCHA remain action-time confirmations. No push, PR or merge is included.
