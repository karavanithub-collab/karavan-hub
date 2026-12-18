import type { Service } from '@/content/services/types'

// TRY, 17 Dec 2026 (Nyah on the price sheet: "it really visually needs to stand out ... hand-sketched or hand-drawn ...
// but a lot better ... it needs depth ... It just looks kind of blah"). The three options as three paper cards, each with
// a painted plant growing out of its top edge: a seedling, a leafy plant, a small tree with fruit. Depth comes from layers:
// a warm wash of light, a wash of colour sitting a little off the pen line (as paint does), the pen line, a soft shadow.
// Words and prices are the approved page's own (tiers and tierRows); nothing new is written here.

// Second look, same day (Nyah sent two ink-brush pictures: 'the type of art illustration that I would like to see ... it feels
// like a human drew it, but I love the colors you used'): the plants are brush and ink now, a tree on one sweep of ground,
// in our colours (deep teal ink, sage, clay fruit, a peach patch of light). The shapes come from plants.json, made by the
// script kept beside it (how-the-plants-are-made.js.txt): tapered strokes and single presses of the brush for leaves.
import plantData from './plants.json'
type P = { wash: string; cloud: number[][]; hi: string; ink: string; leaves: string; soft: string; ground: string; fruit: number[][] }
const plants = plantData as P[]

function Plant({ n }: { n: number }) {
  const p = plants[n]
  if (!p) return null
  return (
    <svg className="op-plant" viewBox="0 0 220 180" aria-hidden="true">
      <defs>
        {/* Dry brush (Nyah, 17 Dec: "dry, scratchy brush feel"): the edges wobble, and long thin streaks plus a fine grain
            are lifted out of the ink, the way a brush running out of ink skips over paper. */}
        <filter id={'op-brush-' + n} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed={n + 3} result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale="2.6" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.6" numOctaves="3" seed={n + 11} result="streak" />
          <feColorMatrix in="streak" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -16 5.3" result="skips" />
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed={n + 21} result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -18 5.2" result="specks" />
          <feComposite in="rough" in2="skips" operator="out" result="dry" />
          <feComposite in="dry" in2="specks" operator="out" />
        </filter>
        {/* Impeccable, 17 Dec: level streaks cut across upright trunks like scan lines, so the tree gets no streaks. */}
        <filter id={'op-wash-' + n} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="soft" />
          <feTurbulence type="fractalNoise" baseFrequency="0.25" numOctaves="2" seed={n + 31} result="bleed" />
          <feDisplacementMap in="soft" in2="bleed" scale="5" />
        </filter>
        {/* Nyah's pick, 17 Dec (she sent back the picture of this version: "what you did that looked possibly the best";
            the streaks and grain were "too scratchy"): only a small wobble on the edges, nothing lifted out of the ink. */}
        <filter id={'op-ink-' + n} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={n + 3} result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale="1.8" />
        </filter>
      </defs>
      {/* The paler wash and the green bloom were tried and taken out the same day (Nyah, 17 Dec: "this is too much ... too
          distracting from what the content actually is asking for"). The data for them stays in plants.json, unused.
          She chose the dry, scratchy version: the streaks are back on the whole tree, as in the picture she liked. */}
      <path d={p.ground} fill="#0F4C52" opacity=".82" filter={'url(#op-ink-' + n + ')'} />
      <g filter={'url(#op-ink-' + n + ')'}>
        <path d={p.soft} fill="#7FAE93" />
        <path d={p.ink + p.leaves} fill="#0F4C52" />
        <path d={p.hi} fill="#FFFCF7" opacity=".7" />
        {p.fruit.map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="2.9" fill="#E08F6E" />)}
      </g>
    </svg>
  )
}

export function Options({ s }: { s: Service }) {
  const scope = s.tierRows.find((r) => r.label === 'Scope')
  const rest = s.tierRows.filter((r) => r.label !== 'Scope')
  return (
    <ol className="op-grid">
      {s.tiers.map((tier, col) => (
        <li key={tier.name} className="op-card" data-n={col}>
          <Plant n={col} />
          <h3 className="lw-display op-name">{tier.name}</h3>
          {tier.price
            ? <p className="op-price"><small>from</small> <span className="lw-display">{tier.price}</span></p>
            : <p className="op-price is-quoted"><span className="lw-display">Quoted in writing</span></p>}
          {scope && <p className="op-scope">{scope.values[col]}</p>}
          <dl>
            {rest.map((row) => (
              <div key={row.label}><dt>{row.label}</dt><dd>{row.values[col]}</dd></div>
            ))}
          </dl>
        </li>
      ))}
    </ol>
  )
}
