// The words on the new homepage (/v3). Change the words here; the layout lives in src/components/home/V3*.tsx.
//
// Where the words come from:
//   DECK  = website-copy/2026-10-26_copy-deck-draft.md, Part 1, word for word.
//   DRAFT = written 21 Nov 2026 for the copy audit (research/2026-10-30_copy-audit/). Not approved by Nyah yet.
//           Every DRAFT line is listed in website-copy/2026-11-21_homepage-v3-draft.md.
// Anything in [brackets] is a number or fact still to confirm. Nothing in brackets ships.
// The four service rows in "What we fix" are not typed here: they come from src/content/services/,
// so the homepage and the services page can never disagree.

import { ROUTES, SERVICE_PATHS, HEWAD_WORK } from './site'

// A headline is one string. Put *stars* round the one phrase that gets the hand-drawn emphasis.
export type HomeHero = { h1: string; paras: string[] }
export type HeroPick = 'A' | 'B' | 'C'

// Which hero the page shows. 'C' is the headline Nyah kept on 28 Oct; A and B are 21 Nov drafts she has not seen. Change the letter to switch.
// To look without changing anything: add ?words=B (or C) to the page address.
const hero: HeroPick = 'C'

// DRAFT. Hero A: the line Nyah kept on 28 Oct ("..., handled."), made specific and given a reader.
// The call you missed is the money side; the paperwork is the problem removed.
const heroA: HomeHero = {
  h1: 'Niagara business owners: the call you missed and the paperwork that follows you home, *handled.*',
  paras: [
    // DRAFT. One scene, borrowed from owners' own words (phrase bank [S52], [S54]).
    "The phone rang while you were with a customer. By the time you called back, they'd booked someone else. That evening the quotes and the invoices came home with you.",
    // DECK. The lead line, minus the word "Niagara" (it is in the headline now).
    "We're a small team in Pelham. We build websites, connect the tools you already pay for, make custom software and check how safe your business is. You talk to Nyah from the first call to the last.",
  ],
}

// DRAFT. Hero B: a different angle to test against A. The bill you already pay, and the retyping.
const heroB: HomeHero = {
  h1: 'If you own a business in Niagara, you pay for software every month *and still type everything in twice.*',
  paras: [
    "The booking tool doesn't tell the invoicing. The reminders it came with were never switched on. So the same details get typed in again, after hours.",
    "We're a small team in Pelham, and we start with what you already pay for. We set it up properly and connect it to the rest. When nothing you have will do the job, we build it. You talk to Nyah from the first call to the last.",
  ],
}

// DECK. Hero C: the copy deck's hero as it stood. The headline is deck option E, the one Nyah kept on 28 Oct
// (copywriting/tests/2026-10-28_test-01-hero-headline.md) and the one /v3 showed before today.
// The deck's own first pick was option A: 'Take the busywork off your desk. Get back to *the people you serve.*'
// To see that one instead, paste it over the h1 below.
const heroC: HomeHero = {
  h1: 'The slow part of your week, *handled.*',
  paras: [
    "We're a small team in Pelham, Niagara. We build websites, connect the tools you already pay for, make custom software and check how safe your business is. You talk to Nyah from the first call to the last.",
  ],
}

