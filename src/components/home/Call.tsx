'use client'

import { useState } from 'react'
import { Underlined } from './marks'
import { CTA } from './Hero'

// Final section: the call form. Posts to the existing /api/contact route as { name, email, message },
// the same shape the old homepage form used, so the Resend email keeps working.
export function Call({ trust = false }: { trust?: boolean }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [slow, setSlow] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) { setState('error'); return }
    setState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message: slow || '(no answer given)' }),
      })
      setState(res.ok ? 'sent' : 'error')
    } catch {
      setState('error')
    }
  }

  return (
    <section id="call" className="lw-section is-teal" style={{ minHeight: 640 }}>
      <div className="lw-call">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <h2 className="lw-display">
            Tell us the slow part of your <Underlined stroke="var(--mint)">week.</Underlined>
          </h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: '27px', color: 'var(--on-teal-muted)', maxWidth: 440 }}>
            We reply within one business day, with a call, not a sales sequence.
          </p>
          <div className="lw-mono" style={{ color: 'var(--mono-on-teal)' }}>[YOUR PHONE] · [YOUR EMAIL] · Instagram [HANDLE]</div>
          {trust && (
            <p className="lw-trust">
              What you tell us stays with us. Your data lives in [Canada / your own accounts], nothing we build trains on it, and a person on our team reviews every piece before it reaches you.
            </p>
          )}
        </div>

        {state === 'sent' ? (
          <div className="lw-form-status" style={{ fontSize: 18 }}>
            Got it. We&apos;ll reply within one business day.
          </div>
        ) : (
          <form className="lw-form" onSubmit={submit} noValidate>
            <label>
              Your name
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
            </label>
            <label>
              Email or phone
              <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
            </label>
            <label>
              What takes the most time in your week?
              <input type="text" value={slow} onChange={(e) => setSlow(e.target.value)} />
            </label>
            <button type="submit" className="lw-btn" disabled={state === 'sending'}>
              {state === 'sending' ? 'Sending…' : CTA}
            </button>
            {state === 'error' && (
              <div className="lw-form-status" role="alert">Add your name and a way to reach you, then try again.</div>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
