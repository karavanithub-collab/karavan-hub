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
