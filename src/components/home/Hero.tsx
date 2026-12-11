import { Circled } from './marks'
import { RightNow } from './RightNow'

// One button phrase everywhere on the page (design-handoff.md, fix 2).
// d98, Nyah, 10 Dec 2026: 'Book a 20-minute call' on every page (was 'Book a free call'; she dislikes the word free).
export const CTA = 'Book a 20-minute call'
const PROMISE = '20 minutes. No pitch. A founder joins.'

// v2 nav: friendlier wording, one sticky bar, a real phone menu (no JavaScript: a <details>).
export function NavV2() {
  const links = [
    ['#fix', 'Where to start'],
    ['#how', 'How it goes'],
    ['#about', 'Work'],
    ['#faq', 'Questions'],
  ]
  return (
    <nav className="lw-nav" aria-label="Main">
      <a href="#top" className="lw-mark" aria-label="Karavan Hub, home">K</a>
      <div className="lw-menu">
        {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        <a href="#call" className="lw-btn is-small">{CTA}</a>
        <details className="lw-menu-mobile">
          <summary aria-label="Open menu">Menu</summary>
          <div className="lw-menu-sheet">
            {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </div>
        </details>
      </div>
    </nav>
  )
}

// Hero B: FINAL's rhythm (centred, one italic emphasis, promise under the button, Right-now line) on Light Warm's teal.
export function HeroCentred() {
  return (
    <section id="top" className="lw-section is-teal lw-hero is-centred">
      <div className="lw-hero-bg" aria-hidden="true" />
      <div className="lw-hero-sheen" aria-hidden="true" />
      <div className="lw-hero-centre">
        <p className="lw-mono lw-kicker">Niagara, Ontario · software and automation for small business</p>
        <h1 className="lw-display lw-hero-h1">
          You don&apos;t need AI. You need your <em className="lw-pop-text">Tuesday afternoons</em> back.
        </h1>
        <p className="lw-hero-lead is-centred">
          We&apos;re a small software team in Niagara. We fix the one thing quietly eating your week, and we&apos;ll tell you plainly when the answer isn&apos;t AI at all.
        </p>
        <div className="lw-hero-action">
          <a href="#call" className="lw-btn">{CTA}</a>
          <span className="lw-mono lw-promise">{PROMISE}</span>
        </div>
        <RightNow onTeal />
      </div>
    </section>
  )
}

export { PROMISE }

export function Nav() {
  return (
    <nav className="lw-nav" aria-label="Main">
      <a href="#top" className="lw-mark" aria-label="Karavan Hub, home">K</a>
      <div className="lw-menu">
        <a href="#top">Home</a>
        <a href="#fix">What we fix</a>
        <a href="#price">Pricing</a>
        <a href="#faq">FAQ</a>
        <a href="#call" className="lw-btn is-small">{CTA}</a>
      </div>
    </nav>
  )
}

export function Hero({ v2 = false }: { v2?: boolean }) {
  return (
    <section id="top" className="lw-section is-teal lw-hero">
      <div className="lw-hero-bg" aria-hidden="true" />
      <div className="lw-hero-sheen" aria-hidden="true" />

      {/* Props: a tilted invoice and two sticky notes. Replaced by a real photo when there is one. */}
      <div className="lw-hero-invoice" aria-hidden="true">
        <div className="lw-mono" style={{ color: '#6A645A', fontSize: 12 }}>Invoice #4471</div>
        <div style={{ marginTop: 28, display: 'grid', gap: 18 }}>
          {[92, 80, 88, 60, 84, 70].map((w) => (
            <div key={w} className="line" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
      <div className="lw-note" aria-hidden="true" style={{ left: '55%', top: '30%', transform: 'rotate(-6deg)', background: 'var(--peach)', textDecoration: 'line-through', textDecorationThickness: 2 }}>
        retyped twice, 3 hrs a week
      </div>
      <div className="lw-note" aria-hidden="true" style={{ right: '7%', top: '56%', transform: 'rotate(4deg)', background: 'var(--mint-soft)' }}>
        we&apos;ll do the typing
      </div>
      <div className="lw-mono lw-hero-photo-note" aria-hidden="true">
        [ hero photo: real paperwork on a real counter,<br />natural light, shot by you ]
      </div>

      <div className="lw-hero-copy">
        <h1 className="lw-display lw-hero-h1">
          The slow part of your week, <Circled stroke="var(--mint)">handled.</Circled>
        </h1>
        <p className="lw-hero-lead">
          Meet Karavan Hub. A Canadian software team for owners in Niagara, the GTA and Buffalo. We build the systems that give you your time back, cut the mistakes, bring in customers, and stop you paying for tools you don&apos;t need.
        </p>
      </div>

      <div className="lw-hero-cta">
        <span className="lw-mono">{v2 ? PROMISE : 'Replies within one business day'}</span>
        <a href="#call" className="lw-btn">{CTA}</a>
      </div>
      {v2 && <div className="lw-hero-rightnow"><RightNow onTeal /></div>}
    </section>
  )
}

// v2: the two statements merged into one.
export function Statement() {
  return (
    <section className="lw-section" style={{ minHeight: 520, padding: 0 }}>
      <div className="lw-texture" aria-hidden="true" />
      <div className="lw-inner" style={{ minHeight: 520, display: 'grid', placeItems: 'center', textAlign: 'center', padding: '40px 44px' }}>
        <p className="lw-display lw-statement" style={{ lineHeight: 1.2 }}>
          In this age of AI, we still use AI. <Circled><i>A real person</i></Circled> checks every piece before it reaches you.
        </p>
      </div>
      <div className="lw-tag">
        <div className="lw-hand" style={{ fontSize: 30, lineHeight: 1 }}>Free call</div>
        <div className="lw-mono lw-muted" style={{ marginTop: 4 }}>30 minutes · no pitch</div>
      </div>
    </section>
  )
}

export function Statements() {
  return (
    <>
      <section className="lw-section" style={{ minHeight: 560, display: 'grid', placeItems: 'center', textAlign: 'center' }}>
        <p className="lw-display lw-statement">
          Owners should spend their evenings with their families,{' '}
          <span className="lw-underline">
            not retyping invoices.
            <svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="var(--teal-ink)" strokeWidth="3" strokeLinecap="round">
              <path vectorEffect="non-scaling-stroke" d="M2 8 C40 2 90 11 150 5 S262 8 298 3" />
            </svg>
          </span>
        </p>
      </section>

      <section className="lw-section" style={{ minHeight: 600, padding: 0 }}>
        <div className="lw-texture" aria-hidden="true" />
        <div className="lw-inner" style={{ minHeight: 600, display: 'grid', placeItems: 'center', textAlign: 'center', padding: '40px 44px' }}>
          <p className="lw-display lw-statement" style={{ lineHeight: 1.2 }}>
            In this age of AI, we still use AI. <Circled><i>A real person</i></Circled> checks every piece before it reaches you.
          </p>
        </div>
        <div className="lw-tag">
          <div className="lw-hand" style={{ fontSize: 30, lineHeight: 1 }}>Free call</div>
          <div className="lw-mono lw-muted" style={{ marginTop: 4 }}>30 minutes · no pitch</div>
        </div>
      </section>
    </>
  )
}
