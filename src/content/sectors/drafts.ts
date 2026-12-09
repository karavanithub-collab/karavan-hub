import type { Sector } from './types'
import { SERVING_LINE } from '../site'

// TRY, 8 Dec 2026 (the Who We Help words in the words owners search; Nyah: "yes based on the research ... work really hard
// in terms of copywriting with Ogilvy ... we are trying to implement aeo and geo ... i will then approve once i wake up").
// Every word in this file is Arthur's draft and waits for her yes, one trade at a time.
//
// DEV SERVER ONLY. index.ts lays these over the approved words only when NODE_ENV is not 'production', so a built site
// (and the live site) keeps every approved word. The approved words stay untouched in the six trade files.
//
// Where the changes come from: research/Marketing - Customer Rx - SMBs Search Intent Info.md, Part 1 and Part 3 (what each
// page should be found for), 6A (owner words by trade) and the owner questions bank. What changes on each page:
//   1. the one line in the Who We Help list (homepage band and the Who We Help page): the owner's own word for their trade
//      first (dentist, accountant, landlord, contractor), then the result;
//   2. the Google title and description: the words owners type;
//   3. the small heading that names the page's subject, and the few body lines the research flags;
//   4. one or two new questions per page, in the words owners ask, answered in the first sentence, with a real "from" price
//      and a person in view (her three FAQ rules, 8 Dec).
// Untouched on purpose: every main headline (approved 1 Dec), the prices, the promises, the work examples.
//
// Facts opened at their source on 8 Dec 2026:
//   - PHIPA yearly report: ipc.on.ca, "Annual Reporting of Health Privacy Breach Statistics to the Commissioner" (section 6.4
//     of O. Reg. 329/04 under PHIPA: on or before March 1 each year). The page does NOT say the report is due when the count
//     is zero for a private clinic, so the drafts leave that part out (the live page still says it: flagged for Nyah).
//   - US written information security plan: IRS Publication 5709 (Rev. 4-2024): "Federal law, enforced by the Federal Trade
//     Commission, requires professional tax preparers to create and maintain a written data security plan."
// Her reading file, old beside new: website-copy/2026-12-08_who-we-help-words-draft.md.
//
// With her yes on a trade: move that trade's words into its own file, delete its entry here. When the last one is moved,
// delete this file and the two DRAFT lines in index.ts.

type Change = (s: Sector) => Sector

// Swap one row or one question, found by its approved words. If the approved words ever change, this stops the dev server
// with a clear message instead of quietly showing the old line.
function row(s: Sector, problem: string, next: { problem?: string; fix?: string }): Sector {
  if (!s.setup.rows.some((r) => r.problem === problem)) throw new Error(`drafts.ts: no row "${problem}" on ${s.slug}`)
  return { ...s, setup: { ...s.setup, rows: s.setup.rows.map((r) => (r.problem === problem ? { ...r, ...next } : r)) } }
}
function question(s: Sector, q: string, next: { q: string; a: string }): Sector {
  if (!s.faq.items.some((f) => f.q === q)) throw new Error(`drafts.ts: no question "${q}" on ${s.slug}`)
  return { ...s, faq: { ...s.faq, items: s.faq.items.map((f) => (f.q === q ? next : f)) } }
}
// Add a question straight after an approved one.
function questionAfter(s: Sector, q: string, added: { q: string; a: string }): Sector {
  const at = s.faq.items.findIndex((f) => f.q === q)
  if (at < 0) throw new Error(`drafts.ts: no question "${q}" on ${s.slug}`)
  return { ...s, faq: { ...s.faq, items: [...s.faq.items.slice(0, at + 1), added, ...s.faq.items.slice(at + 1)] } }
}
const all = (s: Sector, ...steps: Change[]) => steps.reduce((x, step) => step(x), s)

