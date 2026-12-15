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
    'Start with the bottleneck that costs you the most time.',
    'Note when it happens and the facts you need every time.',
    'AI drafts; you review.',
  ] as const,
} as const;

export const JOIN_LABEL = 'Get free access';

export const SEO_COPY = {
  title: 'Free AI Community for Rockford & Stateline Business Owners | Clockout',
  description:
    "Free community for Stateline business owners: copy-paste templates, plain-English AI lessons, weekly calls, and local owners to ask. $0 to join, no card.",
};

export const BENEFITS = [
  {
    title: 'Ready-to-use resources',
    description: 'Free community for Rockford and Stateline business owners: practical AI prompts, templates and workflows for everyday business tasks.',
  },
  {
    title: 'Help with your own workflows',
    description: 'Unsure where AI fits into your business? Bring a specific task to Ask Clockout and work through it one step at a time.',
  },
  {
    title: 'Learn alongside local business owners',
    description: 'Introduce yourself, compare notes in Wins & Lessons and share what happens when you try a workflow in your business.',
  },
];

// Titles are from published posts assigned to the free Whop product. The excerpts below are condensed.
export const RESOURCES = [
  {
    id: 'estimate-follow-up',
    title: 'Follow up on open quotes',
    name: 'Estimate follow-up templates (copy-paste)',
    description: 'Use ready-to-send texts to ask about timing, close the loop or leave the door open after a no.',
    excerpt: [
      { term: 'Day 3', text: 'Offer to hold a day or time window. Ask if the customer’s timing is flexible.' },
      { term: 'Day 7', text: 'Ask whether to hold schedule space or close the estimate for now.' },
    ],
  },
  {
    id: 'customer-answer-sheet',
    title: 'Answer common customer questions',
    name: 'One-page answer sheet (template)',
    description: 'Put your usual answers in one place so you and your team can reply consistently.',
    excerpt: [
      { term: 'Write down', text: 'Service area, hours, booking steps, typical prices and what to have ready.' },
      { term: 'Keep current', text: 'Date the sheet and update an answer the day it changes.' },
    ],
  },
  {
    id: 'ai-tool-scorecard',
    title: 'Find AI tools worth using',
    name: 'AI tool evaluation scorecard',
    description: 'Try the free version on a real task and measure what it saves before you pay.',
    excerpt: [
      { term: 'Test for two weeks', text: 'Use one routine. Record what step the tool removes and how much time it saves.' },
      { term: 'Check before buying', text: 'Look at price after the intro, data export and deletion, and how to cancel.' },
    ],
  },
] as const;

export interface FaqItemCopy {
  id: string;
  question: string;
  answer: string;
}

export const FAQ: readonly FaqItemCopy[] = [
  {
    id: 'faq-free-catch',
    question: 'Is membership really free?',
    answer: 'Yes. $0, no paid trial, no payment card. Hiring Clockout later is optional and always your call.',
  },
  {
    id: 'faq-nontechnical',
    question: 'Do I need to know anything about AI?',
    answer: 'No. If you can copy and paste a text message, you can use everything inside. Steps are written in plain English, at your pace.',
  },
  {
    id: 'faq-time',
    question: 'How much time does this take?',
    answer: 'As little as you want. Most members grab one template, use it, and check in when they get stuck. The weekly call is there when you want it, not homework when you do not.',
  },
  {
    id: 'faq-why-free',
    question: 'Why does Clockout host a free community?',
    answer: 'Owners who fix one workflow usually find the next one, and some hire Clockout for that. You get real help free either way. Win either way.',
  },
  {
    id: 'faq-whop-signup',
    question: 'How do I join?',
    answer: 'Tap Get free access and join on Whop with an email and phone verification. Then open Start Here. Your first fix is minutes away.',
  },
];
