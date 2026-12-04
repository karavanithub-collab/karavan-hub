import type { Metadata } from 'next'
import { CTA } from '@/components/home/Hero'
import { TEAM_PROMISE as PROMISE, SERVING_LINE } from '@/content/site'
import { SiteShell } from '@/components/site/Chrome'
import { CallTap } from '@/components/site/CallTap'
import { Painting } from '@/components/site/Examples'
import { Doodle } from '@/components/home/doodles'
import { callForm } from '@/content/call-form'
import { work, type WorkCase } from '@/content/work'
import '@/components/site/about-contact.css'

// The Work page: short case studies. Two named projects with a picture each, then the work we can't name (30 Nov, Nyah).
// Not indexed and not in the menu yet. The two named projects show a painted picture until their real pictures are chosen.

export const metadata: Metadata = {
  title: { absolute: work.seo.title },
  description: work.seo.description,
  alternates: { canonical: '/work' },
}

// The result, once more, as a handwritten before-and-after note with a drawn arrow.
function Change({ change }: { change: NonNullable<WorkCase['change']> }) {
  return (
    <p className="lw-hand lw-wk-change" aria-hidden="true">
      <span className="is-before">{change.before}</span>
      <svg viewBox="0 0 44 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 14 C12 4 22 20 38 10 M30 4 L39 10 L31 18" />
      </svg>
      <span>{change.after}</span>
    </p>
  )
}

function Facts({ c }: { c: Pick<WorkCase, 'problem' | 'built' | 'result'> }) {
  return (
    <dl className="lw-wk-facts">
      {c.problem && <div><dt>The problem</dt><dd>{c.problem}</dd></div>}
      <div><dt>What we built</dt><dd>{c.built}</dd></div>
      {c.result && <div className="is-result"><dt>The result</dt><dd>{c.result}</dd></div>}
    </dl>
  )
}

export default function WorkPage() {
  return (
    <SiteShell>
      <section id="top" className="lw-section is-teal lw-p-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-p-hero-in">
          <h1 className="lw-display lw-p-h1">{work.h1}</h1>
          <p className="lw-p-lead">{work.lead}</p>
          <div className="lw-p-action">
            <a href="#call" className="lw-btn">{CTA}</a>
            <span className="lw-mono lw-promise">{PROMISE}</span>
            <span className="lw-p-serving">{SERVING_LINE}</span>
          </div>
        </div>
      </section>

      <section className="lw-section">
        <div style={{ padding: '36px 0' }}>
          {work.cards.map((card, i) => (
            <div key={card.name} className="lw-p-svc has-spot">
              <span className="lw-mono lw-num">0{i + 1}</span>
              <div>
                <h2>{card.name}</h2>
                <ul className="lw-p-svc-list">
                  {card.kind.split(' · ').map((k) => <li key={k}><span>{k}</span></li>)}
                </ul>
                <Facts c={card} />
                {card.change && <Change change={card.change} />}
                {card.link && (
                  <p><a href={card.link.href} target="_blank" rel="noopener noreferrer">{card.link.label}</a></p>
                )}
              </div>
              {/* A painted picture stands here until the real picture is chosen (Nyah, 30 Nov: images come last). The picture owed is named in work.ts. */}
              <figure className="lw-wk-pic">
                <div className="lw-snap-img lw-ac-art" style={{ aspectRatio: '4 / 3' }}><Painting scene={card.scene} /></div>
                <figcaption className="lw-hand lw-snap-cap">{card.caption}</figcaption>
              </figure>
            </div>
          ))}
        </div>
      </section>

      <section className="lw-section is-pale">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{work.unnamed.h2}</h2>
          <div className="lw-p-body">
            {work.unnamed.items.map((item) => (
              <div key={item.name} className="lw-wk-case">
                {item.doodle && <div className="lw-wk-doodle"><Doodle name={item.doodle} /></div>}
                <div>
                  <h3>{item.name}</h3>
                  <p className="lw-wk-kind">{item.kind}</p>
                  <Facts c={item} />
                  {item.change && <Change change={item.change} />}
                </div>
              </div>
            ))}
            <p className="lw-p-small">{work.unnamed.note}</p>
          </div>
        </div>
      </section>

      <CallTap heading={callForm.defaultHeading} />
    </SiteShell>
  )
}
