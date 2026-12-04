import type { Sector } from './types'
import { SERVICE_PATHS, SET_UP_JOB_PATH } from '../site'

// Source: website-copy/2026-11-07_property-page-draft.md, sections 1 to 8.
export const realEstate: Sector = {
  slug: 'real-estate',
  name: 'Real Estate and Property Management',
  line: 'Tenant messages in one place, and payments nobody retypes.',
  seo: {
    // Title pattern and serving line: d47 row 2. The description ends with SERVING_LINE (src/content/site.ts).
    title: 'Tenant Requests and Owner Statements for Property Managers | Karavan IT Hub, Niagara',
    description:
      'One number for repairs, every request logged, owner statements that build themselves, set up in the Buildium or Yardi you already pay for. For property and condo managers. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  hero: 'A',
  heroA: {
    // Top rewritten 1 Dec: requests and money, the two top worries (personas/03, section 3), with the four-days-to-one result.
    h1: 'Know Where Every Tenant Request and Every Rent Payment Stands.',
    paras: [
      'If you manage rentals, the requests live in texts, voicemails and forwarded emails. Rent gets checked against a spreadsheet by hand. And the owner statement is retyped every month.',
      'We set up the software you already pay for, so every request is logged the moment it arrives, rent is tracked from the bank feed and the statement builds itself. For one property management company with 400+ tenants, landlord payments went from four days to one.',
    ],
  },
  heroB: {
    h1: 'The 2 a.m. drip gets logged and answered. You get some sleep.',
    paras: [
      "You're on call. The phone goes at two, and it's a drip that may or may not be a burst pipe. If you manage rentals, you've taken that call more than once.",
      'A text goes back, the request is logged with the unit and the time, and one written rule decides what rings your phone: a flood or no heat does; everything else is on your list by morning.',
    ],
  },
  week: {
    h2: 'Repair Requests, Rent and Owner Statements for Property Managers',
    intro: '',
    said: [
      "Texts get buried, and you can't track them.",
      'The hard part is knowing which request is still open.',
      'The owner statement gets re-entered line by line from the software into the spreadsheet, every month.',
      'Buildium and Yardi Breeze both take repair requests and build owner statements. Few offices have had the afternoon to set them up with their own wording.',
    ],
    close:
      "Most of that is fixed inside the software you already have. It needs setting up with your office's words, by someone you can still reach on the first of the month.",
  },
  setup: {
    h2: 'What We Set Up for Property Managers',
    rows: [
      {
        problem: 'Repair requests come in by text, call and email, and get lost.',
        fix: "One number and one form for repairs. Every request lands in your software with the date, the unit, the photo and who it's assigned to. Urgent rings your phone; the rest is on the list by morning. For a condo manager the same list holds records requests and status certificate orders, each with its due date.",
        tags: [{ label: 'Automation · one intake', href: SERVICE_PATHS[2] }],
      },
      {
        problem: 'The owner statement, retyped every month.',
        fix: 'The statement comes out of Buildium or Yardi and into QuickBooks or your sheet by itself. Month-end becomes a read-through. For managers with more doors: one page per owner with rent in, arrears, vacant units and open work orders older than 15 days.',
        tags: [
          { label: 'Automation · owner statements', href: SERVICE_PATHS[2] },
          { label: 'Custom Software · one page per owner', href: SERVICE_PATHS[3] },
        ],
      },
      {
        problem: 'Rent arrives by bank transfer and gets cross-checked against a spreadsheet.',
        fix: 'Rent tracked from the bank feed into the sheet, a reminder before the first, a nudge after, and a receipt sent on request.',
        tags: [{ label: 'Automation · rent tracked', href: SERVICE_PATHS[2] }],
      },
      {
        problem: 'A lease expires in six weeks and nobody noticed.',
        fix: 'Nothing expires unnoticed. In Ontario, the Landlord and Tenant Board dates are built into your calendar and your software, the forms pre-filled from your records, and a person checks every date before anything goes out.',
        tags: [{ label: 'The Set-Up Job', href: SET_UP_JOB_PATH }],
      },
      {
        problem: "Know who you're dealing with before the keys change hands.",
        fix: "A check, done by a person: two-step sign-in on your email and your software, who still has access, the applicant file routine (what to collect, what not to, where it lives, when it's destroyed), and a call-to-confirm rule before any change to where rent or owner money goes. One page in plain words.",
        tags: [{ label: 'Security Check', href: SERVICE_PATHS[4] }],
      },
      {
        problem: 'A site that brings you tenants when you wanted owners.',
        fix: 'A site written for the owners you want, with owner and tenant enquiries split into two forms and a "what you get each month" page.',
        tags: [{ label: 'Websites and Branding', href: SERVICE_PATHS[1] }],
      },
    ],
    promise: [
      "We won't put a bot between you and your tenants. Nothing we build quotes a rent or answers a legal question on its own. A person on our team reads what reaches a tenant before it goes, and no notice leaves without a person on the date. Tenant and owner files never go into public AI tools.",
    ],
    after:
      'Every open request is on one list, with a name beside it. You know which ones are still open before the tenant calls to ask.',
    aside:
      "Tenants will still describe a small drip that turns out to be a burst pipe. Now at least it's written down, with a time on it.",
  },
  freeCall: {
    h2: 'Start With a Free Call',
    paras: [
      "Twenty minutes with our team. You tell us what the office is fighting this month: the buried texts, or the first of the month. We tell you what we'd set up first, and the price.",
      "You keep the one-page plan whether you go ahead or not. If it won't save your office time, we'll say so before you pay anything.",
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
        'At a property management company with 400+ tenants, leasing, operations and accounting ran as three separate jobs, and paying landlords took four days. We built one workflow from lease to landlord payout, sorted the tenant inbox and set up messages to every tenant before and after move-in. Landlord payments went from four days to one.',
      ],
    },
  },
  cost: {
    h2: 'What It Costs',
    intro: 'First steps start at $495 and builds at $2,000, plus HST. The price is in writing before we start.',
    items: [
      {
        name: 'The set-up job:',
        text: 'from $495, plus HST. The Buildium, Yardi or Follow Up Boss you already pay for, set up with your wording, the dates built in, shown once, with a one-page guide.',
      },
      {
        name: 'A check on the money, the logins and the applications:',
        text: 'from $495, plus HST. One page on what to fix. Check and Fix: from $1,750.',
      },
      {
        name: 'One number for repairs, or owner statements that build themselves:',
        text: 'from $2,000, plus HST.',
      },
      { name: 'One page per owner, every month:', text: 'from $4,500, plus HST.' },
      { name: 'A website:', text: 'from $2,500, plus HST.' },
    ],
    tiersLine: 'The full tiers for each service are on its own page.',
    comparison:
      "For comparison, Buildium's Essential plan lists at US$65 a month plus US$2.35 for each incoming payment (its price page, read 29 Oct 2026), and the repair-request features are already inside it.",
  },
  faq: {
    h2: 'Questions Property Managers Ask',
    items: [
      {
        q: 'Will my tenants be talking to a robot?',
        a: 'No. A text goes back to say the request is logged. Every reply after that comes from a person in your office. If a message sounds urgent, it rings your phone.',
      },
      {
        q: 'Do we have to change software?',
        a: 'No. We set up Buildium, Yardi Breeze, AppFolio or TenantCloud, whichever you have. Your data and your logins stay yours, with no contract that ties you to us.',
      },
      {
        q: 'What about the Landlord and Tenant Board dates?',
        a: "We build them into your calendar and your software from the Board's own forms, and a person checks every date before a notice goes out. A notice with the wrong date is void, so nothing we build sends one on its own.",
      },
      {
        q: 'Do you work with real estate agents and brokerages?',
        a: "Yes, when a team needs it. The form on your site texts the right agent, and the brokerage name sits where your regulator's rules ask for it. We start with property and condo managers, because that's where the work we've built fits.",
      },
      {
        q: 'We self-manage twelve units with a spreadsheet. Is this for us?',
        a: 'Yes. Rent tracked from the bank feed into your sheet, with a reminder before the first, is one job, from $2,000. The dates and the receipt duty built into your calendar is the set-up job, from $495. Book a call and tell us how rent comes in now.',
      },
      {
        q: "We're outside Ontario. Is this for us?",
        a: "Yes. The Landlord and Tenant Board is Ontario's. Tenant requests, rent and owner statements are the same everywhere. Tell us where you are on the free call, and we plan around the rules where you are.",
      },
    ],
  },
  call: { h2: 'Tell Us What the Office Is Fighting This Month' },
}
