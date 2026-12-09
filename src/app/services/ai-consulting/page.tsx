import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ConsultingPage } from '@/components/site/ConsultingPage'
import { aiConsulting, AI_CONSULTING_PATH } from '@/content/services/ai-consulting'
import { JsonLd, faqLd, breadcrumbLd } from '@/components/site/JsonLd'

// The AI consulting page (d85, Nyah, 8 Dec 2026: "Its own page").
// PREVIEW ONLY. Every word is Arthur's draft, waiting for Nyah's read. It shows in the dev server; a built site
// (the live site) gives not-found here, and the page is in no menu, no link and no site map.
// To make it real, with her yes: remove PREVIEW and the notFound line, drop `robots`, pick one headline,
// add the page to the site map, llms.txt and the business data, and link it from the Services page.
// ?headline=ai shows the second headline (the one that names AI), for her to compare.
const PREVIEW = process.env.NODE_ENV !== 'production'

export const metadata: Metadata = {
  title: { absolute: aiConsulting.seo.title },
  description: aiConsulting.seo.description,
  alternates: { canonical: AI_CONSULTING_PATH },
  robots: { index: false, follow: false },
}

type Props = { searchParams: Promise<{ headline?: string }> }

export default async function Page({ searchParams }: Props) {
  if (!PREVIEW) notFound()
  const { headline } = await searchParams
  return (
    <>
      <JsonLd data={faqLd(aiConsulting.faq)} />
      <JsonLd data={breadcrumbLd([['Services', '/services'], [aiConsulting.name, AI_CONSULTING_PATH]])} />
      <ConsultingPage headline={headline === 'plain' ? 'plain' : 'ai'} />
    </>
  )
}
