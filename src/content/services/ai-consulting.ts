// The AI consulting page (d85, Nyah, 8 Dec 2026: "Its own page").
// PREVIEW ONLY: every word here is Arthur's draft, waiting for Nyah's read. The page shows in the dev server and
// gives not-found on a built site (src/app/services/ai-consulting/page.tsx) until she says to make it real.
//
// Why this page exists: "AI consulting for small business" is the most winnable search in the 7 Dec research
// (50 a month in Canada, 590 in the US, almost no competition; Niagara owners already typed "AI consulting
// St. Catharines" and "Welland"), and no page of ours targeted it. Owners ask two things in both countries:
// "What does an AI consultant actually do?" and "How much does it cost?".
// Research: research/Marketing - Customer Rx - SMBs Search Intent Info.md (Part 1, Part 2 section 2, Part 6).
//
// It is not a fifth service (d13): consulting stays the way in. The facts are the ones already on the site:
// the free 20-minute call, the one-page plan within three business days, the plan for the whole business
// from $950 credited to any build signed within 60 days (src/content/services/index.ts, notSure).
// Lines taken word for word from approved pages are marked "approved" below; everything else is new.

export const AI_CONSULTING_PATH = '/services/ai-consulting'

export const aiConsulting = {
  name: 'AI Consulting',
  seo: {
    title: 'AI Consulting for Small Businesses | Karavan IT Hub, Niagara',
    // Owner words and the price first; ends with SERVING_LINE (src/content/site.ts). Keep the two the same.
    description:
      'AI consulting for small businesses. A free 20-minute call, then a written plan: what to fix first, what each step costs and where AI would save you time. From $950, plus HST. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  // Two headlines for Nyah to choose from. 'plain' follows the standing rule (AI never in a headline).
  // 'ai' names it, for search: it needs her word, because it is an exception to that rule on this one page.
  h1: {
    plain: 'Know What to Fix First, What It Costs and What to Leave Alone',
    ai: 'Know Where AI Would Save You Time, and Where It Wouldn’t',
  },
  // Nyah, 8 Dec ("Yes, add it"): the team's strength is understanding the business first, so the page says business consulting too.
  label: 'AI Consulting · Business Consulting · Workflow Automation',
  // Round 2 (the second editor): shorter, so the price and the button sit higher on a phone. The owner's feeling is the first quote, one scroll down.
  // Two paragraphs, so a phone shows the first one, the price and the button on its first screen (Impeccable a1).
  lead: [
    'This is AI consulting for small businesses.',
    'We start with your business, before any tool is named. A person on our team follows how your work moves, from a customer’s first call to the paid invoice. Then you get it in writing: what to fix first, what to leave alone and what each step costs.',
  ],
  strip: 'The first call is free · The full plan from $950, plus HST · Credited to any build you sign within 60 days',
  // The picture is the homepage's own "Your One-Page Plan" snapshot. The caption says it is an example (the plan in it is made up).
  photo: { src: '/images/home/fix-plan-one-page.jpg', caption: 'an example of the one-page plan' },

  familiar: [
    // approved (homepage, What We Fix, d65)
    'Everyone says use AI. I don’t know where it would help us.',
    'We pay for six apps and they still don’t talk to each other.',
    'There’s a new charge on the card every month. I couldn’t tell you what half of them are for.',
    'I don’t have time to fight a chatbot. Neither do my customers.',
  ],

  ways: {
    h2: 'Two Ways to Start',
    options: [
      { name: 'The Free Call', price: 'free' },
      { name: 'The Full Plan', price: '$950', from: true },
    ],
    rows: [
      { label: 'What it is', values: ['20 minutes on the phone with a person on our team', 'A written plan for your whole business'] },
      { label: 'What we look at', values: ['The one job that eats your week', 'How the work moves, from a customer’s first call to the paid invoice'] },
      {
        label: 'What you get',
        values: [
          'A one-page plan for that one job, within three business days: what to fix first and what it costs',
          'Every step for your whole business, in order, each with its price. Plus what to leave alone, and where AI would save you time or wouldn’t',
        ],
      },
      { label: 'Yours to keep', values: ['Yes, whether you hire us or not', 'Yes. Take it to anyone you like'] },
      { label: 'If we build it', values: ['The price is in writing before any work starts', 'The price of the plan comes off any build you sign within 60 days'] },
      { label: 'Best when', values: ['You already know which job is the problem', 'Several things need fixing and you don’t know the order'] },
    ],
    after: 'The full plan starts at $950, plus HST. Your price depends on the size of your business and how much there is to look at. You get it in writing after the free call, before anything starts.',
  },

  // "How We Work Out Your Plan" (Nyah, 8 Dec: "focus on systems thinking"; "Yes, draft it"). The way of thinking is shown,
  // never named: the whole path of one job on one page, with the leaks marked. Every line is Arthur's draft. Step 2
  // ("on one page") is confirmed true by Nyah on 8 Dec ("Yes, that's true"). The map is an example, labelled as one.
  how: {
    h2: 'How We Work Out Your Plan',
    steps: [
      {
        title: 'You Walk Us Through a Normal Week',
        text: 'On the phone. We ask how a job moves, from a customer’s first call to the paid invoice, and who touches it on the way.',
      },
      {
        title: 'We Put the Whole Path on One Page',
        text: 'Every step, the tool it uses and the person who does it. Seen together, the leaks show: the thing typed twice, the message nobody answered, the invoice chased by hand.',
      },
      {
        title: 'You Get the Order and the Prices',
        text: 'What to fix first, what to leave alone and what each step costs, in writing. You decide what happens next.',
      },
    ],
    map: {
      caption: 'An example: one job, start to finish',
      alt: 'A hand-drawn line through six steps of one job: first call, quote, booking, the job, invoice, paid. Three steps are marked where time is lost: the call was missed during a job, the quote was typed again from notes, and the invoice was chased by hand.',
      stops: [
        { name: 'First call', leak: 'missed, on a job' },
        { name: 'Quote', leak: 'typed again from notes' },
        { name: 'Booking' },
        { name: 'The job' },
        { name: 'Invoice', leak: 'chased by hand' },
        { name: 'Paid' },
      ] as { name: string; leak?: string }[],
    },
  },
  look: {
    h2: 'What We Look At',
    lead: 'For the full plan, we go through six things with you.',
    // Each row is the owner's week; the small name beside it is the service that fixes it, for search.
    rows: [
      { text: 'Where you type the same thing twice.', tag: 'Workflow Automation' },
      { text: 'Which calls and messages go unanswered.', tag: 'AI Automation' },
      { text: 'What you pay for every month, and what you actually use.', tag: 'The Set-Up Job' },
      { text: 'What you can’t see without asking around: this month’s numbers, who owes you, what’s booked.', tag: 'Custom Software · Dashboards' },
      { text: 'Who can still get into your email, files and accounts.', tag: 'Security Check' },
      { text: 'Where people look you up, and whether they call.', tag: 'Websites and Branding' },
    ],
    close: 'Then the plan says which of these to fix first, and which can wait.',
  },

  hand: {
    h2: 'What We’d Hand to Software, and What Stays With People',
    paras: [
      // The examples are the Automation page's own (approved): typed once, enquiries sorted with drafted replies, invoices, the weekly report.
      'AI is good at the repeat work. Details typed once and passed to every tool. Enquiries sorted, with a reply drafted for your staff to send. Invoices that chase themselves. The weekly report, pulled together.',
      'A refund, or anything clinical, stays with a person.',
      // Second and third sentences approved (Automation, the set-up job note).
      'And sometimes the answer is no. If your front desk already catches every call, you don’t need a text-back. We’ll tell you to keep your money.',
      'If the honest answer is “change nothing”, the plan says so.',
    ],
  },

  // Beside the form (the first three show). The first and third are approved lines from the Automation page; the second is new.
  countOn: [
    'The price is in writing before any work starts.',
    'A person on our team writes your plan.',
    'If the tool you already pay for can do the job, we set that up and don’t sell you a new one.',
  ],

  next: {
    h2: 'If You Want Us to Build It',
    lead: 'The plan lists each step with its price. These are the four things we build.',
  },

  // Questions in the words owners type into Google (research, "People also ask", Canada and US, 7 Dec).
  // Each answer opens with a full sentence that names its subject, so it can be lifted as an answer on its own.
  // Nyah's three FAQ rules (8 Dec): name the service words, be plain about price and anything monthly, show the people.
  faq: [
    {
      // Google shows this question under AI consultant searches in St. Catharines and in Cleveland (the research, Part 4).
      q: 'What is an AI business consultant?',
      a: 'An AI business consultant is someone who learns how your business runs before recommending any tool. The business comes first: how customers reach you, how the work moves and where the time goes. Then they say where AI or automation would help, and where the honest answer is to change nothing. At Karavan IT Hub a person on our team does that work, and you get the answer in writing.',
    },
    {
      q: 'What does an AI consultant actually do for a small business?',
      a: 'An AI consultant looks at how your business runs and tells you where AI and automation would save time, where they wouldn’t, and what each step costs. We start with how a customer’s first call becomes a paid invoice, where the same thing gets typed twice and which messages go unanswered. A person on our team does the work, you get the answer in writing, and you decide what happens next.',
    },
    {
      q: 'How much does AI consulting cost?',
      a: 'AI consulting at Karavan IT Hub costs from $950, plus HST, for a written plan for your whole business, and the first 20-minute call is free. That is the starting price. Yours depends on the size of your business and how much there is to look at, and you get it in writing after the free call, before anything starts. If you sign a build with us within 60 days, the price of the plan comes off it. Prices are in Canadian dollars. US clients get the quote in US dollars.',
    },
    {
      q: 'What do I get for $950 that the free call doesn’t give me?',
      a: 'The free call covers one job: within three business days you get a one-page plan that says what fixing it costs. The full plan, from $950, plus HST, covers the whole business: every step in order, each with its price, what to leave alone, and where AI would save you time or wouldn’t.',
    },
    {
      q: 'Is there a monthly fee?',
      a: 'No, there is no monthly fee for AI consulting at Karavan IT Hub: the plan is a one-time price, and it’s yours to keep. If a later build needs something monthly, like support or a website care plan, you see what it covers, what it costs each month and how long it runs before anything starts.',
    },
    {
      q: 'Do I have to hire you after the plan?',
      a: 'No, you don’t have to hire us after the plan: it’s yours to keep, and you can take it to anyone. It lists every step with its price, so you can do one step, all of them or none.',
    },
    {
      q: 'What is the best AI for a small business owner?',
      a: 'There is no single best AI for a small business. The right one depends on the job you want off your week. Often it isn’t a new app. It’s the tools you already pay for, set up properly and connected, with AI doing the repeat work in the background. We use established AI providers and tell you which. If the software you already have can do the job, we set that up and don’t sell you a new one.',
    },
    {
      q: 'Will AI replace my staff, or put a robot in front of my customers?',
      a: 'The AI we recommend takes the repeat work off your team. It isn’t there to replace your staff or to stand between you and your customers. A refund, or anything clinical, stays with a person. If something automatic does talk to a customer, it says it’s automatic, and they can always reach a person.',
    },
    {
      q: 'Is my customers’ information safe?',
      a: 'Your customers’ information stays in your own accounts, in your name, and we never paste customer details into a public chatbot. If the plan turns up old logins or a backup nobody has tested, it says so.',
    },
    {
      q: 'Where are you based, and do you work with US businesses?',
      a: 'Karavan IT Hub is based in Niagara, Ontario, and serves small businesses across Canada and the United States. The call is on the phone and the plan arrives in writing, so it works the same from St. Catharines, Welland or Ohio. Prices are in Canadian dollars. US clients get the quote in US dollars.',
    },
  ],

  closing: 'Tell Us What’s Slowing You Down.',
}

export type HeadlineChoice = keyof typeof aiConsulting.h1
