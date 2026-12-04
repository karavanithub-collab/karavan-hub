import { Circled } from './marks'
import { RightNow } from './RightNow'
import { CTA, PROMISE } from './Hero'
import { home, type HomeHero } from '@/content/home'

// The /v3 hero. The words come from src/content/home.ts (heroA, heroB or heroC).
// Two layouts, the same as /v2: text on the left with the paper props, or everything centred.
// The button always has the risk line under it.

// "*words*" in a headline marks the one emphasised phrase. One short word gets the hand-drawn circle;
// a longer phrase is set in italic, because a circle round a whole line reads as a scribble.
export function Marked({ text, onTeal = false }: { text: string; onTeal?: boolean }) {
  const [before, mark, after] = text.split('*')
  if (mark === undefined) return <>{text}</>
  const short = mark.trim().length <= 12 && !mark.trim().includes(' ')
  return (
    <>
      {before}
      {short ? (
        <Circled stroke={onTeal ? 'var(--mint)' : undefined}>{mark}</Circled>
      ) : (
        <em className="lw-pop-text">{mark}</em>
      )}
      {after}
    </>
  )
}

// A long headline is set smaller so it stays a headline and not a wall.
const isLong = (h1: string) => h1.replace(/\*/g, '').length > 50

function Action() {
  return (
    <>
      <a href="#call" className="lw-btn">{CTA}</a>
      <span className="lw-mono lw-promise">{PROMISE}</span>
    </>
  )
}

export function HeroV3({ hero, layout = 'left' }: { hero: HomeHero; layout?: 'left' | 'centred' }) {
  const h1Class = `lw-display lw-hero-h1 lw3-h1${isLong(hero.h1) ? ' is-long' : ''}`

  if (layout === 'centred') {
    return (
      <section id="top" className="lw-section is-teal lw-hero is-centred lw3-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-hero-centre">
          <h1 className={h1Class}><Marked text={hero.h1} onTeal /></h1>
          {hero.paras.map((p) => <p key={p} className="lw-hero-lead is-centred">{p}</p>)}
          <div className="lw-hero-action"><Action /></div>
          <RightNow onTeal />
        </div>
      </section>
    )
  }

  const props = home.heroProps
  return (
    <section id="top" className="lw-section is-teal lw-hero lw3-hero">
      <div className="lw-hero-bg" aria-hidden="true" />
      <div className="lw-hero-sheen" aria-hidden="true" />

      {/* Props: a tilted invoice and two sticky notes. Replaced by a real photo when there is one. */}
      <div className="lw-hero-invoice" aria-hidden="true">
        <div className="lw-mono" style={{ color: '#6A645A', fontSize: 12 }}>{props.invoice}</div>
        <div style={{ marginTop: 28, display: 'grid', gap: 18 }}>
          {[92, 80, 88, 60, 84, 70].map((w) => (
            <div key={w} className="line" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
      <div className="lw-note" aria-hidden="true" style={{ left: '62%', top: '30%', transform: 'rotate(-6deg)', background: 'var(--peach)', textDecoration: 'line-through', textDecorationThickness: 2 }}>
        {props.struckNote}
      </div>
      <div className="lw-note" aria-hidden="true" style={{ right: '7%', top: '56%', transform: 'rotate(4deg)', background: 'var(--mint-soft)' }}>
        {props.note}
      </div>
      <div className="lw-mono lw-hero-photo-note" aria-hidden="true">
        {props.photoNote[0]}<br />{props.photoNote[1]}
      </div>

      <div className={`lw-hero-copy lw3-hero-copy${isLong(hero.h1) ? ' is-long' : ''}`}>
        <h1 className={h1Class}><Marked text={hero.h1} onTeal /></h1>
        {hero.paras.map((p) => <p key={p} className="lw-hero-lead lw3-lead">{p}</p>)}
        <div className="lw-p-action lw3-hero-action"><Action /></div>
        <RightNow onTeal />
      </div>
    </section>
  )
}
