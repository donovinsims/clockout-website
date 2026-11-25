# Pricing Catalog Implementation Plan

> **Superseded by v7.** This plan records the v3 rollout. Use the [current catalog](../../../src/data/catalog.ts), [v7 merge](https://github.com/donovinsims/clockout-website/pull/16) and [current state](../../current-state.md) for public terms and new work.

> **For agentic workers:** This plan was executed on 2026-11-24 on branch `feat/pricing`. Steps are recorded as complete. Use `superpowers:executing-plans` to extend it.

**Goal:** Replace the site's unpublished "Flat"/"Scoped" three-stage pricing with the founder-approved v3.0 catalog: a free review, four fixed-price offers, and three optional care plans.

**Architecture:** One TypeScript catalog module is the single source of truth. The home page, `/services`, `/how-it-works`, and the new `/pricing` route render from it, so a figure cannot drift between pages. Prices are server-rendered HTML, not images or script output.

**Tech Stack:** Astro 5, TypeScript, plain CSS in `src/styles/site.css` plus page-scoped styles. No dependencies added.

**Spec:** Founder-supplied "Final Pricing, Grand Slam Offers & Lead Capture Guide" v3.0 (2026-11-23). Its operational subset is encoded in `src/data/catalog.ts`; the full document is not in this repository.

## Global Constraints

- Prices are fixed at $750 / $1,495 / $695 / from $2,495; care plans $99, $299, from $299 per month.
- Founding pricing is limited to the first three eligible paid projects. No counter, no invented availability.
- No invented proof, testimonials, rankings, lead counts, or revenue claims.
- No payment collection, no card fields, no checkout link. Invoices are provider-hosted and out of scope.
- Every published price must appear in ordinary HTML text.
- No new dependency, framework, or build step.
- Deferred: the 8-check contact tool, the follow-up kit, proposals, structured offer markup.

## Tasks

### Task 1: Catalog module

**Files:** Create `src/data/catalog.ts`.

Export `Offer`, `offers`, `CarePlan`, `carePlans`, `freeReview`. Each offer carries id, tag, name, badge, price, price note, payment split, timeline, availability, headline, who, outcome, three card bullets, inclusions, named bonuses, owner responsibilities, assurance, exclusions, optional add-ons/note, and CTA.

### Task 2: `/pricing` route

**Files:** Create `src/pages/pricing.astro`; modify `src/pages/sitemap.xml.ts`.

Render the free-review band, four offer blocks (ten fields each), three care plans, and seven objection FAQs. Add `/pricing` to the sitemap between `/services` and `/how-it-works`.

### Task 3: Home page

**Files:** Modify `src/pages/index.astro`.

Replace the three plan cards with a 2×2 offer summary reading from `catalog.ts`; add a care-plan line; add "What does a website cost?" and "Do I need a monthly plan?" FAQs.

### Task 4: Services

**Files:** Modify `src/pages/services.astro`.

Insert a priced problem router (better website / existing site / repetitive work) as section 03 and renumber the following section tabs.

### Task 5: How it works

**Files:** Modify `src/pages/how-it-works.astro`.

Retire the paid Diagnosis stage and the three-column comparison table (including its mobile cards and CSS). Keep the process narrative and the tool-cost table. Rewrite the pricing FAQs, hero facts, and meta description.

### Task 6: Remaining surfaces

**Files:** Modify `src/pages/contact.astro`, `src/content/blog/the-free-look.md`, `src/components/Nav.astro`, `src/components/Footer.astro`, `src/layouts/Base.astro`, `src/components/Marquee.astro`, `src/pages/about.astro`.

Remove the last "paid diagnosis" references, add Pricing to navigation, and align service-area claims to Winnebago County (Belvidere removed from the served list).

### Task 7: Verification

**Files:** Modify `.ai/cezar/verify-site.sh`, `docs/current-state.md`.

Add `/pricing` to both route lists, add a check that `/pricing` carries all four figures, then build, serve `dist/` on 4400, run `site-status --expect astro` and the gate, and render `/pricing` at desktop and mobile widths.

## Review Focus

- A stale figure on any page: every surface reads from `catalog.ts`, and the gate greps the four prices.
- A founding-price claim outliving its three slots: copy states the condition, never a live count.
- A care plan presented as required: every mention says optional and month to month.
- An assurance stronger than the signed agreement: wording describes the process, not a refund right.
- A price hidden from crawlers: all figures are static HTML.
