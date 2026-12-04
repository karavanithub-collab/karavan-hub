import { Arrow, Check, Circled, Polaroid, Underlined } from './marks'
import { CTA } from './Hero'

// v2 sections (the seven-section wireframe). Stock photos stand in until Nyah shoots the real ones;
// each caption says what the real photo should be. Anything in [brackets] is a placeholder.

// Stable placeholder stock photos. Replace the src with real photos; keep the frame and caption.
const stock = (seed: string, w = 600, h = 450) => `https://picsum.photos/seed/${seed}/${w}/${h}`

const fixes = [
  { n: '01', title: 'Connect the tools you already use', line: 'Your booking app, your invoicing, your inbox, your marketing tools: we make them talk to each other, so nothing gets retyped and nothing gets missed.', cap: 'the three apps that never talked', seed: 'karavan-fix-1', tilt: -2 },
  { n: '02', title: 'Websites and web apps', line: 'One page that says what you do and how to book. Booking, payment or log-in when you need it.', cap: 'a site that books the job', seed: 'karavan-fix-2', tilt: 1.5 },
  { n: '03', title: 'Custom software', line: 'When nothing off the shelf fits how you work, we build it around your shop. You own it.', cap: 'built around the counter, not the other way', seed: 'karavan-fix-3', tilt: -1.5 },
  { n: '04', title: "One screen that shows what's happening", line: 'Sales, bookings, money owed, stock: the numbers you check every morning, in one place, up to date.', cap: 'Tuesday 8 am, one look', seed: 'karavan-fix-4', tilt: 2 },
  { n: '05', title: "A straight answer on what's worth automating", line: 'Twenty minutes on a call, then a one-page written plan: what to fix first, what it costs, what to leave alone. Yours whether or not you hire us.', cap: 'the plan, before any money changes hands', seed: 'karavan-fix-5', tilt: -2.5 },
]

const picker = [
  { q: 'My phone rings when I can’t answer it', to: '#fix' },
  { q: 'I retype the same thing into three places', to: '#fix' },
  { q: 'My website doesn’t bring anyone in', to: '#fix' },
  { q: 'I don’t know what’s worth automating', to: '#call' },
]

