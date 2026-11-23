# Marketing skills (tracked subset)

The 53 skills in this directory are vendored from
[coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)
at commit `5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` (2026-11-19), MIT licensed,
© Corey Haines.

This is the one part of `.agents/` that is tracked in git. It exists so that a
fresh Freebuff Cloud session, which starts from a clean checkout, can discover
and load these skills without running `npx skills add` first. Everything else
in `.agents/` (the ~470 UI/design skills, ~320 MB) stays ignored. See
`.gitignore` for the per-folder negations.

## License

MIT, reproduced here because the copied files are a substantial portion of the
upstream work:

> MIT License
>
> Copyright (c) 2025 Corey Haines
>
> Permission is hereby granted, free of charge, to any person obtaining a copy
> of this software and associated documentation files (the "Software"), to deal
> in the Software without restriction, including without limitation the rights
> to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
> copies of the Software, and to permit persons to whom the Software is
> furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all
> copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
> IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
> FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
> AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
> LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
> OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
> SOFTWARE.

## What is and is not vendored

- **Vendored:** every skill's `SKILL.md`, plus every Markdown file under its
  `references/` and `assets/` directories.
- **Not vendored:** `evals/`, `scripts/`, `tools/`, tests, plugin manifests and
  every non-Markdown file (`.json`, `.js`, `.mjs`, `.py`, `.html`, `.csv`).
  Nothing outside the 53 skill folders is copied.

Two skills reference a non-Markdown local asset that is deliberately absent
under that rule: `conversion-tracking` points at
`assets/gtm-recipes/event-map.json` and `ad-creative` at
`assets/creative-review-template.html`. The prose and guidance in those skills
still load; the local asset links do not resolve.

## Clockout overrides

The Clockout overrides in `AGENTS.md` beat any skill in this directory. When a
skill's advice conflicts with the following, the following wins:

1. **CTA blue is `#2337FF`.** No skill may introduce a different primary CTA
   colour.
2. **Original fonts only: Fraunces / Inter Tight / Inter / Martian Mono.** No
   substitute or additional typefaces.
3. **No invented proof or social-proof numbers.** Testimonials, logos, counts
   and metrics must be real and sourced or omitted; a skill's example numbers
   are examples, not copy.
4. **Every visual must demonstrate something.** No decorative screenshots,
   abstract hero art or filler imagery — a visual earns its place by showing
   the product, the result or the mechanism.

## Skills

All 53 share the source `coreyhaines31/marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1`.

| Skill | Source @ SHA | Use |
| --- | --- | --- |
| `ab-testing` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Plan, run and read A/B tests: sample size, duration, significance, hypotheses. |
| `ad-creative` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Write and judge ad creative: hooks, headlines, primary text, variations. |
| `ads` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Plan, run and fix paid ads on Google, Meta and LinkedIn. |
| `ai-seo` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Get cited and recommended in AI answers (ChatGPT, Perplexity, AI Overviews). |
| `analytics` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Set up or audit analytics: tracking plans, GA4, GTM, event naming. |
| `aso` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Audit and optimize App Store and Google Play listings. |
| `attribution` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Work out which marketing actually drives revenue and which numbers to trust. |
| `churn-prevention` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Reduce churn with cancel flows, save offers and failed-payment recovery. |
| `co-marketing` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Find and run co-marketing partners and joint campaigns. |
| `cold-email` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Write and run B2B cold outbound: openers, follow-ups, deliverability. |
| `community-marketing` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Build and grow an online community that members keep using. |
| `competitor-profiling` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Research competitors into dated profiles with fact kept apart from inference. |
| `competitors` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Create or audit "X vs Y" and "X alternative" comparison pages. |
| `content-strategy` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Plan content: topic clusters, editorial calendars, priorities. |
| `conversion-tracking` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Set up and debug conversion tracking: GTM, pixels, CAPI, Enhanced Conversions. |
| `copy-editing` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Tighten, proofread and refresh existing copy without rewriting it. |
| `copywriting` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Write or rewrite page copy: headline, promise, message hierarchy. |
| `cro` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Diagnose and fix conversion on landing, pricing and form pages. |
| `customer-research` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Run and synthesize interviews, surveys, reviews and voice-of-customer data. |
| `directory-submissions` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | List a product in startup, SaaS, AI, MCP and review directories. |
| `emails` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Build lifecycle email sequences: welcome, onboarding, nurture, win-back. |
| `events` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Plan, run, sponsor or speak at events and webinars. |
| `free-tools` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Decide, plan and build a free interactive tool as marketing. |
| `image` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Create, generate, edit and optimize marketing images. |
| `influencer-marketing` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Run creator, influencer and ambassador partnerships. |
| `launch` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Plan a product or feature launch and get it noticed. |
| `lead-magnets` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Choose and gate lead magnets that earn the email. |
| `link-building` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Earn backlinks and mentions safely, including the paid-link rules. |
| `marketing-council` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Convene simulated expert takes on one marketing decision. |
| `marketing-ideas` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Pick growth tactics from a library of 139 ideas. |
| `marketing-loops` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Design recurring marketing checks an agent runs on a cadence or trigger. |
| `marketing-plan` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Build a full marketing or go-to-market plan with budget and sequencing. |
| `marketing-psychology` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Apply buyer psychology honestly: anchoring, proof, scarcity, framing. |
| `offers` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Design the offer: value stack, bonuses, guarantees, honest urgency. |
| `onboarding` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Improve onboarding and activation after signup. |
| `paywalls` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Create in-app paywalls and upgrade moments. |
| `popups` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Create popups, modals, slide-ins and banners that help rather than annoy. |
| `pricing` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Set pricing, packaging, tiers and price changes. |
| `product-marketing` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Create or update the product marketing context doc: ICP, positioning, voice. |
| `programmatic-seo` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Plan SEO pages at scale from templates and data without thin pages. |
| `prospecting` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Find and qualify outbound prospects: signals, enrichment, verification. |
| `public-relations` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Earn press coverage, pitch journalists and handle crisis communications. |
| `referrals` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Build referral, affiliate and review programs. |
| `reverse-engineer-marketing` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Reconstruct how another company grew, from public data and archives. |
| `revops` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Design lifecycle stages, lead scoring, routing and sales handoff. |
| `sales-enablement` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Build sales collateral, decks, one-pagers and objection handling. |
| `schema` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Add, fix and validate JSON-LD schema markup. |
| `seo-audit` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Audit technical and on-page SEO, indexing and Core Web Vitals. |
| `signup` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Improve signup, registration and trial-start flows. |
| `site-architecture` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Plan site hierarchy, navigation, URL structure and internal linking. |
| `sms` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Run SMS, MMS and WhatsApp marketing within consent rules. |
| `social` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Write organic social content for LinkedIn, X, Instagram, TikTok and Facebook. |
| `video` | `marketingskills@5b2b400eec1e7e1cec76245a715d0b0d4fd2a9c1` | Create video with AI tools or code, repeatably. |

## Updating

Re-copy from a newly pinned commit; do not edit files here by hand and do not
run `npx skills update` against this directory. Bump the SHA above, refresh the
subset with the same Markdown-only rule, and update the Clockout overrides if a
new skill introduces a claim or visual pattern they forbid.
