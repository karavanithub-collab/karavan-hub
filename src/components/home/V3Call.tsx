'use client'

import { useState } from 'react'
import { Underlined } from './marks'
import { CTA, PROMISE } from './Hero'
import { home } from '@/content/home'

// 8. The call, with the copy deck's words (src/content/home.ts, `call`). Three fields, one button, the risk line
// under it. /v2 keeps Call.tsx as it is.
//
// The field says "Email or phone", so both have to arrive:
//   an email goes to /api/contact as { name, email, message }, the same as the /v2 form;
//   a phone number goes to /api/call (the route the inner pages' form uses), because /api/contact turns
//   away anything that is not an email. That route keeps the first 80 characters of the answer.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function CallV3() {
  const c = home.call
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [slow, setSlow] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const who = name.trim()
    const reach = contact.trim()
    const isEmail = EMAIL_RE.test(reach)
    const isPhone = !isEmail && reach.replace(/\D/g, '').length >= 7
    if (!who || (!isEmail && !isPhone)) { setState('error'); return }
    setState('sending')
    try {
      const res = await fetch(isEmail ? '/api/contact' : '/api/call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          isEmail
            ? { name: who, email: reach, message: slow || '(no answer given)' }
            : { name: who, contact: reach, fixFirst: slow, page: ' (homepage form)' },
        ),
      })
      setState(res.ok ? 'sent' : 'error')
    } catch {
      setState('error')
    }
  }

  return (
    <section id="call" className="lw-section is-teal" style={{ minHeight: 640 }}>
      <div className="lw-call lw3-call">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <h2 className="lw-display">
            {c.h2} <Underlined stroke="var(--mint)">{c.h2Mark}</Underlined>
          </h2>
          <div className="lw-mono" style={{ color: 'var(--mono-on-teal)' }}>{c.contact.join(' · ')}</div>
          <p className="lw-trust">{c.trust.join(' · ')}</p>
        </div>

        {state === 'sent' ? (
          <div className="lw-form-status" style={{ fontSize: 18 }}>{c.sent}</div>
        ) : (
          <form className="lw-form" onSubmit={submit} noValidate>
            <label>
              {c.fields.name}
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
            </label>
            <label>
              {c.fields.contact}
              <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} required />
            </label>
            <label>
              {c.fields.slow}
              <input type="text" value={slow} onChange={(e) => setSlow(e.target.value)} />
            </label>
            <button type="submit" className="lw-btn" disabled={state === 'sending'}>
              {state === 'sending' ? c.sending : CTA}
            </button>
            <span className="lw-mono lw-promise">{PROMISE}</span>
            <span className="lw3-reply">{c.reply}</span>
            {state === 'error' && (
              <div className="lw-form-status" role="alert">{c.error}</div>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
