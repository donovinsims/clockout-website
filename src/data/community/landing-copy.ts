import type {
  AssessmentProblemId,
  OperationalTopicId,
} from './bottleneck-assessment';

export interface HeroDifferentiator {
  lead: string;
  detail: string;
}

export interface HeroWorkflowProcessField {
  label: string;
  value: string;
}

export interface PracticalTopicCopy {
  index: OperationalTopicId;
  problemId: AssessmentProblemId;
  category: string;
  title: string;
  description: string;
  actionLabel: string;
}

export interface ChecklistPreviewItem {
  checked: boolean;
  text: string;
}

export interface DecisionCriterionItem {
  label: string;
  detail: string;
}

export interface MembershipStepCopy {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FaqItemCopy {
  id: string;
  question: string;
  answer: string;
}

export const SEO_COPY = {
  pageTitle: 'AI for Rockford & Stateline Business Owners | Clockout',
  metaDescription:
    'Free Stateline owners community: 31 stocked posts for missed calls, quiet quotes & 9 PM paperwork.',
  ogTitle: 'AI for Rockford & Stateline Business Owners | Free Community',
  ogDescription:
    'Free, pitch-free, $0 forever. Practical AI for Stateline calls, quotes, and paperwork.',
} as const;

export const HEADER_COPY = {
  navLinks: [
    { label: 'Problems', href: '#topics' },
    { label: '60-second check', href: '#inside' },
    { label: "What's inside", href: '#membership' },
    { label: "Who it's for", href: '#who-its-for' },
    { label: 'FAQ', href: '#faq' },
  ],
  ctaLabel: 'Join free',
} as const;

export const HERO_COPY = {
  eyebrow: 'Free community · Rockford · Roscoe · Beloit',
  headline: 'Missed calls, quiet quotes, 9 PM paperwork — fix one this week.',
  subheadline:
    "Already stocked: 31 posts, 6 bottleneck lessons, 12 templates, plain English. Pick one, copy the template, get an evening back. No coding, no mandatory calls, lurking is fine. Separate from my consulting. Nobody's funneling you anywhere.",
  primaryCtaLabel: 'Join free on Whop',
  secondaryAnchorLabel: 'Find my first fix',
  frictionReducer: '$0 forever · Zero future charges · Leave anytime · Hosted on Whop',
  founderSignal: {
    line: 'Hosted by Donovin Sims, Roscoe · Ex-Uber & Walgreens product/ops',
    linkLabel: 'Meet Donovin',
    href: '#who-its-for',
  },
  workflowDemo: {
    badge: 'Example workflow',
    title: 'Voice note → customer follow-up',
    rawStage: {
      step: '1. Raw input',
      meta: '0:14 voice note',
      transcript:
        '"Shutoff valve dripping. Quoted $385, replace and flush Tuesday 8:30."',
    },
    processStage: {
      step: '2. Process fix',
      meta: 'Capture 4 facts first',
      fields: [
        { label: 'Found', value: 'Dripping shutoff valve' },
        { label: 'Did', value: 'Inspected water heater' },
        { label: 'Quoted', value: '$385 replace + flush' },
        { label: 'Next', value: 'Tue · 8:30 AM' },
      ] satisfies readonly HeroWorkflowProcessField[],
    },
    outputStage: {
      step: '3. AI-assisted draft',
      meta: 'Customer text draft',
      statusLabel: 'Ready for your review',
      draft:
        '"Your shutoff valve is dripping. We can replace it and flush the tank Tuesday 8:30 AM for $385. Work for you?"',
    },
    reviewNote:
      'Example, not a client story · You review before anything sends · No private data in public AI',
  },
  differentiators: [
    {
      lead: '31 posts, stocked.',
      detail: '6 lessons, 12 templates, stocked before you arrive.',
    },
    {
      lead: '$0 forever.',
      detail: 'Core membership, zero future charges. No pitches. No funnel.',
    },
    {
      lead: 'Founding room.',
      detail: "1 member listed, and I'm not dressing that up. Early members set the agenda.",
    },
  ] satisfies readonly HeroDifferentiator[],
} as const;

export const TOPICS_COPY = {
  heading: 'Which one stung this week?',
  intro: "Don't fix all six. One missed call, one quiet quote, one 9 PM session is enough. Pick that one:",
  items: [
    {
      index: '01',
      problemId: 'missed_calls',
      category: 'Lead response',
      title: "Missed calls mid-job",
      description:
        "Phone buzzes mid-job, lead hits voicemail. Callback window plus texts that capture the basics before it cools.",
      actionLabel: 'Check the callback fix',
    },
    {
      index: '02',
      problemId: 'quiet_estimates',
      category: 'Open quotes',
      title: 'Quotes going quiet',
      description: "You sent the number. Then silence. Day-3 and day-7 check-ins that ask a real question.",
      actionLabel: 'Check quote follow-up',
    },
    {
      index: '03',
      problemId: 'evening_paperwork',
      category: 'After-hours admin',
      title: 'Notes and emails at 9 PM',
      description: "Dinner's done, you're back on notes. Voice-note it, AI drafts the recap, you review. Done.",
      actionLabel: 'Check the 9 PM recap',
    },
    {
      index: '04',
      problemId: 'repeat_questions',
      category: 'Customer replies',
      title: 'Re-typing the same answers',
      description: 'Same prices, prep, hours, typed again. One answer sheet AI adapts in your words.',
      actionLabel: 'Check the answer sheet',
    },
    {
      index: '05',
      problemId: 'team_handoffs',
      category: 'Team handoffs',
      title: 'Handoff details dropping',
      description: "The field knew. The office didn't. Five-line checklist first, faster notes second.",
      actionLabel: 'Check the handoff fix',
    },
    {
      index: '06',
      problemId: 'tool_overload',
      category: 'Tool filter',
      title: 'Pitched AI software',
      description: 'Every tool promises magic. Two-week filter first: paper, tools you own, then decide.',
      actionLabel: 'Check the tool filter',
    },
  ] satisfies readonly PracticalTopicCopy[],
} as const;

export const ASSESSMENT_COPY = {
  heading: 'Not sure where to start?',
  intro:
    "3 questions, 60 seconds, no email, no jargon. One process fix, one place AI helps, one first step.",
  meta: 'Free · No email · Runs right here',
  step1Legend: '1 of 3: Biggest weekly interruption?',
  step2Legend: '2 of 3: How often does it hit?',
  step3Legend: '3 of 3: Routine for it yet?',
  backLabel: 'Back',
  resetLabel: 'Start over',
  resultEyebrow: 'Your starting plan',
  processHeading: '1. Fix process first',
  aiHeading: '2. Where AI helps',
  todayHeading: '3. Try first',
  communityHeading: 'Want the template for it?',
  noscriptHeading: 'The three-step check',
  noscriptSteps: [
    'Pick one bottleneck from the six above.',
    'Note when it happens and the facts you need every time.',
    'AI drafts; you review.',
  ] as const,
} as const;

export const MEMBERSHIP_COPY = {
  heading: "What's already inside: 31 posts, stocked before you arrive.",
  intro:
    "Here's the deal: you join, the library's already there. 6 lessons, 12 templates, a room to ask about your workflow. Core membership $0 forever, zero future charges. No pitches, separate from consulting.",
  foundingNote:
    "Founding stage, honestly: Whop lists 1 member. No crowd yet, and that's the upside. Your question won't get buried. Early members tell me what to build next.",
  checklistArtifact: {
    typeLabel: 'Process checklist',
    badge: 'Template inside',
    title: 'Tuesday / Friday open-quote check-in',
    items: [
      { checked: true, text: 'One list: customer, date sent, next check-in.' },
      { checked: true, text: 'Day 3: helpful scope question, not "just checking in."' },
      { checked: true, text: 'Day 7: hold schedule space, or close the file.' },
      { checked: false, text: 'Draft anonymized. Review, then send.' },
    ] satisfies readonly ChecklistPreviewItem[],
    memberNote: "Shortened preview. Full template inside, ready for your next open quote.",
  },
  promptArtifact: {
    typeLabel: 'Reusable prompt',
    badge: 'Template inside',
    title: 'Rough notes → customer follow-up text',
    promptText:
      '"Turn these notes into a 4-sentence text. Price and time exact, no filler, one scheduling question."',
    privacyHint: 'No names, numbers, or addresses in public AI.',
  },
  decisionArtifact: {
    typeLabel: 'Tool evaluation guide',
    badge: 'Template inside',
    title: 'Before paying for AI software',
    criteria: [
      { label: 'Specific bottleneck', detail: 'One task, one owner.' },
      { label: 'Two-week test', detail: 'Paper first, subscribe later.' },
      { label: 'Privacy & control', detail: 'Check data terms first.' },
    ] satisfies readonly DecisionCriterionItem[],
  },
  onboardingHeading: 'How joining works',
  onboardingDestinationNote: 'Official Whop listing: Clockout Local Business Owners',
  steps: [
    {
      stepNumber: '1',
      title: 'Open Whop listing',
      description: 'Choose Join for free.',
    },
    {
      stepNumber: '2',
      title: 'Sign in on Whop',
      description:
        'You’ll sign in or create a Whop account. Membership: $0, zero future charges.',
    },
    {
      stepNumber: '3',
      title: 'Start one workflow',
      description: 'Open the lesson for your bottleneck, or just lurk and read. No mandatory calls.',
    },
  ] satisfies readonly MembershipStepCopy[],
  ctaCardHeading: 'Worst case, you leave.',
  ctaCardBody:
    'Best case, one template buys back an evening. Either way: $0 forever, zero future charges, no pitches, no mandatory calls. Lurk, leave anytime. Not a funnel.',
  ctaLabel: "See what's inside, free",
  ctaSubnote: 'On Whop · No-solicitation house rules',
} as const;

export const FOUNDER_COPY = {
  greeting: "Hey, I'm Donovin Sims",
  roleLine: 'Clockout founder · Roscoe · Ex-Uber & Walgreens',
  story:
    "Product and operations at Uber, digital product at Walgreens. Back in Roscoe, I watched owners get pitched AI demos that wouldn't survive a real Tuesday. So I stocked this room first, then opened it free. If it doesn't help on a real schedule, it doesn't belong here.",
  operatingRule: 'Find the bottleneck. Fix the process. Automate the rest.',
} as const;

export const AUDIENCE_COPY = {
  heading: 'For independent Stateline operators.',
  intro: "Trades, auto shops, clinics, property managers, local offices. If phone, quotes, and paperwork run your week, right room.",
  fitHeading: "Fit if:",
  fitCriteria: [
    'You run a local business and wear most hats.',
    'Calls, quotes, or 9 PM admin eat hours you already sold.',
    'Plain English over tech degrees.',
    'Answers from owners nearby, your pace.',
  ],
  notFitHeading: 'Not a fit if:',
  notFitCriteria: [
    'You join groups to pitch services. Wrong room.',
    'You want AI side-hustle money, not steadier operations.',
    'You want software to fix a routine nobody follows.',
  ],
  localTowns:
    'Roscoe · Rockford · Rockton · Loves Park · Machesney Park · South Beloit · Beloit · Winnebago County',
  standardsHeading: 'House rule: no solicitation',
  standardsBody:
    'No pitches, cold DMs, lead scraping, or private customer records. See it, report it to me.',
} as const;

export const FAQ_COPY = {
  heading: 'Questions owners ask first.',
  intro: "Questions I'd ask before joining anything.",
  showMoreLabel: 'Show all 10 questions',
  showLessLabel: 'Show fewer questions',
  items: [
    {
      id: 'faq-free-catch',
      question: "What's the catch? Why is it free?",
      answer:
        "Fair question. No trial, no timer. Some owners hire Clockout separately for hands-on help. Never required. Core membership stays free, and nobody's working you toward a pitch.",
    },
    {
      id: 'faq-business-fit',
      question: 'Fit my business?',
      answer:
        'Yes, if calls, quotes, or evening admin fill your week. Different trades, same leaks, Rockford to Beloit.',
    },
    {
      id: 'faq-nontechnical',
      question: "I'm not technical. Will I fit?",
      answer:
        "You'll fit. Plain English throughout. If you can text or voice-note, you can start. Tools get walked through step by step.",
    },
    {
      id: 'faq-whop-signup',
      question: 'What happens when I click Join?',
      answer:
        'Whop hosts the room, away from ad feeds. Join opens Clockout Local Business Owners. Choose Join for free, sign in or create a Whop account, library right there.',
    },
    {
      id: 'faq-no-solicitation',
      question: 'How do you handle pitches and cold DMs?',
      answer:
        'Banned, rules posted upfront. Can\'t promise nobody tries. Can promise I want it reported to me.',
    },
    {
      id: 'faq-time',
      question: 'How much time weekly?',
      answer:
        'Ten minutes when a bottleneck bites, or nothing for weeks. Lurk, borrow, leave. No calls, no assignments, no streak.',
    },
    {
      id: 'faq-software-cost',
      question: 'Do I have to buy AI software?',
      answer:
        'No. Free tiers or tools you own usually suffice. Often a checklist alone solves it. Buy later only if it earns it.',
    },
    {
      id: 'faq-why-not-youtube',
      question: "Why not just YouTube?",
      answer:
        'You could. You\'ll get demos. Here the same ideas get pointed at your calls, your quotes, your 9 PM pile, with Stateline owners to ask.',
    },
    {
      id: 'faq-data-privacy',
      question: 'Safe to share business details?',
      answer:
        'Keep names, addresses, numbers, passwords, financials, and bids out of posts and public AI. Anonymize the workflow.',
    },
    {
      id: 'faq-stay-free',
      question: 'Will it stay free?',
      answer:
        "Core membership, yes. A commitment, not a launch promo: $0 forever, zero future charges, nothing else signed up for, leave anytime.",
    },
  ] satisfies readonly FaqItemCopy[],
} as const;

export const FINAL_CTA_COPY = {
  heading: 'Fix one bottleneck before Friday.',
  body: "One lesson, one template, one less thing waiting at 9 PM. Fix it before Friday, or the pile's a week older.",
  ctaLabel: 'Join free, start one fix',
  frictionReducer: 'Lurk or ask · No calls to attend · Leave anytime',
  motto: 'Find the bottleneck. Fix the process. Automate the rest.',
  signoff: 'Hosted by Donovin Sims · Clockout · Roscoe, Illinois',
} as const;

export const STICKY_MOBILE_COPY = {
  title: 'Fix one bottleneck by Friday',
  subtitle: 'Free · 31 posts stocked',
  ctaLabel: 'Join free',
} as const;
