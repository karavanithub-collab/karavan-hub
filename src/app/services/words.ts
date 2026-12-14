// The Services page, started new on 11 Dec 2026 and made real on 14 Dec (Nyah: "Yes, replace it"). Every word here
// has had her read (11 to 13 Dec). Prices are read from the service files.
// What the page answers, in the order owners ask (research/Marketing - Customer Rx - SMBs Search Intent Info.md, Part 1):
// what do you do, what does it cost, is there a monthly fee, who does the work.
import { services } from '@/content/services'

const price = (slug: string) => services.find((s) => s.slug === slug)!.tiers[0].price!

export type Block = {
  id: string
  // The owner's own line, handwritten above the name. approved: the five choices in What We Fix on the homepage (d65).
  pain: string
  // The name in the words owners type into Google (draft; the live names are in src/content/services/index.ts).
  name: string
  // What we do, in two sentences at most.
  does: string
  // The searched names for what is inside (from each service's label).
  covers: string[]
  from: string
  // The answer to "is there a monthly fee?" for this service.
  monthly: string
  // Proof (Nyah, 11 Dec: "Yes, add proof"): one real result from src/content/work.ts, no client named, no new number.
  // Left out where no result is on record (Cybersecurity, AI Consulting): nothing is invented.
  proof?: { big?: string; unit?: string; who: string; line: string }
  link: { label: string; href: string }
}

