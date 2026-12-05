import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { SiteShell } from '@/components/site/Chrome'
import { CallTap } from '@/components/site/CallTap'
import { JsonLd, breadcrumbLd } from '@/components/site/JsonLd'
import { callForm } from '@/content/call-form'
import { insights, articles, articlePath, readMinutes, longDate, INSIGHTS_PATH, type Article } from '@/content/insights'
import '@/components/site/insights.css'

// Insights: the list of articles (back on the site 4 Dec 2026, board task w11). Words in src/content/insights/index.ts.
// The newest article is the large card, picture beside the words; the rest sit below it, two across, picture on top.

export const metadata: Metadata = {
  title: { absolute: insights.seo.title },
  description: insights.seo.description,
  alternates: { canonical: INSIGHTS_PATH },
}

function Card({ a, lead = false }: { a: Article; lead?: boolean }) {
  return (
    <Link href={articlePath(a.slug)} className={`lw-in-card${lead ? ' is-lead' : ''}`}>
      {a.cover && (
        <span className="lw-in-card-pic">
          <Image
            src={a.cover.src}
            alt=""
            width={a.cover.width}
            height={a.cover.height}
            sizes={lead ? '(max-width: 900px) 100vw, 640px' : '(max-width: 900px) 100vw, 520px'}
            priority={lead}
          />
        </span>
      )}
      <span className="lw-in-card-words">
        <span className="lw-display lw-in-card-name">{a.name}</span>
        <span className="lw-in-card-line">{a.lead}</span>
        <small>{readMinutes(a)}-minute read · Updated {longDate(a.updated)}</small>
      </span>
    </Link>
  )
}

export default function InsightsPage() {
  const [first, ...rest] = articles
  return (
    <SiteShell>
      <JsonLd data={breadcrumbLd([['Insights', INSIGHTS_PATH]])} />
      <section id="top" className="lw-section is-teal lw-p-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-p-hero-in">
          <h1 className="lw-display lw-p-h1">{insights.h1}</h1>
          <p className="lw-p-lead">{insights.lead}</p>
        </div>
      </section>

      <section className="lw-section">
        <div className="lw-in-cards">
          {first && <Card a={first} lead />}
          {rest.length > 0 && (
            <div className="lw-in-grid">
              {rest.map((a) => <Card key={a.slug} a={a} />)}
            </div>
          )}
        </div>
      </section>

      <CallTap heading={callForm.defaultHeading} />
    </SiteShell>
  )
}
