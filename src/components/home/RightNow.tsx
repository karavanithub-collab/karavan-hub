import { rightNow } from '@/content/right-now'

// One line of live, hand-updated truth: what we're building, for whom, the next opening.
export function RightNow({ onTeal = false }: { onTeal?: boolean }) {
  const r = rightNow
  const parts = [
    r.building && `Right now: building ${r.building}${r.forWhom ? ` for ${r.forWhom}` : ''}${r.where ? ` in ${r.where}` : ''}`,
    r.nextOpening && `next opening ${r.nextOpening}`,
  ].filter(Boolean)
  if (!parts.length) return null
  return (
    <p className={`lw-rightnow lw-mono ${onTeal ? 'is-on-teal' : ''}`}>
      <span>{parts.join(' · ')}</span>
      {r.updated && <span className="lw-hand lw-rightnow-hand">updated by hand, {r.updated}</span>}
    </p>
  )
}
