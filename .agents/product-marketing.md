# Clockout product-marketing context: approved v7

**Updated:** 2026-11-25. **Status:** current context for website, CRO, content and cloud coding agents. **Source:** merged Website PR #16, [`src/data/catalog.ts`](../src/data/catalog.ts), current pages, [`docs/CODEX-OPERATING-CONTEXT.md`](../docs/CODEX-OPERATING-CONTEXT.md), and HQ business policy. **Change:** Replaces the November 23 **pre-v7** marketing interpretation. The old version is preserved in Git history, **not** a second active source of truth.

**Do not change an approved price or scope from this document.** Public figures and inclusion/exclusion text live in `src/data/catalog.ts`. Signed agreements and founder approval determine what may be promised to a particular customer. Unknown customer demand, revenue, support capacity and live tool readiness remain unknown.

## What Clockout is

**One-liner:** Find the bottleneck. Fix the process. Automate the rest.

**Method:** Audit → Optimize → Automate.

**Category:** Founder-led business operations improvement and practical AI implementation, including paid assessment, done-for-you implementation, standalone done-with-you guidance and direct website services.

**Service promise:** Identify a genuine bottleneck in how a business operates; simplify the process; implement or guide appropriate improvements, using existing tools whenever practical. No pitch for software seats as a goal in itself.

**Location/audience:** Based in Roscoe, Illinois. Initially reaches owner-led businesses in Winnebago County including Roscoe, Rockton, Rockford, Loves Park, Machesney Park and South Beloit. Referrals or qualified requests from adjacent Stateline locations can be assessed individually. Property management is a strategic test, not a proven exclusive niche. Do not invent a “primary ICP” based only on market reports.

**Company structure:** Founder-led. Donovin is the person leading diagnosis, decisions and delivery. Don't claim a team, a customer success department or paid customers that the source evidence does not establish.

**Primary entry:** A **free Business Audit**, approximately an hour with written initial bottleneck findings and a fix-first recommendation. The free audit has value even if there is no paid engagement. It is **not** a 15-minute pitch.

## The four paths customers can buy

1. **Business & AI Blueprint, $995 once.** Deeper diagnostic with written roadmap, prioritization, tool/cost/risk analysis and a 30-minute walkthrough. Implementation is separate. Useful even when the buyer chooses not to hire Clockout for buildout.
2. **Done-for-You System Build, from $2,995 once.** A clearly scoped workflow, verified integrations and approvals, testing, recovery/fallback, handoff and client-owned essential accounts. The Blueprint is not mandatory for well-defined projects.
3. **AI Concierge, $1,000/month.** **Standalone** done-with-you work on one active priority: two 45-minute sessions/month, a shared workspace, and up to 60 minutes/month async guidance. This is **not** an AI receptionist, unlimited implementation, or a maintenance plan. No paid assessment or website prerequisite.
4. **Websites & Optimization.** Website Fix Sprint $695, Five-Page Website $995, Business Website $1,495 for up to ten useful pages, and **Founding Website $750** strictly for the first three *verified eligible paid* projects. Directly purchasable without assessment. Optional Website Care $99/month; optional System Care from $249/month. Extra standard pages $150 and distinct researched service/location pages from $225 as scoped.

All prices are USD and generally exclude separately agreed provider costs and usage. A published starting price does not guarantee suitability, availability, a launch deadline, third-party access or any particular contract. The original November 23 catalog with $2,495 automation and $299 care prices is superseded. The older “flat Diagnosis, quote-only implementation, no published price list” description is superseded.

### Why the free and paid assessment both exist

- **Free Audit:** identify the main operational or website bottleneck and write down the first useful direction. About one hour.
- **$995 Blueprint:** investigate more deeply, map and prioritize, document assumptions, tool options, costs, dependencies, risks and a workable roadmap. The buyer keeps it and is not required to buy implementation.

The difference is **scope and depth**, not intentionally shrinking the free offer.

### Why Concierge and implementation both exist

- **Concierge:** ongoing collaborative guidance; customer participates in the work and decisions; limited predictable time.
- **System Build:** separate done-for-you deliverable with scoped implementation, testing and handoff.
- **AI receptionist:** a potential separately scoped system build with required compliance, failure handling and provider costs, **not** Concierge.

## Buyer pains worth investigating (not assumed facts)

Repeated missed or misrouted inquiries, delayed estimates, lost follow-up, manual data re-entry, scheduling handoffs, inaccessible job information, property-maintenance coordination and owner-dependent decision bottlenecks. A working customer website does not mean there is no operational problem. An AI tool is not inherently the solution.

