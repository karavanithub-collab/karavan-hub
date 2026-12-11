import type { Sector } from './types'
import { SERVING_LINE } from '../site'
import { clinicsAndCare } from './clinics-and-care'
import { accountingAndTax } from './accounting-and-tax'
import { realEstate } from './real-estate'
import { hospitalityAndTourism } from './hospitality-and-tourism'
import { restaurantsAndCafes } from './restaurants-and-cafes'
import { tradesAndHomeServices } from './trades-and-home-services'
import { sectorDrafts, whoWeHelpDescriptionDraft } from './drafts'

// The six sectors, in the order they appear on the site, in their approved words.
const approved: Sector[] = [
  clinicsAndCare,
  accountingAndTax,
  realEstate,
  hospitalityAndTourism,
  restaurantsAndCafes,
  tradesAndHomeServices,
]

// TRY, 8 Dec 2026 (the Who We Help words in owners' search words, waiting for Nyah's yes): the dev server lays the draft
// words in drafts.ts over the approved ones. A built site, and so the live site, always gets the approved words.
const DRAFT = process.env.NODE_ENV !== 'production'
export const sectors: Sector[] = DRAFT ? approved.map((s) => sectorDrafts[s.slug]?.(s) ?? s) : approved

export const sectorPath = (slug: string) => `/who-we-help/${slug}`

export function getSector(slug: string): Sector | undefined {
  return sectors.find((s) => s.slug === slug)
}

// "Who We Help" index and the band on the homepage (copy deck, Part 1, section 4).
export const whoWeHelp = {
  h: 'Who We Help',
  // Market rule of 27 Nov: never Niagara-only (was "in Niagara, the GTA and Buffalo").
  intro: 'Owner-run businesses across Canada and the United States. Six kinds we know well:',
  // The Who We Help page's own top (Nyah, 30 Nov): open to any business, and 'studied closely' is provable (personas, sector studies, phrase bank).
  // 'h' and 'intro' above stay for the band on other pages.
  pageH1: "Six Kinds of Business We've Studied Closely",
  pageIntro: "We work with any owner-run business. For these six we've done the homework: the problems owners name most, what we'd set up first and what it costs. Don't see yours? Book a free call anyway.",
  // The line the homepage band ends on (copy deck wording).
  bandClose: "Not on the list? We work with other Small Businesses too.", // 10 Dec (Nyah: the minor fixes; no "free", no "anyway"). Was "Don't see your business? Book a free call anyway."
  // The line the index page and every sector page end on (sector drafts, section 8).
  indexClose: "Don't see your business here? Book a call anyway.",
  // The Who We Help page's Google description, without the serving line (the page adds it). The draft one shows in the dev server only.
  description: DRAFT
    ? whoWeHelpDescriptionDraft
    : `Websites, connected tools and custom software for six kinds of owner-run business: clinics, accounting firms, property managers, B&Bs, restaurants and trades. ${SERVING_LINE}`,
}

export type { Sector }
