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

export const JOIN_LABEL = 'Join free';

export const SEO_COPY = {
  title: 'Free AI Community for Rockford & Stateline Business Owners | Clockout',
  description:
    "Free community for Stateline business owners. Templates, lessons, and a weekly call about following up on quotes, answering customer questions, and cutting down admin. $0 to join, no card.",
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
    description: 'Texts you can copy, edit, and send when a quote has gone quiet.',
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
    answer: 'Yes. It is $0 and joining does not ask for a payment card. There is no trial that turns into a charge later.',
  },
  {
    id: 'faq-nontechnical',
    question: 'Do I need to know anything about AI?',
    answer: 'No. Most of what is in there is templates you copy and paste, with the steps written out. If you get stuck, you can ask in the discussion room or on the weekly call.',
  },
  {
    id: 'faq-time',
    question: 'How much time does this take?',
    answer: 'That is up to you. You could read one post, try one template, and not come back for a month. The weekly call is there if you want it. Nobody is checking attendance.',
  },
  {
    id: 'faq-why-free',
    question: 'Why does Clockout host a free community?',
    answer: 'Clockout sells help with this kind of work, and some members end up hiring us. Plenty will not, and that is fine. The community is free either way.',
  },
  {
    id: 'faq-whop-signup',
    question: 'How do I join?',
    answer: 'Click the join button and sign up on Whop with an email address and phone verification. After that, open the Start Here room. It walks you through your first week.',
  },
];
