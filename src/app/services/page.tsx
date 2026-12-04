import type { Metadata } from 'next'
import Link from 'next/link'
import { CTA } from '@/components/home/Hero'
import { SERVING_LINE, PRICE_LINE, TEAM_PROMISE as PROMISE } from '@/content/site'
import { SiteShell } from '@/components/site/Chrome'
import { CallTap } from '@/components/site/CallTap'
import { services, servicePath, servicesOverview } from '@/content/services'
import { callForm } from '@/content/call-form'
import { ScenePicture } from '@/components/site/Sketches'
import { Doodle } from '@/components/home/doodles'
import { ServiceExample } from '@/components/site/Examples'

// The services overview (copy deck 2.0): the four services, the consulting way in, the founding offer.
// Not indexed yet: prices are still in [brackets].

export const metadata: Metadata = {
  title: { absolute: servicesOverview.seo.title },
  description: servicesOverview.seo.description,
  alternates: { canonical: '/services' },
}

export default function ServicesOverview() {
  const o = servicesOverview
  return (
    <SiteShell>
      <section id="top" className="lw-section is-teal lw-p-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-p-hero-grid">
        <div className="lw-p-hero-in">
          <h1 className="lw-display lw-hero-h1">{o.h1}</h1>
          <p className="lw-p-lead">{o.lead}</p>
          <div className="lw-p-action">
            <a href="#call" className="lw-btn">{CTA}</a>
            <span className="lw-mono lw-promise">{PROMISE}</span>
            <span className="lw-p-serving">{SERVING_LINE}</span>
          </div>
        </div>
        <ScenePicture />
        </div>
      </section>

      <section className="lw-section">
        <div style={{ padding: '36px 0' }}>
          {services.map((s) => (
            <div key={s.slug} className="lw-p-svc has-spot">
              <span className="lw-mono lw-num">0{s.number}</span>
              <div>
                <h2><Link href={servicePath(s.slug)}>{s.h1}</Link></h2>
                {/* What the service covers, each item swiped with the lilac marker (Nyah, 27 Nov). */}
                <ul className="lw-p-svc-list">
                  {s.label.split(' · ').map((item) => (
                    <li key={item}><span>{item}</span></li>
                  ))}
                </ul>
                <p>{s.card}</p>
                <p>
                  From {s.tiers[0].price} plus HST · <Link href={servicePath(s.slug)}>{o.seeOptions}</Link>
                </p>
              </div>
              <ServiceExample slug={s.slug} compact />
            </div>
          ))}
          <p className="lw-muted lw-p-priceline is-end">{PRICE_LINE}</p>
        </div>
      </section>

      <section className="lw-section is-pale">
        <div className="lw-p-split has-spot">
          <h2 className="lw-display lw-p-h2">{o.notSure.h}</h2>
          <div className="lw-p-body">
            <p>{o.notSure.text}</p>
            <p className="lw-mono lw-muted" style={{ fontSize: 15 }}>{o.notSure.label}</p>
            <div className="lw-p-work">
              <p><strong>{o.founding.label}</strong> {o.founding.text}</p>
            </div>
          </div>
          <div className="lw-p-callsketch" aria-hidden="true"><Doodle name="call" stroke="var(--teal-ink)" /></div>
        </div>
      </section>

      <CallTap heading={callForm.defaultHeading} />
    </SiteShell>
  )
}
