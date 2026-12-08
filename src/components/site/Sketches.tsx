import { Painting } from './Examples'

// Hand-drawn before and after sketches for the service pages (28 Nov).
// Line only, no fill, in the same loose line as the doodles: the "before" in soft grey ink, the "after" in teal.
// The handwritten labels live in src/content/services/pictures.ts.

const PHONE = 'M48 14 h24 a6 6 0 0 1 6 6 v50 a6 6 0 0 1 -6 6 h-24 a6 6 0 0 1 -6 -6 v-50 a6 6 0 0 1 6 -6 z M55 68 h10 M54 22 h12'
const WINDOW_A = 'M8 24 h44 v42 h-44 z M8 33 h44 M15 42 h26 M15 50 h18 M15 58 h28'
const WINDOW_B = 'M68 24 h44 v42 h-44 z M68 33 h44'
const SHEET = 'h36 v26 h-36 z m0 9 h36 m-36 8 h36 m-24 -17 v26 m12 -26 v26'
const KEY = 'a7 7 0 1 0 0.1 0 m7 7 h15 m-5 0 v6 m5 -6 v8'

const drawings: Record<string, { before: string; after: string }> = {
  // a quiet phone, then a phone that rings
  'websites-and-branding': {
    before: `${PHONE} M88 26 h9 l-9 9 h9 M100 14 h7 l-7 7 h7`,
    after: `${PHONE} M86 30 c6 7 6 19 0 26 M94 23 c11 11 11 29 0 40 M34 30 c-6 7 -6 19 0 26 M26 23 c-11 11 -11 29 0 40`,
  },
  // typing it twice, then typing it once
  automation: {
    before: `${WINDOW_A} ${WINDOW_B} M75 42 h26 M75 50 h18 M75 58 h28 M56 18 c2 -4 6 -4 8 0`,
    after: `${WINDOW_A} ${WINDOW_B} M54 46 c4 -5 8 -5 12 0 M62 41 l5 5 l-6 3 M78 50 l8 8 l16 -18`,
  },
  // five spreadsheets, then one tool
  'custom-software': {
    before: `M6 12 ${SHEET} M40 8 ${SHEET} M76 16 ${SHEET} M20 46 ${SHEET} M62 50 ${SHEET}`,
    after: 'M22 14 h76 a5 5 0 0 1 5 5 v52 a5 5 0 0 1 -5 5 h-76 a5 5 0 0 1 -5 -5 v-52 a5 5 0 0 1 5 -5 z M28 30 h40 M78 30 h14 M28 45 h32 M78 45 h14 M28 60 h44 M78 60 h14',
  },
  // one shared password on a sticky note, then a login each
  'security-check': {
    before: `M30 12 h52 v40 l-12 12 h-40 z M70 64 v-12 h12 M40 30 h2 M50 30 h2 M60 30 h2 M70 30 h2 M40 42 h26 M52 70 ${KEY}`,
    after: `M14 22 ${KEY} M48 22 ${KEY} M82 22 ${KEY} M16 58 l6 6 l12 -13 M50 58 l6 6 l12 -13 M84 58 l6 6 l12 -13`,
  },
}

function Drawing({ d, tone }: { d: string; tone: 'before' | 'after' }) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" fill="none" stroke={tone === 'after' ? 'var(--teal-ink)' : 'var(--ink-muted)'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}

export function BeforeAfter({ slug, before, after, describe }: { slug: string; before: string; after: string; describe: string }) {
  const d = drawings[slug]
  if (!d) return null
  return (
    <figure className="lw-p-ba" role="img" aria-label={describe}>
      <div className="lw-p-ba-side">
        <Drawing d={d.before} tone="before" />
        <span className="lw-hand">{before}</span>
      </div>
      <svg className="lw-p-ba-arrow" viewBox="0 0 44 24" aria-hidden="true" fill="none" stroke="var(--pop-text-on-cream)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 14 C12 4 22 20 38 10 M30 4 L39 10 L31 18" />
      </svg>
      <div className="lw-p-ba-side">
        <Drawing d={d.after} tone="after" />
        <span className="lw-hand">{after}</span>
      </div>
    </figure>
  )
}

