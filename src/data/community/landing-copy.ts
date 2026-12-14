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

export const JOIN_LABEL = 'Join the free community';

export const SEO_COPY = {
  title: 'Free AI Community for Rockford & Stateline Business Owners | Clockout',
  description:
    "Join Clockout’s free AI community for business owners in Rockford, Roscoe, Beloit and across the Stateline. Get practical templates and ask about your workflows.",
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
    answer: 'Yes. Whop offers free access to the community without a paid trial or a payment card. Hiring Clockout is optional.',
  },
  {
    id: 'faq-nontechnical',
    question: 'Do I need to know anything about AI?',
    answer: 'No. Start with an everyday business task. The workflows explain the steps in plain English, and you can try them at your own pace.',
  },
  {
    id: 'faq-business-fit',
    question: 'Is this relevant to my business?',
    answer: 'If your business handles customer inquiries, quotes, appointments, paperwork or repetitive office tasks, you’ll find starting points. The community is for local business owners and operators across the Stateline.',
  },
  {
    id: 'faq-why-free',
    question: 'Why does Clockout host a free community?',
    answer: 'Clockout helps local businesses improve their processes and put AI to work. The community gives owners a place to learn and try the workflows for themselves.',
  },
  {
    id: 'faq-whop-signup',
    question: 'How do I join?',
    answer: 'Open the Clockout Local Business Owners listing on Whop and select Join for free. Whop’s checkout asks for an email and phone verification. Once you’re in, open Start Here to pick a first workflow. Keep private customer and business information out of community posts and public AI tools.',
  },
];
