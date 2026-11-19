# External completion checklist — Clockout audit

These are follow-up instructions for the owner/operator with access to Tally, Cloudflare, Sequenzy and Vercel. They are **pending**; this implementation pass does not change live settings, submit a live contact form, create a newsletter subscriber, or deploy either repository. One early bridge regression made a rejected request with a placeholder key (HTTP 401); see the bridge `test/REPORT.md`. The harness now blocks unmocked network requests. Capture dated screenshots or other evidence for each completed step.

## Tally contact form `e5QDAO`

The public form was inspected read-only. Its visible fields are First name, Last name, Work email, Business name, team-size dropdown, “Where does work get stuck?” checkboxes (Missed inquiries / Slow follow-up / Too much phone tag / Everything depends on me), “What keeps slowing you down?” textarea, and required checkbox “I agree that Clockout may contact me about this request.” No submission was made.

1. Sign in to Tally and open **Forms** → `e5QDAO` (the Clockout Free Look form). Confirm the form ID before making changes.
2. In **Settings**, scroll to **Email notifications** and enable **Self email notifications**. In **To**, set `donovin@clockout.us` as the only recipient; retain all answers in the notification body. If this account cannot edit **To**, record the plan/account restriction rather than assuming mail forwarding is configured. See [Tally self notifications](https://tally.so/help/self-email-notifications).
3. Edit the form, insert a custom Thank You page with `/thank`, and use: “Your request is in. I’ll reply personally, usually the same business day, to arrange a free look. You’ll keep a written list of what to fix first. Sending this request does not subscribe you to the newsletter.” Publish only in a separately authorized external pass. All Tally forms already have a default thank-you page; this changes its content. See [Tally form building](https://tally.so/help/how-to-create-a-form).
4. In the form editor, insert `/recaptcha` immediately before the submit button. Publish in the external pass and verify the public form shows the challenge when required. Leave the contact-permission checkbox separate from newsletter consent. See [Tally reCAPTCHA](https://tally.so/help/recaptcha).
5. In the published form’s **Integrations** tab, click **Connect** beside **Google Sheets**, then **Log in to Google** with a Clockout-owned account. Name the connection `Clockout free-look backup`; select the account, spreadsheet and sheet. Enable **Export existing submissions** if historical records should be backed up, then **Save changes**. Restrict Sheet sharing to the owner, record its location privately, and document retention/deletion. A new test submission must create a row. See [Tally Google Sheets](https://tally.so/help/google-sheets-integration).
6. Only after all settings are ready, make one clearly labeled test submission with owner-controlled test data. Verify receipt at `donovin@clockout.us`, the confirmation screen, and a corresponding backup record. Delete the test data from Tally, the inbox, and backup storage after verifying. Do not use a real prospect's information.
7. Record the completed setting names, notification recipient, backup location/access, test date, and cleanup result in the project README or the operator's private records. Do not store credentials or submission contents in the website repository.

## Cloudflare Worker and rate limit

1. Before an authorized deploy, confirm account namespace ID `8472639150` is unused by other rate-limit bindings. The bridge `wrangler.toml` defines `SUBSCRIBE_RATE_LIMITER`, `limit = 5`, `period = 60`; use Wrangler 4.36.0 or newer. Deploy from that file, then inspect **Workers & Pages → whop-kit-bridge → Settings → Bindings** for the same binding. The Worker keys it by Cloudflare’s trusted `CF-Connecting-IP`. This is an approximate limit per Cloudflare location, not a strict global counter. See [Cloudflare rate limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/).
2. Confirm only `https://clockout.us` and `https://www.clockout.us` are allowed as request Origins. Requests with a missing or unapproved Origin should receive 403. Verify that rate-limited requests receive 429 with a retry hint, and the three honeypots (`website`, `company`, `title`) preserve the fake `{ok:true}` response without creating a Sequenzy contact.
3. Deploy only through the approved bridge repository workflow after code review. Recheck `/health`, `/health/deep` public response shape (`{ok:boolean}` only), webhook behavior, and Sequenzy double opt-in. Keep diagnostic details in logs; do not expose secrets or configuration in the public response.

## Newsletter verification and cleanup

1. Confirm the Worker remains configured for Sequenzy double opt-in and the verified `clockout.us` sending domain; public sender/contact address is `donovin@clockout.us`.
2. Use the provider's test/sandbox path if available. If a real address is unavoidable, use an owner-controlled alias clearly reserved for testing and submit only after local tests are complete. Verify pending state, confirmation email, and confirmed state without adding a prospect.
3. Remove the test address from the pending and subscribed lists, suppressions if applicable, and any test-only tag. Confirm it no longer appears in active subscribers. Keep the Worker API key server-side.
4. Test invalid email, 429, provider failure and network failure in local mocked responses; those should not create contacts. A 400 response must display “That email doesn't look right — check it and try again” and focus the email input. Service failures must direct visitors to `donovin@clockout.us`.

## Hosting / live confirmation

1. After a separately authorized deployment, verify the intended Vercel production deployment and all static routes, including true 404 behavior. Check the live privacy text, all public email addresses and telephone links, and `clockout815` (zero results).
2. Distinguish the read-only Tally inspection and rejected placeholder-key API request in the bridge test report from the separately authorized external test submission above.
3. Keep dated evidence for deployed commit IDs and settings changes. This local task explicitly does not include deployment, live configuration changes, or form submission.
