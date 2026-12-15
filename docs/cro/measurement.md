# Clockout website measurement

PostHog project **719733** uses the US ingestion endpoint. The site starts collection only after the visitor enables site analytics. The project token is public client configuration. Put it in the environment and keep management credentials server-side.

| Setting | Purpose |
| --- | --- |
| PUBLIC_POSTHOG_PROJECT_TOKEN | Project token from project 719733. Unset to disable collection in the next build. |
| PUBLIC_POSTHOG_HOST | https://us.i.posthog.com |
| PUBLIC_POSTHOG_DIAGNOSTICS | Set to true to offer a separate opt-in for masked replay and heatmaps. |
| PUBLIC_POSTHOG_CAMPAIGNS | Comma-separated approved campaign values. Other campaign names and raw query strings are excluded. |
| PUBLIC_POSTHOG_LOCAL_TEST | Set to true for an explicit localhost test. Test traffic uses the local host property and is excluded from production dashboard queries. |

The SDK is gated to clockout.us and explicit localhost testing. [Privacy preferences](/privacy#website-analytics) apply on the current browser. Analytics works without replay. Optional replay and heatmaps run on the home, services, and how-it-works pages when the URL has no query or fragment. The SDK masks input fields, blocks forms and iframes, and omits console and network records. Coordinate heatmaps and scrollmaps do not require broad element autocapture. Read conversion and engagement from site events and the funnel because the built-in bounce rate also uses autocapture.

## Events

| Event | Trigger |
| --- | --- |
| $pageview, $pageleave | Consented page visits and exits. |
| $web_vitals | Numeric LCP, INP, CLS, and FCP when the browser reports them. |
| contact_cta_clicked | A contact call to action or navigation link. Properties identify the offer and placement. |
| tally_link_clicked | A link to the standalone Tally form. |
| phone_clicked, email_clicked | Clicks to call, text, or email. |
| enquiry_submitted | Successful Tally message from the embedded form, once per page. Origin, source window, event name, and form ID must match. |
| newsletter_confirmation_requested | The newsletter bridge accepted a non-honeypot request for a confirmation email. |
| community_join_clicked | A Community page link opens Whop. The placement identifies the header, hero, benefits, final invitation or sticky CTA. |
| community_resource_preview_opened, community_faq_opened | A visitor opens a resource preview or FAQ answer on the Community page. The area identifies the item. |
| $exception | A scrubbed first-party script failure or newsletter-service failure, with an error code and the release SHA when available. |

Use [Clockout Website Performance](https://us.posthog.com/project/719733/dashboard/2501951) for consented traffic and funnel reporting. The pinned “Clockout enquiry submitted” action is the Web Analytics goal and matches just the verified Tally event. Enquiries, qualified opportunities, and won work are distinct. Use Tally for total submissions, including standalone submissions and visitors who declined analytics.

## Release and verification

- Build with the project settings and verify on Astro port 4400. Test desktop and mobile consent, withdrawal, rejected and duplicate Tally messages, masked replay gating, and newsletter behavior when PostHog is unavailable. Use a fixture and a non-production hostname to avoid live enquiries and exclude test events from the dashboard.
- On production, validate the consent and request contract with ingestion intercepted. To confirm collection, look for an existing legitimate consented visit in [project activity](https://us.posthog.com/project/719733/activity/explore); never send a synthetic event without owner authorization. Test the SDK with a production build that has no project token and confirm that page navigation creates no PostHog requests.
- For private source maps, make the official hog CLI available to the production build. Set POSTHOG_UPLOAD_SOURCEMAPS=true, HOG_PROJECT_ID=719733, HOG_HOST=https://us.posthog.com, and a server-side HOG_PERSONAL_API_KEY scoped to this project for source-map uploads. The normal Astro build emits hidden maps only in upload mode, processes them against the Vercel Git commit, and removes them from the deployment directory. Verify that a known error resolves to an original source location before relying on release diagnostics.
- To roll back collection, unset PUBLIC_POSTHOG_PROJECT_TOKEN and redeploy. To disable recordings and heatmaps while retaining consented analytics, unset PUBLIC_POSTHOG_DIAGNOSTICS and redeploy.

## Reporting cadence

- Compare the current and previous closed weeks in the dashboard. Reconcile consented enquiries with the change in total completed submissions from Tally’s aggregate form metrics for e5QDAO. Keep both totals visible. The Tally source is documented as aggregate-only for future runs; confirm its latest successful sync before using it. Raw submission imports are out of scope. Previously imported raw rows are outside this reporting workflow.
- Once Search Console is authorized in PostHog, sync its daily page-level aggregate report for clockout.us. Match canonical landing paths and aligned reporting days to compare search impressions and clicks with consented sessions and enquiries. Keep search queries aggregate. Tie qualified and won outcomes to eligible consented enquiries only after Attio has verified stages and a scoped join.
- Review field evidence by route and device over a rolling 28 days. Use the 75th percentile and report sample size; insufficient data means unknown, not a pass. Good thresholds are LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. Check material navigation/form errors by release. Use diagnostic replay only if separately opted in and appropriately masked. Do not start surveys or experiments until real traffic and conversion counts justify them. See the [operational reporting map](../operations.md#weekly-reporting).


## Buyer journey baseline and decision checks

The four closed UTC reporting weeks from November 16 through December 13, 2026 returned no data in the PostHog visit-to-inquiry, pageview and offer breakdown cards. An all-time Tally count cannot establish a baseline for those weeks. A comparable qualified-lead rate is unavailable until visits and classified inquiries can be counted over the same window.

- Use the existing intake record to log source, selected offer, response time, fit and outcome. Mark test and duplicate records and exclude them from acquisition counts. Count a qualified inquiry when there is a specific in-scope problem, an involved decision-maker, feasible location or delivery and a plausible path to paid work. Record unknown fit separately.
- Report qualified website inquiries per 100 comparable website visits with both raw counts. Track qualified share, conversations, proposals, wins, response time and disqualification reasons. Use Tally for form totals across consent states and PostHog for consented page progression. Count phone, text and email as inquiries when a message or call is received and classified.
- Before release, ask five representative owners on mobile to find the missed-inquiry path, compare a website fix with a rebuild, explain the free audit versus the Blueprint, and describe what happens after sending a request. Require four of five unprompted completions for each task and zero mistaken commitments. Address usability issues directly. Use matched full weeks to monitor results after launch.
- Consider a proof placement experiment only after the baseline and sample-size calculation support it. Use qualified inquiry rate as the primary measure, with total inquiries, disqualification and response time as checks.
