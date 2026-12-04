import Link from 'next/link'
import { CTA } from '@/components/home/Hero'
import { SERVING_LINE, TEAM_PROMISE as PROMISE } from '@/content/site'
import { Underlined } from '@/components/home/marks'
import { ROUTES, TEAM_BLOCK, PRICE_LINE } from '@/content/site'
import { callForm } from '@/content/call-form'
import { priceStrip, services, servicePath, serviceNames, servicesOverview } from '@/content/services'
import type { Service, ServiceBlock } from '@/content/services/types'
import { sectors, sectorPath } from '@/content/sectors'
import { SiteShell, Words, isPlaceholder } from './Chrome'
import { CallTap } from './CallTap'
import { ServiceExample, serviceScene } from './Examples'
import { BeforeAfter, TierSketch, ScenePicture } from './Sketches'
import { Doodle } from '@/components/home/doodles'
import { servicePictures, serviceWork, serviceWorkAlso } from '@/content/services/pictures'

// One template for the four service pages, in the order of the copy deck's 2.1 page.
// The words live in src/content/services/<slug>.ts. A line in [brackets] shows as a dashed placeholder.

function Lines({ lines, ordered = false }: { lines: string[]; ordered?: boolean }) {
  if (lines.length === 1) return <p><Words>{lines[0]}</Words></p>
  const List = ordered ? 'ol' : 'ul'
  return <List>{lines.map((l) => <li key={l}><Words>{l}</Words></li>)}</List>
}

function BlockBody({ block }: { block: ServiceBlock }) {
  return (
    <>
      {block.paras?.map((p) => <p key={p}>{p}</p>)}
      {block.items && <ul>{block.items.map((i) => <li key={i}>{i}</li>)}</ul>}
      {block.terms && (
        <dl>
          {block.terms.map((t) => (
            <div key={t.term}><dt>{t.term}</dt><dd>{t.def}</dd></div>
          ))}
        </dl>
      )}
    </>
  )
}

// One line of "Before You Say Yes" that opens on a tap. Nothing is removed from the page: it is all here, folded.
function Fold({ h, children }: { h: string; children: React.ReactNode }) {
  return (
    <details>
      <summary>{h}</summary>
      <div className="lw-p-fold">{children}</div>
    </details>
  )
}