export function FixV2() {
  return (
    <section id="fix" className="lw-section" style={{ minHeight: 760 }}>
      <div className="lw-fix">
        <div>
          <h2 className="lw-display lw-h2"><Underlined>What we fix.</Underlined></h2>
          <div className="lw-hand" style={{ fontSize: 28, color: 'var(--teal-ink)', transform: 'rotate(-3deg)', marginTop: 14, display: 'inline-block' }}>the slow stuff →</div>
        </div>
        <div>
          {fixes.map((f) => (
            <div key={f.n} className="lw-fix-row is-v2">
              <Polaroid caption={f.cap} tilt={f.tilt} ratio="4 / 3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={stock(f.seed)} alt="" loading="lazy" />
              </Polaroid>
              <div>
                <div className="lw-fix-title">
                  <span className="lw-mono lw-num">{f.n}</span>
                  <span>{f.title}</span>
                </div>
                <div className="lw-fix-line">{f.line}</div>
                <div className="lw-mono lw-muted" style={{ marginTop: 4, paddingLeft: 40 }}>From [YOUR PRICE] · about [X weeks] · plain-words training, and we stay on call after launch</div>
              </div>
            </div>
          ))}
          <div className="lw-picker">
            <div className="lw-display" style={{ fontSize: 24, fontWeight: 400 }}>Not sure where to start?</div>
            <div className="lw-picker-grid">
              {picker.map((p) => <a key={p.q} href={p.to} className="lw-picker-item">{p.q}</a>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const steps = [
  { n: '1', title: 'Tell us the slow part', line: 'A 30-minute call. You describe what eats your week, in your own words.', cap: 'the call, kitchen table', seed: 'karavan-step-1', tilt: -1 },
  { n: '2', title: 'We build it', line: 'We make the software and show you progress every week.', cap: 'week two, first look', seed: 'karavan-step-2', tilt: 0.8 },
  { n: '3', title: 'Check it, make it yours', line: 'You review it, we adjust it, and we teach your team to use it.', cap: 'handover, your counter', seed: 'karavan-step-3', tilt: -0.6 },
]

// /v2 keeps the polaroids exactly as Nyah saw them. /v3 (textOnly) is iteration 1.
export function StepsV2({ textOnly = false }: { textOnly?: boolean }) {
  return (
    <section id="how" className="lw-section is-blush" style={{ minHeight: 720 }}>
      <div style={{ paddingTop: 70 }}>
        <h2 className="lw-display lw-h2" style={{ marginBottom: 40 }}><Underlined>How it goes.</Underlined></h2>
        <div className="lw-steps">
          {steps.map((s) => (
            <div key={s.n} className="lw-step" style={{ transform: `rotate(${s.tilt}deg)` }}>
              {textOnly ? (
                <div className="lw-hand lw-muted" style={{ fontSize: 22 }}>{s.cap}</div>
              ) : (
                <Polaroid caption={s.cap} tilt={0} ratio="4 / 3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={stock(s.seed)} alt="" loading="lazy" />
                </Polaroid>
              )}
              <div className="lw-step-title"><b className="lw-pop-text">{s.n}</b>{s.title}</div>
              <div style={{ fontSize: 15, lineHeight: '23px', color: 'var(--ink-muted)' }}>{s.line}</div>
            </div>
          ))}
          <Arrow left="calc(33.33% - 34px)" />
          <Arrow left="calc(66.66% - 34px)" />
        </div>
      </div>
    </section>
  )
}

const work = [
  { what: 'A shop that sells and services equipment.', how: 'One system for stock across two locations, quotes, invoices, tax reports and payroll, with separate access for the owner, the floor and the accountant.' },
  { what: 'A restaurant.', how: 'An ordering app for customers, a driver app, a kitchen screen that updates live, card payments, published to the app stores, with backups in place.' },
  { what: "A manufacturer's website that does a job.", how: 'Customers type a code to confirm a product is genuine and find a nearby stockist.' },
  { what: 'A five-villa holiday rental brand (our own).', how: 'Direct booking, one page per property, search listings that bring guests without paying an agency.' },
]

// About + work + pricing in one place: every trust signal together.
export function AboutV2() {
  return (
    <section id="about" className="lw-section is-pale" style={{ minHeight: 720 }}>
      <div className="lw-about">
        <Polaroid caption="Nyah, at work. Real, not stock." tilt={-2.5} ratio="4 / 5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={stock('karavan-nyah', 600, 750)} alt="" loading="lazy" />
        </Polaroid>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <h2 className="lw-display" style={{ fontSize: 'clamp(34px, 4.4vw, 56px)', lineHeight: 1.04 }}>
            Hi, I&apos;m Nyah. You get <Circled><span style={{ whiteSpace: 'nowrap' }}>a price in writing</span></Circled> before we start.
          </h2>
          <p className="lw-muted" style={{ margin: 0, fontSize: 16, lineHeight: '25px', maxWidth: 480 }}>
            [Why you started Karavan Hub, in two sentences.] You talk to me on the free call, not to a salesperson. Quoted in CAD or USD.
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table id="price" className="lw-price">
              <tbody>
                <tr><td>Connect your tools</td><td className="lw-muted">[2 to 6 weeks]</td><td>[YOUR RANGE]</td></tr>
                <tr><td>Website with booking</td><td className="lw-muted">[3 to 8 weeks]</td><td>[YOUR RANGE]</td></tr>
                <tr><td>Custom software or a dashboard</td><td className="lw-muted">[6 to 12 weeks]</td><td>[YOUR RANGE]</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="lw-worklist-v2">
        <div className="lw-mono lw-muted">Work we&apos;ve built</div>
        <div className="lw-work-list">
          {work.map((w) => (
            <div key={w.what} className="lw-work-item">{w.what}<small>{w.how}</small></div>
          ))}
        </div>
        <div className="lw-quotes">
          <div className="lw-quote">&ldquo;[A real sentence from a real client, with their name and town.]&rdquo;<div className="lw-mono lw-muted" style={{ marginTop: 12 }}>[NAME] · [BUSINESS] · [TOWN]</div></div>
          <div className="lw-quote">&ldquo;[A second quote. Short and specific.]&rdquo;<div className="lw-mono lw-muted" style={{ marginTop: 12 }}>[NAME] · [BUSINESS] · [TOWN]</div></div>
        </div>
      </div>
    </section>
  )
}

// Iteration 2: a footer, so the page doesn't just stop, and the legal links exist (task w04).
export function FooterV2() {
  return (
    <footer className="lw-footer">
      <div>© 2026 Karavan Hub · Pelham, Ontario · Canadian-owned</div>
      <div>
        <a href="#fix">Where to start</a>
        <a href="#how">How it goes</a>
        <a href="#faq">Questions</a>
        <a href="/privacy-policy">Privacy</a>
        <a href="/terms-of-service">Terms</a>
      </div>
    </footer>
  )
}

export { CTA }
