import Link from 'next/link'
import { CTA } from '@/components/home/Hero'
import { Underlined } from '@/components/home/marks'
import { ROUTES, SERVING_LINE, TEAM_PROMISE as PROMISE, TEAM_BLOCK, PRICE_LINE } from '@/content/site'
import { services, servicePath, serviceNames } from '@/content/services'
import { aiConsulting as c, type HeadlineChoice } from '@/content/services/ai-consulting'
import { SiteShell } from './Chrome'
import { CallTap } from './CallTap'
import { serviceScene } from './Examples'
import { ScenePicture, TierSketch } from './Sketches'
import { serviceWork } from '@/content/services/pictures'

// The AI consulting page (d85). PREVIEW ONLY until Nyah says to make it real: see src/app/services/ai-consulting/page.tsx.
// Built from the service pages' own pieces (the top panel, the price sheet, the lists, the questions, the form),
// so it reads as one of them. Words: src/content/services/ai-consulting.ts.

const firstSentence = (text: string) => text.split(/(?<=[.?!])\s/)[0]

export function ConsultingPage({ headline = 'plain' }: { headline?: HeadlineChoice }) {
  const rows = c.ways.rows
  // The one piece of proof we hold for this kind of work: the Automation page's own example (approved words, no client named).
  const work = serviceWork.automation
  return (
    <SiteShell>
      <section id="top" className="lw-section is-teal lw-p-hero is-consult">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-p-hero-grid has-pola">
          <div className="lw-p-hero-in">
            <nav className="lw-mono lw-p-crumb" aria-label="Breadcrumb">
              <Link href={ROUTES.services}>Services</Link> <span aria-hidden="true">/</span>{' '}
              <span aria-current="page">{c.name}</span>
            </nav>
            <h1 className="lw-display lw-p-h1">{c.h1[headline]}</h1>
            <p className="lw-mono lw-p-label">{c.label}</p>
            {c.lead.map((p) => <p key={p} className="lw-p-lead">{p}</p>)}
            <p className="lw-mono lw-p-label">{c.strip}</p>
            <div className="lw-p-action">
              <a href="#call" className="lw-btn">{CTA}</a>
              <span className="lw-mono lw-promise">{PROMISE}</span>
              <span className="lw-p-serving">{SERVING_LINE}</span>
            </div>
          </div>
          <figure className="lw-pola lw-p-hero-pola">
            <div className="lw-pola-img" style={{ aspectRatio: '1 / 1' }}>
              <img src={c.photo.src} alt="" />
            </div>
            <figcaption className="lw-hand lw-pola-cap">{c.photo.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="lw-section">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">Sound Familiar?</h2>
          <div className="lw-p-body">
            <ul className="lw-p-said" style={{ marginTop: 0, marginBottom: 0 }}>
              {c.familiar.map((line) => <li key={line}>{'“'}{line}{'”'}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* The free call beside the full plan, on the service pages' own price sheet, two columns wide. */}
      <section id="options" className="lw-section">
        <div style={{ padding: '36px 0' }}>
          <h2 className="lw-display lw-p-h2"><Underlined>{c.ways.h2}</Underlined></h2>
          <div className="lw-tiers is-sheet is-two" style={{ '--tier-rows': rows.length, '--tier-all': rows.length + 2 } as React.CSSProperties}>
            <div className="lw-tier-labels" aria-hidden="true">
              <span /><span />
              {rows.map((row) => <span key={row.label}>{row.label}</span>)}
            </div>
            {c.ways.options.map((opt, col) => (
              <div key={opt.name} className="lw-tier">
                <h3><TierSketch n={col} />{opt.name}</h3>
                <div className="lw-tier-price">{opt.from && <><small>from</small>{' '}</>}{opt.price}</div>
                <dl>
                  {rows.map((row) => (
                    <div key={row.label}><dt>{row.label}</dt><dd>{row.values[col]}</dd></div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div className="lw-p-body">
            <p className="lw-muted lw-p-priceline">{PRICE_LINE}</p>
            <p>{c.ways.after}</p>
            <div className="lw-p-action is-on-cream">
              <a href="#call" className="lw-btn">{CTA}</a>
              <span className="lw-mono lw-promise">{PROMISE}</span>
            </div>
          </div>
        </div>
      </section>

      {/* The method, shown: three steps and a drawn map of one job with the leaks marked. */}
      <section id="how" className="lw-section is-blush">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{c.how.h2}</h2>
          <div className="lw-p-body">
            <ol className="lw-how-steps">
              {c.how.steps.map((s) => (
                <li key={s.title}>
                  <div>
                    <h3 className="lw-display">{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <figure className="lw-map" role="img" aria-label={c.how.map.alt}>
          <ol aria-hidden="true">
            {c.how.map.stops.map((s, i) => (
              <li key={s.name} className={s.leak ? 'has-leak' : undefined}>
                {i > 0 && (
                  <>
                    <svg className="lw-map-line is-h" viewBox="0 0 100 12" preserveAspectRatio="none"><path d="M0 6 C14 2 27 10 42 6 C57 2 70 10 84 6.5 C90 5 95 6 100 6" vectorEffect="non-scaling-stroke" /></svg>
                    <svg className="lw-map-line is-v" viewBox="0 0 12 100" preserveAspectRatio="none"><path d="M6 0 C3 18 9 34 6 52 C3 68 9 84 6 100" vectorEffect="non-scaling-stroke" /></svg>
                  </>
                )}
                <svg className="lw-map-dot" viewBox="0 0 40 40"><path d="M21 6 C30 5.5 35 12 34 21 C33 30 26 35 18 34 C10 33 5 26 6 18 C7 11 12 7 22 6.5" /></svg>
                <span className="lw-map-name">{s.name}</span>
                {s.leak && <span className="lw-hand lw-map-leak">{s.leak}</span>}
              </li>
            ))}
          </ol>
          <figcaption className="lw-hand" aria-hidden="true">{c.how.map.caption}</figcaption>
        </figure>
      </section>

      <section id="look" className="lw-section is-pale">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{c.look.h2}</h2>
          <div className="lw-p-body">
            <div className="lw-p-pick is-look">
              <p>{c.look.lead}</p>
              <ul>
                {c.look.rows.map((row) => (
                  <li key={row.text}>
                    <span>{row.text}</span>
                    <small>{row.tag}</small>
                  </li>
                ))}
              </ul>
              <p>{c.look.close}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="people" className="lw-section">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{c.hand.h2}</h2>
          <div className="lw-p-body">
            {c.hand.paras.map((p, i) => <p key={p} className={i === c.hand.paras.length - 1 ? 'lw-p-after' : undefined}>{p}</p>)}
          </div>
        </div>
      </section>

      <section id="team" className="lw-section is-blush">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{TEAM_BLOCK.h2}</h2>
          <div className="lw-p-body">
            {TEAM_BLOCK.paras.map((p) => <p key={p}>{p}</p>)}
            <p><Link href={ROUTES.about}>{TEAM_BLOCK.link}</Link></p>
          </div>
        </div>
      </section>

      {work && (
        <section id="work" className="lw-section is-pale">
          <div className="lw-p-split">
            <h2 className="lw-display lw-p-h2">Work We&apos;ve Built</h2>
            <div className="lw-p-body">
              <p><strong>{work.what}</strong> {work.how}</p>
              <p><Link href={ROUTES.work}>See all our work</Link></p>
            </div>
          </div>
        </section>
      )}

      <section id="next" className="lw-section">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{c.next.h2}</h2>
          <div className="lw-p-body">
            <p>{c.next.lead}</p>
            <ul className="lw-p-others">
              {services.map((o) => (
                <li key={o.slug}>
                  <ScenePicture scene={serviceScene[o.slug]} className="lw-p-others-pic" />
                  <Link href={servicePath(o.slug)}>
                    {serviceNames[o.slug]}
                    <svg viewBox="0 0 26 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12 C8 5 14 16 22 9 M16 4 L23 9 L17 15" />
                    </svg>
                  </Link>
                  <p>{firstSentence(o.card)} From {o.tiers[0].price}, plus HST.</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="lw-section">
        <div className="lw-faq lw-p-faq">
          <h2 className="lw-display lw-p-h2">Questions</h2>
          <div>
            {c.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CallTap heading={c.closing} promises={c.countOn} />
    </SiteShell>
  )
}
