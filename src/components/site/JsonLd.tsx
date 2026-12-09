import { SITE_URL, SITE_DESCRIPTION } from '@/content/site'
import type { Service } from '@/content/services/types'
import { services, serviceNames, servicePath } from '@/content/services'
import { articlePath, type Article } from '@/content/insights'

// Structured data: the facts about the business in the form Google and AI tools read.
// Rules that hold here too: no street address (decision D6), no phone until the business line exists,
// no review markup (there are no reviews), no client or engineer named.

const BUSINESS_ID = `${SITE_URL}/#business`

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

const amount = (price: string) => price.replace(/[^0-9.]/g, '')
const fromPrice = (s: Service) => s.tiers.find((t) => t.price && !t.price.startsWith('['))?.price ?? ''

export const businessLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': BUSINESS_ID,
  name: 'Karavan IT Hub',
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/opengraph-image`,
  description: SITE_DESCRIPTION,
  foundingDate: '2025-08',
  address: { '@type': 'PostalAddress', addressLocality: 'Pelham', addressRegion: 'ON', addressCountry: 'CA' },
  areaServed: [{ '@type': 'Country', name: 'Canada' }, { '@type': 'Country', name: 'United States' }],
  knowsAbout: ['Website design', 'Branding', 'AI and workflow automation', 'Custom software', 'Security checks for small businesses'],
  currenciesAccepted: 'CAD, USD',
  // The way to reach us is the form on the Contact page: no phone and no email here until the business ones exist.
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: `${SITE_URL}/contact`, availableLanguage: 'English', areaServed: ['CA', 'US'] },
  // The four services with their starting prices, read from the same list the pages use (2 Dec).
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: services
      .filter((s) => fromPrice(s))
      .map((s) => ({
        '@type': 'Offer',
        url: `${SITE_URL}${servicePath(s.slug)}`,
        priceCurrency: 'CAD',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: amount(fromPrice(s)), priceCurrency: 'CAD' },
        itemOffered: { '@type': 'Service', name: serviceNames[s.slug], description: s.card, url: `${SITE_URL}${servicePath(s.slug)}` },
      })),
  },
}

// The site's name, for the name Google shows beside a result. Homepage only.
export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: 'Karavan IT Hub',
  alternateName: 'Karavan',
  inLanguage: 'en',
  publisher: { '@id': BUSINESS_ID },
}

export function serviceLd(s: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceNames[s.slug] ?? s.h1,
    description: s.seo.description,
    url: `${SITE_URL}${servicePath(s.slug)}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: businessLd.areaServed,
    offers: s.tiers
      .filter((t) => t.price && !t.price.startsWith('['))
      .map((t) => ({
        '@type': 'Offer',
        name: t.name,
        priceCurrency: 'CAD',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: amount(t.price as string), priceCurrency: 'CAD' },
      })),
  }
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items
      .filter((i) => !i.a.includes('['))
      .map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  }
}

// The trail of pages above this one: [['Services', '/services'], ['Custom Software', '/services/custom-software']].
export function breadcrumbLd(trail: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', ''] as [string, string], ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  }
}

// An Insights article. The author is the business ("our team" voice, d46); no person is named.
export function articleLd(a: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: a.h1,
    description: a.seo.description,
    datePublished: a.published,
    dateModified: a.updated,
    mainEntityOfPage: `${SITE_URL}${articlePath(a.slug)}`,
    ...(a.cover ? { image: `${SITE_URL}${a.cover.src}` } : {}),
    author: { '@id': BUSINESS_ID },
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-CA',
  }
}
