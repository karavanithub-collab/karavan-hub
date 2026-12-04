import type { Metadata } from 'next'
import { SiteShell } from '@/components/site/Chrome'

// Privacy policy, approved by Nyah 24 Oct 2026 (task w04). Source text: website-copy/privacy-policy.md in the project folder.
// When hello@karavanhub.com exists, replace the Gmail address here (two places).

export const metadata: Metadata = {
  title: { absolute: 'Privacy Policy | Karavan IT Hub' },
  description: 'What karavanhub.com collects when you use a form or sign up for the newsletter, why, and how to ask us to delete it.',
  alternates: { canonical: '/privacy-policy' },
  robots: { index: true, follow: true },
}

const EMAIL = 'karavan.it.hub@gmail.com'

export default function PrivacyPolicy() {
  return (
    <SiteShell>
    <section className="lw-section">
    <article className="mx-auto max-w-[720px] pb-16 pt-10 text-[17px] leading-[1.7] text-[var(--ink)]">
      <h1 className="lw-display lw-p-h1">Privacy Policy</h1>
      <p className="mt-3 text-sm text-[var(--ink-muted)]">Last updated: 24 October 2026</p>

      <p className="mt-8">
        Karavan IT Hub is a small business in Pelham, Ontario. This page says what we collect when you use karavanhub.com, why, and what you can ask us to do about it.
      </p>

      <h2 className="!mt-10 lw-display text-[28px] !leading-[1.2]">What we collect, and why</h2>
      <p className="mt-3">
        When you fill in a form on this site, we receive what you typed: your name, your email address, your business name if you gave it, what you are interested in, and your message. The form sends it to us as an email. We use it to reply to you and for nothing else.
      </p>
      <p className="mt-3">
        If you sign up for our newsletter, we keep your email address so we can send it. Every email we send has an unsubscribe link, and we stop the moment you use it.
      </p>
      <p className="mt-3">
        We use Vercel Analytics to count visits to pages. It does not use cookies and does not identify you. We see how many people visited a page, which country they were in and what kind of device they used. We do not see who you are.
      </p>
      <p className="mt-3">We do not run advertising trackers, and we do not place cookies on your device for marketing.</p>

      <h2 className="!mt-10 lw-display text-[28px] !leading-[1.2]">Where it goes</h2>
      <p className="mt-3">
        Form messages and newsletter emails are sent through Resend, an email service, and arrive in our business mailbox at Google. Our website runs on Vercel. These companies process the data on our behalf and store it on servers that may be outside Canada, including in the United States. We do not sell your information, and we do not share it with anyone else unless the law requires it.
      </p>

      <h2 className="!mt-10 lw-display text-[28px] !leading-[1.2]">How long we keep it</h2>
      <p className="mt-3">
        We keep your message as long as we are talking with you about work, and for up to one year after that in case you come back. Newsletter addresses are kept until you unsubscribe. You can ask us to delete anything sooner.
      </p>

      <h2 className="!mt-10 lw-display text-[28px] !leading-[1.2]">Your choices</h2>
      <p className="mt-3">
        You can ask us, at any time, to show you what we hold about you, correct it, or delete it. Email{' '}
        <a href={`mailto:${EMAIL}`} className="text-[var(--pop-text-on-cream)] underline">{EMAIL}</a> and we will do it within 30 days.
      </p>

      <h2 className="!mt-10 lw-display text-[28px] !leading-[1.2]">Questions or complaints</h2>
      <p className="mt-3">
        Write to <a href={`mailto:${EMAIL}`} className="text-[var(--pop-text-on-cream)] underline">{EMAIL}</a>. If you are not happy with our answer, you can contact the Office of the Privacy Commissioner of Canada at{' '}
        <a href="https://www.priv.gc.ca" className="text-[var(--pop-text-on-cream)] underline" rel="noopener">priv.gc.ca</a>.
      </p>

      <h2 className="!mt-10 lw-display text-[28px] !leading-[1.2]">Changes</h2>
      <p className="mt-3">If we change how we handle your information, we will update this page and the date at the top.</p>
    </article>
    </section>
    </SiteShell>
  )
}