// A painted picture with nothing on top of it, for a page that covers all four services (the Services page hero).
export function ScenePicture({ scene = 'dawn', className = '' }: { scene?: Parameters<typeof Painting>[0]['scene']; className?: string }) {
  return (
    <div className={`lw-p-scene ${className}`} aria-hidden="true">
      <Painting scene={scene} />
    </div>
  )
}

// One small drawing per option on the price sheet (Nyah, 28 Nov: "can we use some illustrations?").
// The same plant, three sizes: a sprout for Start, a taller plant for Grow, a grown tree for Custom.
// Drawn in the site's loose teal line, never an emoji: emoji look different on every phone.
const GROUND = 'M22 78 c12 -3 34 -3 46 0'
const tierDrawings = [
  `${GROUND} M45 77 C44 68 45 60 46 52 M46 54 C36 54 29 48 28 39 C38 39 45 45 46 54 M46 60 C55 60 62 55 64 47 C55 46 48 51 46 60`,
  `${GROUND} M45 77 C44 60 45 40 46 22 M45 64 C36 64 29 59 28 51 C37 51 44 56 45 64 M45 55 C54 55 61 50 62 42 C53 42 46 47 45 55 M45 43 C37 43 31 38 30 31 C38 31 44 36 45 43 M46 35 C53 35 59 31 60 24 C52 24 47 29 46 35 M46 22 C42 18 43 12 46 9 C50 12 50 18 46 22`,
  `${GROUND} M44 77 C45 68 44 60 45 51 M45 64 C49 62 53 59 54 55 M45 52 C32 55 21 47 26 36 C21 26 31 15 42 20 C48 9 65 13 64 26 C73 32 69 49 56 50 C52 54 48 54 45 52`,
]

