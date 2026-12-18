import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ServicePage } from '@/components/site/ServicePage'
import { services, getService } from '@/content/services'
import { JsonLd, serviceLd, faqLd, breadcrumbLd } from '@/components/site/JsonLd'
import { serviceNames } from '@/content/services'
import { ServicePageNew } from '@/components/site/service-new/ServicePageNew'
import { newLayout } from '@/content/services/new-layout'

// The four service pages. One template (ServicePage), one content file per service in src/content/services/.
// Not indexed yet: the pages still hold [bracketed] prices and placeholders.

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return { robots: { index: false } }
  return {
    title: { absolute: service.seo.title },
    description: service.seo.description,
    alternates: { canonical: `/services/${slug}` },
  }
}

export default async function Page({ params }: Params) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()
  return (
    <>
      <JsonLd data={serviceLd(service)} />
      <JsonLd data={faqLd(service.faq)} />
      <JsonLd data={breadcrumbLd([['Services', '/services'], [serviceNames[service.slug] ?? service.h1, `/services/${service.slug}`]])} />
      {/* A service in newLayout shows in the new layout (Automation since 18 Dec); the others keep ServicePage. */}
      {newLayout[slug]
        ? <ServicePageNew slug={slug} flow={newLayout[slug].flow} leaf={newLayout[slug].leaf} head={newLayout[slug].head} extra={{ label: newLayout[slug].label, read: newLayout[slug].read }} />
        : <ServicePage service={service} />}
    </>
  )
}
