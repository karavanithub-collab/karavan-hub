import type { Service } from './types'

// Words: copy deck 2.4 (a shorter draft). The sections the deck did not have (the Custom range line, included, add-ons,
// first year, how you pay, count on, how it runs, which option, closing) are first drafts from 21 Nov, for Nyah's review:
// website-copy/2026-11-21_service-pages-fill-draft.md. The services file lists no add-ons for this service; the add-ons
// line says so in plain words.
// Tier rows: foundation/01-services.md, service 4.
export const securityCheck: Service = {
  slug: 'security-check',
  number: 4,
  seo: {
    title: 'Security Check for Small Businesses | Karavan IT Hub, Niagara',
    // Ends with SERVING_LINE (src/content/site.ts). Keep the two the same.
    description:
      'A security check for small businesses. A person checks your logins, backups and old staff access. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  // Nyah, 30 Nov: the outcome, not the product. What keeps an owner up is who can get into the email, not 'the office'.
  h1: 'Know Who Can Get Into Your Email, Files and Accounts. Then Close the Gaps.',
  label: 'Cybersecurity Assessment · Access Control · Backup and Recovery',
  lead: 'When someone leaves your business, is their login switched off the same day? Most of what keeps a small business safe is boring. Two-step sign-in on every account, a backup someone has actually tested, old staff logins switched off and email that flags scam messages. We check all of it and write it up on one page. If you want, we then fix what matters, at a price in writing.',
  card: 'When someone leaves your business, is their login switched off the same day? A person on our team checks your logins, backups, old staff access and email settings. You get a one-page report in plain words.',
  familiar: [
    'We all share one password.',
    "I don't know if our backup actually works.",
    "Someone left last year. I'm not sure their login was switched off.",
    'A client got one of our invoices with fake payment details on it.',
  ],
  tiers: [{ name: 'Check', price: '$495' }, { name: 'Check and Fix', price: '$1,750' }, { name: 'Custom' }],
  tierRows: [
    {
      label: 'Scope',
      values: [
        'Assessment: logins and two-step sign-in, backups, who still has access, email scam settings, website settings',
        'The check, plus the fixes: two-step sign-in on every account, backups set up and tested, old access removed, email protection turned on',
        'Ongoing protection: devices, policies, a quarterly review',
      ],
    },
    {
      label: 'You get',
      values: [
        'A one-page report in plain words',
        'The report, the fixes done, and a 30-minute staff talk on scam emails',
        'A written security plan and monthly checks',
      ],
    },
  ],
  customNote:
    'Custom work is quoted in writing after the free call. The price moves with the number of people and devices we look after.',
  included: [
    'Included: about one to two hours with a person on our team, while you sign in and they look; your logins and two-step sign-in, backups, old staff access, email scam settings and website settings, each one checked; a one-page report in plain words, yours to keep; with Check and Fix, the fixes themselves and a 30-minute staff talk on scam emails.',
    "Not included: a penetration test or a compliance certificate. If you need either one, we'll tell you who does them. Check on its own doesn't include the fixes, and month-to-month care for your devices is part of Custom.",
  ],
  addOns:
    "None. The check is one job at one price. If your report shows things to fix, that's Check and Fix. Anything bigger is quoted in writing before we touch it.",
  firstYear:
    'A check is a one-time job: from $495, plus HST, with nothing monthly after it. Check and Fix is from $1,750, also once. Monthly checks are only part of Custom, and that price is in your written quote.',
  howYouPay:
    '[50%] when you book, [50%] when the report is in your hands. Check and Fix works the same way, with the second payment when the fixes are done. You never pay it all up front.',
  // One list since 28 Nov (d47 row 7): "Our Promises" was merged in, and "What It Isn't" came out (it repeats "included").
  // d47, pass 2 (Nyah, 29 Nov): the shared line says "Our engineers do the building"; a check builds nothing.
  teamLine: 'A person on our team does the check. You hear back from a person on our team within one business day.',
  countOn: [
    'A person does the check. No automated scan, and nothing is installed.',
    'We never ask for your passwords. You sign in while we look.',
    "The report says what to fix first and what can wait. It's yours to keep, whether or not you hire us.",
    'Every fix has a price in writing before we touch anything.',
    "You don't have to switch IT providers.",
    'You have one contact on our team, from the first call to the report.',
  ],
  howItRuns: [
    'The free call. You tell us how the office runs and get a price in writing.',
    'The check, about one to two hours. You sign in and a person on our team looks with you. Nothing is installed.',
    'Within three business days: your one-page report, in plain words.',
    'With Check and Fix, we then make the fixes, and your staff get a 30-minute talk on scam emails.',
  ],
  whichOption:
    "If you want to know where things stand, choose Check. If you'd like us to fix what we find, choose Check and Fix. If you want someone looking in every month, it's Custom. When in doubt, start with Check. The report will say whether you need more.",
  extras: [
    {
      h: 'Good Times to Book One',
      paras: [
        'Before an insurance renewal, when someone leaves, before tax season, or when a client sends you a security questionnaire.',
      ],
    },
    {
      h: 'The Words, in One Line Each',
      terms: [
        { term: 'Two-step sign-in:', def: 'a code from your phone as well as your password.' },
        {
          term: 'A tested backup:',
          def: 'a copy of your files that someone has restored, to prove it works.',
        },
        { term: 'Email scam settings:', def: 'settings that stop people faking your email address.' },
      ],
    },
  ],
  faq: [
    {
      q: 'Is this worth it for a business of three people?',
      a: 'Yes. With three people, one shared password or one backup nobody has tested touches the whole business. Most fixes are small, and each has a price in writing first.',
    },
    {
      q: 'Will you need our passwords?',
      a: 'No. You sign in while we look, and we never store your passwords.',
    },
    {
      q: 'How long does it take?',
      a: 'About one to two hours with you, then the report within three business days.',
    },
  ],
  closing: 'Find Out Where You Stand.',
}
