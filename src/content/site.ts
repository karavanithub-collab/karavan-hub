// One place for the routes the new pages share. Change a path here and the nav, footer and links follow.

// The homepage the pages point back to. It was /v3 while the new homepage was in review (until 1 Dec 2026).
export const HOME = '/'

export const ROUTES = {
  services: '/services',
  whoWeHelp: '/who-we-help',
  about: '/about',
  work: '/work',
  insights: '/insights',
  contact: '/contact',
  privacy: '/privacy-policy',
  terms: '/terms-of-service',
}

// Where each of the four services lives. The number is the service number used on the sector pages.
export const SERVICE_PATHS: Record<1 | 2 | 3 | 4, string> = {
  1: '/services/websites-and-branding',
  2: '/services/automation',
  3: '/services/custom-software',
  4: '/services/security-check',
}

// The set-up job sits on the automation page (foundation/01-services.md puts it under service 2).
export const SET_UP_JOB_PATH = '/services/automation#set-up-job'

// The free-call booking page (Calendly, task w19). Paste the working event link here, e.g.
// 'https://calendly.com/<your-name>/20min'. While it is empty, every "Book a free call" button goes to the form.
export const BOOKING_URL: string = ''
export const BOOK_HREF = BOOKING_URL || '#call'

// Karavan's public phone and email for the site. While PHONE is empty, the inner pages show no phone line at all
// (Nyah, 30 Nov: her personal number never goes on the site; the VoIP number goes here when it exists).
// When it is set, the "You hear back from a person" lines can go back to "You hear back from a person on our team within one business day."
// Once filled, they become tap-to-call and tap-to-email links. Phone like '905-555-0123'.
export const PHONE: string = ''
export const EMAIL: string = ''

// Hewad Kabob: the one named client (d36). Said simply, with a link to the work and no results claim (Nyah, 27 Nov).
export const HEWAD_WORK = {
  how: 'Three months of social media: the branding, the videos and the captions.',
  link: { label: 'See the work on TikTok', href: 'https://www.tiktok.com/@hewadkabob' },
}

// What we do and where, said once and shown in the footer of every page (Nyah, 27 Nov: AI named plainly; never Niagara-only; US businesses welcome).
// Under every button on the inner pages (Nyah, 28 Nov, d46): the site speaks as "our team"; her name stays on the About page only.
// Arthur's draft wording: plans/2026-11-27_copy-round-list.md.
export const TEAM_PROMISE = 'A 20-minute call with our team. You keep the one-page plan, whether you hire us or not.' // d57, Nyah 6 Dec: Line B (was '20 minutes. No pitch. A person from our team joins.')

// "Who You'll Deal With" on the four service pages (28 Nov): the same team lines the trade pages carry, plus a link to About.
export const TEAM_BLOCK = {
  h2: "Who You'll Deal With",
  paras: [
    'You deal with one person on our team from the first call to the last, so you never explain your business twice.',
    'Our engineers do the building. You hear back from a person on our team within one business day.',
  ],
  link: 'More about us',
}

export const OFFER_LINE = 'Websites · AI and Automation · Custom Software · Security Checks'
// The one place line (Nyah, 28 Nov): Niagara is the base, the door is open to both countries. Never claims a US office.
export const SERVING_LINE = 'Based in Niagara, Ontario. Serving businesses across Canada and the United States.'
// The footer names the places so Google ties the site to them (Nyah, 28 Nov). The short SERVING_LINE stays under the buttons.
export const AREA_LINE = 'Based in Niagara, Ontario. Serving businesses across Niagara, the GTA, Buffalo and the rest of Canada and the United States. Quoted in CAD or USD.'

// The one currency line, beside the prices (Nyah, 2 Dec): the service pages' price sheet, the Services page, the homepage price table.
// It says nothing about tax on purpose: "plus HST" stays as written until the sales-tax check.
export const PRICE_LINE = 'Prices are in Canadian dollars. US clients get the quote in US dollars.'

// The site's default Google description and the base address. Each page has its own description; this is the fallback.
export const SITE_URL = 'https://www.karavanhub.com'
export const SITE_DESCRIPTION = `Websites, AI and workflow automation, custom software and security checks for owner-run businesses. ${SERVING_LINE}`
