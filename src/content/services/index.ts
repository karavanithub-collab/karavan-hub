import type { Service } from './types'
import { websitesAndBranding } from './websites-and-branding'
import { automation } from './automation'
import { customSoftware } from './custom-software'
import { securityCheck } from './security-check'

// The four services, in the order they appear on the site.
export const services: Service[] = [websitesAndBranding, automation, customSoftware, securityCheck]

export const servicePath = (slug: string) => `/services/${slug}`

// The short name of each service, for the row of links that lets a reader hop between the four (28 Nov).
// Arthur's draft labels: plans/2026-11-27_copy-round-list.md.
// Names of services and trades are written with a capital on each main word (Nyah, 28 Nov, d45): "Websites and Branding".
export const serviceNames: Record<string, string> = {
  'websites-and-branding': 'Websites and Branding',
  automation: 'AI and Workflow Automation',
  'custom-software': 'Custom Software',
  'security-check': 'Security Check',
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}

// The price strip under the headline, built from the tiers so it can never disagree with them.
// Same pattern as the copy deck's 2.1 strip.
export function priceStrip(s: Service): string {
  const priced = s.tiers.filter((t) => t.price).map((t) => `${t.name} from ${t.price}`)
  return [...priced, 'Custom, quoted in writing', 'All plus HST'].join(' · ')
}

// The services overview page (copy deck 2.0).
export const servicesOverview = {
  seo: {
    title: 'Websites, Automation and Custom Software for Small Businesses | Karavan IT Hub, Niagara',
    // Ends with SERVING_LINE (src/content/site.ts). Keep the two the same.
    description:
      'Websites, AI and workflow automation, custom software and security checks for owner-run businesses. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  // Nyah, 30 Nov: the owner's three results, in the words of the three service pages' own headlines.
  h1: 'Get More Calls. Type Things Once. See Your Whole Business in One Place.',
  // Names the owner's worry before the menu (Nyah, 29 Nov, d47 O1; research/2026-11-29_copy-style-three-sites.md).
  lead: "Every week someone is selling you new technology, and it's hard to tell what's worth paying for. Start small. Pick the job that eats your week. You get the price in writing before any work starts, and it begins with a free 20-minute call with our team.",
  seeOptions: 'See the three options',
  notSure: {
    h: 'Not Sure Where to Start?',
    text: 'You know something needs fixing, but not what to do first or what it should cost. Start with the free call. Within three business days you get a one-page plan, yours to keep. Want the full picture before you commit to a build? We write a plan for your whole business: what to fix first, what to leave alone, what each step costs, and where AI would save you time or wouldn\'t. From $950, credited to any build you sign within 60 days.',
    label: 'AI and Technology Consulting',
  },
  founding: {
    label: 'Founding clients:',
    text: 'our first five clients get 15% off any option, in exchange for an honest review and permission to show the work.',
  },
}

export type { Service }
