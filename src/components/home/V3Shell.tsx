'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { home, heroFor, type HeroPick } from '@/content/home'
import { HeroV3 } from './V3Hero'

// The /v3 page frame. Same job as V2Shell (which /v2 keeps, untouched), plus one more preview switch:
//   ?accent=mint|coral|lilac   the pop colour
//   ?hero=left|centred         the hero layout
//   ?words=A|B|C               which hero words show (the default is `hero` in src/content/home.ts)
// The root carries the class "is-v3", so /v3-only styles never reach / or /v2.
// The dark switch bar is for review only: take it out when /v3 becomes the real homepage.
const ACCENTS = ['mint', 'coral', 'lilac']
const LAYOUTS = ['left', 'centred'] as const
const WORDS: HeroPick[] = ['A', 'B', 'C']

type Layout = (typeof LAYOUTS)[number]
type Props = { nav: React.ReactNode; children: React.ReactNode }
type Picks = { accent: string; layout: Layout; words: HeroPick }

function Frame({ nav, children, accent, layout, words, switches }: Props & Picks & { switches?: React.ReactNode }) {
  return (
    <div className="lw is-v2 is-v3" data-accent={accent} data-hero={layout} data-words={words}>
      {switches}
      {nav}
      <HeroV3 hero={heroFor(words)} layout={layout} />
      {children}
    </div>
  )
}

function Inner({ nav, children }: Props) {
  const params = useSearchParams()
  const accent = ACCENTS.includes(params.get('accent') ?? '') ? params.get('accent')! : 'mint'
  const layout = (LAYOUTS as readonly string[]).includes(params.get('hero') ?? '') ? (params.get('hero') as Layout) : 'left'
  const asked = (params.get('words') ?? '').toUpperCase() as HeroPick
  const words = WORDS.includes(asked) ? asked : home.hero
  const link = (p: Partial<Picks>) => {
    const next = { accent, layout, words, ...p }
    return `?accent=${next.accent}&hero=${next.layout}&words=${next.words}`
  }
  const switches = (
    <div className="lw-switch lw-mono" aria-label="Design switches (preview only)">
      <span>words:</span>
      {WORDS.map((w) => <a key={w} href={link({ words: w })} aria-current={w === words ? 'true' : undefined}>{w}</a>)}
      <span>accent:</span>
      {ACCENTS.map((a) => <a key={a} href={link({ accent: a })} aria-current={a === accent ? 'true' : undefined}>{a}</a>)}
      <span>hero:</span>
      {LAYOUTS.map((h) => <a key={h} href={link({ layout: h })} aria-current={h === layout ? 'true' : undefined}>{h}</a>)}
    </div>
  )
  return <Frame nav={nav} accent={accent} layout={layout} words={words} switches={switches}>{children}</Frame>
}

export function V3Shell(props: Props) {
  return (
    <Suspense fallback={<Frame {...props} accent="mint" layout="left" words={home.hero} />}>
      <Inner {...props} />
    </Suspense>
  )
}
