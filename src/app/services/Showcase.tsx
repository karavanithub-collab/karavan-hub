'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { Block } from './words'

// One quiet close-up of the same plant behind each example (Kaboompics shoot 27826 to 27845; Nyah, 14 Dec:
// "Yes, keep and download"). Our own copies; nothing loads from outside.
const LEAF: Record<string, string> = {
  websites: '/images/services/leaf-websites.jpg', // 27835
  automation: '/images/services/leaf-automation.jpg', // 27834
  software: '/images/services/leaf-software.jpg', // 27832
  security: '/images/services/leaf-security.jpg', // 27831
  consulting: '/images/services/leaf-consulting.jpg', // 27827
}

// Round 3 (11 Dec; Nyah, with three Cohere pictures: "we want to show some really good examples that will actually
// convert and highlight pain and solution"). Cohere's own pattern: one large example on the left, the list on the
// right, and a tap changes the example. Here the example floats over a leaf photo (one shoot for all five), the
// owner's line is the peach sticky note ("before"), and the drawn screen is what we build ("after").
// Every screen is an example and says so; no business is named and no result is claimed. Words in them are drafts.

function Tick() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 23 C10 26 13 30 16 33 C20 22 27 13 35 7" />
    </svg>
  )
}

const pen = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
function Draw({ what }: { what: 'flame' | 'wrench' | 'house' | 'tick' | 'phone' | 'lock' | 'page' }) {
  const d = {
    flame: 'M16 4 C18 10 25 13 24 21 C23 27 19 29 16 29 C12 29 8 26 8 21 C8 17 11 15 12 11 C14 13 15 14 15 16 C17 12 15 8 16 4 Z',
    wrench: 'M22 5 C18 5 15 9 17 13 L6 24 C5 26 7 28 9 27 L20 16 C24 18 28 14 27 10 L23 14 L19 13 L18 9 Z',
    house: 'M5 16 L16 6 L27 16 M8 14 L8 26 L24 26 L24 14 M14 26 L14 19 L19 19 L19 26',
    tick: 'M6 17 C9 19 11 22 13 25 C16 17 21 10 27 6',
    phone: 'M10 5 C8 5 6 7 7 10 C9 17 15 23 22 25 C25 26 27 24 27 22 L22 19 L19 21 C16 20 12 16 11 13 L13 10 Z',
    lock: 'M9 15 L23 15 L23 27 L9 27 Z M12 15 L12 11 C12 6 20 6 20 11 L20 15 M16 20 L16 23',
    page: 'M9 4 L20 4 L25 9 L25 28 L9 28 Z M20 4 L20 9 L25 9 M12 15 L21 15 M12 19 L21 19 M12 23 L18 23',
  }[what]
  return <svg className="lw-sx-draw" viewBox="0 0 32 32" aria-hidden="true" {...pen}><path d={d} /></svg>
}

function Screen({ id }: { id: string }) {
  // Round 6 (Nyah: "the website example should look like an example"): a small browser window with a real page in it.
  if (id === 'websites') return (
    <div className="lw-sx-screen is-site" data-ex="websites">
      <div className="lw-sx-chrome" aria-hidden="true"><i /><i /><i /><span>yourbusiness.ca</span></div>
      <div className="lw-sx-sitenav"><b><span className="lw-sx-dot" aria-hidden="true" />Plumbing and Heating</b><span>Services</span><span>Reviews</span><span className="lw-sx-pill">Call now</span></div>
      <div className="lw-sx-sitehero">
        <span className="lw-sx-heroart"><Draw what="flame" /></span>
        <p className="lw-sx-h lw-display">No heat? We can be there today.</p>
        <p className="lw-sx-sitesub">Open until 6:00 · Furnaces, boilers and water heaters</p>
        <span className="lw-sx-btn">Call now</span>
      </div>
      <ul className="lw-sx-sitecards" aria-hidden="true"><li><Draw what="wrench" />Repairs</li><li><Draw what="house" />Installs</li><li>Yearly check</li></ul>
      <ul className="lw-sx-ticks"><li><Tick />Found on Google</li><li><Tick />Reads well on a phone</li><li><Tick />One tap to call</li></ul>
    </div>
  )
  if (id === 'automation') return (
    <div className="lw-sx-screen" data-ex="automation">
      <div className="lw-sx-bar">Messages<span className="lw-sx-right">Tue 2:14 pm</span></div>
      <p className="lw-sx-chip"><Draw what="phone" />Missed call · 2:14 pm</p>
      <ol className="lw-sx-thread">
        <li className="is-us">This is an automatic text. Sorry we missed your call. A person will ring you back today, or you can reply here.</li>
        <li className="is-them">Can I book Thursday at 3:30?</li>
      </ol>
      <ul className="lw-sx-ticks"><li><Tick />Sent in seconds</li><li><Tick />Added to the calendar</li><li><Tick />Typed once</li></ul>
    </div>
  )
  if (id === 'software') return (
    <div className="lw-sx-screen" data-ex="software">
      <div className="lw-sx-bar">This Month at a Glance<span className="lw-sx-right">Owner</span></div>
      <ul className="lw-sx-nums">
        <li><strong>42</strong>jobs booked</li><li><strong>31</strong>invoices sent</li><li><strong>27</strong>paid</li>
      </ul>
      <div className="lw-sx-bars" aria-hidden="true"><i style={{ height: '46%' }} /><i style={{ height: '62%' }} /><i style={{ height: '54%' }} /><i style={{ height: '78%' }} /><i style={{ height: '70%' }} /><i style={{ height: '92%' }} /></div>
      <ul className="lw-sx-ticks"><li><Tick />One screen</li><li><Tick />Each person sees their part</li></ul>
    </div>
  )
  if (id === 'security') return (
    <div className="lw-sx-screen" data-ex="security">
      <div className="lw-sx-bar"><Draw what="lock" />Your Security Check<span className="lw-sx-right">Page 1 of 1</span></div>
      <ul className="lw-sx-rows">
        <li><span>Backup<small>Tested on the day. It works.</small></span><em className="is-fine">Fine</em></li>
        <li><span>Two-step sign-in<small>On for 3 of 5 accounts.</small></span><em>To fix</em></li>
        <li><span>Old staff logins<small>2 are still open.</small></span><em>To fix</em></li>
        <li><span>Email scam settings<small>On, and set up well.</small></span><em className="is-fine">Fine</em></li>
      </ul>
    </div>
  )
  return (
    <div className="lw-sx-screen" data-ex="consulting">
      <div className="lw-sx-bar"><Draw what="page" />Your Plan<span className="lw-sx-right">In writing</span></div>
      <ol className="lw-sx-plan">
        <li><b>Fix first</b>Missed calls get a text back.</li>
        <li><b>Then</b>Invoices send themselves.</li>
        <li><b>Leave alone</b>Your booking system. It works.</li>
      </ol>
      <ul className="lw-sx-ticks"><li><Tick />Each step with its price</li><li><Tick />Yours to keep</li></ul>
    </div>
  )
}

