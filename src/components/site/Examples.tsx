import { useId } from 'react'

// Example screens (28 Nov, after Nyah's look at how cohere.com shows examples).
// A small drawn screen of what the work looks like, floating over a painted picture, with the site's handwritten caption.
// Each one is an example of what we build, and says so in its caption. It is never passed off as a client's screen:
// no business is named and no result is claimed.
// Built in code, so there is no photo to shoot and no person to invent.

function Tick() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 23 C10 26 13 30 16 33 C20 22 27 13 35 7" />
    </svg>
  )
}

// The picture behind an example (Nyah, 28 Nov: "a picture behind the actual example, so it pops").
// A painted sky with a sun or moon and three hills, in the site's own colours, with a rough brush edge and paper grain.
// One painting, four times of day, so each service has its own picture and they still belong together.
type Scene = { sky: [string, string, string]; cloud: string; sun: { cx: number; cy: number; r: number }; hills: [string, string, string]; seed: number }

const scenes = {
  // dawn: lilac into peach with the sun coming up between the hills (the Services page picture)
  dawn: { sky: ['#CDBBF0', '#F3C4AE', '#FBE6D2'], cloud: '#FFFDF8', sun: { cx: 196, cy: 262, r: 54 }, hills: ['#8E77CF', '#1B6063', '#4E3A93'], seed: 17 },
  // early morning: cream and peach, the shop about to open
  morning: { sky: ['#FBEBDD', '#F8D3BF', '#F3BFA6'], cloud: '#FFFDF8', sun: { cx: 84, cy: 70, r: 32 }, hills: ['#E9A88E', '#B9A6EA', '#1B6063'], seed: 5 },
  // evening: lilac into peach, after hours
  evening: { sky: ['#D9C9F2', '#F3C4AE', '#F7DCC8'], cloud: '#C9B8F0', sun: { cx: 318, cy: 52, r: 30 }, hills: ['#8E77CF', '#1B6063', '#4E3A93'], seed: 11 },
  // midday: pale lilac into cream, the working day
  midday: { sky: ['#E6DDF8', '#F1E6F3', '#F8EADB'], cloud: '#FFFDF8', sun: { cx: 300, cy: 64, r: 26 }, hills: ['#C9B8F0', '#8E77CF', '#1B6063'], seed: 23 },
  // dusk: deep lilac into peach, lights going on
  dusk: { sky: ['#8E77CF', '#C9A9D6', '#F3C4AE'], cloud: '#B9A6EA', sun: { cx: 96, cy: 58, r: 24 }, hills: ['#6E52B8', '#0F4C52', '#3D2E78'], seed: 31 },
} satisfies Record<string, Scene>

// Which painting belongs to which service, for places that show the picture without the screen.
export const serviceScene: Record<string, keyof typeof scenes> = {
  'websites-and-branding': 'morning',
  automation: 'evening',
  'custom-software': 'midday',
  'security-check': 'dusk',
}

