import Link from 'next/link'
import { Arrow, Polaroid, Underlined } from './marks'
import { CTA } from './Hero'
import { Marked } from './V3Hero'
import { home } from '@/content/home'
import { services, servicePath } from '@/content/services'

// The /v3 homepage sections, in the copy deck's order (website-copy/2026-10-26_copy-deck-draft.md, Part 1).
// Every word is in src/content/home.ts; the four service rows come from src/content/services/.
// /v2 keeps its own components (Hero.tsx, SectionsV2.tsx, Call.tsx). Nothing here is used by / or /v2.

// Stock stand-ins until the real photos are taken. Same source as /v2.
const stock = (seed: string, w = 600, h = 450) => `https://picsum.photos/seed/${seed}/${w}/${h}`

// Nav: the real pages, one button, and a phone menu that shows its links (the fix is in globals.css, ".lw.is-v3").
export function NavV3() {
  const links = home.nav.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)
  return (
    <nav className="lw-nav" aria-label="Main">
      <a href="#top" className="lw-mark" aria-label="Karavan IT Hub, home">K</a>
      <div className="lw-menu">
        {links}
        <a href="#call" className="lw-btn is-small">{CTA}</a>
        <details className="lw-menu-mobile">
          <summary aria-label="Open menu">Menu</summary>
          <div className="lw-menu-sheet">{links}</div>
        </details>
      </div>
    </nav>
  )
}

// 2. The statement.
export function StatementV3() {
  const s = home.statement
  return (
    <section className="lw-section" style={{ minHeight: 520, padding: 0 }}>
      <div className="lw-texture" aria-hidden="true" />
      <div className="lw-inner lw3-statement" style={{ minHeight: 520 }}>
        <p className="lw-display lw-statement" style={{ lineHeight: 1.2 }}><Marked text={s.line} /></p>
        <p className="lw3-statement-second">{s.second}</p>
      </div>
      <div className="lw-tag">
        <div className="lw-hand" style={{ fontSize: 30, lineHeight: 1 }}>{s.tagHand}</div>
        <div className="lw-mono lw-muted" style={{ marginTop: 4 }}>{s.tagMono}</div>
      </div>
    </section>
  )
}