export const svc = {
  seo: {
    // draft (research Part 2: the live title is 87 characters and gets cut off).
    title: 'Small Business Services and Prices | Karavan IT Hub, Niagara',
    // Nyah, 13 Dec: 'Yes, keep them'. Ends with the serving line, as on every page.
    description: 'Website design, AI and workflow automation, custom software, cybersecurity checks and AI consulting for Small Businesses, each with its starting price. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  // draft. Cost is the first thing owners ask in every market.
  // Round 2 (Ogilvy pass, 11 Dec): shorter, and the word owners came for is the one circled by hand. Round 1 was
  // "What We Build for Small Businesses, and What Each One Costs". The page renders h1a, then h1b circled, then a full stop.
  h1: 'What We Build, and What It Costs.',
  h1a: 'What We Build, and What It',
  h1b: 'Costs',
  // draft.
  // Round 2: no list of names (they are in the price list beside it); it answers the monthly fee instead (the copy editor).
  lead: 'Five services for Small Businesses, each with its starting price. Your own price comes in writing before any work starts, and there’s a monthly fee only if you choose one.',
  // draft. Under the button, in place of TEAM_PROMISE (the button already says "20-minute call").
  under: 'On the phone with a person on our team.',
  // draft.
  listTitle: 'Starting Prices',
  listNote: 'Plus HST. Tap one to read more.',

  blocks: [
    {
      id: 'websites',
      proof: { big: '60%', unit: 'more bookings', who: 'A Five-Villa Vacation Rental Brand', line: 'We built a direct booking site with one page per villa, along with the brand and the words. For the first time, guests are booking a year ahead.' },
      pain: 'People look us up, then call someone else',
      name: 'Website Design and Branding',
      // approved, from the service card (two sentences of it).
      does: 'You get a website that reads well on a phone and puts the call one tap away. Then we set up your Google profile properly.',
      covers: ['Website Design', 'Online Shop', 'Logo and Branding', 'Getting Found on Google'],
      from: price('websites-and-branding'),
      // draft, from the page's own facts (care from $129 a month, optional).
      monthly: 'No monthly fee unless you choose the care plan, from $129 a month.',
      link: { label: 'See the three options', href: '/services/websites-and-branding' },
    },
    {
      id: 'automation',
      proof: { big: '4 → 1', unit: 'days to pay landlords', who: 'A Property Management Company', line: 'We built one workflow from lease to landlord payout, with tenant emails sorted and standard replies ready.' },
      pain: 'Our apps don’t talk to each other, so I type it all twice',
      name: 'AI and Workflow Automation',
      // approved first sentence (service card); the second is a draft built from the homepage price line.
      does: 'The tools you already pay for get connected, so you type things once. A missed call gets a text back, and an invoice chases itself.',
      covers: ['Workflow Automation', 'AI Assistants', 'API Integration', 'Missed-Call Text Back'],
      from: price('automation'),
      // draft, from the page's own facts (support from $199 a month, optional; tool fees stay in the owner's name).
      monthly: 'Monthly support is optional, from $199 a month. The fees for your own tools stay in your name.',
      link: { label: 'See the three options', href: '/services/automation' },
    },
    {
      id: 'software',
      proof: { who: 'A Shop That Sells and Services Equipment', line: 'One system for stock, quotes, invoices, returns and payroll across two locations, with separate access for the owner, the floor and the accountant.' },
      pain: 'I can’t see how the month is going without asking around',
      name: 'Custom Software and Dashboards',
      // approved (service card, second sentence).
      does: 'You get one tool shaped around how you work, with today’s numbers on one screen. Each person sees only what they need.',
      covers: ['Custom Software Development', 'Dashboards', 'Mobile Apps', 'Custom AI Applications'],
      from: price('custom-software'),
      // draft. The page says monthly support covers updates, fixes and backups; it gives no price. Her call.
      monthly: 'Monthly support is optional. Its price is in your written quote.',
      link: { label: 'See the three options', href: '/services/custom-software' },
    },
    {
      id: 'security',
      pain: 'Someone who left can probably still get into our email',
      // draft name: owners type "cybersecurity"; the live name is "Security Check".
      name: 'Cybersecurity Check',
      // approved (service card).
      does: 'A person on our team checks your logins, backups, old staff access and email settings. You get a one-page report in plain words.',
      covers: ['Cybersecurity Assessment', 'Two-Step Sign-In', 'Backups Tested', 'Old Logins Switched Off'],
      from: price('security-check'),
      // approved (Security Check page).
      monthly: 'A check is a one-time job, with nothing monthly after it.',
      link: { label: 'See the three options', href: '/services/security-check' },
    },
    {
      id: 'consulting',
      pain: 'Everyone says use AI. I don’t know where it would help us',
      name: 'AI Consulting',
      // draft, from the AI Consulting preview page (its lead; step 2 confirmed true by Nyah on 8 Dec).
      // Round 2 (the copy editor): say how this differs from the one-page plan the call gives.
      does: 'The call gives you a one-page plan for one job. This is the plan for your whole business, in writing: what to fix first, what to leave alone and what each step costs.',
      covers: ['AI Consulting', 'Business Consulting', 'Workflow Review', 'A Written Plan'],
      from: '$950',
      // Nyah, 9 Dec: a one-time price, no monthly fee; $950 is a starting price only.
      monthly: 'A one-time price, with no monthly fee.',
      // The AI Consulting page is not live yet, so the link goes to the form for now.
      link: { label: 'Start the conversation', href: '#call' },
    },
  ] as Block[],

  // "Is there a monthly fee?" is the second thing owners ask in all five markets; the live page never answers it.
  fee: {
    h2: 'Is There a Monthly Fee?',
    // draft, built from facts already on the service pages.
    answer: 'Only if you choose one. Every service here is a one-time job, priced in writing. If you want us to look after what we built, there’s a monthly plan, and its price is in the same quote. Nothing lands on your card that you didn’t agree to.',
    facts: [
      // approved facts, reworded as rows starting with "you" (draft wording).
      { h: 'You See the Price First', p: 'You get the price in writing before any work starts.' },
      { h: 'You Own What We Build', p: 'The website, the software and the accounts are in your name.' },
      { h: 'You Can Start With One Thing', p: 'Pick by the size of the job. You can buy just one thing.' },
      // approved (TEAM_BLOCK on the service pages), joined into two sentences. The copy editor: the page never said who does the work.
      { h: 'You Deal With One Person', p: 'One person on our team from the first call to the last. Our engineers do the building.' },
    ],
  },

  form: {
    heading: 'Tell Us What You’re Looking For.',
    lead: 'Leave your name and a phone number or email, and our team gets back to you within one business day.',
  },
}
