import { HEWAD_WORK } from '@/content/site'

// The Work page. Rewritten 30 Nov at Nyah's word: short case studies; Hewad Kabob and Aegean Escape Villas named;
// NySense added and Aegean shown as a client's business, not ours (Nyah, 30 Nov evening). Otto's off for now; the mosque site waits for her yes; the team's earlier work shown without names; pictures come last.
// Every fact is from foundation/00-team-evidence.md (the case studies, taken as written). No client names beyond Hewad Kabob,
// no engineer, no employer, no place where past work was done, no currency. Where the files hold no problem or result, the row is left out.

export type WorkCase = {
  name: string
  kind: string
  problem?: string
  built: string
  result?: string
  link?: { label: string; href: string }
  picture?: string
  // The result as a handwritten before-and-after note.
  change?: { before: string; after: string }
  // A line drawing beside a case with no picture.
  doodle?: 'house' | 'counter' | 'screen' | 'laptop'
  scene: 'dawn' | 'morning' | 'evening' | 'midday' | 'dusk'
  caption: string
}

export const work = {
  seo: {
    // Title pattern and serving line: d47 row 2. The description ends with SERVING_LINE (src/content/site.ts).
    title: "Work We've Built | Karavan IT Hub, Niagara",
    description:
      'Booking sites, ordering apps and connected office tools our team has built for restaurants, property managers, shops and vacation rentals. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  // 30 Nov evening (Nyah picked A): the headline says what the page is; the two results on record sit in the line under it.
  // "Work We've Built" stays as the Google title and the menu name.
  h1: "Work We've Built, and What It Changed",
  lead: "Landlord payments in one day instead of four. Villa bookings up 60%. Below, for each business: what was slowing it down, what we built and what changed.",
  cards: [
    {
      name: 'Hewad Kabob',
      kind: 'Restaurant · Niagara Falls and St. Catharines',
      built: HEWAD_WORK.how,
      link: HEWAD_WORK.link,
      picture: 'A still from one of the videos, or the page itself.',
      scene: 'evening',
      caption: 'Branding, videos and captions.',
    },
    {
      name: 'Aegean Escape Villas',
      kind: 'Vacation Rentals · Five Villas',
      problem: 'Bookings had fallen three years in a row, and most came through booking platforms.',
      built: 'A direct booking site with one page per villa, along with the brand, the words and the photos.',
      result: 'Bookings rose 60% against the four years before. For the first time, guests are booking a year ahead.',
      picture: 'The booking page, on a phone.',
      change: { before: 'Three years falling', after: 'Bookings up 60%' },
      scene: 'dawn',
      caption: 'Booked direct, a year ahead.',
    },
    {
      name: 'NySense',
      kind: "Online Shop · Our Founder's Own Brand",
      built: 'The name, the brand, the labels, the product photos and the shop itself, on Etsy and on its own site. Every order was packed and shipped by hand.',
      result: 'Sold to customers in the UK, Japan, Australia, Europe and the United States without paid advertising. 26 of its 27 reviews gave five stars.',
      picture: "Nyah's product photos.",
      scene: 'morning',
      caption: 'Heal the Senses.',
    },
  ] as WorkCase[],
  unnamed: {
    h2: 'More Work, Without the Names',
    items: [
      {
        name: 'A Property Management Company',
        kind: 'Hundreds of homes · 400+ tenants',
        problem: 'Leasing, operations and accounting ran as three separate jobs, and paying landlords took four days.',
        built: 'One workflow from lease to landlord payout. Tenant emails sorted, with standard replies ready. Messages to every tenant before and after move-in.',
        result: 'Landlord payments went from four days to one.',
        change: { before: 'Four days', after: 'One day' },
        doodle: 'house',
      },
      {
        name: 'A Shop That Sells and Services Equipment',
        kind: 'Two locations',
        doodle: 'counter',
        built: 'One system for stock, quotes, invoices, returns, tax reports and payroll, with separate access for the owner, the floor and the accountant. The online shop shares the same catalogue.',
      },
      {
        name: 'A Restaurant Open for Over Thirty Years',
        kind: 'Ordering and delivery',
        doodle: 'screen',
        built: 'An ordering app on iPhone and Android, a driver app, a kitchen screen that updates live and card payments, with backups in place.',
      },
      {
        name: 'A Manufacturer',
        kind: 'A website that does a job',
        doodle: 'laptop',
        built: 'Customers type a code to confirm a product is genuine and find a nearby retailer, from a sheet the owner edits.',
      },
    ] as Omit<WorkCase, 'scene' | 'caption'>[],
    note: 'Some of this was built by our team before Karavan existed. Before Karavan, our engineers spent years building customer portals, data dashboards and access-control systems for a large technology company. The same people would build yours.',
  },
}
