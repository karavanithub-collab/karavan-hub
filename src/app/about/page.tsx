import type { Metadata } from 'next'
import Link from 'next/link'
import { CTA } from '@/components/home/Hero'
import { Underlined } from '@/components/home/marks'
import { Painting } from '@/components/site/Examples'
import { SiteShell } from '@/components/site/Chrome'
import { CallTap } from '@/components/site/CallTap'
import { about } from '@/content/about'
import { SERVING_LINE, TEAM_PROMISE } from '@/content/site'
import '@/components/site/about-contact.css'

// The About page in the Light Warm design. Rewritten 29 Nov 2026: the page is about Karavan, in "our team" voice;
// Nyah appears once, as the founder (her words: "I'm not Karavan. Nyah is just the founder.").
// The words live in src/content/about.ts. The version before this one is in website-current/about-page-before-2026-11-29-rewrite.tsx.txt.
// Not indexed yet.

export const metadata: Metadata = {
  title: { absolute: about.seo.title },
  description: about.seo.description,
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  const { hero, proof, why, ways, how, team, work, niagara, call } = about

  return (
    <SiteShell>
      {/* 1. What Karavan is. */}
      <section id="top" className="lw-section is-teal lw-p-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-p-hero-in">
          <h1 className="lw-display lw-p-h1">{hero.h1}</h1>
          {hero.paras.map((p) => <p key={p} className="lw-p-lead">{p}</p>)}
          <div className="lw-p-action">
            <a href="#call" className="lw-btn">{CTA}</a>
            <span className="lw-mono lw-promise">{TEAM_PROMISE}</span>
            <span className="lw-p-serving">{SERVING_LINE}</span>
          </div>
        </div>
      </section>

      {/* A reason to trust us, straight under the top (Nyah, 29 Nov: "more reason to trust us"). */}
      <section className="lw-section is-pale lw-p-builtfor lw-ac-proof">
        <h2>{proof.label}</h2>
        <ul className="lw-p-inline">
          {proof.items.map((item) => <li key={item}>{item}</li>)}
          <li><a href="#work">{proof.link}</a></li>
        </ul>
      </section>

      {/* 2. Why Karavan exists. */}
      <section className="lw-section is-pale">
        <div className="lw-about">
          {/* A painted picture stands here until Nyah's own photo arrives (Nyah, 29 Nov: "I will use my photo later"). No stock photo, no person. */}
          <figure className="lw-snap lw-ac-polaroid">
            <div className="lw-snap-img lw-ac-art" style={{ aspectRatio: '4 / 5' }}><Painting scene="morning" /></div>
            <figcaption className="lw-hand lw-snap-cap">{why.picture}</figcaption>
          </figure>
          <div className="lw-ac-who">
            <h2 className="lw-display lw-p-h2">{why.h2}</h2>
            <div className="lw-p-body">
              {why.paras.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </div>
      </section>

      {/* 3. How we work. */}
      <section className="lw-section">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{ways.h2}</h2>
          <div className="lw-p-body">
            <div className="lw-p-rows" style={{ marginBottom: 0 }}>
              {ways.rows.map((row) => (
                <div key={row.h} className="lw-p-row">
                  <h3>{row.h}</h3>
                  <p>{row.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Who we are, as proof: the team, what they build in, the work. */}
      <section className="lw-section">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{team.h2}</h2>
          <div className="lw-p-body">
            {team.paras.map((p) => <p key={p}>{p}</p>)}
            <div className="lw-ac-tech">
              <p className="lw-hand lw-ac-tech-label">{team.tech.label}</p>
              <h3 className="lw-ac-tech-h">{team.tech.h}</h3>
              <dl>
                {team.tech.groups.map((g) => (
                  <div key={g.h} className="lw-ac-tech-row">
                    <dt>{g.h}</dt>
                    <dd>{g.items.map((it) => <span key={it}>{it}</span>)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
        <div id="work" className="lw-ac-work">
          <h2 className="lw-display lw-p-h2"><Underlined>{work.h2}</Underlined></h2>
          <ul className="lw-work-list">
            {work.items.map((item) => (
              <li key={item.what} className="lw-work-item">{item.what}<small>{item.how}{'link' in item && item.link && <>{' '}<a className="lw-contact-link" href={item.link.href} target="_blank" rel="noopener noreferrer">{item.link.label}</a></>}</small></li>
            ))}
          </ul>
          <p className="lw-ac-work-note">{work.note}</p>
        </div>
      </section>

      {/* 5. Where we are. */}
      <section className="lw-section is-pale">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{niagara.h2}</h2>
          <div className="lw-p-body">
            {niagara.paras.map((p) => <p key={p}>{p}</p>)}
            <p><Link href={niagara.link.href}>{niagara.link.label}</Link></p>
            <p className="lw-p-aside">{niagara.aside}</p>
          </div>
        </div>
      </section>

      {/* 6. How to start. */}
      <section className="lw-section is-blush">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{how.h2}</h2>
          <div className="lw-p-body">
            <div className="lw-p-rows" style={{ marginBottom: 0 }}>
              {how.rows.map((row) => (
                <div key={row.h} className="lw-p-row">
                  <h3>{row.h}</h3>
                  <p>
                    {row.text}
                    {row.link && <> <Link href={row.link.href}>{row.link.label}</Link></>}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CallTap heading={call.h2} />
    </SiteShell>
  )
}
