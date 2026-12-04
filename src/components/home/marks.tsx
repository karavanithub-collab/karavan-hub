// Hand-drawn SVG marks from the Light Warm design (design/design-handoff.md).
// Stroke colour comes from the caller so the same mark works on cream and on teal.

export function Circled({ children, stroke = 'var(--teal-ink)' }: { children: React.ReactNode; stroke?: string }) {
  return (
    <span className="lw-circle">
      {children}
      <svg viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round">
        <path vectorEffect="non-scaling-stroke" d="M24 50 C10 18 120 4 190 10 C272 16 297 42 268 70 C238 94 110 90 40 76 C8 68 6 40 42 22" />
      </svg>
    </span>
  )
}

export function Underlined({ children, stroke = 'var(--teal-ink)' }: { children: React.ReactNode; stroke?: string }) {
  return (
    <span className="lw-underline">
      {children}
      <svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round">
        <path vectorEffect="non-scaling-stroke" d="M2 8 C40 2 90 11 150 5 S262 8 298 3" />
      </svg>
    </span>
  )
}

export function Check() {
  return (
    <svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true" fill="none" stroke="var(--teal-ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 22 L16 32 L34 8" />
    </svg>
  )
}

export function Arrow({ left }: { left: string }) {
  return (
    <div className="lw-arrow" style={{ left }}>
      <svg viewBox="0 0 90 44" width="72" height="36" aria-hidden="true" fill="none" stroke="var(--teal-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 28 C28 8 56 8 80 24 M66 12 L82 24 L62 32" />
      </svg>
    </div>
  )
}

export function Photo({ label, tilt = -3, className = '' }: { label: string; tilt?: number; className?: string }) {
  return (
    <div className={`lw-photo ${className}`} style={{ transform: `rotate(${tilt}deg)` }}>
      <div className="lw-photo-box">{label}</div>
    </div>
  )
}

// Polaroid: the one image treatment for the whole site (design/design-handoff.md, sticker treatment).
// White border, soft offset shadow, a slight tilt, a handwritten caption. Holds a doodle now, a photo later.
export function Polaroid({
  caption, tilt = -2, ratio = '4 / 3', children, className = '',
}: { caption: string; tilt?: number; ratio?: string; children: React.ReactNode; className?: string }) {
  return (
    <figure className={`lw-polaroid ${className}`} style={{ transform: `rotate(${tilt}deg)` }}>
      <div className="lw-polaroid-img" style={{ aspectRatio: ratio }}>{children}</div>
      <figcaption className="lw-hand lw-polaroid-cap">{caption}</figcaption>
    </figure>
  )
}
