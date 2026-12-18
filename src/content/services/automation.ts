import type { Service } from './types'

// Words: copy deck 2.2 (a shorter draft). The sections the deck did not have (the Custom range line, the set-up job's
// owner-facing words, included, first year, how you pay, count on, how it runs, which option, closing) are first drafts
// from 21 Nov, for Nyah's review: website-copy/2026-11-21_service-pages-fill-draft.md.
// Tier rows, add-ons and the set-up job's price: foundation/01-services.md, service 2.
export const automation: Service = {
  slug: 'automation',
  number: 2,
  seo: {
    title: 'AI and Workflow Automation for Small Businesses | Karavan IT Hub, Niagara',
    // Ends with SERVING_LINE (src/content/site.ts). Keep the two the same.
    description:
      // 18 Dec (keyword pass): opens with the phrase owners search, "AI automation for small business" (research Part 2, section 4).
      'AI automation for Small Businesses: missed calls texted back, invoices that chase themselves, details typed once. From $2,000, plus HST. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  h1: 'Type It Once. The Rest Runs on Its Own.',
  label: 'AI and Workflow Automation · AI Chatbots and Assistants · API Integration',
  // 18 Dec (Nyah: "Where AI saves time, we use it and tell you where. That doesn't make any sense"; shown to her, then "Yes, replace it").
  // Before: 'For owners who are still typing things in twice and chasing invoices at night. We connect the tools you already pay for, so those jobs happen on their own. Where AI saves time, we use it and tell you where. Anything that needs judgement goes to a person.'
  lead: "Still typing the same job in twice and chasing invoices at night? We connect the tools you already pay for, so a job is typed once, the invoice goes out, and the reminder sends itself. That's AI automation for Small Businesses, with a person making every decision that needs one.",
  card: "You type the same thing into two systems, and texts get buried while you're with a customer. We connect what you already pay for, so the work moves along on its own.",
  familiar: [
    'I type the same thing into two systems.',
    'Texts and voicemails get buried.',
    'My evenings go on invoices and reminders.',
    'We pay for software and use a tenth of it.',
  ],
  tiers: [{ name: 'Start', price: '$2,000' }, { name: 'Grow', price: '$5,500' }, { name: 'Custom' }],
  tierRows: [
    {
      label: 'Scope',
      values: [
        'One automation, e.g. missed-call text-back, enquiries sorted with drafted replies, or invoices that chase themselves',
        'Up to three connected automations, plus an assistant that answers from your own information',
        'Work that crosses your whole team, plus one screen of the numbers',
      ],
    },
    { label: 'Tools connected', values: ['1 or 2', 'Up to 5', 'As needed'] },
    {
      label: 'Handover',
      values: ['Tested, plus a one-page guide', 'Staff guide and a 30-minute training', 'Full documentation and training'],
    },
  ],
  customNote:
    'Custom work is quoted in writing after the free call. The price moves with the number of tools we connect and the number of jobs we set up across them.',
  included: [
    'Included: we map the job with you before anything is built; the connections, made in your own accounts; testing before it goes live; a one-page guide to how it runs.',
    'Not included: monitoring and fixes after handover, which are monthly support (an add-on); the monthly fees for your own tools, which stay in your name.',
  ],
  addOns: 'Extra automation (from $950 each), monthly support (from $199/month: monitoring, fixes, small changes).',
  setUpJob: {
    h: 'The Set-Up Job',
    text: 'If you already pay for Jane, Jobber, TaxFolder, Lodgify or Square and use a tenth of it, start here. We set up the tool you have, properly, with your own words in it. We show you once how it runs and leave a one-page guide. From $495, plus HST.',
    // Last two sentences: Nyah, 30 Nov (say when the owner doesn't need it, with one real example).
    note: "It's a small job with a price in writing. If it's all you need, we'll say so on the free call. And if your front desk already catches every call, you don't need a text-back. We'll tell you to keep your money.",
  },
  firstYear:
    'The Start option is from $2,000. Add 12 months of support at $199 a month, and the first year is from $4,388, plus HST. Support is your choice. Without it, the first year is the price of the build, and any fix is billed by the hour, with the estimate in writing first.',
  howYouPay:
    '[40%] to start, [30%] when you see it working with your own tools, [30%] at handover. You never pay it all up front.',
  countOn: [
    'Every connection runs on your own accounts, and they stay in your name.',
    "An automatic reply says it's automatic, and your customer can always reach a person.",
    'Nothing goes live until you sign off.',
    'The price is in writing before any work starts.',
    'A person makes any decision that needs a person, like a refund or anything clinical.',
    "If the tool you already pay for can do the job, we set that up and don't sell you a new one.",
    "We use established AI providers and tell you which. We don't train our own models.",
  ],
  howItRuns: [
    'First, the free call. We map the job with you, then you get a written plan and price.',
    'Then our engineers connect your tools and test them. The dates are in your written plan.',
    'You watch it run and sign off before it goes live.',
    'Handover: a one-page guide. Grow adds a staff guide and a 30-minute training.',
  ],
  whichOption:
    "If one job eats your week, choose Start. If you have two or three jobs that connect, or you want common questions answered from your own information, choose Grow. If the work crosses your whole team, it's Custom. And if the software you already pay for only needs setting up properly, the set-up job may be all you need.",
  // d47 row 5 (Nyah, 28 Nov): answers "what if somebody wants only workflow automation, or only API integration?".
  // No new packages. Start already covers one automation with one or two tools.
  pick: {
    lead: 'Pick by the size of the job. You can buy just one thing.',
    rows: [
      { text: 'One job that eats your week, like texting back every missed call or chasing unpaid invoices.', answer: "That's Start.", tag: 'Workflow Automation' },
      { text: 'Two tools that should share what you type, so you enter it once.', answer: 'Also Start.', more: 'It covers one or two tools.', tag: 'API Integration' },
      { text: 'Common questions answered from your own information, or two or three jobs that connect.', answer: "That's Grow.", tag: 'AI Chatbots and Assistants' },
      { text: 'Work that crosses your whole team.', answer: "That's Custom,", more: 'quoted in writing.' },
      { text: 'Software you already pay for that only needs setting up properly.', answer: "That's the set-up job." },
    ],
    close: "If you're not sure, tell us the job on the free call. We'll name the smallest option that does it.",
  },
  // "What We Won't Do" was folded into countOn on 28 Nov (d47 row 7).
  extras: [],
  faq: [
    // 18 Dec (keyword pass): the two questions Google shows under "AI automation for small business". Prices are the tiers above; $199 is the support price.
    {
      q: 'Can you give me some examples of AI automation?',
      a: "A missed call gets a text back that says it's automatic, and a person calls them back. An invoice is made from the quote, and a polite reminder follows if it isn't paid. A job's details are typed once and passed to your calendar and your books. Anything that needs judgement still goes to a person.",
    },
    {
      q: 'How much does AI automation cost?',
      a: 'Start is from $2,000, for one job that eats your week. Grow is from $5,500, for two or three jobs that connect. Both are plus HST, and bigger work gets a Custom quote. Monthly support is optional, from $199 a month, and the fees for your own tools stay in your name. Your own price comes in writing before any work starts.',
    },
    {
      q: 'How will AI help my business?',
      a: "It takes the repeat work off your team, so they spend the day on the jobs only people can do. Most of it runs quietly in the background: details typed once and passed to every tool, invoices chased, the weekly report pulled together. Some of it talks to your customers, like a reply to an enquiry at 9 pm. Those are only examples. On the free call we look at your week and tell you where AI would save you time, and where it wouldn't be worth paying for. A person on your team can always step in, and when a customer is talking to an assistant, it says so.",
    },
    {
      q: 'Which tools can you connect?',
      a: "Most that small businesses use: QuickBooks, Jane, Jobber, Square, Google and Microsoft accounts, and booking systems like Cloudbeds. We'll confirm yours on the free call.",
    },
    {
      q: 'Will my customers end up talking to a robot?',
      a: 'Only if you want that, and they can always reach a person. Most of what we build works behind the scenes, like sorting messages and drafting replies your staff send.',
    },
    {
      q: 'What happens when something breaks?',
      a: 'With monthly support, we watch for problems and fix them. Without it, fixes are billed by the hour, and you get the estimate in writing first.',
    },
    {
      q: "Is my customers' information safe?",
      a: 'It stays in your own tools. We never paste customer details into a public chatbot, and every connection runs on your own accounts.',
    },
  ],
  closing: "Tell Us What's Slowing You Down.",
}
