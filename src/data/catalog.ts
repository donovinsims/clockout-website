// The published commercial catalog. Every page that shows a price reads from
// here, so the same offer cannot drift between the home page, /services,
// /how-it-works and /pricing. Figures and terms come from the founder-approved
// catalog v7 (2026-11-24), which supersedes v3.0; change them only with a new
// founder decision.

import { offerIds, type PaidOfferId } from './inquiry.ts';

export interface Offer {
  id: PaidOfferId;
  /** Which pricing group the offer belongs to. */
  group?: 'ai' | 'website';
  tag: string;
  name: string;
  badge: string;
  price: string;
  priceNote: string;
  payment: string;
  timeline: string;
  availability: string;
  headline: string;
  who: string;
  outcome: string;
  summary: string[];
  includes: string[];
  bonuses: { name: string; text: string }[];
  owner: string[];
  assurance: string;
  exclusions: string[];
  addons?: string;
  note?: string;
  cta: { label: string };
}

const freeAuditCta = 'Request a Free Business Audit';

export const offers: Offer[] = [
  {
    id: offerIds.blueprint,
    group: 'ai',
    tag: 'Assessment',
    name: 'Business & AI Blueprint',
    badge: 'Written roadmap',
    price: '$995',
    priceNote: 'one time',
    payment: 'One-time payment',
    timeline: 'Written deliverable, then a 30-minute walkthrough',
    availability: 'Standalone · implementation sold separately',
    headline: 'Know what to fix first — and what it will take.',
    who: 'Owners who need a prioritized plan before spending on tools, automation, or a build.',
    outcome:
      'A written assessment of how the business runs, the bottlenecks worth fixing first, and a roadmap you can act on with or without me.',
    summary: ['Written assessment and prioritized roadmap', 'Tool, cost, and risk analysis', '30-minute walkthrough'],
    includes: [
      'A review of how work moves through the business today',
      'A prioritized roadmap: what to fix first, and why',
      'Tool, cost, and risk analysis for each recommended step',
      'A written deliverable you keep',
      'A 30-minute walkthrough of the findings',
      'Implementation sold separately, with no obligation to buy it',
    ],
    bonuses: [],
    owner: [
      'Access to the people who run the work',
      'One working session to walk through the business',
      'Any process notes you already keep',
    ],
    assurance:
      'The deliverable is the written assessment and roadmap. Implementation is sold separately, and nothing further is required to use the plan.',
    exclusions: [
      'Implementation, configuration, or tool setup',
      'Ongoing support or maintenance',
      'Guaranteed revenue or productivity results',
    ],
    note: 'The free audit is a first look. The Blueprint is the deeper written assessment and prioritized plan.',
    cta: { label: 'Ask about the Blueprint' },
  },
  {
    id: offerIds.systemBuild,
    group: 'ai',
    tag: 'Implementation',
    name: 'Done-for-You System Build',
    badge: 'Bounded workflow',
    price: 'From $2,995',
    priceNote: 'one time',
    payment: '50% deposit · balance after acceptance, before activation',
    timeline: 'Subject to verified scope',
    availability: 'No Blueprint required for clearly scoped projects',
    headline: 'The fix, built and handed over.',
    who: 'Businesses with one clearly scoped workflow to implement.',
    outcome:
      'One bounded workflow implemented in the tools you already use, tested, with safeguards and a documented handoff.',
    summary: ['Bounded workflow implementation', 'Testing, safeguards, and handoff', 'No mandatory assessment purchase'],
    includes: [
      'One defined business process, mapped current versus improved',
      'One bounded workflow implementation',
      'Up to two supported integrations',
      'Defined human approval points and exception handling',
      'Testing and a recovery path before go-live',
      'Documentation and owner training',
      'Thirty days of in-scope defect correction',
    ],
    bonuses: [
      {
        name: 'Before-and-After Workflow Blueprint',
        text: 'The original process and the improved workflow, in plain English.',
      },
      {
        name: 'Exception & Escalation Map',
        text: 'What happens when information is missing, something errors, or a person needs to decide.',
      },
      {
        name: 'Owner Control Guide',
        text: 'How to monitor, pause, review, or stop the workflow.',
      },
      {
        name: 'Manual Fallback Procedure',
        text: 'How to keep the essential process running when the automation is unavailable.',
      },
    ],
    owner: [
      'Access to the systems involved',
      'Approval of the exact actions the system may take',
      'The people who run the process today',
      'Final acceptance before activation',
    ],
    assurance:
      'No production activation until the approved tests, permissions, and human oversight controls pass. You get the documentation and the manual fallback before go-live.',
    exclusions: [
      'Unlimited integrations or unbounded AI agents',
      'Sensitive-data automation without compliance review',
      'Guaranteed revenue or productivity results',
      'Ongoing support beyond a care plan',
    ],
    note: 'A Blueprint is not required to start. For a clearly scoped workflow, the build can be quoted directly.',
    cta: { label: 'Ask about a build' },
  },
  {
    id: offerIds.concierge,
    group: 'ai',
    tag: 'Done with you',
    name: 'AI Concierge',
    badge: 'Standalone',
    price: '$1,000',
    priceNote: 'per month',
    payment: 'Monthly',
    timeline: 'Starts with a kickoff session',
    availability: 'Standalone · no assessment required',
    headline: 'One priority at a time, worked on together.',
    who: 'Owners who want to improve how the business runs, with someone alongside them rather than doing it for them.',
    outcome:
      'A shared workspace, two working sessions a month, and one active priority moving forward at a time.',
    summary: ['Two 45-minute sessions a month', 'One active priority', 'Up to 60 minutes of async support'],
    includes: [
      'Two 45-minute working sessions each month',
      'One active priority at a time',
      'A shared workspace for notes, decisions, and progress',
      'Up to 60 minutes of asynchronous support each month',
      'Done with you: you keep the accounts and the decisions',
    ],
    bonuses: [],
    owner: [
      'Access to the shared workspace',
      'The people involved in the active priority',
      'Decisions on what to try next',
    ],
    assurance:
      'Month to month. No assessment or implementation purchase is required to start, and you keep the work and the accounts.',
    exclusions: [
      'Done-for-you implementation',
      'Unlimited sessions or same-day response',
      'Guaranteed revenue or productivity results',
    ],
    note: 'This is not an AI receptionist and not a maintenance subscription. It is a working partnership on one priority at a time.',
    cta: { label: 'Start with the Concierge' },
  },
  {
    id: offerIds.foundingWebsite,
    group: 'website',
    tag: 'Website launch',
    name: 'Founding Website Launch',
    badge: 'First three projects',
    price: '$750',
    priceNote: 'one time',
    payment: '$500 to start · $250 after acceptance, before launch',
    timeline: '10 business days after complete onboarding',
    availability: 'Limited to the first three eligible paid projects',
    headline: 'Show customers what you do and make it easy to request a quote.',
    who: 'Owner-led businesses that need a credible website and do not have one yet.',
    outcome:
      'A professional website people can trust, so customers know what you do and how to reach you, without a long or complicated project.',
    summary: ['Up to five complete pages', 'Copy drafted from your real business', 'Contact path tested before launch'],
    includes: [
      'Up to five complete responsive pages',
      'A design built around your business, services, and customers',
      'Initial copy drafts based on verified business information',
      'One primary contact or inquiry form, with click-to-call where it fits',
      'Clear services, service area, and a visible next step on every page',
      'Titles, descriptions, headings, internal links, and foundational technical SEO',
      'Domain connection, deployment, and browser and mobile checks',
      'One consolidated revision round',
      'Thirty days of in-scope defect correction',
    ],
    bonuses: [
      {
        name: 'Contact Path Proof',
        text: 'A real, authorized inquiry test, plus a written note of what was tested and where it landed.',
      },
      {
        name: 'Local Search Starter Checklist',
        text: 'What was configured for search, and the remaining actions that belong to you. Not a ranking guarantee.',
      },
      {
        name: 'Owner Independence Kit',
        text: 'The accounts, access, basic editing, and the process for requesting changes.',
      },
      {
        name: 'Inquiry Reply Starter Pack',
        text: 'Practical reply and follow-up templates, adapted to how your business communicates.',
      },
    ],
    owner: ['Accurate business information', 'Logo and photos if you have them', 'Access to the accounts we need', 'One organized feedback round', 'Final acceptance before launch'],
    assurance:
      'You review the agreed site and its contact path before the final payment. In-scope defects are corrected for thirty days after launch. If a material deliverable cannot be completed, the signed agreement sets out correction, termination, and refund rights.',
    exclusions: ['Ecommerce, booking systems, or CRM integrations', 'More than five pages', 'Unlimited revisions', 'Full SEO campaigns or ranking guarantees', 'Ongoing maintenance'],
    cta: { label: 'Ask about the Founding Website Launch' },
  },
  {
    id: offerIds.fivePageWebsite,
    group: 'website',
    tag: 'Website launch',
    name: 'Five-Page Website',
    badge: 'Five pages',
    price: '$995',
    priceNote: 'one time',
    payment: '50% to start · 50% after acceptance, before launch',
    timeline: '10 business days after complete onboarding',
    availability: 'Standalone · no assessment required',
    headline: 'Five pages that explain the business and make the next step obvious.',
    who: 'Businesses that need a focused site covering the essentials: services, proof, and one clear inquiry path.',
    outcome:
      'A five-page website with the pages customers actually use, written and built around the real business.',
    summary: ['Five complete pages', 'One primary inquiry path', 'Built and tested before launch'],
    includes: [
      'Five complete responsive pages',
      'A page plan based on your services and how customers choose',
      'Initial copy drafts based on verified business information',
      'One primary contact or inquiry form, with click-to-call where it fits',
      'Foundational technical SEO and a sitemap',
      'Domain connection, deployment, and browser and mobile checks',
      'One consolidated revision round',
      'Thirty days of in-scope defect correction',
    ],
    bonuses: [],
    owner: ['Accurate business information', 'Logo and photos if you have them', 'Access to the accounts we need', 'One organized feedback round', 'Final acceptance before launch'],
    assurance:
      'You review the agreed pages and contact path before the final payment. In-scope defects are corrected for thirty days after launch.',
    exclusions: ['More than five pages', 'Ecommerce, booking systems, or CRM integrations', 'Unlimited revisions', 'Full SEO campaigns or ranking guarantees'],
    cta: { label: 'Ask about a five-page site' },
  },
  {
    id: offerIds.businessWebsite,
    group: 'website',
    tag: 'Website launch',
    name: 'Business Website',
    badge: 'Ten-page site',
    price: '$1,495',
    priceNote: 'one time',
    payment: '$747.50 to start · $747.50 after acceptance, before launch',
    timeline: '10–15 business days after complete onboarding',
    availability: 'Up to ten complete pages',
    headline: 'Give customers a clear path from the service they need to an inquiry.',
    who: 'Businesses that need to explain a fuller range of services, or reach more than one kind of customer.',
    outcome:
      'A professional, service-focused website that explains what you do clearly, establishes trust, and makes the next step obvious.',
    summary: ['Up to ten pages', 'Service pages that earn their place', 'Analytics and Search Console setup'],
    includes: [
      'Everything in the Five-Page Website',
      'Up to ten complete pages',
      'A site plan based on your services and how customers choose',
      'Dedicated service pages where they earn their place',
      'Up to two location pages when real, verified local information supports them',
      'More detailed internal linking and FAQ content',
      'Analytics and Search Console setup where supported and authorized',
      'Two consolidated revision rounds',
      'A post-launch technical and contact-path check',
      'A short, prioritized improvement roadmap',
    ],
    bonuses: [
      {
        name: 'Service Opportunity Map',
        text: 'A short site architecture showing which services deserve their own page, and why.',
      },
      {
        name: 'Search Readiness Summary',
        text: 'A documented checklist of the technical foundations, navigation, sitemap, and measurement tools that were configured.',
      },
      {
        name: 'Inquiry Confidence Check',
        text: 'An authorized form submission and contact-action check before launch.',
      },
      {
        name: 'Priority Improvement Roadmap',
        text: 'The next improvements ranked by likely usefulness, so you know what to do after launch.',
      },
    ],
    owner: ['One kickoff conversation', 'Business information and access', 'Up to two consolidated feedback rounds', 'Final acceptance before launch'],
    assurance:
      'You review the agreed site and its contact path before the final payment. In-scope defects are corrected for thirty days after launch. The signed agreement sets out correction, termination, and refund rights.',
    exclusions: [
      'Near-identical location pages made by swapping town names',
      'Ecommerce, custom booking, or complex integrations',
      'Full SEO campaigns or ranking guarantees',
      'Unlimited pages or revisions',
    ],
    addons: 'Additional standard page $150. Additional researched service or location page from $225. Custom features or new integrations are quoted separately.',
    cta: { label: 'Ask about the Business Website' },
  },
  {
    id: offerIds.websiteFixSprint,
    group: 'website',
    tag: 'Existing website',
    name: 'Website Fix Sprint',
    badge: 'Existing sites',
    price: '$695',
    priceNote: 'one time',
    payment: '$347.50 to start · $347.50 after acceptance, before publication',
    timeline: '5–10 business days after required access',
    availability: 'Requires a verified, in-scope problem',
    headline: 'Fix the parts of your current site that make it hard to contact you.',
    who: 'Businesses with an existing site and a specific, fixable problem — not a need for a rebuild.',
    outcome:
      'The problems that stop customers finding, understanding, or contacting you get identified, approved, fixed, and verified. No full rebuild.',
    summary: ['Up to three fixes', 'Your approval before changes', 'Before-and-after proof'],
    includes: [
      'Review of your inquiry path, or one eligible Google Business Profile',
      'Up to three bounded problems identified, with a recommended priority order',
      'Your approval before any correction is made',
      'Implementation of up to three agreed fixes',
      'Verification of the affected functionality',
      'A before-and-after change summary',
      'A written record of what changed and what was intentionally left alone',
    ],
    bonuses: [
      {
        name: 'The Three-Fix Priority Map',
        text: 'What is wrong, what matters most, and what this sprint will correct.',
      },
      {
        name: 'Before-and-After Proof',
        text: 'Screenshots or other appropriate evidence of the completed corrections.',
      },
      {
        name: 'Next-Fix Roadmap',
        text: 'A short list of worthwhile improvements you can make yourself or commission later.',
      },
    ],
    owner: ['Access to the site or listing being checked', 'One approval of the proposed corrections', 'A way to verify the fixes with me'],
    assurance:
      'You approve the planned corrections before implementation. I verify the agreed functional changes and correct defects I introduced for thirty days. If the existing system blocks a proposed fix, you hear about it before the scope changes.',
    exclusions: [
      'A full website redesign',
      'Both sprint configurations in one purchase',
      'An SEO campaign or content program',
      'Platform migration or complex integrations',
      'Guaranteed traffic, rankings, or leads',
    ],
    note: 'A working website is usually a sprint, not a rebuild. I only quote a new site when a sprint cannot solve the actual problem.',
    cta: { label: 'Ask for a website check' },
  },
];