export const sectorDrafts: Record<string, Change> = {
  // 1. Clinics. Owners search "dental website", "appointment reminders", "PHIPA compliance"; nobody types "front desk help".
  'clinics-and-care': (s) =>
    all(
      {
        ...s,
        line: 'Dentists, Physios and Chiros: a website patients book from.',
        seo: {
          title: 'Appointment Reminders and Websites for Dental Clinics | Karavan IT Hub, Niagara',
          description: `For dental, physio and chiropractic clinics: appointment reminders sent from the Jane or Dentrix you already pay for, and a text back for every missed call. A website patients can book from. ${SERVING_LINE}`,
        },
        heroA: {
          ...s.heroA,
          paras: [
            s.heroA.paras[0],
            'We set up the booking software you already pay for, so appointment reminders send themselves. Then we add a text back for every missed call, and the desk sees it.',
          ],
        },
        week: { ...s.week, h2: 'Appointment Reminders and Online Booking for Dental and Physio Clinics' },
      },
      (x) =>
        row(x, 'The 1 March report.', {
          problem: 'The yearly PHIPA report, due 1 March.',
          fix: "In Ontario, every health practice sends the Information and Privacy Commissioner a count of the year's privacy breaches by 1 March. The rule comes from PHIPA, the province's health privacy law. Our privacy and safety check is a check-up, done by a person. We test your backup before anyone needs it and switch off old staff logins. Then you get one page in plain words on what to fix.",
        }),
      (x) =>
        row(x, "A website patients can't book from.", {
          fix: "A dental or clinic website written to your College's advertising rules, where patients book online or leave a message without phoning.",
        }),
      (x) =>
        questionAfter(x, 'Does this replace my receptionist?', {
          q: 'How do we cut no-shows with text reminders?',
          a: "Start with the text reminders already in your booking software: Jane and Dentrix both have them built in. In many clinics nobody has had the afternoon to set them up properly. We do that for you, in your clinic's wording, so they send themselves and the desk sees who's due and who's overdue on one list. Setting up the software you already pay for is from $495, plus HST. A reminder can't replace your cancellation policy, and if your no-shows need more than reminders, we'll tell you on the free call.",
        }),
      (x) =>
        question(x, 'What is the 1 March report?', {
          q: 'What is PHIPA, and what is the 1 March report?',
          a: "PHIPA is Ontario's health privacy law, the Personal Health Information Protection Act. In Ontario, every health practice sends the Information and Privacy Commissioner a count of the year's privacy breaches by 1 March. Our Security Check gets you ready for it. A person on our team checks who can get into your systems, tests your backup and switches off old staff logins, and you get one page in plain words on what to fix. It's from $495, plus HST. It's a check-up by a person, not a compliance certificate.",
        }),
      (x) =>
        question(x, "We're outside Ontario. Is this for us?", {
          q: "We're outside Ontario. Is this for us?",
          a: "Yes. The privacy report and its date on this page are Ontario's. In the United States, the law for patient information is HIPAA. Our first projects for a clinic hold no patient health records, and if a job ever needs them, we'd tell you first. Missed calls and reminders work the same everywhere. Tell us where you are on the free call, and we plan around the rules where you are.",
        }),
    ),

  // 2. Accounting. Owners call themselves accountants, bookkeepers and tax preparers; US preparers search the written
  // security plan (WISP), most of all in December and January.
  'accounting-and-tax': (s) =>
    all(
      {
        ...s,
        line: 'Accountants and Bookkeepers: client documents in, no chasing.',
        seo: {
          title: 'Tax-Season Set-Up and Websites for Accountants | Karavan IT Hub, Niagara',
          description: `For accountants, bookkeepers and tax preparers: document reminders and a client checklist, set up in the client portal you already pay for, such as TaxFolder or Karbon. A check on who can get into client files. Nothing switched on in tax season. ${SERVING_LINE}`,
        },
        heroA: {
          ...s.heroA,
          paras: [
            "If you're an accountant, a bookkeeper or a tax preparer, the returns aren't what buries you in March. It's chasing clients for documents, retyping their details and working in tools that don't talk to each other.",
            s.heroA.paras[1],
          ],
        },
        week: { ...s.week, h2: 'Document Reminders and Tax-Season Set-Up for Accountants and Bookkeepers' },
      },
      (x) =>
        questionAfter(x, 'Do we have to change software?', {
          q: 'What client portal do you set up?',
          a: "We set up the client portal you already pay for, such as TaxFolder or Karbon, so you don't have to buy another tool. TaxFolder is sold with TaxCycle, and both it and Karbon send reminders and hold a checklist. We set it up in your wording: your clients get one link and a short list, the reminders send themselves, and you see who's in and who's late. The set-up job is from $495, plus HST. If you have no portal yet, tell us on the free call and we'll say which one suits a firm your size.",
        }),
      (x) =>
        questionAfter(x, "Do you see our clients' files?", {
          q: 'Do US tax preparers need a written information security plan (WISP)?',
          a: "Yes: in the United States, federal law requires professional tax preparers to create and keep a written information security plan, often called a WISP (IRS Publication 5709). The IRS publishes a sample plan you can fill in yourself. Where we help is the part a sample plan can't do. A person on our team checks who can get into your client files, closes old staff logins and tests that your backup restores. That's our Security Check, from $495, plus HST, with a one-page report to keep beside your plan. It's a check-up, not a compliance certificate.",
        }),
    ),

  // 3. Real estate. Owners say "landlord" and "maintenance request"; the Google title was 84 characters and got cut off.
  'real-estate': (s) =>
    all(
      {
        ...s,
        line: 'Landlords and Property Managers: maintenance requests on one list.',
        seo: {
          title: 'Property Management Automation for Managers and Landlords | Karavan IT Hub, Niagara',
          description: `For property managers and landlords: every maintenance request logged, rent checked from the bank feed and owner statements that build themselves. Set up in the Buildium or Yardi you already pay for. ${SERVING_LINE}`,
        },
        heroA: {
          ...s.heroA,
          paras: [
            "If you're a property manager or a landlord, the maintenance requests live in texts, voicemails and forwarded emails. Rent gets checked against a spreadsheet by hand. And the owner statement is retyped every month.",
            s.heroA.paras[1],
          ],
        },
        week: { ...s.week, h2: 'Maintenance Requests, Rent and Owner Statements for Property Managers' },
      },
      (x) =>
        row(x, 'Repair requests come in by text, call and email, and get lost.', {
          problem: 'Maintenance requests come in by text, call and email, and get lost.',
        }),
      (x) =>
        question(x, 'We self-manage twelve units with a spreadsheet. Is this for us?', {
          q: 'Do small landlords need property management software?',
          a: "Not always: if you self-manage a dozen units or fewer and trust your spreadsheet, it is often enough, and we'll tell you so on the free call. Past that, a tool built for rentals, such as Buildium or TenantCloud, starts to earn its fee. We don't sell either one. Whichever you have, we set it up: your dates and reminders built in is the set-up job, from $495, plus HST. Rent tracked from the bank feed into your own sheet, with a reminder before the first, is from $2,000, plus HST. Book a call and tell us how rent comes in now.",
        }),
    ),

  // 4. Hospitality. Owners search "direct booking website"; "booking page" is our word. "Bed and breakfast" spelled out once.
  'hospitality-and-tourism': (s) =>
    all(
      {
        ...s,
        line: 'Your own direct booking website, so returning guests book with you.',
        seo: {
          title: 'Direct Booking Websites for B&Bs and Vacation Rentals | Karavan IT Hub, Niagara',
          description: `A direct booking website for your B&B, inn or vacation rental, built on the Lodgify or Little Hotelier you already pay for. It sits beside your Airbnb and Vrbo listings. Live before spring. ${SERVING_LINE}`,
        },
        heroA: {
          ...s.heroA,
          paras: [
            "If you run a bed and breakfast, an inn, a motel or a vacation rental, you've read the payout statement: what the guest paid, and what reached you.",
            'We build your own direct booking website on the booking tool you already pay for, so returning guests and the people who find you on Google book with you. We built one for a five-villa vacation rental brand, and its bookings rose 60%.',
          ],
        },
        week: { ...s.week, h2: 'Direct Booking Websites and Guest Messages for B&Bs and Vacation Rentals' },
        cost: {
          ...s.cost,
          items: s.cost.items.map((i) => (i.name === 'Your own booking page:' ? { ...i, name: 'Your own direct booking website:' } : i)),
        },
      },
      (x) =>
        row(x, 'The booking sites keep a share of every stay.', {
          problem: 'The booking sites take their fees out of every stay.',
          fix: "Your own direct booking website, built on the Lodgify or Little Hotelier you already pay for, with your licence number and your house rules on it. It sits beside your Airbnb and Vrbo listings. It doesn't replace them.",
        }),
      (x) =>
        questionAfter(x, 'Can you get my Airbnb guests to book direct?', {
          q: 'Is a direct booking website worth it for one property?',
          a: "A direct booking website is worth it when you have guests who come back, or people who look you up by name on Google: they book with you, not through a listing site. With one new property and no past guests yet, your Airbnb listing does more for you, and your own site can wait. When it does fit, your own direct booking website is from $2,500, plus HST, built on the booking tool you already pay for, and it sits beside your listings. We'll tell you which it is on the free call.",
        }),
    ),

  // 5. Restaurants. "Commission" is the owner's word for what the apps take; the page said "share" and "cut".
  'restaurants-and-cafes': (s) =>
    all(
      {
        ...s,
        line: 'Online ordering on your website. One fixed price, no commission.',
        seo: {
          title: 'Restaurant Websites With Online Ordering | Karavan IT Hub, Niagara',
          description: `Commission-free online ordering on your own restaurant website, using the ordering your Square, Clover or TouchBistro already has. One fixed price, nothing per order. For takeout counters, family restaurants and cafés. ${SERVING_LINE}`,
        },
        heroA: {
          ...s.heroA,
          paras: [
            s.heroA.paras[0],
            'We put online ordering on your own website, using the ordering your register already has, and link it from Google, Instagram, the menu and the bag. One fixed price. No commission on any order.',
          ],
        },
        week: { ...s.week, h2: 'Online Ordering, Websites and Missed-Call Texts for Restaurants and Cafés' },
      },
      (x) =>
        row(x, 'The apps take a share of every order.', { problem: 'The delivery apps take a commission on every order.' }),
      (x) =>
        question(x, 'Is there a fee per order?', {
          q: 'Is your online ordering commission-free?',
          a: 'Yes, we take no commission: you pay us one fixed price, in writing, and nothing per order. The ordering page is yours. Your card processor still takes its usual rate on each payment, as it does now.',
        }),
      (x) =>
        questionAfter(x, 'Is your online ordering commission-free?', {
          q: 'Can we take online orders without the delivery apps?',
          a: 'Yes, you can take online orders without the delivery apps: Square, Clover, TouchBistro and Toast each have their own online ordering. We switch it on, put it on your own website and link it from Google, Instagram and the menu, so customers order straight from you. Switching on the ordering you already have is from $495, plus HST. A website with your menu and ordering is from $2,500, plus HST.',
        }),
    ),

  // 6. Trades. The biggest search of the six: "contractor website design", "plumber website design". The page never said
  // "plumber". "Leads" is the contractors' own word for what the referral sites sell them (copy rule 33 flags the word:
  // here it is only ever their complaint, never something we promise).
  'trades-and-home-services': (s) =>
    all(
      {
        ...s,
        line: 'Contractors, Plumbers and HVAC: a website people call you from.',
        seo: {
          title: 'Contractor Websites and Missed-Call Text Back | Karavan IT Hub, Niagara',
          description: `For plumbers, electricians, HVAC and renovation contractors: a website and Google listing people call you from, and a text back for every call you miss on a job. Set up in the Jobber or Housecall Pro you already pay for. ${SERVING_LINE}`,
        },
        heroA: {
          ...s.heroA,
          paras: [
            "If you're a plumber, an electrician, an HVAC contractor or a roofer, you know the call. It rang while you were up the ladder. You called back three minutes later, and they'd already got someone.",
            s.heroA.paras[1],
          ],
        },
        week: {
          ...s.week,
          h2: 'Contractor Websites, Missed-Call Text Back and Jobber Set-Up for the Trades',
          said: s.week.said.map((line) =>
            line.startsWith('You pay for the enquiry')
              ? "You pay for the lead even when you don't get the job, and four other contractors got the same one."
              : line,
          ),
        },
        cost: { ...s.cost, comparison: s.cost.comparison.replace('for enquiries that four other contractors also get', 'for leads that four other contractors also get') },
      },
      (x) =>
        row(x, 'Paying every month for enquiries four other guys also got.', {
          problem: 'Paying every month for leads four other contractors also got.',
          fix: 'A three-page contractor website and a Google listing that people call you from, with your licence number where the law and your customers both look (in Ontario, your TSSA or ESA number), and the towns you cover.',
        }),
      (x) =>
        questionAfter(x, 'Do I have to learn new software?', {
          q: 'How much does a contractor website cost?',
          a: "A contractor website costs from $2,500, plus HST, with us: three pages and a Google listing that people call you from. It shows what you do, the towns you cover and your licence number where customers look for it. You get the price in writing before we start, and the domain and the site are yours. If you'd like us to look after it, monthly care is from $129 a month, plus HST, month to month.",
        }),
    ),
}

// The Who We Help page's Google description (the approved one says "clinics, accounting firms, property managers, B&Bs,
// restaurants and trades"; owners call themselves dentists, accountants, landlords and contractors).
export const whoWeHelpDescriptionDraft = `What we set up for dental clinics, accountants, landlords and property managers, B&Bs, restaurants and contractors, with a starting price on every page. ${SERVING_LINE}`