export const home = {
  // DECK. Title tag and meta description.
  seo: {
    title: 'Websites, automation and IT for Niagara small businesses | Karavan IT Hub',
    description:
      'Websites, connected tools, custom software and safety checks for owner-run businesses in Niagara, the GTA and Buffalo. Book a free 20-minute call with Nyah.',
  },

  // The real pages. The button is always the CTA constant in Hero.tsx.
  nav: [
    { href: ROUTES.services, label: 'Services' },
    { href: ROUTES.whoWeHelp, label: 'Who we help' },
    { href: ROUTES.about, label: 'About' },
    { href: ROUTES.contact, label: 'Contact' },
  ],

  hero,
  heroA,
  heroB,
  heroC,

  // The props beside the hero on a wide screen (decoration, hidden from screen readers).
  // The old first note said "3 hrs a week", a number with no project behind it, so it is gone on /v3.
  heroProps: {
    invoice: 'Invoice #4471',
    struckNote: 'typed in twice, again',
    note: "we'll do the typing",
    photoNote: ['[ hero photo: real paperwork on a real counter,', 'natural light, shot by you ]'],
  },

  // The statement band. Nyah, 28 Oct: this band carries the "Not sure AI is for you? Fair." line
  // (wording from copywriting/2-karavan-rules.md, rule 39). The second line is DECK, word for word.
  // The deck's own first sentence for this band was: 'We use AI where it saves you time.'
  statement: {
    line: 'Not sure AI is for you? *Fair.* We start with the job that eats your week, and we only use what saves you time.',
    second: "A person on our team reads every word before your customer does. If a tool won't help you, we'll say so and we won't sell it.",
    tagHand: 'Free call',
    tagMono: '20 minutes · no pitch',
  },

  // What we fix. DECK, except the two lines marked DRAFT.
  fix: {
    h2: 'Four things we do.',
    h2Sub: 'Pick the one that sounds like your week.',
    hand: 'the slow stuff →',
    // One photo per service, by service number. Stock stand-ins: each caption names the real photo to take.
    photos: {
      1: { caption: 'a site that books the job', seed: 'karavan-fix-2', tilt: 1.5 },
      2: { caption: 'the apps that never talked', seed: 'karavan-fix-1', tilt: -2 },
      3: { caption: 'built around the counter', seed: 'karavan-fix-3', tilt: -1.5 },
      4: { caption: 'one page, plain words', seed: 'karavan-fix-4', tilt: 2 },
    } as Record<1 | 2 | 3 | 4, { caption: string; seed: string; tilt: number }>,
    seeOptions: 'See the three options',
    // DRAFT (audit check B4: name the tools owners already pay for). All four are named on the sector pages.
    tools: 'Already paying for Jane, Jobber, Square or QuickBooks? We start inside it. Set up properly, with your words in it, before we build anything new.',
    // DRAFT (audit check D2: the price beside what the owner already pays). Both figures are the ones cited on
    // the sector pages: src/content/sectors/restaurants-and-cafes.ts and clinics-and-care.ts.
    bill: 'Our price sits beside a bill you already pay. Uber Eats Canada lists 20 to 30 per cent of each order. Weave, a phone and texting tool sold to clinics, starts at US$199 a month (their published prices, October 2026). On the free call we put your number next to ours, in writing.',
    // DECK. The middle sentence is a link to the form.
    notSure: { before: 'Not sure which one you need?', link: 'Book a free call.', after: 'You leave with a one-page plan, yours to keep.' },
    pickerH: 'Not sure where to start?',
    picker: [
      { q: "People can't find us online.", to: SERVICE_PATHS[1] },
      { q: 'I type the same thing in twice.', to: SERVICE_PATHS[2] },
      { q: 'The business runs on spreadsheets.', to: SERVICE_PATHS[3] },
      { q: "I'm not sure we're safe.", to: SERVICE_PATHS[4] },
    ],
  },

  // DRAFT (audit check B5: a section whose only job is to make the reader want the outcome).
  // It sits between "Who we help" and "How it goes". A scene, not a story about a real client.
  after: {
    hand: 'a calm Friday afternoon',
    text: "The call you missed at two got a text back in your name, and they booked for Monday. Yesterday's quote went out again on its own. You lock up at five, and nothing comes home with you.",
  },

  // How it goes. DECK. The handwritten notes above each card were on /v3 already (the middle one is new).
  steps: {
    h2: 'How it goes',
    items: [
      {
        n: '1',
        hand: 'the call, kitchen table',
        title: 'A 20-minute call.',
        text: "You tell us the part of your week you'd hand to someone else if you could. We ask which tools you already use. Nyah is on the call.",
        tilt: -1,
      },
      {
        n: '2',
        hand: 'one page, yours to keep',
        title: 'A plan and a price, in writing.',
        text: "Within three business days you get a one-page plan: what we'd build, with the price and the weeks next to it. It's yours to keep, whether or not you hire us.",
        tilt: 0.8,
      },
      {
        n: '3',
        hand: 'handover, your counter',
        title: 'We build. You sign off.',
        text: "You see progress every week. Nothing goes live until you've said yes, and your team gets a short guide to using it.",
        tilt: -0.6,
      },
    ],
  },

  // Who you'll deal with. DECK.
  about: {
    h2: "Who you'll deal with",
    photoCaption: 'Nyah, at work. Real, not stock.',
    founder:
      "Hi, I'm Nyah. Before Karavan I worked in healthcare, where I learned to sort what's urgent from what can wait, and to make sure nobody falls through the cracks. I run every project the same way.",
    team: 'Karavan is a small team. Nyah runs every project and stays your one contact. Our engineers spent years building customer portals and data dashboards for a large technology company, and our designer makes sure the result looks like you meant it.',
    priceLead: 'A price in writing before we start.',
    price: 'Every price is agreed before any work begins. Bigger jobs are quoted after the free call.',
    workLabel: "Work we've built",
    work: [
      {
        what: 'Hewad Kabob, Niagara Falls and St. Catharines.',
        how: HEWAD_WORK.how,
      },
      {
        what: 'A property management company.',
        how: 'One workflow from lease to landlord payout, with messages to 400+ tenants. Landlord payments went from four days to one.',
      },
      // The [60%] waits on Nyah (the deck's "Decision 3").
      { what: 'A five-villa holiday rental brand.', how: 'The direct booking site we built lifted bookings [60%].' },
      { what: 'Our own online store.', how: 'Built and run by us before Karavan.' },
    ],
    // Two slots for founding clients. The Hewad Kabob owner's quote goes in the first when it arrives (task sa16).
    quotes: [
      { text: '[A real sentence from a founding client.]', who: '[NAME] · [BUSINESS] · [TOWN]' },
      { text: '[A second quote. Short and specific.]', who: '[NAME] · [BUSINESS] · [TOWN]' },
    ],
  },

  // Questions. DECK, all eight, in the deck's order.
  faq: {
    h2: 'Questions',
    h2Mark: 'owners ask.',
    items: [
      {
        q: 'What does it cost?',
        a: 'Websites start from [$2,500], automations from [$2,000], custom software from [$4,500] and a safety check from [$495], plus HST. Every price is written down and agreed before we start. Bigger jobs are quoted after the free call.',
      },
      {
        q: 'How long does it take?',
        a: 'Most websites take [4 to 6] weeks and a single automation about [2 to 3]. You get the dates in your written plan, before you pay anything.',
      },
      {
        q: 'Do you use AI?',
        a: 'Yes, where it saves you time, and we tell you exactly where. A person on our team checks anything before it reaches a customer. No customer details go into a public chatbot.',
      },
      {
        q: 'Will this replace my staff?',
        a: 'No. We take the retyping and chasing off your team, so they spend more time with customers. Every tool we build has a person who looks after it.',
      },
      {
        // The deck asks Nyah to confirm this as policy.
        q: 'Who owns what you build?',
        // One change from the deck: its "your website, your domain and your accounts" was a list of three.
        a: 'You do. Your domain and your website are in your name from day one, and so is every account we set up. If you ever leave, you take everything with you.',
      },
      {
        // The deck asks Nyah to confirm: care plans keep access.
        q: 'Where does my data live, and who sees it?',
        a: "In the tools you already use, under your own accounts. We see only what the job needs and remove our access when it's done.",
      },
      {
        q: 'Do you work with businesses in the US?',
        a: "Yes. We're in Pelham, about an hour from Buffalo, and we work with owners on both sides of the border. US clients are quoted in US dollars.",
      },
      {
        q: 'What happens on the free call?',
        a: "Twenty minutes on the phone or video with Nyah. You tell us what's slowing you down and we ask a few questions. Afterwards you get a one-page plan, yours to keep.",
      },
    ],
  },

  // The call. DECK.
  call: {
    h2: "Tell us the part of your week you'd hand to",
    h2Mark: 'someone else.',
    fields: { name: 'Name', contact: 'Email or phone', slow: "What's slowing you down? (one line is plenty)" },
    // The deck's line under the button (its "Decision 4": can Nyah keep this every week?).
    reply: 'Nyah replies within one business day.',
    trust: ['Pelham, Niagara', 'Canadian and US clients', 'A price in writing before we start', 'You own what we build'],
    // The phone number waits on Nyah. The address moves to the domain once Resend is set up (task w18).
    contact: ['[phone]', 'karavan.it.hub@gmail.com'],
    sending: 'Sending',
    sent: "Got it. We'll reply within one business day.",
    error: 'Add your name and a way to reach you, then try again.',
  },

  footer: {
    line: '© 2026 Karavan IT Hub · Pelham, Ontario · Canadian-owned',
    legal: [
      { href: ROUTES.privacy, label: 'Privacy' },
      { href: ROUTES.terms, label: 'Terms' },
    ],
  },
}

export const heroFor = (pick: HeroPick): HomeHero => (pick === 'B' ? home.heroB : pick === 'C' ? home.heroC : home.heroA)
