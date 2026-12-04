import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SectorPage } from '@/components/site/SectorPage'
import { sectors, getSector } from '@/content/sectors'
import { JsonLd, faqLd, breadcrumbLd } from '@/components/site/JsonLd'

// The six "Who We Help" pages. One template (SectorPage), one content file per sector in src/content/sectors/.
// Not indexed yet: the pages still hold [bracketed] prices and a [number].

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const sector = getSector(slug)
  if (!sector) return { robots: { index: false } }
  return {
    title: { absolute: sector.seo.title },
    description: sector.seo.description,
    alternates: { canonical: `/who-we-help/${slug}` },
  }
}

export default async function Page({ params }: Params) {
  const { slug } = await params
  const sector = getSector(slug)
  if (!sector) notFound()
  return (
    <>
      <JsonLd data={faqLd(sector.faq.items)} />
      <JsonLd data={breadcrumbLd([['Who We Help', '/who-we-help'], [sector.name, `/who-we-help/${sector.slug}`]])} />
      <SectorPage sector={sector} />
    </>
  )
}
