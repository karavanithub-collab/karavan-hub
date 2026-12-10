'use client'
import type React from 'react'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Arrow, Circled, Underlined } from './marks'
import { CTA } from './Hero'
import { Painting, serviceScene } from '@/components/site/Examples'
import { services, serviceNames, servicePath, servicesOverview } from '@/content/services'
import { about } from '@/content/about'
import { work } from '@/content/work'
import { Doodle } from './doodles'
import { homeFaqs } from '@/content/home-faq'
import { ROUTES, BOOK_HREF, PHONE, EMAIL, TEAM_PROMISE, TEAM_BLOCK, SERVING_LINE, PRICE_LINE } from '@/content/site'

// The homepage that ships (built 26 Nov from Nyah's approved /v2 page; brought in line on 1 Dec with every decision made since):
//   name Karavan IT Hub (d05) · lilac pop (d20) · the four services as the "What We Fix" rows (d13) · the "Who We Help" band (d19)
//   capitals on headlines (d45) · the site speaks as "our team", no "Hi, I'm Nyah" (d46) · prices out of brackets (d14)
//   painted pictures in place of stock photos, no placeholder in [brackets], no number we can't back, the call is "on the phone"
//   the service rows, prices, team lines and work list are read from the same files the inner pages use, so they can never disagree.
// /v2 keeps its own files and is never changed. DESIGN.md (project folder) records the look.

// A painted picture (the same paintings the inner pages use) standing in until real photos arrive. Optional handwritten caption.
type Scene = Parameters<typeof Painting>[0]['scene']
// Pictures setting (4 Dec; on the real homepage since 5 Dec, Nyah: "Yes, do it"; the /polaroids preview page is gone): "polaroid" puts each picture back in the tilted polaroid frame
// of the design Nyah approved on 23 Oct. The live homepage still uses "painted" until she says otherwise.
export type Pictures = 'painted' | 'polaroid'
// Photos for the polaroid frames, by place: a service's slug, 'plan', 'step1' to 'step3', 'about'. A place with no photo keeps its painting.
export type Photos = Partial<Record<string, string>>
export function Art({ scene, caption, ratio = '4 / 3', polaroid = false, tilt = -2, src, pos, asShot = false, alt = '' }: { scene: Scene; caption?: string; ratio?: string; polaroid?: boolean; tilt?: number; src?: string; pos?: string; asShot?: boolean; alt?: string }) {
  if (polaroid) {
    return (
      <figure className="lw-pola" style={{ transform: `rotate(${tilt}deg)` }}>
        {/* The picture system (5 Dec): every snapshot photo is square, whatever shape the file is.
            asShot is the one exception, the large Niagara picture in the price section, which keeps its own shape and colour. */}
        <div className={`lw-pola-img${asShot ? ' is-as-shot' : ''}`} style={{ aspectRatio: asShot ? ratio : '1 / 1' }}>
          {/* Where the caption under the frame says what the picture is, the picture itself is skipped by screen readers (alt stays empty).
              In How It Goes the caption is the owner's question, so those three pictures carry a plain description (Impeccable, 7 Dec, fix 5). */}
          {src ? <img src={src} alt={alt} loading="lazy" style={pos ? { objectPosition: pos } : undefined} /> : <Painting scene={scene} />}
        </div>
        {caption && <figcaption className="lw-hand lw-pola-cap">{caption}</figcaption>}
      </figure>
    )
  }
  return (
    <figure className="lw-snap">
      <div className="lw-snap-img lw-home-art" style={{ aspectRatio: ratio }}>
        <Painting scene={scene} />
      </div>
      {caption && <figcaption className="lw-hand lw-snap-cap">{caption}</figcaption>}
    </figure>
  )
}

// Phone and email as tap-to-call / tap-to-email links once they are filled in (src/content/site.ts).
// Shows nothing while both are empty, so no placeholder can reach a visitor.
export const hasContact = Boolean(PHONE || EMAIL)
export function ContactLinks() {
  if (!hasContact) return null
  return (
    <>
      {PHONE && <a href={`tel:${PHONE.replace(/[^\d+]/g, '')}`} className="lw-contact-link">{PHONE}</a>}
      {PHONE && EMAIL && ' · '}
      {EMAIL && <a href={`mailto:${EMAIL}`} className="lw-contact-link">{EMAIL}</a>}
    </>
  )
}