**Positioning test:** Would a specific improvement be worth more to the owner than its approved price and ongoing cost, based on their own records and process? If not, recommend a simpler change, an existing software feature, a smaller website fix or no project.

**Do not manufacture local demand evidence.** Historical master prospect rows and vendor studies are prospecting inputs, not customer interviews or proof that a market wants to buy Clockout's offer.

## Copywriting, sales and conversion

Use clear, direct, first-person founder voice. Explain the specific business problem and outcome before AI terms. Prefer examples that a local owner recognizes: a quote that never received follow-up, a maintenance request lost between messages, a job detail stored only in one phone.

**Information hierarchy:**

1. Business pain/problem.
2. What changes and who owns the process.
3. Relevant offer and published price.
4. Honest scope, exclusions and decision control.
5. Visible next action: appropriate inquiry or free audit.

**Navigation and site:** Assessment and AI Concierge should remain prominently discoverable through homepage, `/services`, `/pricing` and direct `/services/ai-assessment` and `/services/ai-concierge` pages. Websites are a parallel pathway, not the whole homepage. The primary audit CTA remains visible; paid service CTAs should preserve `service` intent when possible.

**Proof rules:** Demos, prototypes and working examples must be labeled. Names, numbers, quotes, client logos and outcomes require documented evidence and permission. No fabricated “10× ROI,” false countdown, review gating, promised rankings, revenue or productivity figures. See [`docs/cro/proof-requirements.md`](../docs/cro/proof-requirements.md).

**Commercial objections:**

- “Do I need a Blueprint first?” → No for clearly scoped builds, Concierge or websites.
- “Why pay for a Blueprint if the audit is free?” → The paid deliverable is a deeper, usable priority roadmap with tool/cost/risk information, not an extended sales pitch.
- “Is Concierge an AI receptionist?” → No. It is a standalone done-with-you working relationship.
- “Do I have to keep paying monthly?” → No for a one-time deliverable; optional care and separate provider fees depend on scope.
- “Will it guarantee more leads?” → No. Agree to controllable deliverables and verification tests, not market outcomes.
- “Will I own my accounts?” → Essential accounts should remain client-controlled where practical; exact deliverable and licensing rights follow the signed agreement.

## Funnel and data ethics

- The website contact form embeds **Tally `e5QDAO`**. A query parameter such as `?service=concierge` can prefill a configured hidden field. The actual final submission/capture of that field was **not proven** in automated PR #16 testing; verify with an authorized manual test.
- `src/scripts/analytics.ts` uses `PUBLIC_GA4_ID` to gate analytics. It is off by default pending privacy/consent approval; no analytics means do not assert conversion rates.
- A clicked CTA is not a lead, a Tally submission is not an automatically qualified lead, a qualified lead is not an authorized outreach recipient, and an approved proposal is not money collected.
- Katie is intended to manage email lifecycle, but HQ's provider/send configuration remains disabled pending verified identity, suppression, approval and transport. Do not imply autonomous outreach is already running.
- Existing research and demos are not paid client testimonials.

## Content and design execution boundaries

**Current UI authority:** Astro `src/`, components, existing style tokens and rendered QA, not the old Framer export or a new design framework. Favor concise, mobile-first, accessible content with real visible prices and clear offer comparisons. Avoid needless page length, duplicate pricing blocks and blanket “AI agents” hype.

**Documentation hierarchy:** For any pricing or deliverable text inspect `src/data/catalog.ts` first, then the relevant Astro page. For process or operational claims consult the current HQ source-of-truth and founder-approved scope. Old project plans and the prior marketing-context commit are historical, even if still in the repository.

**Site links:** [Home](../src/pages/index.astro), [Services](../src/pages/services.astro), [Pricing](../src/pages/pricing.astro), [Contact](../src/pages/contact.astro), [Assessment](../src/pages/services/ai-assessment.astro), [Concierge](../src/pages/services/ai-concierge.astro).

## Current gaps, not claims

- Founding website remaining slots are not verified.
- Tally service attribution is configured but not proven end-to-end.
- A later local website gate error and browser parity remain unresolved in the Nov 25 handoff.
- Contact/submission analytics and consent have not been approved as live measurement.
- HQ runtime offer/quote policy and direct-inquiry lifecycle have not been fully reconciled with public v7 code.
- Customer proof and recent prospect/customer results are not substantiated in these files.

**Codex instruction:** Re-read current source before acting, preserve the v7 commercial model, check exact dependency/tool availability, make bounded changes on a review branch, test actual rendered behavior and stop before unauthorized merge, deployment or customer communication.
