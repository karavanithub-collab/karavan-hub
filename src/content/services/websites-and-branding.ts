import type { Service } from './types'

// Words: copy deck 2.1 (the full page, the template for the other three).
// Tier rows and add-ons: foundation/01-services.md, service 1.
export const websitesAndBranding: Service = {
  slug: 'websites-and-branding',
  number: 1,
  seo: {
    title: 'Website Design for Small Businesses | Karavan IT Hub, Niagara',
    // Ends with SERVING_LINE (src/content/site.ts). Keep the two the same.
    description:
      // 18 Dec (keyword pass): opens with the phrase owners search and the price (research Part 2, section 3).
      'Website design for Small Businesses, from $2,500, plus HST. We write the words and set up your Google profile. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  h1: 'A Brand and Website That Bring Calls',
  label: 'Website Design · E-Commerce · Branding · Local SEO',
  lead: "People search, find you, and still don't call. We design the site and write the words for you. Then we set up your Google profile properly, so people searching for what you do can find you.",
  card: "People search, find you, and still don't call. We build a site that reads well on a phone and puts the call one tap away. Then we set up your Google profile properly.",
  familiar: [
    'My website looks fine. Nobody calls from it.',
    "I can't change a thing without paying someone.",
    "We don't show up on Google Maps, even in our own town.",
    'I paid for a site once and never heard from them again.',
  ],
  tiers: [{ name: 'Start', price: '$2,500' }, { name: 'Grow', price: '$5,500' }, { name: 'Custom' }],
  tierRows: [
    { label: 'Pages', values: ['Up to 3', 'Up to 6', 'As needed'] },
    {
      label: 'Brand',
      values: [
        'Your logo tidied; colours and fonts set',
        'Brand refresh: logo refined, palette, type, one-page brand guide',
        'Full brand overhaul: strategy, new identity, signage, packaging',
      ],
    },
    {
      label: 'Website',
      values: [
        'Mobile-friendly, contact or quote form',
        'Booking or quote tool, a page per service or area, or a small online shop (up to 25 products)',
        'Full online store, booking engine, portals, tools built in',
      ],
    },
    {
      label: 'Getting found',
      values: ['Google Business Profile set up', 'Local search pages, reviews set up', 'Full search and AI-answer plan'],
    },
    { label: 'Also', values: ['Copy written for you', 'Social media post designs', 'Whatever the brand needs'] },
  ],
  deckRows: [
    {
      label: "Who it's for",
      values: [
        'A business that needs a clear, trustworthy site to send people to',
        'A business that wants bookings, quotes or sales from the site itself',
        'A full online store, a booking engine or tools built into the site',
      ],
    },
  ],
  customNote:
    'Custom work is quoted in writing after the free call. The price moves with the number of pages, the products in the shop and the tools built in.',
  included: [
    'Included: the words, written for you; photos placed and sized; a site that works on phones; your Google profile set up; a short lesson on making small changes yourself.',
    'Not included: paid ads; a professional photo shoot (an add-on); posting to social media for you; the domain name, billed at cost and registered in your name.',
  ],
  addOns:
    'Extra pages, online shop, photo shoot, social post designs for launch, monthly care (from $129/month: hosting, fixes, backups, one small update).',
  firstYear: 'The Grow option is from $5,500. Add 12 months of care at $129 a month, and the first year is from $7,048, plus HST.',
  howYouPay: '[40%] to start, [30%] when you see the site working, [30%] at launch. You never pay it all up front.',
  countOn: [
    'You own the domain, the site and every file.',
    'Nothing goes live until you sign off.',
  ],
  howItRuns: [
    'First, the free call, then your written plan and price.',
    'Then the words and the design. You review both.',
    'Then we build. You try it on your own phone.',
    'Launch, then a short lesson on making changes.',
  ],
  whichOption:
    "If you mostly need people to trust you and call, choose Start. If you want bookings, quotes or sales on the site, choose Grow. If the site needs to run part of your business, it's Custom.",
  extras: [],
  faq: [
    // 18 Dec (keyword pass): the two cost questions owners type. Prices are the tiers and the care plan above.
    {
      q: 'How much does a website cost for a Small Business?',
      a: 'Start is from $2,500 and Grow is from $5,500, plus HST. A full online store or a bigger site gets a Custom quote. That price covers the design, the words and your Google profile set up. Your own price comes in writing before any work starts.',
    },
    {
      q: 'What does a website cost each month?',
      a: 'Nothing, unless you choose the care plan. Care is from $129 a month, plus HST, and covers hosting, fixes, backups and one small update. Your domain name is billed at cost and registered in your name.',
    },
    {
      q: 'Do I have to write the words myself?',
      a: 'No. We write them after the free call, in your voice, and you approve every line before launch.',
    },
    {
      q: 'Can I update the site myself?',
      a: 'Yes. You get a short lesson on changing text, photos and prices. For anything bigger, the monthly care plan covers one small update a month.',
    },
    {
      q: 'Will I show up on Google?',
      a: "You'll be set up for it. We build every page so Google can read it, and we set up your Google Business Profile properly. Nobody can honestly promise page one. Each month we can show you the searches and calls the site brought in.",
    },
    {
      q: 'I already have a website. Do I need a new one?',
      a: "Not always. On the free call we'll tell you whether a fix will do. If it will, we'll say so.",
    },
    {
      q: 'What if I want to leave later?',
      a: 'You take everything. The domain, the site and the accounts are in your name, and we hand over anything you need to move.',
    },
    {
      q: 'Do you build online stores?',
      a: 'Yes. Grow includes a small shop of up to 25 products. Bigger stores are quoted as Custom.',
    },
  ],
  closing: "Tell Us What's Slowing You Down.",
}
