import type { Sector } from './types'
import { SERVICE_PATHS, SET_UP_JOB_PATH } from '../site'

// Source: website-copy/2026-11-07_trades-page-draft.md, sections 1 to 8.
export const tradesAndHomeServices: Sector = {
  slug: 'trades-and-home-services',
  name: 'Trades and Home Services',
  line: "An answer for the call that comes in while you're on a job.",
  seo: {
    // Title pattern and serving line: d47 row 2. The description ends with SERVING_LINE (src/content/site.ts).
    title: 'Missed-Call Text-Back for Trades | Karavan IT Hub, Niagara',
    description:
      'Every call you miss on a job gets a text back in your name, set up in the Jobber you already pay for. For HVAC, plumbing, electrical, landscaping and renovation businesses. A price in writing. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  hero: 'A',
  heroA: {
    // Headline rewritten 1 Dec: the outcome first (the job booked); the roof stays in the paragraph below.
    h1: "Book the Job, Even When You Can't Pick Up the Phone.",
    paras: [
      "If you run a trade, you know the call. It rang while you were up the ladder. You called back three minutes later, and they'd already got someone.",
      'We set up the Jobber or Housecall Pro you already pay for, so every call you miss gets a text back in your name inside a minute. Quotes follow up by themselves, and each payment is typed once.',
    ],
  },
  heroB: {
    h1: "Quotes at nine, invoices at ten. Your evenings aren't the office.",
    paras: [
      'The quote goes out after supper. The payment gets typed into Jobber, then into QuickBooks. If you run a trade, you know which evening of the week that is.',
      'We make Jobber and QuickBooks share the payment once, and the quote follow-up goes out on day two by itself.',
    ],
  },
  week: {
    h2: 'Missed-Call Text-Back and Jobber Set-Up for Trades',
    intro: '',
    said: [
      "The call came while you were on a job. You called back in three minutes, and they'd already found someone.",
      'Before recording a payment in Jobber, you have to go into QuickBooks.',
      "You pay for the enquiry even when you don't get the job, and four other contractors got the same one.",
      'Jobber already has quote follow-ups and a text-back on its plans. Most shops have never had the Tuesday to set them up with their own words and their own emergency rule.',
    ],
    close:
      'Most of that is fixed inside the software you already pay for. It needs setting up with your words in it, by someone you can still reach during the first cold snap.',
  },
  setup: {
    h2: 'What We Set Up for Trades',
    rows: [
      {
        problem: 'The call rang out while you were on the ladder.',
        fix: 'Every call you miss gets a text back in your name, inside the Jobber you already pay for. One written rule: a gas smell or no heat rings your phone; everything else gets a text and a booking link. You see the count at the end of the week.',
        tags: [
          { label: 'The Set-Up Job', href: SET_UP_JOB_PATH },
          { label: 'or Automation · missed-call text-back', href: SERVICE_PATHS[2] },
        ],
      },
      {
        problem: 'The quote went quiet.',
        fix: 'The follow-up goes out on day two and day seven, in your words, from Jobber, and stops the moment they reply.',
        tags: [{ label: 'Automation · quote follow-ups', href: SERVICE_PATHS[2] }],
      },
      {
        problem: 'The payment, typed in twice, at the kitchen table.',
        fix: "Jobber and QuickBooks share the payment once. The invoice reminder goes out so you don't have to make the call.",
        tags: [{ label: 'Automation · the link between the two', href: SERVICE_PATHS[2] }],
      },
      {
        problem: 'Paying every month for enquiries four other guys also got.',
        fix: 'A three-page site and a Google listing that people call from, with your licence number where the law and your customers both look (in Ontario, your TSSA or ESA number), and the towns you cover.',
        tags: [{ label: 'Websites and Branding', href: SERVICE_PATHS[1] }],
      },
      {
        problem: 'Nobody can change the payment details on your invoice.',
        fix: "A check, done by a person: two-step sign-in on your email and your Jobber, who can change the text on your invoices, which old crew logins are still open, and a call-back rule when a customer's payment details change. One page in plain words.",
        tags: [{ label: 'Security Check', href: SERVICE_PATHS[4] }],
      },
    ],
    promise: [
      "We won't put a bot between you and your customers. Every text goes out in your name, from words you approved, and it says it's automatic. A gas smell or a no-heat call rings your phone. The price is always yours; nothing we build quotes a job from a photo. Your customer list never goes into public AI tools.",
    ],
    after:
      "You come down the ladder at four. The two calls you missed each got a text in your name, and one has booked. Yesterday's quote went out again this morning on its own, and last week's invoice reminder went out without you making the call.",
    aside: "It doesn't know a furnace from a water heater. It knows the call came in, and it texts back in your name.",
  },
  freeCall: {
    h2: 'Start With a Free Call',
    paras: [
      "Twenty minutes with our team, in the shoulder season if you're HVAC, in the snow if you're landscaping. You tell us what you're missing while you're on jobs. We tell you what we'd set up first, and the price.",
      "You keep the one-page plan whether you go ahead or not. If it won't win you back a job a month, we'll say so before you pay anything.",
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
        text: 'from $495, plus HST. Text-back and quote follow-ups inside the Jobber or Housecall Pro you already pay for, with your words and your emergency rule, shown once, with a one-page guide.',
      },
      {
        name: 'A check on your invoices, your email and your logins:',
        text: 'from $495, plus HST. One page on what to fix. Check and Fix: from $1,750.',
      },
      {
        name: 'Missed-call text-back built from scratch, or Jobber and QuickBooks sharing the payment:',
        text: 'from $2,000, plus HST.',
      },
      { name: 'A website and Google listing:', text: 'from $2,500, plus HST.' },
    ],
    tiersLine: 'The full tiers for each service are on its own page.',
    afterTiers: 'Anything monthly is month to month, in writing.',
    comparison:
      "For comparison, contractors on the BBB's review page describe paying hundreds of dollars a month to a referral site for enquiries that four other contractors also get (BBB, HomeStars reviews, 20 May 2026). Jobber sells its own text-back for US$29 a month; what we sell is setting it up with your emergency rule and your words, by a person you can phone.",
  },
  faq: {
    h2: 'Questions Trades Owners Ask',
    items: [
      {
        q: 'Do I have to learn new software?',
        a: 'No. We set it up inside Jobber or Housecall Pro, whichever you already use. Nothing new on your phone, and a one-page guide for whoever does the books.',
      },
      {
        q: "What happens if it's an emergency?",
        a: 'It rings you. One written rule decides it: a gas smell or no heat goes straight to your phone, and nothing we build improvises an answer to an emergency. Gas work is for licensed contractors (in Ontario, TSSA-registered), so the text never promises a time or a fix.',
      },
      {
        q: 'Will the text sound like a robot?',
        a: "It's a text in your name, in words you approved, and it says it's an automatic reply from your office. A customer who wants a person gets one: you, when you're off the ladder.",
      },
      {
        q: 'Is there a contract?',
        a: 'No term. The build is a one-off price in writing. Anything monthly is month to month, and you keep your Jobber and your domain if we part ways.',
      },
      {
        q: 'Does the text meet the anti-spam law?',
        a: 'The text answers a call the customer made to you, says who sent it and how to stop more. Anything that sells other work later goes only to people who agreed to hear from you, and we set that up at the first text.',
      },
      {
        q: "We're landscapers. Is this for us?",
        a: "Yes. Built while the snow's down, booked before the grass is up: a spring re-booking message to last year's customers, from Jobber, and a storm-day text that says you're out.",
      },
      {
        q: "We're outside Ontario. Is this for us?",
        a: "Yes. The TSSA and ESA numbers named on this page are Ontario's. A missed call loses the job anywhere. Tell us where you are on the free call, and we plan around the rules where you are.",
      },
    ],
  },
  call: { h2: "Tell Us What You're Missing While You're on Jobs" },
}
