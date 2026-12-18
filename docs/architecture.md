# Website architecture and verification

[Website current state](current-state.md) records the observed revision, release and open work. [ClockoutHQ](https://github.com/donovinsims/clockouthq/blob/main/Clockout%20Context/docs/README.md) owns business strategy, quote authority and operations.

| Area | Source and behavior |
| --- | --- |
| Build and routes | [Astro config](../astro.config.mjs) sets static directory output in `dist/`, canonical site `clockout.us`, no trailing slashes and port 4400 for local dev and preview. [Package manifest](../package.json) declares Astro 5 and [lockfile](../package-lock.json) pins 5.18.2 on the reviewed baseline. [`src/pages/`](../src/pages/) generates routes. |
| Layout and styles | [Base](../src/layouts/Base.astro) renders common metadata and assets. [Navigation](../src/components/Nav.astro), [footer](../src/components/Footer.astro), shared [styles and tokens](../src/styles/) and page-scoped CSS handle layout and interaction. Assets live in [`public/`](../public/). |
| Offers | [Catalog](../src/data/catalog.ts) owns public price and scope. Home, [services](../src/pages/services.astro), [pricing](../src/pages/pricing.astro) (short cards) and [pricing-scope](../src/pages/pricing-scope.astro) (full scope, anchored per offer) and [how it works](../src/pages/how-it-works.astro) use it. The [Blueprint](../src/pages/services/ai-assessment.astro) and [Concierge](../src/pages/services/ai-concierge.astro) pages have distinct routes and scope. |
| Community | [Community page](../src/pages/community.astro) plus [landing copy](../src/data/community/landing-copy.ts) and [config](../src/data/community/config.ts) own the AI for Stateline Business Owners pitch: benefit/value only, numbers panel (7 rooms / 30 posts / 12 workflows / $0), biweekly calls, member tools. Join links go to Whop; the community itself lives there, not in this repo. |
| Blog and discovery | [Content collections](../src/content.config.ts) validate [Markdown posts](../src/content/blog/). The blog route generates article pages. [Sitemap](../src/pages/sitemap.xml.ts) and [RSS](../src/pages/rss.xml.ts) generate their own XML. Base provides canonical and social metadata. The static robots policy links to the sitemap. |
| Inquiry | [Contact](../src/pages/contact.astro) embeds Tally with a standalone fallback and sets allowlisted `service` and `originPage` on both URLs before the iframe loads. Tally has matching hidden fields. Inquiry receipt, delivery and qualification are different events. |
| Newsletter and analytics | [UI script](../src/scripts/ui.ts) posts newsletter requests to a Cloudflare Worker. [PostHog](../src/scripts/posthog-site.ts) requires a configured project, an eligible hostname and explicit analytics consent. [Event handling](../src/scripts/analytics.ts) validates Tally origin, iframe window and form ID. Vercel aggregate traffic measurement is separate. Follow the [consent and event policy](cro/measurement.md). |
| Hosting | [Vercel configuration](../vercel.json) supplies clean URLs and legacy redirects. The production project name reflects the Framer era. Its active site uses Astro. Root HTML, export assets and `serve.js` remain available for reference. |

## Verify the website

Run `npm ci` and `npm run build` from a clean worktree. Run `node scripts/check-catalog.mjs dist` to detect price and prerequisite drift. Use `npm run preview` and `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro` to identify the built artifact.

The [full gate](../.ai/cezar/verify-site.sh) builds, previews, and checks routes, catalog, footer links, sitemap, RSS, CSS and missing-route handling. Run it with `VERCEL_ENV=preview` and `VERCEL_ENV=production` for indexing-sensitive changes. Both modes pass on the current Mac baseline. [Website checks](../.github/workflows/site-checks.yml) runs the production-equivalent gate once and runs the catalog check on that output. For visible changes, check the relevant journeys in a browser and record tested widths. A successful deployment alone establishes neither parity nor funnel delivery.

## Agent tooling

The clean clone has the [tracked Superpowers mirror](../.ai/cezar/skills/superpowers/). The 53 vendored marketing skills under `.agents/skills/` were removed Dec 18, 2026; Boring Marketing Skills is the first-priority marketing source. The owner’s larger installed library, `.claude/`, `node_modules/` and `dist/` have separate local or generated lifecycles. Restore only required tools.

Optional cezar execution requires an installed runner and an authorized provider. The [fix-and-verify workflow](../.ai/cezar/workflows/fix-and-verify.yaml) uses the full gate. A parallel runner needs a separate branch and worktree per task. Historical OpenCode launch, review-package and skill visibility procedures are available in the [previous agent instructions](https://github.com/donovinsims/clockout-website/blob/d9dfabec937de329d00189cd4778fc426dc75968/AGENTS.md). Use [curation](../scripts/curate-skills.mjs) and [project overlays](../scripts/apply-skill-overrides.mjs) only when the task changes the installed skill surface.
