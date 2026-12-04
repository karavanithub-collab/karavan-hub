// Continuous-line doodles (the Human Scribble direction). Stroke only, no fill, so they sit on any ground.
// They stand in for photos until real ones exist, inside the same Polaroid frames.

type DoodleName = 'phone' | 'invoices' | 'screen' | 'counter' | 'laptop' | 'call' | 'build' | 'handover' | 'person' | 'house'

const paths: Record<DoodleName, string> = {
  // phone off the hook, cord trailing
  phone: 'M18 44 c-8 0 -10 -6 -6 -12 l22 -18 c6 -4 12 -2 14 4 l4 10 c2 6 -2 12 -8 12 l-26 4 z M44 24 c6 -6 14 -4 18 2 M60 40 c0 8 -6 10 -10 6 s-2 -10 4 -8 s4 10 -2 10 M64 70 c10 -2 18 -8 18 -18',
  // a stack of invoices with lines
  invoices: 'M22 26 h40 v52 h-40 z M28 38 h26 M28 46 h22 M28 54 h28 M28 62 h16 M30 20 l36 -2 l2 52 M38 14 l34 -1 l1 50',
  // a kitchen screen on a stand with two tickets
  screen: 'M14 22 h58 v38 h-58 z M43 60 v10 M30 70 h26 M22 30 h18 v16 h-18 z M46 30 h18 v10 h-18 z M24 36 h12 M24 42 h8',
  // shop counter with a till and a cup
  counter: 'M10 50 h66 v22 h-66 z M20 50 v-18 h24 v18 M26 38 h12 M56 50 v-10 c0 -4 4 -6 8 -6 s8 2 8 6 v10 M64 34 c0 -6 4 -8 4 -12',
  // laptop with a check on the screen
  laptop: 'M18 24 h50 v32 h-50 z M10 56 h66 l-4 8 h-58 z M32 42 l8 8 l16 -16',
  // a cup and a notebook: the call
  call: 'M16 40 h36 v28 c0 6 -4 8 -8 8 h-20 c-4 0 -8 -2 -8 -8 z M52 46 c8 0 10 10 2 12 M60 22 h18 v44 h-18 z M64 32 h10 M64 40 h10 M64 48 h6',
  // a hammer and a bracket: the build
  build: 'M20 70 l30 -30 M46 44 l10 -10 l10 10 l-10 10 z M62 24 c6 -4 12 2 8 8 M14 24 c-6 8 -6 16 0 24 M78 24 c6 8 6 16 0 24',
  // two hands passing a key: the handover
  handover: 'M12 48 c8 -10 20 -10 28 -2 l10 8 M80 48 c-8 -10 -20 -10 -28 -2 l-10 8 M40 54 h12 M52 54 l6 -4 M52 54 l6 4 M44 54 c0 -6 8 -6 8 0',
  // a house with a door and a chimney (the Work page, 30 Nov)
  house: 'M12 46 l33 -27 l33 27 M22 40 v33 h46 v-33 M39 73 v-19 h13 v19 M60 31 v-11 h7 v17 M28 50 h8 v8 h-8 z',
  // a person at a desk with a plant
  person: 'M38 30 a8 8 0 1 0 0.1 0 M26 58 c0 -12 24 -12 24 0 M12 60 h64 v6 h-64 z M64 60 v-12 c0 -8 8 -10 10 -4 c2 -6 10 -4 8 4 c-2 6 -10 6 -10 12',
}

export function Doodle({ name, stroke = 'var(--teal-ink)' }: { name: DoodleName; stroke?: string }) {
  return (
    <svg viewBox="0 0 90 90" width="100%" height="100%" aria-hidden="true" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}

export type { DoodleName }
