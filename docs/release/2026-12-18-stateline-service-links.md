# Stateline service links and page copy

Verified locally on December 18, 2026. Branch `codex/stateline-service-links` is based on `1c8ccc9457c60c39900e9e6bf29513584d4a18c9`, the verified GitHub main revision at the start of this work. Production publication is pending release approval.

## What changed

### Home

[Source](../../src/pages/index.astro)

- Replaced the title “Clockout — Fix the bottleneck. Automate the rest.” with “AI & Automation for Stateline Businesses | Clockout.”
- Changed the hero lead to say that Clockout helps business owners across the Stateline region. The Roscoe, Illinois line above the heading identifies the base.
- Rewrote the lead under “Pick the path” to describe the Blueprint as a written plan and Concierge as help working through one priority. Each offer name links directly to its service page. The text points readers who are unsure where to start to the Free Business Audit.
- The existing “Explore services” hero link takes visitors directly to the Services hub.

### Services

[Source](../../src/pages/services.astro)

- Replaced the title “Business Process & Automation Services” with “Stateline Business Process & Automation Services | Clockout.”
- Replaced the generic search description with “Based in Roscoe, Illinois, Clockout helps Stateline businesses fix missed inquiries, slow handoffs, and repetitive work with practical automation.”
- Added this line to the hero before the calls to action. “Based in Roscoe, Illinois. I work with businesses across the Stateline region, on-site by appointment or over a call.” The “Stateline region” link opens Contact, which lists the published service area.
- The existing Blueprint and Concierge cards continue to link directly to their detail pages. The two meeting options come from the existing Services FAQ and Contact copy.

### Pricing

[Source](../../src/pages/pricing.astro)

- Added a line below the section jump links that lets readers explore all services, see what the Blueprint covers, or learn how Concierge sessions work.
- Each label opens the service page directly. The existing pricing cards retain their full-scope and inquiry links.

## Internal links verified

| Source page | Anchor text | Destination | Change |
| --- | --- | --- | --- |
| Home | Explore services | `/services` | Existing hero link verified |
| Home | Business & AI Blueprint | `/services/ai-assessment` | Added in the “Pick the path” paragraph |
| Home | AI Concierge | `/services/ai-concierge` | Added in the “Pick the path” paragraph |
| Services | Business & AI Blueprint | `/services/ai-assessment` | Existing offer card verified |
| Services | AI Concierge | `/services/ai-concierge` | Existing offer card verified |
| Services | Stateline region | `/contact` | Added in the hero |
| Pricing | Explore Clockout services | `/services` | Added below the section jump links |
| Pricing | Business & AI Blueprint | `/services/ai-assessment` | Added below the section jump links |
| Pricing | AI Concierge | `/services/ai-concierge` | Added below the section jump links |

The production-mode build has direct main-content links to Services from five sitemap pages, Blueprint from five, and AI Concierge from three. Counts use distinct source URLs and exact destination paths.

## Verification

The repository’s pinned Node version, `24.24.0`, ran the checks below. The Astro preview served this worktree’s production-mode `dist/` locally.

| Check | Result |
| --- | --- |
| `git diff --check` | Passed |
| `npm test` | 14 passed, 0 failures |
| `npm run check` | 54 files, 0 errors, warnings, or hints |
| `VERCEL_ENV=preview bash .ai/cezar/verify-site.sh` | Build succeeded. All 23 site checks passed, including the preview indexing policy for Community. |
| `VERCEL_ENV=production bash .ai/cezar/verify-site.sh` | Build succeeded. All 23 site checks passed, including HTTP 200 for each service route and the production indexing policy for Community. |
| `node scripts/check-catalog.mjs dist` | Passed for 7 offers, 2 care plans, and 31 built pages. |
| `node scripts/site-status.mjs --url http://127.0.0.1:4371/ --expect astro` | Confirmed the served artifact was Astro. |
| HTTP checks against all 30 production-mode sitemap URLs | Each returned 200, declared its expected production canonical, and had no HTML or HTTP noindex directive. |
| In-app browser at 1440 px and 390 px | Checked Home, Services, and Pricing. The links appeared in the main content, the two edited pages showed Stateline in the title and hero copy, and none of the three pages overflowed horizontally. |
| Browser navigation from Pricing | Clicked each of the three links and confirmed the destination URL and heading. |
| Browser link styling | All six new inline links were underlined. |

Astro emitted an existing deprecation warning for the Vercel adapter import when starting the local preview. The preview started and the checks above passed.

Publication and post-deploy checks are pending. After release, confirm the deployed revision and repeat the three service-link checks on the live site. Follow up in Search Console for crawl and indexing status on the individual service URLs.