// 1. Hero. The headline is the one Nyah kept on 28 Oct, with capitals (d45). The paragraph names what we build, AI included,
// then the three results the Services page leads with. Team promise and the one serving line sit under the button.
// photo: the homepage passes one (src/app/page.tsx, since 5 Dec). It replaces the drawn invoice with one large polaroid; the two notes stay.
// photoRatio and photoStyle shape and crop that photo (for example a square frame showing only the desk).
// photoLayout 'half' (d50, 5 Dec; Nyah: "A, no frame") = the photo fills the right half of the panel, edge to edge, no frame.
// Without it the hero is the tilted snapshot in the paper frame (the 5 Dec morning version).
// words 'easier' + marks (5 Dec, night, a PROPOSAL on the /home-try preview only; Nyah: "we make your business easier to run ...
// and then we highlight what easier" and "the sticky notes, they don't make any sense"): the headline she picked, three lines
// that say what easier means, and lilac marker writing on the photo in place of the sticky notes. The live page passes neither.
export function HeroHome({ photo, photoRatio, photoStyle, photoLayout, words, marks }: { photo?: string; photoRatio?: string; photoStyle?: React.CSSProperties; photoLayout?: 'half'; words?: 'easier'; marks?: boolean } = {}) {
  const big = photo && photoLayout
  return (
    <section id="top" className={`lw-section is-teal lw-hero${photo ? ' has-photo' : ''}${big ? ` is-${photoLayout}` : ''}${words ? ` is-${words}` : ''}${marks ? ' has-marks' : ''}`}>
      <div className="lw-hero-bg" aria-hidden="true" />
      <div className="lw-hero-sheen" aria-hidden="true" />

      {/* Props: a tilted invoice and two sticky notes. Replaced by a real photo when there is one. */}
      {/* With a photo, the invoice becomes the sheet of paper under it (is-under), so the frame lifts off the teal. */}
      {!big && <div className={`lw-hero-invoice${photo ? ' is-under' : ''}`} aria-hidden="true">
        <div className="lw-mono" style={{ color: '#6A645A', fontSize: 12 }}>Invoice #4471</div>
        <div style={{ marginTop: 28, display: 'grid', gap: 18 }}>
          {[92, 80, 88, 60, 84, 70].map((w) => (
            <div key={w} className="line" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>}
      {photo && (
        <figure className="lw-pola lw-hero-pola" aria-hidden="true">
          <div className="lw-pola-img" style={!big && photoRatio ? { aspectRatio: photoRatio } : undefined}>
            {marks ? (
              /* Round 7: the photo and the drawn screen share one box with the photo's own shape, so the screen stays on the monitor at every width. */
              <div className="lw-hero-stage"><img src={photo} alt="" /><HeroMarks /></div>
            ) : <img src={photo} alt="" style={big ? undefined : photoStyle} />}
          </div>
        </figure>
      )}
      {!marks && <><div className="lw-note lw-note-a" aria-hidden="true" style={{ left: '55%', top: '30%', transform: 'rotate(-6deg)', background: 'var(--peach)', textDecoration: 'line-through', textDecorationThickness: 2 }}>
        typed in twice, again
      </div>
      <div className="lw-note lw-note-b" aria-hidden="true" style={{ right: '7%', top: '56%', transform: 'rotate(4deg)', background: 'var(--peach)' }}>
        we&apos;ll do the typing
      </div></>}

      <div className="lw-hero-copy">
        {words === 'easier' ? (
          <>
            {/* Arthur's drafts, 5 Dec: the headline is Nyah's line; the three lines and the last line wait for her read. */}
            <h1 className="lw-display lw-hero-h1">
              We Make Your Business <Circled>Easier</Circled> to Run.
            </h1>
            {/* The line under the headline (d62, 6 Dec; Nyah: "A"): one moment of relief the owner can see, then the services as the how
                (Ogilvy, Schwartz, Hewitt; service names take capitals, d45). It replaces "We build Websites, Custom Software and AI
                Automation for small businesses. The calls you miss, the details you type twice, the numbers you can't find: we take that
                work off your week." Second sentence changed 6 Dec (Nyah: "C, built to do"; the old one, "...that make that every day.",
                did not make sense to her). */}
            <p className="lw-hero-lead">Close up with nothing left to type and no call left unanswered. That&rsquo;s what our Websites, Custom Software and AI Automation are built to do.</p>
          </>
        ) : (
          <>
            <h1 className="lw-display lw-hero-h1">
              The Slow Part of Your Week, <Circled>Handled.</Circled>
            </h1>
            <p className="lw-hero-lead">
              Karavan IT Hub builds websites, custom software and AI automation for small businesses. We take on the work that eats your week: the calls you miss, the details you type twice, the numbers you can&apos;t see in one place.
            </p>
          </>
        )}
        <div className="lw-hero-cta is-under">
          <a href={BOOK_HREF} className="lw-btn">{CTA}</a>
          <span className="lw-mono">{TEAM_PROMISE}</span>
          <span className="lw-p-serving">{SERVING_LINE}</span>
        </div>
      </div>
    </section>
  )
}

// Lilac marker on the top photo (proposal): words on the dark screen, an arrow to the closed laptop. Positions are a share
// of the photo box; the box shows the lower part of the photo at every width.
function HeroMarks() {
  return (
    <div className="lw-hero-marks" aria-hidden="true">
      {/* Round 5 (Nyah, 5 Dec: the screen repeated the words beside it; "it should show ... an example ... solving a pain point").
          The monitor shows the morning after: what was handled while the owner was out. Printed, like a real screen; captioned
          "An example" as on the service pages. Arthur's draft wording. */}
      <div className="lw-hm-ui">
        <p className="lw-hm-ui-head"><b>Monday, 8:00 am</b><span>While you were out</span></p>
        <ul>
          <li><span>Missed call<i>, 7:42 am</i></span><b>Texted back</b></li>
          <li><span>New booking<i> from your website</i></span><b>In the calendar</b></li>
          <li><span>Invoice for Friday&apos;s job</span><b>Sent</b></li>
        </ul>
      </div>
      <span className="lw-hm-cap">An example</span>
    </div>
  )
}

// 2. The one statement. 'A' is the line Nyah chose on 26 Nov; 'now' was the 23 Oct line and 'B' the other draft (all three critique runs
// flagged that a wary owner reads about AI second); preview with /v3?statement=A or B. AI stays answered in the FAQ.
export type StatementPick = 'now' | 'A' | 'B'
export function StatementHome({ pick = 'A' }: { pick?: StatementPick }) {
  return (
    <section className="lw-section" style={{ minHeight: 420, padding: 0 }}>
      <div className="lw-texture" aria-hidden="true" />
      <div className="lw-inner" style={{ minHeight: 420, display: 'grid', placeItems: 'center', textAlign: 'center', padding: '40px 44px' }}>
        <p className="lw-display lw-statement" style={{ lineHeight: 1.2 }}>
          {pick === 'A' ? (
            <>Every piece we build is checked by <Circled><i>a real person</i></Circled> before it reaches you.</>
          ) : pick === 'B' ? (
            <>You&apos;ll always know who built it, and <Circled><i>who to call</i></Circled> when something needs changing.</>
          ) : (
            <>In this age of AI, we still use AI. <Circled><i>A real person</i></Circled> checks every piece before it reaches you.</>
          )}
        </p>
      </div>
      {/* It looks like something to tap, so it is: it opens the booking (or the form until Calendly is in). */}
      <a href={BOOK_HREF} className="lw-tag lw-tag-link">
        <span className="lw-hand" style={{ display: 'block', fontSize: 30, lineHeight: 1 }}>Free call</span>
        <span className="lw-mono lw-muted" style={{ display: 'block', marginTop: 4 }}>20 minutes · on the phone</span>
      </a>
    </section>
  )
}

// 3. What we fix: the four services (d13), each with the headline and the short paragraph Nyah approved on its own page,
// then the consulting door (the approved "Not Sure Where to Start?" words from the Services page).
const fromPrice = (slug: string) => services.find((s) => s.slug === slug)?.tiers.find((t) => t.price)?.price

const fixCaps: Record<string, string> = {
  'websites-and-branding': 'a site that books the job',
  automation: 'the call you missed, texted back',
  'custom-software': 'Tuesday 8 am, one look',
  'security-check': 'who still has a key?', // Arthur's draft, not yet read by Nyah
}
const fixTilts = [-1.6, 1.2, -1.2, 1.6, -1.4]

const fixes: { n: string; title: string; line: string; meta: string; name: string; price: string; href: string; scene: Scene; cap: string; key: string }[] = [
  ...services.map((s, i) => ({
    n: `0${i + 1}`,
    title: s.h1,
    line: s.card,
    meta: `${serviceNames[s.slug]} · from ${fromPrice(s.slug)}`,
    name: serviceNames[s.slug],
    price: `from ${fromPrice(s.slug)}`,
    href: servicePath(s.slug),
    scene: serviceScene[s.slug] as Scene,
    cap: fixCaps[s.slug] ?? '',
    key: s.slug,
  })),
  {
    n: '05',
    title: servicesOverview.notSure.h,
    line: 'You know something needs fixing, but not what to do first or what it should cost. Start with the free call. Within three business days you get a one-page plan, yours to keep.',
    meta: `${servicesOverview.notSure.label} · the call is free`,
    name: servicesOverview.notSure.label,
    price: 'the call is free',
    href: '#call',
    scene: 'dawn',
    cap: 'the plan, before any money changes hands',
    key: 'plan',
  },
]

// The five choices (d65, 6 Dec; Nyah: "Yes, make it real"). Each is the owner's own sentence at the moment they would hire
// that one service, in the same order as the five rows, each going to its own row's page; the last goes to the call form.
// Her brief: go deeper than "our spreadsheet broke", name apps that do not connect and the age of AI. Arthur's words.
// The four choices they replace ("My phone rings when I can't answer it" and the rest) are in commit 25a163e.
// Why each line: website-copy/2026-12-06_what-we-fix-section-draft.md (in the project folder).
const picker = [
  { q: 'People look us up, then call someone else', to: servicePath('websites-and-branding') },
  { q: 'Our apps don’t talk to each other, so I type it all twice', to: servicePath('automation') },
  { q: 'I can’t see how the month is going without asking around', to: servicePath('custom-software') },
  { q: 'Someone who left can probably still get into our email', to: servicePath('security-check') },
  { q: 'Everyone says use AI. I don’t know where it would help us', to: '#call' },
]

export function FixHome({ pictures = 'painted', photos = {} }: { pictures?: Pictures; photos?: Photos }) {
  return (
    <section id="fix" className="lw-section" style={{ minHeight: 760 }}>
      <div className="lw-fix">
        {/* 5 Dec: the heading and the picker share the left side and follow the reader down the five rows on a computer. */}
        <div className="lw-fix-side">
          <h2 className="lw-display lw-h2"><Underlined>What We Fix.</Underlined></h2>
          <div className="lw-hand" style={{ fontSize: 28, color: 'var(--pop-text-on-cream)', transform: 'rotate(-3deg)', marginTop: 14, display: 'inline-block' }}>the slow stuff →</div>
          {/* 26 Nov (Nyah): the owner's problems come first, as the way in; the rows follow. */}
          <div className="lw-picker is-first">
            <div className="lw-display" style={{ fontSize: 24, fontWeight: 400 }}>Which One Sounds Like Your Week?</div>
            <div className="lw-picker-grid">
              {picker.map((p) => <Link key={p.q} href={p.to} className="lw-picker-item">{p.q}</Link>)}
            </div>
          </div>
        </div>
        <div>
          {fixes.map((f, i) => (
            <div key={f.n} className={`lw-fix-row is-v2${pictures === 'polaroid' ? ' has-pola' : ''}`}>
              {pictures === 'polaroid' ? <Art scene={f.scene} caption={f.cap} polaroid tilt={fixTilts[i]} src={photos[f.key]} /> : <Art scene={f.scene} />}
              <div>
                <h3 className="lw-fix-title">
                  <span className="lw-mono lw-num">{f.n}</span>
                  <Link href={f.href} className="lw-fix-link">{f.title}</Link>
                </h3>
                <div className="lw-fix-line">{f.line}</div>
                {/* Polaroid look (the homepage, since 5 Dec): the service's name under a lilac marker stroke, the price in plain type beside it (DESIGN.md: handwriting never carries a price). Same words as the live line. */}
                {pictures === 'polaroid' ? (
                  <div className="lw-fix-svc"><span className="lw-fix-svc-name">{f.name}</span><span className="lw-fix-svc-price">{f.price}</span></div>
                ) : (
                  <div className="lw-mono lw-muted">{f.meta}</div>
                )}
              </div>
            </div>
          ))}
          {/* The terms every row shares, said once. */}
          <p className="lw-fix-terms">
            Every job comes with a price in writing before we start and plain-words training. After launch, you can keep us on a care plan, month to month. <a href="#price">See starting prices</a>.
          </p>
        </div>
      </div>
    </section>
  )
}

// 5. How it goes (d70 words, d71 made real, 7 Dec 2026; Nyah: "Yes, keep these", then "Yes, make it real"). Her words:
// "i want to implement monadical strategy here... also cohere... building trust by anticipating the customers worries".
// So each card opens with the worry an owner has before booking, in the handwriting under the picture (as "who still has
// a key?" does in What We Fix), and the title and line answer it with facts the site already keeps. The plan is its own
// step and the owner's decision is in its title; one button closes the section. Why, and the sources:
// website-copy/2026-12-07_how-it-goes-what-it-should-hold.md (in the project folder). The words these replace are in commit d036f2e.
// scene and tilt are only used by the polaroid look (scene is the painting shown when a step has no photo).
const steps: { n: string; title: string; line: string; scene: Scene; cap: string; tilt: number; alt: string }[] = [
  { n: '1', title: 'Tell Us the Slow Part', line: 'A free 20-minute call with our team, on the phone. You tell us what eats your week. We ask how the work moves, from a customer’s first call to the paid invoice.', scene: 'morning', cap: 'what am I signing up for?', tilt: 0, alt: 'Two hands holding a phone at a table, with a laptop and a coffee beside them.' },
  { n: '2', title: 'Read the Plan, Then Decide', line: 'Within three business days you get a one‑page plan, with the price in writing. It’s yours to keep, whether you hire us or not.', scene: 'midday', cap: 'what will it cost me?', tilt: 0, alt: 'One hand holding a pen over an open notebook, the other holding the notebook, in the sun.' },
  { n: '3', title: 'We Build It, You Sign Off', line: 'If you say yes, our engineers build it, and you see progress every week. We show your team how to use it, and nothing goes live until you sign off.', scene: 'evening', cap: 'what if it’s not right?', tilt: 0, alt: 'Hands typing on a laptop at a wooden desk by a window.' },
]

export function StepsHome({ pictures = 'painted', photos = {} }: { pictures?: Pictures; photos?: Photos }) {
  return (
    <section id="how" className="lw-section is-blush">
      <div style={{ paddingTop: 70, paddingBottom: 70 }}>
        <h2 className="lw-display lw-h2" style={{ marginBottom: 40 }}><Underlined>How It Goes.</Underlined></h2>
        <div className="lw-steps">
          {steps.map((s) => (
            <div key={s.n} className="lw-step">
              {pictures === 'polaroid' && <Art scene={s.scene} caption={s.cap} polaroid tilt={s.tilt} src={photos[`step${s.n}`]} alt={s.alt} />}
              <h3 className="lw-step-title"><b className="lw-pop-text">{s.n}</b>{' '}{s.title}</h3>
              {/* Full ink, like the lines in What We Fix (Impeccable, 6 Dec: grey here read fainter than the same kind of line one section up). */}
              <div style={{ fontSize: 16, lineHeight: '25px', color: 'var(--ink)' }}>{s.line}</div>
            </div>
          ))}
          <Arrow left="calc(33.33% - 34px)" />
          <Arrow left="calc(66.66% - 34px)" />
        </div>
        {/* 7 Dec (d71): the section ended with nothing to tap. No promise line under this one: step 2 says it a few lines up. Hidden at 480px and under, where the bar at the foot of the screen already carries the button. */}
        <div className="lw-how-next"><a href={BOOK_HREF} className="lw-btn">{CTA}</a></div>
      </div>
    </section>
  )
}

// 6. Trust, together: who you deal with, the starting prices, the work.
// Team voice (d46): the lines are TEAM_BLOCK, the same ones the service and trade pages carry.
// Prices are read from the service files (d14). The work list is the About page's approved list.
// Client quotes, word for word, with the person's yes. Example: { text: 'They answered every call.', who: 'Name · Business · Town' }
const quotes: { text: string; who: string }[] = []

// TRY, 9 Dec (Nyah: "the pricelist and what we have built section needs work ... really needs to stand out"; "Yes, split it").
// Dev preview only: src/app/page.tsx passes draft outside a built site. Two sections: prices, then the work.
// The Niagara picture is untouched (same Art call as the live section). New words are Arthur's drafts: priceLead,
// priceGets and the consulting row. Everything in the work section is read from src/content/work.ts (approved Work page).
const priceLead = 'These are starting prices. After the free call you get your own price in writing.'
const priceGets: Record<string, string> = {
  'websites-and-branding': 'A website of up to three pages, your logo tidied, and a contact or quote form.',
  automation: 'One job handed to software, such as a text back for the calls you miss or invoices that chase themselves.',
  'custom-software': 'One tool built for you, such as a dashboard of today’s numbers or a quote calculator.',
  'security-check': 'A check of your logins, backups and who still has access, with a one-page report in plain words.',
}
// Set apart from the four services as the way in (Impeccable, 9 Dec). "Credited ... within 60 days" is the approved Services line.
const priceConsult = { h: 'Not Sure Which One?', text: 'Start with a written plan for your whole business: what to fix first and what each step costs. From $950, credited to any build you sign within 60 days.', link: 'How the plan works' }
// Round 2 (Nyah, 9 Dec: "just use a placeholder for now"; "a bit tentative about Aegean Escape"): the villa brand is not named
// here, as on the live homepage. Each result has a painted placeholder in the paper frame until a real picture is chosen.
// Round 3 (Nyah, 9 Dec): NySense added, without "Our Founder's Own Brand" on the homepage ("dont add founders own brand").
// The property management company and the three portfolio jobs never get a picture: they keep their drawings.
type Scn = 'dawn' | 'morning' | 'evening' | 'midday' | 'dusk'
const workTop: { name: string; kind: string; result?: string; built: string; change?: { before: string; after: string }; scene?: Scn; doodle?: 'house' | 'counter' | 'screen' | 'laptop' }[] = [
  { ...work.unnamed.items[0], doodle: 'house' },
  { ...work.cards[1], name: 'A Five-Villa Vacation Rental Brand', kind: 'Direct booking', scene: 'dawn' },
  { ...work.cards[2], kind: 'Online Shop', scene: 'morning' },
]
const workMore: { name: string; kind: string; built: string; link?: { label: string; href: string }; doodle?: 'house' | 'counter' | 'screen' | 'laptop' | 'call'; scene?: Scn }[] = [
  { name: work.cards[0].name, kind: work.cards[0].kind, built: work.cards[0].built, link: work.cards[0].link, doodle: 'call' as const },
  ...work.unnamed.items.slice(1).map((w) => ({ name: w.name, kind: w.kind, built: w.built, link: undefined as undefined | { label: string; href: string }, doodle: (w.doodle ?? 'laptop') as 'house' | 'counter' | 'screen' | 'laptop' | 'call' })),
]

// The first sentence of a result is its headline; the rest follows in plain type.
const first = (t: string) => { const m = t.match(/^(.+?[.?!])\s+([\s\S]+)$/); return m ? [m[1], m[2]] : [t, ''] }

function PriceAndWorkDraft({ pictures, photos }: { pictures: Pictures; photos: Photos }) {
  return (
    <>
      <section id="about" className="lw-section is-pale is-try" style={{ minHeight: 720 }}>
        <div className="lw-about">
          {/* Nyah, 5 Dec: "that picture and the way it was presented was perfect". Large, on the left, its own shape and colour: leave it. */}
          <Art scene="morning" caption={about.why.picture} ratio="4 / 5" polaroid={pictures === 'polaroid'} tilt={0} asShot src={pictures === 'polaroid' ? photos.about : undefined} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <h2 className="lw-display" style={{ fontSize: 'clamp(34px, 4.4vw, 56px)', lineHeight: 1.04 }}>
              You Get <Circled><span style={{ whiteSpace: 'nowrap' }}>a Price in Writing</span></Circled> Before We Start.
            </h2>
            <p className="lw-pl-lead">{priceLead}</p>
            <ul id="price" className="lw-pl">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={servicePath(s.slug)} className="lw-pl-row">
                    <span className="lw-pl-name">{serviceNames[s.slug]}</span>
                    <span className="lw-pl-price"><small>from</small> {fromPrice(s.slug)}</span>
                    <span className="lw-pl-gets">{priceGets[s.slug]}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="lw-muted" style={{ margin: 0, fontSize: 15, lineHeight: '23px' }}>
              All prices plus HST. {PRICE_LINE}<br />
              Each service has three options. <Link href={ROUTES.services} className="lw-contact-link">See the options</Link>
            </p>
            <div className="lw-pl-start">
              <h3 className="lw-display">{priceConsult.h}</h3>
              <p>{priceConsult.text} <Link href={ROUTES.services} className="lw-contact-link">{priceConsult.link}</Link></p>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="lw-section is-teal is-try">
        <div className="lw-hw">
          <div className="lw-hw-head">
            <h2 className="lw-display lw-h2">{work.h1}</h2>
          </div>
          <div className="lw-hw-top">
            {workTop.map((w) => (
              <article key={w.name} className="lw-hw-case is-words">
                {/* Round 7, 9 Dec: words only. The two "picture to come" frames could not ship; real pictures come later with Nyah's yes. */}
                <div className="lw-hw-words">
                <p className="lw-hw-kind">{w.name} · {w.kind}</p>
                <h3 className="lw-display lw-hw-result"><Link href={ROUTES.work} className="lw-hw-resultlink">{first(w.result ?? '')[0]}</Link></h3>
                {w.change && (
                  <p className="lw-hand lw-hw-change" aria-hidden="true"><s>{w.change.before}</s>
                    <svg viewBox="0 0 90 44" width="46" height="23" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 28 C28 8 56 8 80 24 M66 12 L82 24 L62 32" /></svg>
                    <span>{w.change.after}</span></p>
                )}
                {first(w.result ?? '')[1] && <p className="lw-hw-built is-also">{first(w.result ?? '')[1]}</p>}
                <p className="lw-hw-built"><b>What we built:</b> {w.built}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="lw-hw-more">
            {workMore.map((w) => (
              <div key={w.name} className="lw-hw-item">
                {w.doodle ? <div className="lw-hw-draw"><Doodle name={w.doodle} stroke="currentColor" /></div> : <div className="lw-hw-thumb"><Art scene={w.scene ?? 'evening'} polaroid tilt={0} /></div>}
                <div>
                  <h3><Link href={ROUTES.work} className="lw-hw-resultlink">{w.name}</Link></h3>
                  <p className="lw-hw-short">{w.kind}{w.link && <><span className="lw-hw-dot">{' · '}</span><a className="lw-hw-link" href={w.link.href} target="_blank" rel="noopener noreferrer">{w.link.label}<span className="lw-sr"> (opens in a new tab)</span></a></>}</p>
                  <p className="lw-hw-long">{w.built}{w.link && <>{' '}<a className="lw-hw-link" href={w.link.href} target="_blank" rel="noopener noreferrer">{w.link.label}<span className="lw-sr"> (opens in a new tab)</span></a></>}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="lw-hw-end">
            <p className="lw-hw-foot">
              <Link href={ROUTES.work} className="lw-hw-link">See what changed for each business</Link>
            </p>
            <p className="lw-hw-lead">
              {TEAM_BLOCK.paras[0]} Our engineers do the building.{' '}
              <Link href={ROUTES.about} className="lw-hw-link">{TEAM_BLOCK.link}</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export function AboutHome({ pictures = 'painted', photos = {}, draft = false }: { pictures?: Pictures; photos?: Photos; draft?: boolean }) {
  if (draft) return <PriceAndWorkDraft pictures={pictures} photos={photos} />
  return (
    <section id="about" className="lw-section is-pale" style={{ minHeight: 720 }}>
      <div className="lw-about">
        {/* Nyah, 5 Dec: "that picture and the way it was presented was perfect". Large, on the left, its own shape and colour: leave it. */}
        <Art scene="morning" caption={about.why.picture} ratio="4 / 5" polaroid={pictures === 'polaroid'} tilt={0} asShot src={pictures === 'polaroid' ? photos.about : undefined} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <h2 className="lw-display" style={{ fontSize: 'clamp(34px, 4.4vw, 56px)', lineHeight: 1.04 }}>
            You Get <Circled><span style={{ whiteSpace: 'nowrap' }}>a Price in Writing</span></Circled> Before We Start.
          </h2>
          <p className="lw-muted" style={{ margin: 0, fontSize: 16, lineHeight: '25px', maxWidth: 480 }}>
            {TEAM_BLOCK.paras[0]} Our engineers do the building.{' '}
            <Link href={ROUTES.about} className="lw-contact-link">{TEAM_BLOCK.link}</Link>
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table id="price" className="lw-price">
              <thead>
                <tr><th scope="col"><span className="lw-sr">Service</span></th><th scope="col">From</th></tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.slug}><td><Link href={servicePath(s.slug)} className="lw-fix-link">{serviceNames[s.slug]}</Link></td><td>{fromPrice(s.slug)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="lw-muted" style={{ margin: 0, fontSize: 15, lineHeight: '23px' }}>
            {PRICE_LINE}<br />
            All prices plus HST. Each service has three options. <Link href={ROUTES.services} className="lw-contact-link">See the options</Link>
          </p>
        </div>
      </div>

      <div className="lw-worklist-v2">
        <h2 className="lw-mono lw-muted lw-work-label">{about.work.h2}</h2>
        <div className="lw-work-list">
          {about.work.items.map((w: { what: string; how: string; link?: { label: string; href: string } }, i: number) => (
            <div key={w.what} className={`lw-work-item${i === 0 ? ' is-named' : ''}`}>{w.what}<small>{w.how}{w.link && <>{' '}<a className="lw-contact-link" href={w.link.href} target="_blank" rel="noopener noreferrer">{w.link.label}</a></>}</small></div>
          ))}
        </div>
        <p className="lw-muted" style={{ margin: '22px 0 0', fontSize: 16 }}>
          <Link href={ROUTES.work} className="lw-contact-link">See what changed for each business</Link>
        </p>
        {/* Real client quotes only (PRODUCT.md: never invent one). The block shows itself once one is added here. */}
        {quotes.length > 0 && (
          <div className="lw-quotes">
            {quotes.map((q) => (
              <div key={q.text} className="lw-quote">&ldquo;{q.text}&rdquo;<div className="lw-mono lw-muted" style={{ marginTop: 12 }}>{q.who}</div></div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// 7. Questions. The list lives in src/content/home-faq.ts so the page and the FAQ data for Google read the same words.
const faqs = homeFaqs

// The first sentence of each answer stands on its own line, a little heavier: it is the answer (d79, 8 Dec 2026). The
// words stay one string in home-faq.ts, so the FAQ data is unchanged by the split.
const cut = (a: string) => { const m = a.match(/^(.+?[.?!])\s+([\s\S]+)$/); return m ? [m[1], m[2]] : [a] }

// photo (d90, made real 9 Dec): a tall snapshot in the paper frame beside the questions, in place of the question mark, on computers.
export function FaqHome({ mark = false, photo }: { mark?: boolean; photo?: { src: string; alt: string; caption?: string } } = {}) {
  const heading = (
    <h2 className="lw-display lw-h2">
      Questions <Underlined>Owners Ask.</Underlined>
    </h2>
  )
  return (
    <section id="faq" className={`lw-section${photo ? ' has-photo' : ''}`} style={{ minHeight: 640 }}>
      <div className="lw-faq">
        {/* mark: the homepage asks for it (since 5 Dec). A large handwritten question mark under the heading; decoration, no words. */}
        {photo ? (
          <div>
            {heading}
            <figure className="lw-faq-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt={photo.alt} width={800} height={1200} loading="lazy" />
              {photo.caption && <figcaption className="lw-hand lw-pola-cap">{photo.caption}</figcaption>}
            </figure>
            <div className="lw-hand lw-faq-mark is-with-photo" aria-hidden="true">?</div>
          </div>
        ) : mark ? (
          <div>
            {heading}
            <div className="lw-hand lw-faq-mark" aria-hidden="true">?</div>
          </div>
        ) : heading}
        <div>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              {cut(f.a).map((t, i, all) => <p key={i} className={all.length > 1 && i === 0 ? 'lw-faq-lead' : undefined}>{t}</p>)}
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

// 8. The call is the same tap form every inner page uses (CallTap, team voice); it is placed in src/app/v3/page.tsx.

// Phones only: once the hero's button has scrolled away, a small "Book a free call" bar sits at the bottom
// of the screen, and it steps aside while the form is on screen.
export function StickyBook() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const hero = document.getElementById('top')
    const call = document.getElementById('call')
    if (!hero || !call || typeof IntersectionObserver === 'undefined') return
    const seen = { hero: true, call: false }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.target === hero) seen.hero = e.isIntersecting; else seen.call = e.isIntersecting })
      setShow(!seen.hero && !seen.call)
    })
    io.observe(hero)
    io.observe(call)
    return () => io.disconnect()
  }, [])
  return (
    <a href={BOOK_HREF} className="lw-btn lw-stickybook" data-show={show} aria-hidden={!show} tabIndex={show ? 0 : -1}>
      {CTA}
    </a>
  )
}
