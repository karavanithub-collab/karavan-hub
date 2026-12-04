import type { Metadata } from 'next'
import { CTA } from '@/components/home/Hero'
import { TEAM_PROMISE as PROMISE, SERVING_LINE } from '@/content/site'
import { SiteShell } from '@/components/site/Chrome'
import { CallTap } from '@/components/site/CallTap'
import { contact } from '@/content/contact'
import '@/components/site/about-contact.css'

// The Contact page in the Light Warm design: a heading, then the tap form (the "what happens next" steps came off on 30 Nov).
// The words live in src/content/contact.ts. No street address and no map (decision D6 is open).
// The old page's text is kept in website-current/old-contact-page.tsx.txt (and in git).
// Not indexed yet: the phone number and one timing are still [brackets] for Nyah.

export const metadata: Metadata = {
  title: { absolute: contact.seo.title },
  description: contact.seo.description,
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  const { hero, call } = contact

  return (
    <SiteShell>
      <section id="top" className="lw-section is-teal lw-p-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-p-hero-in">
          <h1 className="lw-display lw-p-h1">{hero.h1}</h1>
          {hero.paras.map((p) => <p key={p} className="lw-p-lead">{p}</p>)}
          <div className="lw-p-action">
            <a href="#call" className="lw-btn">{CTA}</a>
            <span className="lw-mono lw-promise">{PROMISE}</span>
            <span className="lw-p-serving">{SERVING_LINE}</span>
          </div>
        </div>
      </section>

      <CallTap heading={call.h2} />
    </SiteShell>
  )
}
