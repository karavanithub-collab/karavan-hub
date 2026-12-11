import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'

// The tap form on the new pages (src/components/site/CallTap.tsx) posts here:
// { name, contact, fixFirst?, when?, budget?, page? }. "contact" is a phone number or an email,
// which is why this is its own route: /api/contact only accepts an email.
// It sends one email to the owner. No key lives in this file; Resend reads it from the environment.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Line breaks are flattened so nothing typed into the form can add lines to the email's subject.
const clean = (value: unknown, max: number) =>
  typeof value === 'string' ? value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, max) : ''

// A simple brake (2 Dec): one address may send 5 requests in 10 minutes. It stops a script from flooding the
// inbox and using up the month's emails. It only remembers within one running copy of the site, so the
// stronger brake is a rate-limit rule in Vercel's Firewall (plans/2026-12-02_security-check.md).
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const recent = new Map<string, number[]>()

function tooMany(ip: string | null): boolean {
  if (!ip) return false // No address to count by: let it through rather than block a real person.
  const now = Date.now()
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (times.length >= MAX_PER_WINDOW) {
    recent.set(ip, times)
    return true
  }
  times.push(now)
  recent.set(ip, times)
  if (recent.size > 5000) recent.clear() // Never let the list grow without end.
  return false
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)

const row = (label: string, value: string) => `
  <tr style="border-top:1px solid #e2e8f0;">
    <td style="padding:10px 0;color:#64748b;font-size:13px;width:150px;vertical-align:top;">${label}</td>
    <td style="padding:10px 0;font-size:14px;line-height:1.6;">${value ? escapeHtml(value) : '<i style="color:#94a3b8;">not picked</i>'}</td>
  </tr>`

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // A hidden field people never see. If it is filled in, a robot did it: say thanks and send nothing.
    if (clean(body.website, 200)) return NextResponse.json({ success: true })

    const name = clean(body.name, 120)
    const contact = clean(body.contact, 160)
    const isEmail = EMAIL_RE.test(contact)
    const isPhone = !isEmail && contact.replace(/\D/g, '').length >= 7

    if (!name || (!isEmail && !isPhone)) {
      return NextResponse.json({ error: 'A name and a phone number or email are required.' }, { status: 400 })
    }

    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null
    if (tooMany(ip)) {
      return NextResponse.json({ error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 })
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    const from = process.env.RESEND_FROM ?? 'Karavan Hub <noreply@karavanhub.com>'
    const ownerEmail = process.env.CONTACT_EMAIL ?? 'karavan.it.hub@gmail.com'

    const { error } = await resend.emails.send({
      from,
      to: ownerEmail,
      ...(isEmail ? { replyTo: contact } : {}),
      subject: `Call request: ${name}`,
      html: `
        <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:600px;margin:0 auto;color:#0f172a;">
          <h1 style="font-size:20px;margin:0 0 4px;">Free call request</h1>
          <p style="margin:0 0 16px;font-size:13px;color:#64748b;">From the form on karavanhub.com${escapeHtml(clean(body.page, 200))}</p>
          <table style="width:100%;border-collapse:collapse;">
            ${row('Name', name)}
            ${row(isEmail ? 'Email' : 'Phone', contact)}
            ${row('Fix first', clean(body.fixFirst, 80))}
            ${row('When', clean(body.when, 80))}
            ${row('First step budget', clean(body.budget, 80))}
            ${row('In their words', clean(body.note, 300))}
          </table>
        </div>`,
    })

    if (error) {
      console.error('[call] send failed:', error)
      return NextResponse.json({ error: 'Could not send your request. Please try again.' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[call] error:', err)
    return NextResponse.json({ error: 'Could not send your request. Please try again.' }, { status: 500 })
  }
}
