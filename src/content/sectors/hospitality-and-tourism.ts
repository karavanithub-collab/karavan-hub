import type { Sector } from './types'
import { SERVICE_PATHS, SET_UP_JOB_PATH } from '../site'

// Source: website-copy/2026-11-07_hospitality-page-draft.md, sections 1 to 8.
export const hospitalityAndTourism: Sector = {
  slug: 'hospitality-and-tourism',
  name: 'Hotels, B&Bs and Tours',
  line: 'More bookings on your own site, next to Airbnb and Booking.com.',
  seo: {
    // Title pattern and serving line: d47 row 2. The description ends with SERVING_LINE (src/content/site.ts).
    title: 'Direct Booking Pages for B&Bs and Rentals | Karavan IT Hub, Niagara',
    description:
      'Your own booking page, built on the booking tool you already pay for, with the licence number and house rules on it. For B&Bs, inns, motels and short-term rentals. Live before spring. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  hero: 'A',
  heroA: {
    h1: 'Keep More of Every Booking.',
    paras: [
      "If you run a B&B, an inn, a motel or a rental, you've read the payout statement: what the guest paid, and what reached you.",
      'We build your own booking page on the booking tool you already pay for, so returning guests and the people who find you on Google book with you direct. We built one for a five-villa vacation rental brand, and its bookings rose 60%.',
    ],
  },
  heroB: {
    h1: 'Your guests found you once. Let them book you direct next time.',
    paras: [
      'A couple who stayed in July wants the same room in February. If you run a B&B or a rental, you know where they go: back to the site they found you on, which takes its cut again.',
      "Your own booking page, your house rules, your guests' details kept by you. Built on the booking tool you already pay for, with a thank-you after checkout and one note a year to the guests who booked with you direct.",
    ],
  },
  week: {
    h2: 'Direct Booking Pages and Guest Messages for B&Bs and Rentals',
    intro: '',
    said: [
      "We're losing money after fees.",
      'The calendar showed a room as booked after the guest cancelled, and it cost a real booking.',
      'The taxes and the commissions get keyed in by hand on every booking from the sites.',
      "Lodgify and Little Hotelier both come with a site builder and ready-written guest messages. The site looks like every other one built on that tool, and the messages are still in the vendor's words.",
    ],
    close:
      'Most of that is fixed inside the booking tool you already pay for. It needs setting up in the quiet months, with your words in it, by someone you can still reach in July.',
  },
  setup: {
    h2: 'What We Set Up for B&Bs and Rentals',
    rows: [
      {
        problem: 'The booking sites keep a share of every stay.',
        fix: "Your own booking page, built on the Lodgify or Little Hotelier you already pay for, with your licence number and your house rules on it. It sits beside your Airbnb listing. It doesn't replace it.",
        tags: [{ label: 'Websites and Branding · booking page', href: SERVICE_PATHS[1] }],
      },
      {
        problem: "Two calendars that don't agree.",
        fix: 'Airbnb and Vrbo show the same dates. A proper connection, checked every day, so a cancelled stay frees the room and a new one blocks it everywhere at once.',
        tags: [{ label: 'Automation · calendars', href: SERVICE_PATHS[2] }],
      },
      {
        problem: 'The same five questions, every day.',
        fix: "Written once by you from your house guide, sent the moment a booking lands, and the cleaner gets a text at the same time. Anything a guest asks that isn't in the guide waits for you.",
        tags: [{ label: 'Automation · guest messages', href: SERVICE_PATHS[2] }],
      },
      {
        problem: 'The tax on stays, worked out by hand every quarter.',
        fix: "The sheet builds itself from your bookings and is ready to file on the due date. In Niagara Falls that's through ORHMA's online filing since June 2026, quarterly for B&Bs and rentals (City of Niagara Falls).",
        tags: [{ label: 'Automation · the tax sheet', href: SERVICE_PATHS[2] }],
      },
      {
        problem: 'Set up once, shown once, yours to run.',
        fix: 'Rates, photos, taxes, the calendar links and the confirmation email in your words, in the tool you already have, with a one-page guide.',
        tags: [{ label: 'The Set-Up Job', href: SET_UP_JOB_PATH }],
      },
      {
        problem: 'Who else can get into your bookings?',
        fix: 'A check, done by a person: two-step sign-in on the booking tool and the listing sites, who can see card numbers, which cleaner or past helper still has a login, and the email scam settings. One page in plain words.',
        tags: [{ label: 'Security Check', href: SERVICE_PATHS[4] }],
      },
    ],
    promise: [
      "We won't put a bot between you and your guests. Nothing we build touches a refund or a booking on its own, and it never answers a question about safety. You read every reply before it goes; if a guest asks something new, it waits for you. Guest details never go into public AI tools.",
    ],
    after:
      "A guest who stayed in July books again in February, on your page, at your price. The cleaner's text goes out. You find out at breakfast.",
    aside: "It won't make the beds. It will tell the person who does.",
  },
  freeCall: {
    h2: 'Start With a Free Call',
    paras: [
      "Twenty minutes with our team, between November and March. You tell us what last season cost you that it shouldn't have: the fees, the double booking, the evenings answering the same questions. We tell you what we'd set up first, and the price.",
      "You keep the one-page plan whether you go ahead or not. If your own page won't earn its keep, we'll say so before you pay anything.",
    ],
  },
  who: {
    h2: "Who You'll Be Talking To",
    paras: [
      'You deal with one person on our team from the first call to the last, so you never explain your business twice.',
      'Our engineers do the building. You hear back from a person on our team within one business day.',
    ],
    work: {
      label: "Work we've built.",
      paras: [
        'A five-villa vacation rental brand: direct booking, one page per property, along with the brand, the words and the photos. Bookings rose 60% against the four years before.',
      ],
    },
  },
  cost: {
    h2: 'What It Costs',
    intro: 'First steps start at $495 and builds at $2,000, plus HST. The price is in writing before we start.',
    items: [
      {
        name: 'The set-up job:',
        text: 'from $495, plus HST. Rates, photos, taxes, calendar links and the confirmation email, in the Lodgify or Little Hotelier you already pay for, shown once, with a one-page guide.',
      },
      {
        name: 'A check on who can get into your bookings:',
        text: 'from $495, plus HST. One page on what to fix. Check and Fix: from $1,750.',
      },
      {
        name: "Calendars that agree, or the guest messages and the cleaner's text:",
        text: 'from $2,000, plus HST.',
      },
      { name: 'Your own booking page:', text: 'from $2,500, plus HST.' },
      { name: 'Monthly care,', text: 'so you never touch a plugin: from $129 a month, plus HST.' },
    ],
    tiersLine: 'The full tiers for each service are on its own page.',
    comparison:
      "For comparison, open last month's payout statement. The gap between what the guest paid and what reached you is the bill this page is about, and you already know the number.",
  },
  faq: {
    h2: 'Questions B&B and Rental Owners Ask',
    items: [
      {
        q: 'Will I be able to change my own prices and photos?',
        a: "Yes. It's your booking tool and your page; we set it up and show you once, with a one-page guide. If you'd rather never touch it, monthly care from $129 covers the small changes.",
      },
      {
        q: 'Will my guests be talking to a robot?',
        a: "No. The messages are written once by you and sent when a booking lands, and they say they're automatic. Anything a guest asks that isn't in your house guide waits for you to answer.",
      },
      {
        q: 'Can you get my Airbnb guests to book direct?',
        a: "Airbnb's rules don't allow marketing to guests who booked through it, so we don't. Direct bookings come from guests who booked with you direct before, and from people who find your page on Google. We'll tell you on the call what share that's likely to be for a place your size, and it starts small.",
      },
      {
        q: 'What about the licence and the tax on stays?',
        a: "In Niagara Falls the tax on stays has been filed through ORHMA's online system since June 2026, quarterly for B&Bs and rentals, and vacation rental licences renew by 30 April (City of Niagara Falls). In Niagara-on-the-Lake, licences renew by 31 December (Town of Niagara-on-the-Lake). We build the dates into your calendar and the tax sheet, and the licence number goes on your page.",
      },
      {
        q: 'We run a 20-room motel. Is this for us?',
        a: 'Yes. The tax on stays is monthly for you, so the sheet matters more. Add review replies drafted from each review for you to read and send, and a site written for people driving in from Ontario, with a price on it. Book a call and tell us which site most of your bookings come through now.',
      },
      {
        q: "We're outside Niagara. Is this for us?",
        a: "Yes. The licence and tax dates named on this page are Niagara's. A booking page of your own works the same anywhere. Tell us where you are on the free call, and we plan around the rules where you are.",
      },
    ],
  },
  call: { h2: 'Tell Us What Last Season Cost You' },
}
