import { Arrow, Check, Circled, Photo, Underlined } from './marks'

// Sections 4 to 8 of the Light Warm homepage (design/design-handoff.md).
// Anything in [brackets] is a placeholder Nyah fills in. Nothing in brackets ships.

// Problem first, service second. Handover and support is a line under every row, not a row.
const fixes = [
  { title: 'Connect the tools you already use', line: 'Your booking app, your invoicing, your inbox, your marketing tools: we make them talk to each other, so nothing gets retyped and nothing gets missed.', tilt: -3 },
  { title: 'Websites and web apps', line: 'One page that says what you do and how to book. Booking, payment or log-in when you need it.', tilt: 2 },
  { title: 'Custom software', line: 'When nothing off the shelf fits how you work, we build it around your shop. You own it.', tilt: -2 },
  { title: "One screen that shows what's happening", line: 'Sales, bookings, money owed, stock: the numbers you check every morning, in one place, up to date.', tilt: 3 },
  { title: "A straight answer on what's worth automating", line: 'Twenty minutes on a call, then a one-page written plan: what to fix first, what it costs, what to leave alone. Yours whether or not you hire us.', tilt: -2 },
]

export function Fix() {
  return (
    <section id="fix" className="lw-section" style={{ minHeight: 760 }}>
      <div className="lw-fix">
        <div>
          <h2 className="lw-display lw-h2">
            <Underlined>What we fix.</Underlined>
          </h2>
          <div className="lw-hand" style={{ fontSize: 28, color: 'var(--teal-ink)', transform: 'rotate(-3deg)', marginTop: 14, display: 'inline-block' }}>
            the slow stuff →
          </div>
        </div>
        <div>
          {fixes.map((f) => (
            <div key={f.title} className="lw-fix-row">
              <Photo label="[ photo ]" tilt={f.tilt} />
              <div>
                <div className="lw-fix-title">
                  <Check />
                  <span>{f.title}</span>
                </div>
                <div className="lw-fix-line">{f.line}</div>
                <div className="lw-mono lw-muted" style={{ marginTop: 4, paddingLeft: 40 }}>From [YOUR PRICE] · about [X weeks] · plain-words training, and we stay on call after launch</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const steps = [
  { n: '1', title: 'Tell us the slow part', line: 'A 30-minute call. You describe what eats your week, in your own words.', tilt: -1 },
  { n: '2', title: 'We build it', line: 'We make the software and show you progress every week.', tilt: 0.8 },
  { n: '3', title: 'Check it, make it yours', line: 'You review it, we adjust it, and we teach your team to use it.', tilt: -0.6 },
]

export function Steps() {
  return (
    <section id="how" className="lw-section is-blush" style={{ minHeight: 720 }}>
      <div style={{ paddingTop: 70 }}>
        <h2 className="lw-display lw-h2" style={{ marginBottom: 40 }}>
          <Underlined>How it works.</Underlined>
        </h2>
        <div className="lw-steps">
          {steps.map((s) => (
            <div key={s.n} className="lw-step" style={{ transform: `rotate(${s.tilt}deg)` }}>
              <div className="lw-photo-box">[ photo ]</div>
              <div className="lw-step-title"><b>{s.n}</b>{s.title}</div>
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

// Work we've built: capability lines, no client names, no places (positioning.md).
const work = [
  { what: 'A shop that sells and services equipment.', how: 'One system for stock across two locations, quotes, invoices, tax reports and payroll, with separate access for the owner, the floor and the accountant.' },
  { what: 'A restaurant.', how: 'An ordering app for customers, a driver app, a kitchen screen that updates live, card payments, published to the app stores, with backups in place.' },
  { what: "A manufacturer's website that does a job.", how: 'Customers type a code to confirm a product is genuine and find a nearby stockist.' },
  { what: 'A five-villa holiday rental brand (our own).', how: 'Direct booking, one page per property, search listings that bring guests without paying an agency.' },
]

export function Work() {
  return (
    <section id="work" className="lw-section" style={{ minHeight: 640 }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 32, paddingTop: 30 }}>
        <div className="lw-mono lw-muted">Work we&apos;ve built</div>
        <div className="lw-display" style={{ fontSize: 'clamp(30px, 4vw, 50px)', lineHeight: 1.08 }}>
          Our engineers have spent 14+ years building the systems small businesses run on.
        </div>
        <div className="lw-work-list">
          {work.map((w) => (
            <div key={w.what} className="lw-work-item">
              {w.what}
              <small>{w.how}</small>
            </div>
          ))}
        </div>
        <div className="lw-quotes">
          <div className="lw-quote">
            &ldquo;[A real sentence from a real client, with their name and town.]&rdquo;
            <div className="lw-mono lw-muted" style={{ marginTop: 12 }}>[NAME] · [BUSINESS] · [TOWN]</div>
          </div>
          <div className="lw-quote">
            &ldquo;[A second quote. Short and specific.]&rdquo;
            <div className="lw-mono lw-muted" style={{ marginTop: 12 }}>[NAME] · [BUSINESS] · [TOWN]</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="lw-section is-pale" style={{ minHeight: 720 }}>
      <div className="lw-about">
        <Photo label="[ photo of you, at work. Real, not stock. ]" tilt={-2.5} />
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
                <tr><td>Automate one workflow</td><td className="lw-muted">[2 to 6 weeks]</td><td>[YOUR RANGE]</td></tr>
                <tr><td>Website with booking</td><td className="lw-muted">[3 to 8 weeks]</td><td>[YOUR RANGE]</td></tr>
                <tr><td>Custom software</td><td className="lw-muted">[6 to 12 weeks]</td><td>[YOUR RANGE]</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

const faqs = [
  { q: 'Do I have to learn new software?', a: 'No. We build around how your team already works.' },
  { q: 'Do you use AI?', a: 'Yes, where it saves you time, and we tell you exactly where. A person on our team reviews everything it produces first. Never to talk to your customers without a person behind it.' },
  { q: 'Do you work with US businesses?', a: 'Yes. We are right across the border and quote in USD.' },
  { q: 'Who owns what you build?', a: 'You do. The site, the accounts, the code.' },
]

export function Faq() {
  return (
    <section id="faq" className="lw-section" style={{ minHeight: 640 }}>
      <div className="lw-faq">
        <h2 className="lw-display lw-h2">
          Questions <Underlined>owners ask.</Underlined>
        </h2>
        <div>
          {faqs.map((f) => (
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
