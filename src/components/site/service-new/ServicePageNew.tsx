import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CTA } from '@/components/home/Hero'
import { SERVING_LINE, PRICE_LINE, ROUTES, TEAM_PROMISE } from '@/content/site'
import { SiteNav, SiteFooter, Words } from '@/components/site/Chrome'
import { CallTap } from '@/components/site/CallTap'
import { StickyBook } from '@/components/home/HomeApproved'
import { Underlined } from '@/components/home/marks'
import { servicesOverview, getService } from '@/content/services'
import { serviceWork } from '@/content/services/pictures'
import { Flow, type FlowName } from './Flow'
import './flow.css'
import { Options } from './Options'
import './options.css'

// One template for the service page previews (17 Dec: Automation first, then Website Design, Custom Software and
// Cybersecurity the same way while Nyah was away 20 minutes; each needs her eye). Dev server only.
// TRY, 17 Dec 2026 (Nyah: "ok sure on the website to have that ... Just show me"): the Automation page with the worked
// example block in it, so she can judge the block inside a real page with its own top. Dev server only: not-found on a
// built site, folder in .gitignore. Words: the approved Automation page's own (src/content/services/automation.ts),
// except the words inside the block, which are still drafts. Short on purpose: top, example, options, proof, questions, form.
// MADE REAL for Automation, 18 Dec 2026 (Nyah: "Yes, replace it"): /services/automation renders this through
// src/app/services/[slug]/page.tsx and src/content/services/new-layout.ts. The other services still use ServicePage;
// their previews at /services-next/* call this template behind a dev-only guard.
const cut = (a: string) => { const m = a.match(/^(.+?[.?!])\s+([\s\S]+)$/); return m ? [m[1], m[2]] : [a] }

export type TryHead = { h2: string; lead: string }
// Keyword pass, 18 Dec (Nyah: "we need to start including words ... very clear as to what our offering is"): the searched
// phrase as a small label beside "All Services" (never in the headline), searched questions first, one link to the article.
export type TryExtra = { label?: string; faq?: { q: string; a: string }[]; read?: { before: string; label: string; href: string }; lead?: string }

