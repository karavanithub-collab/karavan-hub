import type { Service } from './types'

// Words: copy deck 2.3 (a shorter draft). The sections the deck did not have (the Custom range line, included,
// first year, how you pay, count on, how it runs, which option, closing) are first drafts from 21 Nov, for Nyah's review:
// website-copy/2026-11-21_service-pages-fill-draft.md.
// Tier rows and add-ons: foundation/01-services.md, service 3.
export const customSoftware: Service = {
  slug: 'custom-software',
  number: 3,
  seo: {
    title: 'Custom Software for Small Businesses | Karavan IT Hub, Niagara',
    // Ends with SERVING_LINE (src/content/site.ts). Keep the two the same.
    description:
      'Custom software, apps and dashboards built around how you work. A price in writing first. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  h1: 'See Your Whole Business in One Place',
  label: 'Custom Software · Custom AI Applications · Mobile Apps · Data Analytics and Dashboards',
  // Opening: Nyah, 1 Dec (the owner is paying for fragmented apps; we learn the business first, then build).
  lead: "You pay for several apps that don't talk to each other, and you're the one carrying the numbers between them. We start by learning how your business runs. Then we build one tool around it, so your team works in one place and each person sees only their part. We've built one for a shop with two locations: stock, quotes, invoices and payroll in one system. You own it, and you get the price in writing before we start.",
  card: 'The spreadsheet that runs the business has started to break. We build one tool shaped around how you work, and each person sees only what they need.',
  familiar: [
    'Everything lives in one spreadsheet, and only I understand it.',
    'The software we bought does half of what we need.',
    "I can't see this week's numbers without opening four reports.",
    'Billing is a mess.',
  ],
  tiers: [{ name: 'Start', price: '$4,500' }, { name: 'Grow', price: '$12,000' }, { name: 'Custom' }],
  tierRows: [
    {
      label: 'Scope',
      values: [
        "One tool: a dashboard of today's numbers, a quote calculator, or a stock tracker",
        'A business system: e.g. stock, quotes and invoices, with access by role',
        'Full systems and phone apps (iPhone and Android), ordering, payments',
      ],
    },
    { label: 'Users', values: ['Owner and staff', 'By role (owner, floor, accountant)', 'As needed'] },
  ],
  customNote:
    'Custom work is quoted in writing after the free call. The price moves with what the software has to do, and whether it needs a phone app or online payments.',
  included: [
    'Included: the screens, designed before we build; the build itself, on accounts in your name; a login for each person, so they see only what they need; a short guide for you and your staff.',
    "Not included: a phone app and online payments, which are add-ons; looking after it once it's live, which is monthly support.",
  ],
  addOns: 'Phone app, online payments, monthly support.',
  firstYear: 'The Start option is from $4,500. Add 12 months of support at [$X] a month, and the first year is from [$Y], plus HST.',
  howYouPay:
    '[40%] to start, [30%] when you try the first working version, [30%] at launch. You never pay it all up front.',
  // The "ready-made software" promise leads (Nyah, 30 Nov): the first three show beside the form.
  countOn: [
    "If ready-made software does the job for less, we'll tell you which one before you pay us anything.",
    'You own the code and the accounts it runs on.',
    'You see progress every week.',
    'Nothing goes live until you sign off.',
    'Adding users or features later is quoted in writing.',
  ],
  howItRuns: [
    'First, the free call, then your written plan and price.',
    'Then our designer draws the screens. You review them before anything is built.',
    "Then our engineers build. You try each part on your own phone as it's ready.",
    'Launch, then a short guide for you and your staff.',
  ],
  whichOption:
    "If one screen or one calculator would fix it, choose Start. If stock and invoices need to live in one place, with each person seeing their own part, choose Grow. If you need a phone app, customers ordering and paying through it, or AI built into the tool, it's Custom.",
  // "What We Won't Do" was folded into countOn on 28 Nov (d47 row 7).
  extras: [],
  faq: [
    { q: 'Who owns the code?', a: 'You do, along with the accounts it runs on.' },
    { q: 'Can it work on phones?', a: "Yes. Start and Grow work in a phone's browser; a phone app is an add-on." },
    {
      q: 'What if we grow?',
      a: 'You can add people and features later. Each addition is quoted in writing first.',
    },
    { q: 'Who keeps it running?', a: 'We do, on monthly support. It covers updates, fixes and backups.' },
    {
      q: 'Can you build AI into it?',
      a: "Yes, when it saves your team real time. It can take the reading, sorting and first drafts, so your staff spend their day on customers. If plain software does the job for less, we'll say so.",
    },
  ],
  closing: "Tell Us What's Slowing You Down.",
}
