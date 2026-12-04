'use client'

import { useEffect } from 'react'

// The phone menu is a <details>. This closes it on a tap outside it, on Esc, or after a link inside it is
// tapped, so it behaves like every other phone menu. Renders nothing.
export function MenuCloser() {
  useEffect(() => {
    const close = (except?: EventTarget | null) => {
      document.querySelectorAll<HTMLDetailsElement>('details.lw-menu-mobile[open]').forEach((d) => {
        if (!except || !d.contains(except as Node)) d.open = false
      })
    }
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null
      if (t?.closest('.lw-menu-sheet a')) { close(); return }
      close(e.target)
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey) }
  }, [])
  return null
}
