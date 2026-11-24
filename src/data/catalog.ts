// The published commercial catalog. Every page that shows a price reads from
// here, so the same offer cannot drift between the home page, /services,
// /how-it-works and /pricing. Figures and terms come from the founder-approved
// catalog v3.0 (2026-11-23); change them only with a new founder decision.

export interface Offer {
  id: string;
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
  cta: { href: string; label: string };
}

export const offers: Offer[] = [
  {
    id: 'web-founding',
    tag: 'Website launch',
    name: 'Founding Website Launch',
    badge: 'First three projects',
    price: '$750',
    priceNote: 'one time',
    payment: '$500 to start · $250 after acceptance, before launch',
    timeline: '10 business days after complete onboarding',
    availability: 'Limited to the first three eligible paid projects',
    headline: 'Your business deserves a website that makes it easy to get hired.',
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
    cta: { href: '/contact', label: 'Start with a free look' },
  },
  {
    id: 'web-standard',
    tag: 'Website launch',
    name: 'Local Business Website Launch',
    badge: 'Ten-page site',
    price: '$1,495',
    priceNote: 'one time',
    payment: '$747.50 to start · $747.50 after acceptance, before launch',
    timeline: '10–15 business days after complete onboarding',
    availability: 'Up to ten complete pages',
    headline: 'A better home for everything your business offers.',
    who: 'Businesses that need to explain a fuller range of services, or reach more than one kind of customer.',
    outcome:
      'A professional, service-focused website that explains what you do clearly, establishes trust, and makes the next step obvious.',
    summary: ['Up to ten pages', 'Service pages that earn their place', 'Analytics and Search Console setup'],
    includes: [
      'Everything in the Founding Website Launch',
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
    cta: { href: '/contact', label: 'Start with a free look' },
  },
  {
    id: 'opt-sprint',
    tag: 'Existing website',
    name: 'Website Fix Sprint',
    badge: 'Existing sites',
    price: '$695',
    priceNote: 'one time',
    payment: '$347.50 to start · $347.50 after acceptance, before publication',
    timeline: '5–10 business days after required access',
    availability: 'Requires a verified, in-scope problem',
    headline: 'Already have a website? Let’s make it work better.',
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
    cta: { href: '/contact', label: 'Ask for a website check' },
  },
  {
    id: 'auto-core',
    tag: 'Automation',
    name: 'One-Process Automation Build',
    badge: 'Readiness check',
    price: 'From $2,495',
    priceNote: 'one time',
    payment: '50% deposit · balance after acceptance, before activation',
    timeline: '15–25 business days, subject to verified scope',
    availability: 'Starts with a readiness check',
    headline: 'Stop doing the same work twice.',
    who: 'Businesses losing time to one repetitive process: lead intake, maintenance requests, or an administrative handoff.',
    outcome:
      'One defined process, simplified and connected in the tools you already use, with clear steps, sensible safeguards, and a documented handoff.',
    summary: ['One process, mapped and built', 'Up to two integrations', 'Approval points and logs'],
    includes: [
      'One defined business process',
      'A current-versus-improved process map',
      'One primary intake source',
      'Up to two supported integrations',
      'Up to three core automated actions',
      'Defined human approval points',
      'Logging and exception handling',
      'Basic failure and recovery tests',
      'Documentation and owner training',
      'Two in-scope refinements',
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
    owner: ['Access to the systems involved', 'Approval of the exact actions the system may take', 'The people who run the process today', 'Two refinement rounds and final acceptance'],
    assurance:
      'No production activation until the approved tests, permissions, and human oversight controls pass. You get the documentation and the manual fallback before go-live.',
    exclusions: [
      'Unlimited integrations or unbounded AI agents',
      'Sensitive-data automation without compliance review',
      'Emergency dispatch promises',
      'Guaranteed revenue or productivity results',
      'Ongoing support beyond a care plan',
    ],
    note: 'Before quoting, I check the APIs, access, testability, privacy requirements, approvals, and a recovery path. A demonstration is not proof of production readiness.',
    cta: { href: '/contact', label: 'Ask about one process' },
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
    id: 'care-local',
    name: 'Local Visibility Care',
    price: '$299',
    unit: 'per month',
    text: 'Keep essential local business information maintained without checking every detail yourself.',
    includes: [
      'A monthly review of one eligible Google Business Profile',
      'Monitoring of agreed local visibility fundamentals',
      'One bounded, approved improvement a month',
      'A concise summary of activity and issues',
    ],
  },
  {
    id: 'care-auto',
    name: 'Workflow Care',
    price: 'From $299',
    unit: 'per month',
    text: 'Keep an approved workflow monitored, documented, and manageable.',
    includes: [
      'Monitoring of the contracted workflow',
      'Routine error investigation',
      'A brief operating summary',
      'One minor improvement or support task a month, up to one hour',
    ],
  },
];

export const freeReview = {
  name: 'Free Business Opportunity Review',
  cta: 'Get a Free Look at Your Business',
  duration: 'About an hour',
  promise: 'A written list of what is slowing the business down and what to fix first. You keep it either way.',
};
