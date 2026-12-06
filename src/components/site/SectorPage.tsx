import { Fragment } from 'react'
import Link from 'next/link'
import { CTA } from '@/components/home/Hero'
import { TEAM_PROMISE as PROMISE, SERVING_LINE } from '@/content/site'
import { Underlined } from '@/components/home/marks'
import { ROUTES } from '@/content/site'
import type { Sector } from '@/content/sectors/types'
import { SiteShell } from './Chrome'
import { CallTap } from './CallTap'

// One template for all six "Who We Help" pages. The words live in src/content/sectors/<slug>.ts.
export function SectorPage({ sector }: { sector: Sector }) {
  const hero = sector.hero === 'B' ? sector.heroB : sector.heroA
  const { week, setup, freeCall, who, cost, faq } = sector
  // The page's photo (w24): shown when it is a saved file. An outside address is a try and shows in the dev server only.
  const photo = sector.photo && (sector.photo.src.startsWith('/') || process.env.NODE_ENV !== 'production') ? sector.photo : undefined

  return (
    <SiteShell>
      <section id="top" className="lw-section is-teal lw-p-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className={photo ? 'lw-p-hero-grid has-pola' : undefined} style={photo ? undefined : { display: 'contents' }}>
        <div className="lw-p-hero-in">
          <nav className="lw-mono lw-p-crumb" aria-label="Breadcrumb">
            <Link href={ROUTES.whoWeHelp}>Who We Help</Link> <span aria-hidden="true">/</span>{' '}
            <span aria-current="page">{sector.name}</span>
          </nav>
          <h1 className="lw-display lw-p-h1">{hero.h1}</h1>
          {hero.paras.map((p) => <p key={p} className="lw-p-lead">{p}</p>)}
          <div className="lw-p-action">
            <a href="#call" className="lw-btn">{CTA}</a>
            <span className="lw-mono lw-promise">{PROMISE}</span>
            <span className="lw-p-serving">{SERVING_LINE}</span>
          </div>
        </div>
        {photo && (
          <figure className="lw-pola lw-p-hero-pola">
            {/* Square, like every snapshot (d51). The caption says what it is, so screen readers skip the picture. */}
            <div className="lw-pola-img" style={{ aspectRatio: '1 / 1' }}>
              <img src={photo.src} alt="" style={photo.pos ? { objectPosition: photo.pos } : undefined} />
            </div>
            <figcaption className="lw-hand lw-pola-cap">{photo.caption}</figcaption>
          </figure>
        )}
        </div>
      </section>

      <section className="lw-section">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{week.h2}</h2>
          <div className="lw-p-body">
            {week.intro && <p>{week.intro}</p>}
            <ul className="lw-p-said">
              {week.said.map((line) => <li key={line}>{line}</li>)}
            </ul>
            <p>{week.close}</p>
          </div>
        </div>
      </section>

      <section className="lw-section">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{setup.h2}</h2>
          <div className="lw-p-body">
            <div className="lw-p-rows">
              {setup.rows.map((row) => (
                <div key={row.problem} className="lw-p-row">
                  <h3>{row.problem}</h3>
                  <p>{row.fix}</p>
                  <p className="lw-mono lw-p-tags">
                    {row.tags.map((tag, i) => (
                      <Fragment key={tag.label}>
                        {i > 0 && ' · '}
                        {tag.href ? <Link href={tag.href}>{tag.label}</Link> : tag.label}
                      </Fragment>
                    ))}
                  </p>
                </div>
              ))}
            </div>
            {setup.promise.map((p) => <p key={p}>{p}</p>)}
            <p className="lw-p-after">{setup.after}</p>
            <p className="lw-p-aside">{setup.aside}</p>
          </div>
        </div>
      </section>

      <section className="lw-section is-blush">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{freeCall.h2}</h2>
          <div className="lw-p-body">
            {freeCall.paras.map((p) => <p key={p}>{p}</p>)}
            <div className="lw-p-action is-on-cream">
              <a href="#call" className="lw-btn">{CTA}</a>
              <span className="lw-mono lw-promise">{PROMISE}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="lw-section is-pale">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{who.h2}</h2>
          <div className="lw-p-body">
            {who.paras.map((p) => <p key={p}>{p}</p>)}
            {who.work && (
              <div className="lw-p-work">
                {who.work.paras.map((p, i) => (
                  <p key={p}>{i === 0 && <><strong>{who.work!.label}</strong>{' '}</>}{p}{i === 0 && who.work!.link && <>{' '}<a className="lw-contact-link" href={who.work!.link.href} target="_blank" rel="noopener noreferrer">{who.work!.link.label}</a></>}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="lw-section">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2"><Underlined>{cost.h2}</Underlined></h2>
          <div className="lw-p-body">
            <p>{cost.intro}</p>
            <ul className="lw-p-cost">
              {cost.items.map((item) => (
                <li key={item.name}><strong>{item.name}</strong> {item.text}</li>
              ))}
            </ul>
            <p>
              <Link href={ROUTES.services}>{cost.tiersLine}</Link>
              {cost.afterTiers && <> {cost.afterTiers}</>}
            </p>
            <p className="lw-p-small">{cost.comparison}</p>
          </div>
        </div>
      </section>

      <section className="lw-section">
        <div className="lw-faq lw-p-faq">
          <h2 className="lw-display lw-p-h2">{faq.h2}</h2>
          <div>
            {faq.items.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CallTap heading={sector.call.h2} /* keepPlan off, d57: the line under the button now says it */ />
    </SiteShell>
  )
}
