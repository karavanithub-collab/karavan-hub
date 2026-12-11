'use client'

import { useId, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { PROMISE as FOUNDER_PROMISE } from '@/components/home/Hero'
import { TEAM_PROMISE } from '@/content/site'
import { ContactLinks, hasContact } from '@/components/home/HomeApproved'
import { callForm } from '@/content/call-form'
import { PHONE } from '@/content/site'

// The call section for the new pages: the tap form (decision d28), three taps and two fields.
// Posts to /api/call, which accepts a phone number or an email.
// 27 Nov: brought up to the homepage form's standard (Impeccable critique of the inner pages):
//   the button says what happens next (d37), a missing field is named next to the field,
//   and a failed send says it is our fault and gives a way round it.

type Props = {
  heading: string
  // A placeholder line shown under the heading when the page has no closing line of its own yet.
  note?: string
  // Show "Don't see your business here? Book a call anyway."
  anyBusiness?: boolean
  // Show "You keep the one-page plan whether you go ahead or not." (the six trade pages, 1 Dec).
  keepPlan?: boolean
  // 'nyah' on the About page only, where she speaks as "I". Everywhere else the site says "our team" (d46).
  voice?: 'team' | 'nyah'
  // Up to three promises shown beside the form, where the owner decides (28 Nov).
  promises?: string[]
  // TRY, 11 Dec (the /home-next preview only): the tap questions to show in place of the usual three, and a line under the heading.
  taps?: { name: string; question: string; options: string[] }[]
  lead?: string
  // An optional one-line box, shown once one of these answers is tapped (Nyah, 11 Dec: like an intake form, "it's not required").
  more?: { label: string; after: string[] }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function CallTap({ heading, note, anyBusiness = false, keepPlan = false, voice = 'team', promises, taps = callForm.taps, lead, more }: Props) {
  const nyah = voice === 'nyah'
  const pathname = usePathname()
  const id = useId()
  const [picks, setPicks] = useState<Record<string, string>>({})
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [website, setWebsite] = useState('')
  const [extra, setExtra] = useState('')
  const showMore = !!more && Object.values(picks).some((v) => more.after.includes(v))
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({})
  const nameRef = useRef<HTMLInputElement>(null)
  const contactRef = useRef<HTMLInputElement>(null)

  // One box takes a phone number or an email (d28). An @ means the owner wants an email back.
  const isEmail = contact.includes('@')

  function check() {
    const next: { name?: string; contact?: string } = {}
    if (!name.trim()) next.name = callForm.nameError
    const value = contact.trim()
    const ok = isEmail ? EMAIL_RE.test(value) : value.replace(/\D/g, '').length >= 10
    if (!ok) next.contact = callForm.contactError
    setErrors(next)
    if (next.name) nameRef.current?.focus()
    else if (next.contact) contactRef.current?.focus()
    return !next.name && !next.contact
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!check()) return
    setState('sending')
    try {
      const res = await fetch('/api/call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), contact: contact.trim(), ...picks, ...(showMore && extra.trim() ? { note: extra.trim() } : {}), page: pathname, website }),
      })
      setState(res.ok ? 'sent' : 'failed')
    } catch {
      setState('failed')
    }
  }

  return (
    <section id="call" className="lw-section is-teal">
      <div className="lw-call lw-p-call">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <h2 className="lw-display">{heading}</h2>
          {lead && <p className="lw-call-lead">{lead}</p>}
          {note && <div><span className="lw-p-missing">{note}</span></div>}
          <div className="lw-p-call-lines">
            {/* Shown only once a business phone number is set in src/content/site.ts (Nyah, 30 Nov: no number until the VoIP line exists). */}
            {PHONE && (
              <p>
                {nyah ? callForm.talkNyah : callForm.talk}{' '}
                <a href={`tel:${PHONE.replace(/[^\d+]/g, '')}`} className="lw-contact-link">{PHONE}</a>.
              </p>
            )}
            {anyBusiness && <p>{callForm.anyBusiness}</p>}
            {keepPlan && <p>{callForm.keepPlan}</p>}
          </div>
          {promises && promises.length > 0 && (
            <ul className="lw-p-call-promises">
              {promises.slice(0, 3).map((p) => (
                <li key={p}>
                  <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 23 C10 26 13 30 16 33 C20 22 27 13 35 7" /></svg>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {state === 'sent' ? (
          <div className="lw-form-status" role="status" style={{ fontSize: 18 }}>
            Got it, {name.trim().split(' ')[0]}. {nyah ? 'Nyah' : 'Our team'} will {isEmail ? 'email you' : 'call you'} within one business day.
          </div>
        ) : (
          <form className="lw-form lw-tapform" onSubmit={submit} noValidate>
            {taps.map((tap) => (
              <fieldset key={tap.name} className="lw-tap-set">
                <legend>{tap.question}</legend>
                <div className="lw-tap-row">
                  {tap.options.map((option) => (
                    <label key={option} className="lw-tap">
                      <input
                        type="radio"
                        name={tap.name}
                        value={option}
                        checked={picks[tap.name] === option}
                        onChange={() => setPicks((p) => ({ ...p, [tap.name]: option }))}
                        // A second tap on a chosen answer clears it (11 Dec, Impeccable): the question can be skipped.
                        onClick={() => { if (picks[tap.name] === option) setPicks((p) => { const n = { ...p }; delete n[tap.name]; return n }) }}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            {more && (
              <div className="lw-tap-live" aria-live="polite">
                {showMore && (
                  <label className="lw-tap-more">
                    {more.label}
                    <input type="text" value={extra} maxLength={300} onChange={(e) => setExtra(e.target.value)} />
                  </label>
                )}
              </div>
            )}
            <label>
              {callForm.nameLabel}
              <input ref={nameRef} type="text" value={name} autoComplete="name" required
                onChange={(e) => { setName(e.target.value); setErrors((x) => ({ ...x, name: undefined })) }}
                aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name` : undefined} />
              {errors.name && <span id={`${id}-name`} className="lw-field-error">{errors.name}</span>}
            </label>
            <label>
              {callForm.contactLabel}
              <input ref={contactRef} type="text" value={contact} required autoCapitalize="none" autoCorrect="off" spellCheck={false}
                onChange={(e) => { setContact(e.target.value); setErrors((x) => ({ ...x, contact: undefined })) }}
                aria-invalid={!!errors.contact} aria-describedby={errors.contact ? `${id}-contact` : undefined} />
              {errors.contact && <span id={`${id}-contact`} className="lw-field-error">{errors.contact}</span>}
            </label>
            {/* Left empty by people; filled in by form-filling robots. Hidden from sight and from the keyboard. */}
            <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} className="lw-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" className="lw-btn" disabled={state === 'sending'}>
              {state === 'sending' ? 'Sending…' : nyah ? (isEmail ? 'Ask Nyah to email me' : 'Ask Nyah to call me') : (isEmail ? 'Email me back' : 'Call me back')}
            </button>
            <span className="lw-mono lw-promise">{isEmail ? `${nyah ? 'Nyah replies' : 'Our team replies'} by email within one business day.` : nyah ? FOUNDER_PROMISE : TEAM_PROMISE}</span>
            {state === 'failed' && (
              <div className="lw-form-status lw-form-failed" role="alert">
                That didn&apos;t send, and it&apos;s our fault, not yours. {hasContact ? <>Please call or email {nyah ? 'Nyah' : 'us'} directly: <ContactLinks /></> : 'Please try again in a minute.'}
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