function Stage({ b }: { b: Block }) {
  return (
    <figure className="lw-sx-stage">
      <div className="lw-sx-photo is-abstract is-bg-leaf" data-leaf={b.id}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LEAF[b.id]} alt="" />
        <p className="lw-hand lw-sx-note"><span className="sr-only">What owners tell us: </span>{b.pain}</p>
        <Screen id={b.id} />
      </div>
      <figcaption className="lw-hand lw-sx-cap">an example</figcaption>
    </figure>
  )
}

export function Showcase({ blocks }: { blocks: Block[] }) {
  const [open, setOpen] = useState(blocks[0].id)
  // The price list at the top links to #websites, #automation ...: open that one.
  useEffect(() => {
    const go = () => { const h = window.location.hash.slice(1); if (blocks.some((b) => b.id === h)) { setOpen(h); requestAnimationFrame(() => document.getElementById(h)?.scrollIntoView({ block: 'start' })) } }
    go()
    window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
  }, [blocks])
  // Fetch the other leaf photos ahead, so a tap never shows an empty frame.
  useEffect(() => { Object.values(LEAF).forEach((src) => { const im = new Image(); im.src = src }) }, [])
  // Phones and tablets (Nyah, 14 Dec: "I have to scroll up again to look at it"): the row above closes when another
  // opens, so the page used to slide and leave the reader in the middle of the new one. Bring its name to the top.
  const pick = (id: string) => {
    setOpen(id)
    if (!window.matchMedia('(max-width: 900px)').matches) return
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const el = document.getElementById(id)
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 84, behavior: 'auto' })
    }))
  }
  const now = blocks.find((b) => b.id === open) ?? blocks[0]
  return (
    <div className="lw-sx">
      <div className="lw-sx-left"><Stage b={now} /></div>
      <ul className="lw-sx-list">
        {blocks.map((b) => {
          const on = b.id === open
          return (
            <li key={b.id} id={b.id} className={on ? 'is-open' : undefined}>
              <h2 className="lw-sx-name">
                <button type="button" aria-expanded={on} aria-controls={`${b.id}-more`} onClick={() => pick(b.id)}>
                  <span className="lw-sx-nm"><span className="lw-display">{b.name}</span><span className="lw-sx-from">from {b.from}</span></span>
                  <span className="lw-sx-plus" aria-hidden="true" />
                </button>
              </h2>
              <div id={`${b.id}-more`} className="lw-sx-more" hidden={!on}>
                {/* Phones: the example sits inside the open row. */}
                <div className="lw-sx-inrow"><Stage b={b} /></div>
                <p className="lw-sx-does">{b.does}</p>
                <p className="lw-sx-price"><strong>From {b.from}, plus HST.</strong> {b.monthly}</p>
                {b.proof && (
                  <Link href="/work" className="lw-sx-proof" aria-label={`Work we’ve built: ${b.proof.who}. See the work.`}>
                    <span className="lw-sx-proof-k">Work we’ve built</span>
                    {b.proof.big && <span className="lw-sx-proof-big lw-display">{b.proof.big} <small>{b.proof.unit}</small></span>}
                    <span className="lw-sx-proof-who">{b.proof.who}</span>
                    <span className="lw-sx-proof-line">{b.proof.line}</span>
                    <span className="lw-sx-proof-go">See the work</span>
                  </Link>
                )}
                {b.link.href.startsWith('#')
                  ? <a href={b.link.href} className="lw-sx-go">{b.link.label}</a>
                  : <Link href={b.link.href} className="lw-sx-go">{b.link.label}</Link>}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
