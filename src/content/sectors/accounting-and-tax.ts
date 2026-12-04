import type { Sector } from './types'
import { SERVICE_PATHS, SET_UP_JOB_PATH } from '../site'

// Source: website-copy/2026-11-07_accounting-page-draft.md, sections 1 to 8.
export const accountingAndTax: Sector = {
  slug: 'accounting-and-tax',
  name: 'Accounting and Tax',
  line: 'Client documents that arrive without the chasing.',
  seo: {
    // Title pattern and serving line: d47 row 2. The description ends with SERVING_LINE (src/content/site.ts).
    title: 'Tax-Season Set-Up for Accounting Firms | Karavan IT Hub, Niagara',
    description:
      'Document reminders that send themselves, set up in the tax software you already pay for. For accounting and bookkeeping firms. Nothing switched on in April. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  hero: 'A',
  heroA: {
    // Top rewritten 1 Dec (Nyah: what does a tax office need, what keeps them up at night). Research: personas/02, section 3.
    h1: 'Get Through Tax Season With the Team You Have.',
    paras: [
      "If you run an accounting, tax or bookkeeping firm, the returns aren't what buries you in March. It's chasing clients for documents, retyping their details and working in tools that don't talk to each other.",
      'We set that up in the quiet months, on the software you already pay for: reminders that send themselves, client details typed once, and a check on who can get into your files. Nothing gets switched on during tax season.',
    ],
  },
  heroB: {
    h1: 'The slips arrive before you have to ask.',
    paras: [
      'If you run a firm, you know what the first week of March costs. The return is ready except for the slip a client forgot, and the chasing eats the evening.',
      'Your clients get one link and a short list. The reminder goes out by itself. You read the replies.',
    ],
  },
  week: {
    h2: 'Document Reminders and Tax-Season Set-Up for Accounting Firms',
    intro: '',
    said: [
      'The slips come in one email at a time, and someone has to ask for each one.',
      'Client details live in more than one place, and staff retype them.',
      'The season takes the owner with it. A hundred returns left, five days to go.',
      "TaxFolder and Karbon both send reminders and hold a checklist. Nobody has had an afternoon in November to set them up with the firm's wording.",
    ],
    close:
      'Most of that is fixed inside the software you already pay for. It needs setting up in the off-season, with your words in it, by someone you can still reach in March.',
  },
  setup: {
    h2: 'What We Set Up for Accounting Firms',
    rows: [
      {
        problem: "The slips come in one at a time, and you're the one asking.",
        fix: "Reminders with a checklist, sent from the TaxFolder or Karbon you already pay for, in your wording. Your clients get one link and a short list. You see who's in and who's late on one list.",
        tags: [{ label: 'The Set-Up Job', href: SET_UP_JOB_PATH }],
      },
      {
        problem: 'The engagement letter goes out as a Word file and comes back as a photo.',
        fix: "The letter fills itself from your client list, goes out for signature, and comes back filed. For Canadian firms, the T183 too: CRA accepts an electronic signature on it when it's sent to a secure, access-controlled place and you keep the record (CRA, updated 19 May 2026).",
        tags: [{ label: 'Automation · letters and signatures', href: SERVICE_PATHS[2] }],
      },
      {
        problem: 'The same client, typed into two systems.',
        fix: 'TaxCycle and QuickBooks share one client list. Typed once.',
        tags: [{ label: 'Automation · typed once', href: SERVICE_PATHS[2] }],
      },
      {
        problem: 'Someone getting into the client files.',
        fix: "A person checks who can. Two-step sign-in on your email and your CRA access, a backup restored to prove it works, old staff logins closed, and a list of who sees which client's files. One page in plain words on what to fix. Done before February, and again in May, when the seasonal logins should be shut.",
        tags: [{ label: 'Security Check', href: SERVICE_PATHS[4] }],
      },
      {
        problem: 'A website that says "accounting services" and stops there.',
        fix: 'A page for each thing you do, in plain words, with a booking link that sends the document list along with the confirmation. Found on Google by people near you who need a bookkeeper.',
        tags: [{ label: 'Websites and Branding', href: SERVICE_PATHS[1] }],
      },
    ],
    promise: [
      "We won't put a bot between you and your clients. Nothing we build answers a tax question on its own. The draft waits in your outbox; you or your bookkeeper read it and press send. Client files never go into public AI tools.",
      "Nothing we build switches on between 1 February and 30 April. It's tested in January, or it waits for May.",
    ],
    after:
      "By mid-February the slips are mostly in, and the ones that aren't have been asked for twice without you typing a word. You start the returns on time.",
    aside: "And no, it won't do the return for you. It just makes sure the slips are there when you sit down to do it.",
  },
  freeCall: {
    h2: 'Start With a Free Call',
    paras: [
      "Twenty minutes with our team, between October and January. You tell us which part of last season you'd hand to someone else. We tell you what we'd set up first, and the price.",
      "You keep the one-page plan whether you go ahead or not. If it won't give you hours back in March, we'll say so before you pay anything.",
      'Slips are due at the end of February, so a build has to start by December to be tested in January.',
    ],
  },
  who: {
    h2: "Who You'll Be Talking To",
    paras: [
      'You deal with one person on our team from the first call to the last, so you never explain your business twice.',
      'Our engineers do the building. You hear back from a person on our team within one business day.',
    ],
  },
  cost: {
    h2: 'What It Costs',
    intro: 'First steps start at $495 and builds at $2,000, plus HST. The price is in writing before we start.',
    items: [
      {
        name: 'The set-up job:',
        text: 'from $495, plus HST. The reminders and checklist in the TaxFolder or Karbon you already pay for, in your wording, shown once, with a one-page guide.',
      },
      {
        name: 'A check on who can get into your client files:',
        text: 'from $495, plus HST. One page on what to fix. Check and Fix: from $1,750.',
      },
      {
        name: 'Letters and signatures, or TaxCycle and QuickBooks sharing one list:',
        text: 'from $2,000, plus HST.',
      },
      { name: 'A website:', text: 'from $2,500, plus HST.' },
    ],
    tiersLine: 'The full tiers for each service are on its own page.',
    comparison:
      "For comparison, TaxFolder, the client upload tool sold with TaxCycle, lists at $375 a year for one user (TaxCycle's price page, CAD, read 29 Oct 2026). Most of what this page describes is switching on what that fee already covers.",
  },
  faq: {
    h2: 'Questions Accounting Firms Ask',
    items: [
      {
        q: 'Do we have to change software?',
        a: 'No. We set up what you already run: TaxCycle, TaxFolder, Karbon, Dext or QuickBooks. Your data and your logins stay yours.',
      },
      {
        q: 'Will anything change during tax season?',
        a: "No. Nothing we build switches on between 1 February and 30 April. It's tested in January, or it waits until May, and you can reach us either way.",
      },
      {
        q: "Do you see our clients' files?",
        a: "Only if a job needs it, and we'd tell you first. The set-up job and the reminders touch client names and a checklist. They don't touch the returns. If we ever handle client files for you, the federal privacy law covers us as your service provider, and we follow it.",
      },
      {
        q: 'Can our clients sign the T183 electronically?',
        a: "Yes. CRA accepts electronic signatures on the T183, the T183CORP and nine other forms when they're sent to a secure, access-controlled place and you keep the certificate of completion (CRA, updated 19 May 2026). We set that up in the tool you have.",
      },
      {
        q: "We're a two-person bookkeeping practice. Is this for us?",
        a: `Yes. The set-up job starts at $495: Dext or Hubdoc set up per client with the bank feeds and rules, and the monthly "send your receipts" reminder in your words. Book a call and tell us which client's books take the longest.`,
      },
      {
        q: "We're outside Canada. Is this for us?",
        a: "Yes. The forms and dates named on this page are Canada's. Chasing clients for documents is the same everywhere. Tell us where you are on the free call, and we plan around your filing season.",
      },
    ],
  },
  call: { h2: "Tell Us Which Part of Last Season You'd Hand Off" },
}