export function TierSketch({ n }: { n: number }) {
  const d = tierDrawings[n]
  if (!d) return null
  return (
    <svg viewBox="0 0 90 90" aria-hidden="true" fill="none" stroke="var(--teal-ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}

// One small drawing per trade, for the Who We Help list on the homepage (d76 and d77, 8 Dec 2026; Nyah: "a hand-drawn
// illustration of the different industry sectors ... not perfect or human-like", "A, hand-drawn", "Yes, make it real"; for
// clinics "the sign for first aid", for restaurants "a coffee, a cafe or something like that").
//
// The same hand as the plants above. One teal line, curves, corners left a little loose, one object from the owner’s day
// standing on a short ground stroke. No fill, no second colour, no shape behind, no people, no words.
// Never: a dollar sign, keys (they mean the Security Check here), a glass or a bottle (the alcohol rule), crossed tools.
// The first aid cross is teal, never red. Earlier rounds are kept as paths in
// design/homepage-who-we-help-2026-12-07/hand-drawn-preview/ (round-1, round-2 and round-3 json files). The second look she
// asked to see (shapes built like the logo mark; Impeccable 19/28) is kept in
// design/homepage-who-we-help-2026-12-07/two-variations-2026-12-07/variation-B-logo-shapes-code.tsx.txt.
const tradeDrawings: Record<string, string> = {
  // a first aid kit: a soft case with a handle and the cross
  'clinics-and-care': 'M20 81 c14 -3 38 -3 52 0 M22 37 C37 35 54 34 69 35 M70 34 C71 47 71 60 70 72 M71 73 C55 74 38 75 22 73 M21 74 C20 62 20 49 21 36 M36 35 C36 27 39 24 45 24 C51 24 54 27 54 34 M41 43 L49 42.5 L49.5 50 L56.5 50 L56 58 L49 58.5 L49 65.5 L41 65 L41.5 58 L34 58 L34 50.5 L41 50 Z',
  // a long till receipt, torn at the top, bending a little, its end rolling up
  'accounting-and-tax': 'M22 81 c12 -3 34 -3 46 0 M30 16 L33.5 12 L37 16.5 L41 12.5 L45 17 L49 13 L53 17 L56 13.5 M30 16 C28 30 32 44 30 58 C29 66 32 73 39 75 M56 13.5 C58 28 55 42 57 55 C57.5 58 57.5 60 58 61 M39 75 C47 77.5 57 78 62 74 C67 70 66 62 60 61 C55 60.5 53 65.5 56 68.5 M35 25 C40 24 46 25 51 24 M35 32 C39 31 43 32 47 31 M36 39 C41 38 46 39 52 38 M36 50 C39 49 42 50 44 49 M48 49 C50 49 51 49 53 48',
  // a front door standing a little open, a window pane, a letter slot, a round handle
  'real-estate': 'M22 80 c12 -2 32 -2 46 0 M29 79 C28 58 29 37 30 15 M30 15 C40 13 50 13 61 15 M61 15 C62 36 61 58 62 79 M33 19 C41 20 49 22 55 24 C56 41 55 58 55 74 C48 76 40 77 33 78 M38 27 C42 27.5 46 28.5 50 29.5 C50 34 50 39 50 43 C46 43 42 43 38 42.5 C38 37 38 32 38 27 M51 51 a1.8 1.8 0 1 0 0.1 0 M39 58 C42 58 45 58.3 48 58.6',
  // a reception desk bell on the counter, three short strokes for the ring
  'hospitality-and-tourism': 'M20 81 c14 -2 38 -2 50 0 M24 68 C24 50 34 40 45 40 C57 40 66 51 66 67 M31 60 C32 53 36 48 41 46 M20 69 C35 67 55 67 70 69 C70 72 69 75 67 76 C53 77.5 38 77.5 26 76.5 M45 40 L45.5 34 M41 33.5 C43 32.5 47.5 32.5 50 33.5 M62 29 L69 20 M70 40 L77 36 M27 30 L23 24',
  // a cup of coffee on its saucer, steam rising
  'restaurants-and-cafes': 'M20 71 C33 75 57 75 70 71 M27 76 C39 79 51 79 63 76 M29 44 C29 56 33 68 45 69 C57 68 61 56 61 43 M28 44 C38 41 52 41 62 43 C52 47 38 47 28 44 M61 49 C69 47 71 57 64 60 C62 61 60 61 58 61 M39 34 C36 29 42 26 39 20 M48 35 C45 29 52 26 48 18 M56 33 C54 29 58 27 56 23',
  // a work van from the side, its wheels two open loops, a ladder a little askew on the roof
  'trades-and-home-services': 'M14 79 c16 -2 42 -2 60 0 M20 67 C17 67 15 67 14 66 C14 56 14 47 15 39 C28 38 42 37 54 38 C60 39 64 45 67 51 C72 52 76 55 77 59 C77 62 77 65 76 67 C74 67.5 73 67.5 71 67.5 M34 67.5 C42 68.5 49 68.5 56 67.5 M33 68 C33 60 20 60 20 68 C20 76 32 76 33 69 M70 68 C70 60 57 60 57 68 C57 76 69 76 70 69 M53 43 C57 43 60 46 62 51 C59 51.5 56 51.5 53 51.5 C53 48 53 45 53 43 M8 35 C24 32 41 30 57 29 M9 27.5 C24 24.5 40 22.5 56 21.5 M16 26.5 L16.5 33.5 M28 24.5 L28.5 31.5 M40 23 L40.5 30 M51 22 L51.5 29.3 M22 32.5 L22 38 M47 30.5 L47 37.5',
}

export function TradeSketch({ slug }: { slug: string }) {
  const d = tradeDrawings[slug]
  if (!d) return null
  return (
    <svg viewBox="0 0 90 90" aria-hidden="true" fill="none" stroke="var(--teal-ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}
