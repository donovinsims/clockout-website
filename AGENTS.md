# AGENTS.md

Rules for any agent working in `clockout-website`. Read this before your first
edit. The site is one person's business, not a demo: a wrong claim or a
surprise deploy costs real inquiries.

## The business, in facts

- Clockout is Donovin Sims' practice, based in Roscoe, Illinois, serving
  owner-led businesses around Rockford and the Stateline.
- The offer, as the site states it: a free look (about an hour, written
  bottleneck list, no obligation), then a flat-price diagnosis, then a scoped
  implementation. Nothing on the site promises otherwise.
- The only public contact address is **`donovin@clockout.us`**. The only phone
  number is **(608) 713-1651**. Do not add, infer or "improve" either.
- The blog has **18 articles**. Their copy is settled.

## Hard rules

1. **One email address only.** `donovin@clockout.us`. Never introduce another
   address, alias, or a `mailto:` that points somewhere else.
2. **No invented proof.** No testimonials, client names, case studies, logos,
   review counts, star ratings, "trusted by", or results/metrics that the owner
   has not supplied and that the repo cannot show. If a section needs social
   proof the site does not have, say so instead of writing it.
3. **Blog content is settled.** Do not rewrite, retitle, reorder, re-date, add
   or delete articles as a side effect of another task. Content changes are
   their own request.
4. **Analytics stays off.** Leave `PUBLIC_GA4_ID` unset and add no other
   tracker, pixel or tag. Turning it on is the owner's decision.
5. **The preview newsletter 403 is correct.** A POST from a Vercel preview to
   the bridge Worker answers `403 {"error":"origin"}` because preview origins
   are not on the Worker's allowlist. Do not "fix" this by loosening the
   client, adding a proxy, hiding the error, or editing the Worker.
6. **Never touch infrastructure from a site task.** DNS, domains, Vercel
   project settings (framework, build/install/output, Node version, SSO,
   retention), the Cloudflare bridge Worker, the Tally form, the Sequenzy list,
   and Whop are all out of bounds unless the request names that system
   explicitly.
7. **Stay in this repo.** No changes to other folders, other repositories, or
   anything outside `clockout-website`.

## Verification standard

"A 200" and "the HTML matches" are not proof. The standard is a
**settled-state render**:

- fonts loaded, scripts run, no layout shift mid-check;
- the route actually shows its content (nav, hero, footer, form) rather than a
  blank shell;
- for anything touching layout or interaction, it was looked at, at desktop and
  one narrow width.

What to run, minimum, before claiming a change works:

```bash
./scripts/verify-site.sh                                   # 11 gate checks
node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro
```

If you could not render the page (SSO-protected preview, no browser), say
**built, not rendered** and name what is unverified. Never report a check you
did not run.

Two facts that keep tripping people up:

- `astro build` is not byte-reproducible: `Faq.astro` gives each FAQ block a
  `Math.random()` id prefix, so two builds of the same tree differ only in
  `faq-xxxxxx-*` ids. Normalise those ids before diffing builds.
- Preview URLs are SSO-protected. A 401 in an anonymous client is expected;
  401s say nothing about whether the build is correct.

## Branch and PR discipline

- Never commit to `main`. Branch off it: `git switch -c <topic> origin/main`.
- One coherent change per branch; do not mix a cleanup with a redesign.
- Push the branch, open a PR with the evidence, and **stop**. The owner merges.
- Do not merge, force-push `main`, retarget, or deploy by hand.
- Vercel only builds commits authored by the linked GitHub identity. Commit as
  `Donovin Sims <159774519+donovinsims@users.noreply.github.com>` using
  `git -c user.name=… -c user.email=… commit`, without changing repo config.

## Routing

State a `Routing:` line before substantive work, naming the skill or approach
and the scope, for example:

```
Routing: documentation-writer · docs-only · no source or config changes.
```

## Where things live

| Need | File |
| --- | --- |
| A page | `src/pages/<route>.astro` |
| Shared head/metadata/build marker | `src/layouts/Base.astro` |
| Nav, footer, newsletter form | `src/components/Nav.astro`, `Footer.astro` |
| Blog article | `src/content/blog/<slug>.md` (+ schema in `src/content.config.ts`) |
| Canonical URL set | `src/pages/sitemap.xml.ts` |
| Interaction, newsletter POST, filters | `src/scripts/ui.ts` |
| Optional GA4 | `src/scripts/analytics.ts` |
| Legacy URL redirects | `vercel.json` |
| Release gate | `scripts/verify-site.sh` |
| Port identity check | `scripts/site-status.mjs` |

Architecture: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md). Shipping and
rollback: [`docs/RUNBOOK.md`](docs/RUNBOOK.md).
