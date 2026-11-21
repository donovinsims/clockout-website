# Measurement policy

Funnel measurement is **off by default**. `src/scripts/analytics.ts` returns
before injecting anything unless the build has a non-empty `PUBLIC_GA4_ID`.
The production environment does not set that variable.

## Events

| Event | When it fires | What it is not |
| --- | --- | --- |
| `cta_click` | A real click on an `a.tsl-btn` link. Carries the link label, href and page. | Not a form start and not a lead. |
| `form_submit` | A verified `Tally.FormSubmitted` postMessage from the Clockout free-look form (`e5QDAO`), accepted only from `https://tally.so`. Fires at most once per page view. | Not a qualified lead. A submission is an enquiry, not a sale or a booked call. |

There is deliberately **no `generate_lead` event**. The site has no evidence
that a submission is a qualified lead, and the audit explicitly rejected
papering over the missing proof with an event name.

## Why the old `form_start` was removed

The Tally form is a cross-origin iframe. `focusin` and `pointerdown` listeners
on the wrapping `[data-tally]` element never see interactions inside the
iframe, so the old `form_start` event could not fire. The replacement listens
for Tally's official `Tally.FormSubmitted` `postMessage` and checks both the
origin and the form id before emitting anything.

## Consent and privacy

There is no consent UI on the site. Do not set `PUBLIC_GA4_ID` in production
until a privacy/consent decision has been made for the analytics provider and
the policy is reflected in `/privacy`. Enabling measurement without that
decision is a policy change, not a code change.

When measurement is enabled, verify with the browser network panel that no
request reaches `googletagmanager.com` or `google-analytics.com` while the
variable is unset, and use a synthetic `MessageEvent` to test `form_submit`
rather than submitting a real enquiry.

## Verification

- Build without `PUBLIC_GA4_ID`: no GA script in the HTML and no analytics
  request on load or interaction.
- Build with a dummy id and dispatch
  `{ event: 'Tally.FormSubmitted', payload: { formId: 'e5QDAO' } }` from
  `https://tally.so`: one `form_submit` entry in `dataLayer`.
- The same message from another origin or with another form id: no entry.
- Dispatch the same valid message twice: only one entry.
