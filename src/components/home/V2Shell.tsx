'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

// Reads ?accent=mint|coral|lilac and ?hero=left|centred from the URL and sets data attributes on the
// page root, so Nyah can compare palettes and heroes on the real page. Defaults: mint, left.
const ACCENTS = ['mint', 'coral', 'lilac']
const HEROES = ['left', 'centred']

type Props = { nav: React.ReactNode; left: React.ReactNode; centred: React.ReactNode; children: React.ReactNode }

function Inner({ nav, left, centred, children }: Props) {
  const params = useSearchParams()
  const accent = ACCENTS.includes(params.get('accent') ?? '') ? params.get('accent')! : 'mint'
  const hero = HEROES.includes(params.get('hero') ?? '') ? params.get('hero')! : 'left'
  return (
    <div className="lw is-v2" data-accent={accent} data-hero={hero}>
      <div className="lw-switch lw-mono" aria-label="Design switches (preview only)">
        <span>accent:</span>
        {ACCENTS.map((a) => <a key={a} href={`?accent=${a}&hero=${hero}`} aria-current={a === accent ? 'true' : undefined}>{a}</a>)}
        <span>hero:</span>
        {HEROES.map((h) => <a key={h} href={`?accent=${accent}&hero=${h}`} aria-current={h === hero ? 'true' : undefined}>{h}</a>)}
      </div>
      {nav}
      {hero === 'centred' ? centred : left}
      {children}
    </div>
  )
}

export function V2Shell(props: Props) {
  return (
    <Suspense fallback={<div className="lw is-v2" data-accent="mint" data-hero="left">{props.nav}{props.left}{props.children}</div>}>
      <Inner {...props} />
    </Suspense>
  )
}