// "What's included, and what isn't" as two short lists with hand-drawn ticks and crosses (Nyah, 28 Nov: more to look at).
// The words are the content file's own: "Included: a; b; c." is split at each semicolon, nothing is rewritten.
// If a line is not in that shape, the block falls back to plain paragraphs.
function Included({ lines }: { lines: string[] }) {
  const lists = lines.map((line) => {
    const m = line.match(/^(Included|Not included):\s*(.+)$/)
    if (!m) return null
    const parts = m[2].split('; ')
    // One long entry with several sentences: the first sentence is the item, the rest is a note under it.
    const cut = parts.length === 1 ? m[2].indexOf('. ') : -1
    const items = cut > 0 ? [m[2].slice(0, cut)] : parts.map((x) => x.replace(/\.$/, ''))
    return { yes: m[1] === 'Included', items, note: cut > 0 ? m[2].slice(cut + 2) : '' }
  })
  if (lists.some((l) => !l)) return <>{lines.map((p) => <p key={p}><Words>{p}</Words></p>)}</>
  return (
    <div className="lw-p-inc">
      {lists.map((l) => l && (
        <div key={String(l.yes)}>
          <h4>{l.yes ? 'Included' : 'Not Included'}</h4>
          <ul className={l.yes ? 'is-yes' : 'is-no'}>
            {l.items.map((item) => (
              <li key={item}>
                <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <path d={l.yes ? 'M6 23 C10 26 13 30 16 33 C20 22 27 13 35 7' : 'M9 9 C16 15 24 24 32 32 M31 8 C24 16 15 24 8 33'} />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {l.note && <p className="lw-p-inc-note">{l.note}</p>}
        </div>
      ))}
    </div>
  )
}

// The owner's problem, in one line: the first sentence of the service's short card text.
const firstSentence = (text: string) => text.split(/(?<=[.?!])\s/)[0]

export function ServicePage({ service }: { service: Service }) {
  const s = service
  const rows = [
    ...(s.deckRows?.filter((r) => r.label === "Who it's for") ?? []),
    ...s.tierRows,
    ...(s.deckRows?.filter((r) => r.label !== "Who it's for") ?? []),
  ]
  const closingMissing = isPlaceholder(s.closing)
  const pics = servicePictures[s.slug]
  const work = serviceWork[s.slug]
  const workAlso = serviceWorkAlso[s.slug]

  return (
    <SiteShell>
      <section id="top" className="lw-section is-teal lw-p-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-p-hero-grid">
        <div className="lw-p-hero-in">
          {/* Hop between the four services without going back to the list (Nyah, 28 Nov). */}
          <nav className="lw-p-switch" aria-label="Our four services">
            <Link href={ROUTES.services} className="is-all">All Services</Link>
            <span aria-hidden="true">/</span>
            {services.map((o) => (
              <Link key={o.slug} href={servicePath(o.slug)} aria-current={o.slug === s.slug ? 'page' : undefined}>{serviceNames[o.slug]}</Link>
            ))}
          </nav>
          <h1 className="lw-display lw-p-h1">{s.h1}</h1>
          <p className="lw-mono lw-p-label">{s.label}</p>
          <p className="lw-p-lead">{s.lead}</p>
          <p className="lw-mono lw-p-label">{priceStrip(s)}</p>
          <div className="lw-p-action">
            <a href="#call" className="lw-btn">{CTA}</a>
            <span className="lw-mono lw-promise">{PROMISE}</span>
            <span className="lw-p-serving">{SERVING_LINE}</span>
          </div>
        </div>
        <ServiceExample slug={s.slug} className="is-on-teal" />
        </div>
      </section>

      {/* The trades we build for, straight under the top, so an owner sees their own trade early (Nyah, 28 Nov). */}
      <section className="lw-section is-pale lw-p-builtfor">
        <h2>Built For</h2>
        <ul className="lw-p-inline">
          {sectors.map((sec) => (
            <li key={sec.slug}><Link href={sectorPath(sec.slug)}>{sec.name}</Link></li>
          ))}
        </ul>
      </section>

      <section className="lw-section">
        <div className="lw-p-split has-spot">
          <h2 className="lw-display lw-p-h2">Sound Familiar?</h2>
          <div className="lw-p-body">
            <ul className="lw-p-said" style={{ marginTop: 0, marginBottom: 0 }}>
              {s.familiar.map((line) => <li key={line}>{'"'}{line}{'"'}</li>)}
            </ul>
          </div>
          <BeforeAfter slug={s.slug} before={pics.before} after={pics.after} describe={pics.sketch} />
        </div>
      </section>

      <section id="options" className="lw-section">
        <div style={{ padding: '36px 0' }}>
          <h2 className="lw-display lw-p-h2"><Underlined>The Three Options</Underlined></h2>
          {/* The price sheet: one sheet of paper, the three options side by side, every line readable straight across. */}
          <div className="lw-tiers is-sheet" style={{ '--tier-rows': rows.length, '--tier-all': rows.length + 2 } as React.CSSProperties}>
            <div className="lw-tier-labels" aria-hidden="true">
              <span /><span />
              {rows.map((row) => <span key={row.label}>{row.label}</span>)}
            </div>
            {s.tiers.map((tier, col) => (
              <div key={tier.name} className="lw-tier">
                <h3><TierSketch n={col} />{tier.name}</h3>
                {tier.price
                  ? <div className="lw-tier-price"><small>from</small> {tier.price}</div>
                  : <div className="lw-tier-price is-quoted">quoted in writing</div>}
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
            <p><Words>{s.customNote}</Words></p>
            {/* Which option, shown open where people decide (d47 row 5). One job per line; the industry name sits small beside it. */}
            {s.pick && (
              <div className="lw-p-pick">
                <h3>Which Option Is Right for Me?</h3>
                <p>{s.pick.lead}</p>
                <ul>
                  {s.pick.rows.map((row) => (
                    <li key={row.text}>
                      <span>{row.text} <strong>{row.answer}</strong>{row.more ? ` ${row.more}` : ''}</span>
                      {row.tag && <small>{row.tag}</small>}
                    </li>
                  ))}
                </ul>
                <p>{s.pick.close}</p>
              </div>
            )}
            {/* The founding offer, beside the prices on every service page (28 Nov). Words: the Services page's own. */}
            <p className="lw-p-founding"><strong>{servicesOverview.founding.label}</strong> {servicesOverview.founding.text}</p>
            <div className="lw-p-action is-on-cream">
              <a href="#call" className="lw-btn">{CTA}</a>
              <span className="lw-mono lw-promise">{PROMISE}</span>
            </div>
          </div>
        </div>
      </section>

      {s.setUpJob && (
        <section id="set-up-job" className="lw-section is-pale">
          <div className="lw-p-split">
            <h2 className="lw-display lw-p-h2">{s.setUpJob.h}</h2>
            <div className="lw-p-body">
              <p>{s.setUpJob.text}</p>
              <p><Words>{s.setUpJob.note}</Words></p>
            </div>
          </div>
        </section>
      )}

      {/* Who answers and who builds, before the proof (28 Nov, d46: the site speaks as "our team"). */}
      <section id="team" className="lw-section is-blush">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">{TEAM_BLOCK.h2}</h2>
          <div className="lw-p-body">
            {TEAM_BLOCK.paras.map((p, i) => <p key={i}>{i === 1 && s.teamLine ? s.teamLine : p}</p>)}
            <p><Link href={ROUTES.about}>{TEAM_BLOCK.link}</Link></p>
          </div>
        </div>
      </section>

      {/* One example of real work, close to the prices (28 Nov, for Nyah's yes). Words are the About page's. */}
      {work && (
        <section id="work" className={s.setUpJob ? 'lw-section' : 'lw-section is-pale'}>
          <div className="lw-p-split">
            <h2 className="lw-display lw-p-h2">Work We&apos;ve Built</h2>
            <div className="lw-p-body">
              <p><strong>{work.what}</strong> {work.how}</p>
              {work.link && (
                <p><a href={work.link.href} target="_blank" rel="noopener noreferrer">{work.link.label}</a></p>
              )}
              {workAlso && (
                <p className="lw-p-work-also">
                  <strong>{workAlso.what}</strong> {workAlso.how}
                  {workAlso.link && <> <a href={workAlso.link.href} target="_blank" rel="noopener noreferrer">{workAlso.link.label}</a></>}
                </p>
              )}
              <p><Link href={ROUTES.work}>See all our work</Link></p>
            </div>
          </div>
        </section>
      )}

      {/* "Before You Say Yes", was "The Details" (d47 row 3; Impeccable fix 8, 28 Nov): one heading, three blocks open, the rest fold open on a tap. */}
      <section id="details" className="lw-section is-blush">
        <div className="lw-p-split lw-p-details">
          <h2 className="lw-display lw-p-h2">Before You Say Yes</h2>
          <div className="lw-p-body">
            <div className="lw-p-block">
              <h3>What&apos;s Included, and What Isn&apos;t</h3>
              <Included lines={s.included} />
            </div>
            {/* "How You Pay" and "The First Year, as an Example" came off on 30 Nov (Nyah: payment terms are discussed later; keep the page to the point). The words stay in the content files. */}
            <div className="lw-p-block">
              <h3>How It Runs</h3>
              {/* The four steps as a drawn strip (Nyah, 28 Nov), then the same steps in words. */}
              <ol className="lw-p-steps" aria-hidden="true">
                {pics.steps.map((step, i) => (
                  <li key={step.label}>
                    {i > 0 && (
                      <svg className="lw-p-steps-arrow" viewBox="0 0 26 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12 C8 5 14 16 22 9 M16 4 L23 9 L17 15" />
                      </svg>
                    )}
                    <span className="lw-p-steps-pic"><Doodle name={step.doodle} /></span>
                    <span className="lw-hand">{step.label}</span>
                  </li>
                ))}
              </ol>
              <Lines lines={s.howItRuns} ordered />
            </div>
            <div className="lw-p-more">
              <Fold h="Add-Ons"><p><Words>{s.addOns}</Words></p></Fold>
              <Fold h="What You Can Count On"><Lines lines={s.countOn} /></Fold>
              {!s.pick && <Fold h="Which Option Is Right for Me?"><p><Words>{s.whichOption}</Words></p></Fold>}
              {s.extras.map((block) => (
                <Fold key={block.h} h={block.h}><BlockBody block={block} /></Fold>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="others" className="lw-section is-blush">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">The Other Three Things We Fix</h2>
          <div className="lw-p-body">
            <ul className="lw-p-others">
              {services.filter((o) => o.slug !== s.slug).map((o) => (
                <li key={o.slug}>
                  <ScenePicture scene={serviceScene[o.slug]} className="lw-p-others-pic" />
                  <Link href={servicePath(o.slug)}>
                    {serviceNames[o.slug]}
                    <svg viewBox="0 0 26 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12 C8 5 14 16 22 9 M16 4 L23 9 L17 15" />
                    </svg>
                  </Link>
                  <p>{firstSentence(o.card)}</p>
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
            {s.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CallTap
        heading={closingMissing ? callForm.defaultHeading : s.closing}
        note={closingMissing ? s.closing : undefined}
        promises={s.countOn.filter((c) => !isPlaceholder(c))}
      />
    </SiteShell>
  )
}
