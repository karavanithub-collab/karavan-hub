import type { Metadata } from 'next'
import { CTA } from '@/components/home/Hero'
import { SERVING_LINE, PRICE_LINE } from '@/content/site'
import { SiteNav, SiteFooter } from '@/components/site/Chrome'
import { CallTap } from '@/components/site/CallTap'
import { StickyBook } from '@/components/home/HomeApproved'
import { servicesOverview } from '@/content/services'
import { Circled } from '@/components/home/marks'
import { svc } from './words'
import { Showcase } from './Showcase'

// The Services page, started new on 11 Dec 2026 and made real on 14 Dec (Nyah: "Yes, replace it"). One price list over
// a leaf photo at the top, then one example per service (Showcase), the monthly fee answer, the form.
// Every style is under .lw.is-svc-next in globals.css. The page it replaced: website-current/2026-12-14_before-new-services-page/.
export const metadata: Metadata = {
  title: { absolute: svc.seo.title },
  description: svc.seo.description,
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  const founding = servicesOverview.founding
  return (
    <div className="lw is-v2 is-site is-svc-next" data-accent="lilac">
      <SiteNav />
      <section id="top" className="lw-section is-teal lw-p-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-sn-top">
          <div className="lw-sn-top-words">
            <h1 className="lw-display lw-hero-h1">{svc.h1a} <Circled stroke="var(--pop)">{svc.h1b}</Circled>.</h1>
            <p className="lw-p-lead">{svc.lead}</p>
            <div className="lw-p-action">
              <a href="#call" className="lw-btn">{CTA}</a>
              <span className="lw-mono lw-promise">{svc.under}</span>
              <span className="lw-p-serving">{SERVING_LINE}</span>
            </div>
          </div>
          {/* Cost first: the five starting prices on the first screen, each a jump to its own block. */}
          <div className="lw-sn-stage is-leaf">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="lw-sn-stage-pic" src="/images/services/leaf-green.jpg" alt="" />
            <p className="lw-hand lw-sn-stage-note" aria-hidden="true">
              pick one, see an example
              <svg viewBox="0 0 90 60" width="64" height="44" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M8 6 C10 34 34 48 74 44 M58 32 L76 44 L60 56" /></svg>
            </p>
          <nav className="lw-sn-list" aria-label={svc.listTitle}>
            <p className="lw-sn-list-h">{svc.listTitle}</p>
            <ul>
              {svc.blocks.map((b) => (
                <li key={b.id}>
                  <a href={`#${b.id}`}><span>{b.name}</span><span className="lw-sn-from">from {b.from} <span aria-hidden="true" className="lw-sn-arrow">↓</span></span></a>
                </li>
              ))}
            </ul>
            <p className="lw-sn-list-note">{svc.listNote} {PRICE_LINE}</p>
          </nav>
          </div>
        </div>
      </section>
      <section id="services" className="lw-section lw-sx-section">
        <Showcase blocks={svc.blocks} />
      </section>

      <section id="fee" className="lw-section is-pale lw-sn-fee">
        <div className="lw-sn-fee-head">
          <h2 className="lw-display lw-p-h2">{svc.fee.h2}</h2>
          <p className="lw-sn-fee-answer">{svc.fee.answer}</p>
        </div>
        <ul className="lw-sn-facts">
          {svc.fee.facts.map((f) => (
            <li key={f.h}><h3>{f.h}</h3><p>{f.p}</p></li>
          ))}
        </ul>
        <p className="lw-sn-founding"><strong>{founding.label}</strong> {founding.text}</p>
      </section>

      <CallTap heading={svc.form.heading} lead={svc.form.lead}
        taps={[{ name: 'fixFirst', question: 'Pick the closest one (you can skip this)', options: ['Website Design', 'Custom Software', 'Dashboards', 'Workflow Automation', 'AI Consulting', 'Cybersecurity', 'Not Sure Yet', 'Something Else'] }]}
        more={{ label: 'Tell us in a line (optional)', after: ['Not Sure Yet', 'Something Else'] }} />
      <SiteFooter cols />
      <StickyBook />
    </div>
  )
}