export interface CarePlan {
  id: string;
  name: string;
  price: string;
  unit: string;
  text: string;
  includes: string[];
}

export const carePlans: CarePlan[] = [
  {
    id: 'care-web',
    name: 'Website Care',
    price: '$99',
    unit: 'per month',
    text: 'Keep the website working without managing the technical details.',
    includes: [
      'Eligible hosting management',
      'Routine availability and security checks',
      'Basic technical issue investigation',
      'One small content update a month, up to thirty minutes',
      'Business-hours support',
    ],
  },
  {
    id: 'care-system',
    name: 'System Care',
    price: 'From $249',
    unit: 'per month',
    text: 'Keep an approved system monitored, documented, and manageable.',
    includes: [
      'Monitoring of the contracted workflow',
      'Routine error investigation',
      'A brief operating summary',
      'One minor improvement or support task a month, up to one hour',
    ],
  },
];

export const freeReview = {
  name: 'Free Business Audit',
  cta: freeAuditCta,
  duration: 'About an hour',
  promise: 'A written list of what is slowing the business down and what to fix first. You keep it either way.',
};

/** The offers the pricing page shows in full; website offers stay grouped. */
export const aiOffers = offers.filter((offer) => offer.group === 'ai');
export const websiteOffers = offers.filter((offer) => offer.group === 'website');
