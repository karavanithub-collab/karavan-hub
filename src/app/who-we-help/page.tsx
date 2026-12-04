import type { Metadata } from 'next'
import { CTA } from '@/components/home/Hero'
import { TEAM_PROMISE as PROMISE, SERVING_LINE } from '@/content/site'
import { SiteShell } from '@/components/site/Chrome'
import { SectorList } from '@/components/site/WhoWeHelp'
import { CallTap } from '@/components/site/CallTap'
import { whoWeHelp } from '@/content/sectors'
import { callForm } from '@/content/call-form'

// The "Who We Help" index: the six sectors, each linking to its page.
// Words from the copy deck, Part 1, section 4. Not indexed yet.

export const metadata: Metadata = {
  title: { absolute: 'Who We Help | Karavan IT Hub, Niagara' },
  description: `Websites, connected tools and custom software for six kinds of owner-run business: clinics, accounting firms, property managers, B&Bs, restaurants and trades. ${SERVING_LINE}`,
  alternates: { canonical: '/who-we-help' },
}

export default function WhoWeHelpIndex() {
  return (
    <SiteShell>
      <section id="top" className="lw-section is-teal lw-p-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-p-hero-in">
          <h1 className="lw-display lw-hero-h1">{whoWeHelp.pageH1}</h1>
          <p className="lw-p-lead">{whoWeHelp.pageIntro}</p>
          <div className="lw-p-action">
            <a href="#call" className="lw-btn">{CTA}</a>
            <span className="lw-mono lw-promise">{PROMISE}</span>
            <span className="lw-p-serving">{SERVING_LINE}</span>
          </div>
        </div>
      </section>

      <section className="lw-section">
        <div className="lw-p-body" style={{ padding: '36px 0' }}>
          <SectorList />
          <p><a href="#call">{whoWeHelp.indexClose}</a></p>
        </div>
      </section>

      <CallTap heading={callForm.defaultHeading} anyBusiness />
    </SiteShell>
  )
}