// 3. What we fix: the four services, each linking to its page, then the way in for an owner who isn't sure.
export function FixV3() {
  const f = home.fix
  return (
    <section id="fix" className="lw-section" style={{ minHeight: 760 }}>
      <div className="lw-fix">
        <div>
          <h2 className="lw-display lw-h2">
            <Underlined>{f.h2}</Underlined> <span className="lw3-h2-sub">{f.h2Sub}</span>
          </h2>
          <div className="lw-hand" style={{ fontSize: 28, color: 'var(--teal-ink)', transform: 'rotate(-3deg)', marginTop: 14, display: 'inline-block' }}>{f.hand}</div>
        </div>
        <div>
          {services.map((s) => {
            const photo = f.photos[s.number]
            return (
              <div key={s.slug} className="lw-fix-row is-v2">
                <Polaroid caption={photo.caption} tilt={photo.tilt} ratio="4 / 3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={stock(photo.seed)} alt="" loading="lazy" />
                </Polaroid>
                <div>
                  <h3 className="lw-fix-title">
                    <span className="lw-mono lw-num">0{s.number}</span>
                    <Link href={servicePath(s.slug)}>{s.h1}</Link>
                  </h3>
                  <div className="lw-mono lw-muted lw3-fix-label">{s.label}</div>
                  <div className="lw-fix-line">{s.card}</div>
                  <div className="lw3-fix-price">
                    From {s.tiers[0].price} plus HST · <Link href={servicePath(s.slug)}>{f.seeOptions}</Link>
                  </div>
                </div>
              </div>
            )
          })}
          <div className="lw3-under">
            <p>{f.tools}</p>
            <p>{f.bill}</p>
            <p className="lw3-under-lead">
              {f.notSure.before} <a href="#call">{f.notSure.link}</a> {f.notSure.after}
            </p>
          </div>
          <div className="lw-picker">
            <div className="lw-display" style={{ fontSize: 24, fontWeight: 400 }}>{f.pickerH}</div>
            <div className="lw-picker-grid">
              {f.picker.map((p) => <Link key={p.q} href={p.to} className="lw-picker-item">{p.q}</Link>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Between "Who we help" and "How it goes": the after picture. Its only job is to make the outcome wanted.
export function AfterV3() {
  const a = home.after
  return (
    <section className="lw-section lw3-after">
      <div className="lw-hand lw3-after-hand">{a.hand}</div>
      <p className="lw-display lw-statement">{a.text}</p>
    </section>
  )
}

// 5. How it goes: three text cards.
export function StepsV3() {
  const st = home.steps
  return (
    <section id="how" className="lw-section is-blush" style={{ minHeight: 640 }}>
      <div style={{ paddingTop: 70 }}>
        <h2 className="lw-display lw-h2" style={{ marginBottom: 40 }}><Underlined>{st.h2}</Underlined></h2>
        <div className="lw-steps">
          {st.items.map((s) => (
            <div key={s.n} className="lw-step" style={{ transform: `rotate(${s.tilt}deg)` }}>
              <div className="lw-hand lw-muted" style={{ fontSize: 22 }}>{s.hand}</div>
              <h3 className="lw-step-title"><b className="lw-pop-text">{s.n}</b>{s.title}</h3>
              <div style={{ fontSize: 15, lineHeight: '23px', color: 'var(--ink-muted)' }}>{s.text}</div>
            </div>
          ))}
          <Arrow left="calc(33.33% - 34px)" />
          <Arrow left="calc(66.66% - 34px)" />
        </div>
      </div>
    </section>
  )
}

// 6. Who you'll deal with: Nyah, the team, the price promise, the work and two quote slots.
export function AboutV3() {
  const a = home.about
  return (
    <section id="about" className="lw-section is-pale" style={{ minHeight: 720 }}>
      <div className="lw-about">
        <Polaroid caption={a.photoCaption} tilt={-2.5} ratio="4 / 5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={stock('karavan-nyah', 600, 750)} alt="" loading="lazy" />
        </Polaroid>
        <div className="lw3-about-words">
          <h2 className="lw-display" style={{ fontSize: 'clamp(34px, 4.4vw, 56px)', lineHeight: 1.04 }}>
            <Underlined>{a.h2}</Underlined>
          </h2>
          <p className="lw3-founder">{a.founder}</p>
          <p>{a.team}</p>
          <p><strong>{a.priceLead}</strong> {a.price}</p>
        </div>
      </div>

      <div className="lw-worklist-v2">
        <div className="lw-mono lw-muted">{a.workLabel}</div>
        <div className="lw-work-list">
          {a.work.map((w) => (
            <div key={w.what} className="lw-work-item">{w.what}<small>{w.how}</small></div>
          ))}
        </div>
        <div className="lw-quotes">
          {a.quotes.map((q) => (
            <div key={q.text} className="lw-quote">
              &ldquo;{q.text}&rdquo;
              <div className="lw-mono lw-muted" style={{ marginTop: 12 }}>{q.who}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// 7. Questions.
export function FaqV3() {
  const q = home.faq
  return (
    <section id="faq" className="lw-section" style={{ minHeight: 640 }}>
      <div className="lw-faq">
        <h2 className="lw-display lw-h2">{q.h2} <Underlined>{q.h2Mark}</Underlined></h2>
        <div>
          {q.items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

// Footer: the real pages and the legal links.
export function FooterV3() {
  const links = [...home.nav, ...home.footer.legal]
  return (
    <footer className="lw-footer">
      <div>{home.footer.line}</div>
      <div>
        {links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
      </div>
    </footer>
  )
}