export function Painting({ scene }: { scene: keyof typeof scenes }) {
  const id = useId().replace(/:/g, '')
  const s = scenes[scene]
  return (
    <svg className="lw-ex-art" viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.sky[0]} />
          <stop offset="0.5" stopColor={s.sky[1]} />
          <stop offset="1" stopColor={s.sky[2]} />
        </linearGradient>
        <filter id={`${id}-brush`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.011 0.028" numOctaves="3" seed={s.seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="38" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.9" />
        </filter>
        <filter id={`${id}-grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" />
          <feColorMatrix values="0 0 0 0 0.11  0 0 0 0 0.17  0 0 0 0 0.18  0 0 0 0.16 0" />
        </filter>
      </defs>
      <rect width="400" height="480" fill={`url(#${id}-sky)`} />
      <g filter={`url(#${id}-brush)`}>
        <path d="M-60 70 C40 30 150 96 250 52 S400 40 470 74 L470 118 C380 96 300 150 200 122 S40 150 -60 124 Z" fill={s.cloud} opacity="0.7" />
        <circle cx={s.sun.cx} cy={s.sun.cy} r={s.sun.r} fill="#FBF3E6" />
        <path d="M-60 300 C20 250 110 262 180 290 S330 250 470 286 L470 540 L-60 540 Z" fill={s.hills[0]} />
        <path d="M-60 356 C40 316 130 366 230 336 S380 330 470 352 L470 540 L-60 540 Z" fill={s.hills[1]} />
        <path d="M-60 420 C60 384 160 430 260 404 S400 410 470 396 L470 540 L-60 540 Z" fill={s.hills[2]} />
      </g>
      <rect width="400" height="480" filter={`url(#${id}-grain)`} />
    </svg>
  )
}

// The frame every example shares: the painting, the screen on top, a small card of what it did, the handwritten caption.
function Example({ scene, done, caption, className = '', children }: {
  scene: keyof typeof scenes
  done: string[]
  caption: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <figure className={`lw-ex ${className}`}>
      <div className="lw-ex-tile">
        <Painting scene={scene} />
        {children}
        <ul className="lw-ex-done">
          {done.map((d) => <li key={d}><Tick />{d}</li>)}
        </ul>
      </div>
      <figcaption className="lw-hand lw-ex-cap">{caption}</figcaption>
    </figure>
  )
}

type Props = { compact?: boolean; className?: string }

// Service 1, websites and branding: found on a phone, one tap to call.
function WebsiteExample({ compact = false, className }: Props) {
  return (
    <Example
      scene="morning"
      className={className}
      done={['Reads well on a phone', 'Built so Google can read it', 'One tap to call']}
      caption="An example: found on a phone, one tap to call."
    >
      <div className="lw-ex-screen is-phone">
        <div className="lw-ex-site-top"><span className="lw-ex-site-mark" aria-hidden="true">P</span>Plumbing and heating</div>
        {!compact && <div className="lw-ex-site-pic" aria-hidden="true" />}
        <p className="lw-ex-site-h">No heat? We can be there today.</p>
        <span className="lw-ex-site-btn">Call now</span>
        <p className="lw-ex-site-sub">Open today until 6:00</p>
      </div>
    </Example>
  )
}

// Service 2, AI and workflow automation: a customer books by text after hours and the work moves along on its own.
const thread: { from: 'them' | 'us'; text: string }[] = [
  { from: 'them', text: 'Hi, do you have anything Thursday afternoon?' },
  { from: 'us', text: 'Hi, this is our after-hours assistant. Thursday has 2:00 or 3:30 open. Which works for you?' },
  { from: 'them', text: '3:30 please.' },
  { from: 'us', text: "You're booked for Thursday at 3:30. We'll send a reminder the day before." },
]

function AutomationExample({ compact = false, className }: Props) {
  const shown = compact ? thread.slice(1) : thread
  return (
    <Example
      scene="evening"
      className={className}
      done={['Added to the calendar', 'Customer file updated', 'Owner told in the morning']}
      caption="An example: 9:42 pm, nobody at the desk."
    >
      <div className="lw-ex-screen">
        <div className="lw-ex-head"><span>Messages</span><span>Tue 9:42 pm</span></div>
        <ol className="lw-ex-thread">
          {shown.map((m) => (
            <li key={m.text} className={m.from === 'us' ? 'lw-ex-msg is-us' : 'lw-ex-msg is-them'}>
              <span className="sr-only">{m.from === 'us' ? 'Reply: ' : 'Customer: '}</span>
              {m.text}
            </li>
          ))}
        </ol>
      </div>
    </Example>
  )
}

// Service 3, custom software: one screen for the day, and each person sees their own part.
const jobs: { time: string; job: string; status: string; tone: 'lilac' | 'cream' | 'peach' }[] = [
  { time: '9:00', job: 'Kitchen install', status: 'On site', tone: 'lilac' },
  { time: '11:30', job: 'Quote visit', status: 'Confirmed', tone: 'cream' },
  { time: '2:00', job: 'Delivery', status: 'Waiting on parts', tone: 'peach' },
  { time: '4:15', job: 'Invoice to send', status: 'Ready', tone: 'cream' },
]

function SoftwareExample({ compact = false, className }: Props) {
  const shown = compact ? jobs.slice(0, 3) : jobs
  return (
    <Example
      scene="midday"
      className={className}
      done={['Four reports, now one screen', 'Each person sees their part', 'Works on a phone']}
      caption="An example: Monday, the whole day on one screen."
    >
      <div className="lw-ex-screen">
        <div className="lw-ex-head"><span>Today</span><span>Mon 9:20 am</span></div>
        <div className="lw-ex-roles" aria-label="Who is looking">
          <span className="is-on">Owner</span><span>Floor</span><span>Accountant</span>
        </div>
        <ul className="lw-ex-rows">
          {shown.map((j) => (
            <li key={j.job}>
              <span className="lw-ex-time">{j.time}</span>
              <span className="lw-ex-job">{j.job}</span>
              <span className={`lw-ex-tag is-${j.tone}`}>{j.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </Example>
  )
}

// Service 4, the security check: one page, what's fine and what to fix, in plain words. A check-up, never a scare.
const checks: { item: string; note: string; fine: boolean }[] = [
  { item: 'Backup', note: 'Tested on the day. It works.', fine: true },
  { item: 'Two-step sign-in', note: 'On for 3 of 5 accounts.', fine: false },
  { item: 'Old staff logins', note: '2 are still open.', fine: false },
  { item: 'Email scam settings', note: 'On, and set up well.', fine: true },
]

function SecurityExample({ compact = false, className }: Props) {
  const shown = compact ? checks.slice(0, 3) : checks
  return (
    <Example
      scene="dusk"
      className={className}
      done={['One page, plain words', "What's fine, what to fix", 'Yours to keep']}
      caption="An example: one page, no jargon."
    >
      <div className="lw-ex-screen">
        <div className="lw-ex-head"><span>Your security check</span><span>Page 1 of 1</span></div>
        <ul className="lw-ex-rows is-report">
          {shown.map((c) => (
            <li key={c.item}>
              <span className="lw-ex-job">{c.item}<small>{c.note}</small></span>
              <span className={c.fine ? 'lw-ex-tag is-lilac' : 'lw-ex-tag is-peach'}>{c.fine ? 'Fine' : 'To fix'}</span>
            </li>
          ))}
        </ul>
      </div>
    </Example>
  )
}

const bySlug: Record<string, (p: Props) => React.ReactNode> = {
  'websites-and-branding': WebsiteExample,
  automation: AutomationExample,
  'custom-software': SoftwareExample,
  'security-check': SecurityExample,
}

// The example for one service, by its slug. `compact` is the shorter version for the Services page.
export function ServiceExample({ slug, ...props }: Props & { slug: string }) {
  const One = bySlug[slug]
  return One ? <One {...props} /> : null
}