export function ServicePageNew({ slug, flow, leaf, head, extra }: { slug: string; flow: FlowName; leaf: string; head: TryHead; extra?: TryExtra }) {
  const s = getService(slug)
  if (!s) notFound()
  const work = serviceWork[s.slug]
  const founding = servicesOverview.founding
  return (
    <div className="lw is-v2 is-site is-svc-next is-svc-try is-svc-page fx-page" data-accent="lilac" data-top="teal">
      <SiteNav />
      <section id="top" className="lw-section is-teal lw-p-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-sn-top">
          <div className="lw-sn-top-words">
            <p className="lw-sp-back"><Link href={ROUTES.services}>All Services</Link>{extra?.label && <><span className="lw-sp-slash" aria-hidden="true"> / </span><span className="lw-sp-label">{extra.label}</span></>}</p>
            <h1 className="lw-display lw-hero-h1">{s.h1}</h1>
            <p className="lw-p-lead">{extra?.lead ?? s.lead}</p>
            <div className="lw-p-action">
              <a href="#call" className="lw-btn">{CTA}</a>
              <span className="lw-mono lw-promise">{TEAM_PROMISE}</span>
              <span className="lw-p-serving">{SERVING_LINE}</span>
            </div>
          </div>
          <div className="lw-sn-stage is-leaf">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="lw-sn-stage-pic" src={leaf} alt="" />
            <nav className="lw-sn-list" aria-label="The three options">
              <p className="lw-sn-list-h">The Three Options</p>
              <ul>
                {s.tiers.map((t) => (
                  <li key={t.name}>
                    <a href="#options"><span>{t.name}</span><span className="lw-sn-from">{t.price ? `from ${t.price}` : 'quoted in writing'} <span aria-hidden="true" className="lw-sn-arrow">↓</span></span></a>
                  </li>
                ))}
              </ul>
              <p className="lw-sn-list-note">Plus HST. {PRICE_LINE}</p>
            </nav>
          </div>
        </div>
      </section>

      <section id="example">
        <div className="fx-head">
          <p className="fx-kicker">An Example</p>
          <h2 className="lw-display lw-h2">{head.h2}</h2>
          <p className="fx-lead">{head.lead}</p>
        </div>
        <Flow which={flow} />
      </section>

      <section id="options" className="op-section">
        <div className="op-in">
          <h2 className="lw-display lw-h2"><Underlined>The Three Options</Underlined></h2>
          <Options s={s} />
          <div className="op-notes">
            <p className="lw-muted">All plus HST. {PRICE_LINE}</p>
            <p><Words>{s.customNote}</Words></p>
            <p className="lw-p-founding"><strong>{founding.label}</strong> {founding.text}</p>
          </div>
          {/* Nyah, 17 Dec: "yes" to one button under the three cards (Impeccable: nothing to press after reading a price). */}
          <div className="lw-p-action is-on-cream op-action">
            <a href="#call" className="lw-btn">{CTA}</a>
            <span className="lw-mono lw-promise">{TEAM_PROMISE}</span>
          </div>
        </div>
      </section>

      {s.setUpJob && (
        <section id="set-up-job" className="lw-section is-pale">
          <div className="lw-p-split">
            <h2 className="lw-display lw-p-h2">{s.setUpJob.h}</h2>
            <div className="lw-p-body">
              <p>{s.setUpJob.text}</p>
              <p><Words>{s.setUpJob.note}</Words></p>
            </div>
          </div>
        </section>
      )}

      {work && (
        <section id="work" className="lw-section">
          <div className="lw-p-split">
            <h2 className="lw-display lw-p-h2">Work We&apos;ve Built</h2>
            <div className="lw-p-body">
              <p><strong>{work.what}</strong> {work.how}</p>
              <p><Link href={ROUTES.work}>See all our work</Link></p>
            </div>
          </div>
        </section>
      )}

      <section id="faq" className="lw-section has-photo">
        <div className="lw-faq">
          {/* 18 Dec (Nyah: "I need the picture of the woman on the questions ... a nice touch and it's consistent"): the homepage's
              questions photo (d90), same file, same frame and tilt. Caption without "free" (she dislikes the word): a draft. */}
          <div>
            <h2 className="lw-display lw-h2">Questions <Underlined>Owners Ask.</Underlined></h2>
            <figure className="lw-faq-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/home/faq-on-a-call-window-light.jpg" alt="A woman on a phone call, standing in a patch of sunlight by a doorway, her face turned away." width={800} height={1200} loading="lazy" />
              <figcaption className="lw-hand lw-pola-cap">ask us on the call</figcaption>
            </figure>
          </div>
          <div>
            {[...(extra?.faq ?? []), ...s.faq].map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                {cut(f.a).map((t, i, all) => <p key={i} className={all.length > 1 && i === 0 ? 'lw-faq-lead' : undefined}>{t}</p>)}
              </details>
            ))}
            {extra?.read && <p className="lw-faq-read">{extra.read.before} <Link href={extra.read.href}>{extra.read.label}</Link></p>}
          </div>
        </div>
      </section>

      <CallTap heading="Tell Us What You’re Looking For."
        lead="Leave your name and a phone number or email, and our team gets back to you within one business day."
        taps={[{ name: 'fixFirst', question: 'Pick the closest one (you can skip this)', options: ['Website Design', 'Custom Software', 'Dashboards', 'Workflow Automation', 'AI Consulting', 'Cybersecurity', 'Not Sure Yet', 'Something Else'] }]}
        more={{ label: 'Tell us in a line (optional)', after: ['Not Sure Yet', 'Something Else'] }} />
      <SiteFooter cols />
      <StickyBook />
    </div>
  )
}
