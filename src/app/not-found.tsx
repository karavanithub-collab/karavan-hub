import type { Metadata } from 'next'
import Link from 'next/link'
import { HOME, ROUTES } from '@/content/site'
import { SiteShell } from '@/components/site/Chrome'

// Shown for any address that no longer exists (added 1 Dec 2026, when the old pages came down).
// Words are Arthur's draft, for Nyah's read.
export const metadata: Metadata = {
  title: { absolute: 'Page Not Found | Karavan IT Hub' },
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <SiteShell>
      <section id="top" className="lw-section is-teal lw-p-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-p-hero-in">
          <h1 className="lw-display lw-p-h1">We Can&apos;t Find That Page.</h1>
          <p className="lw-p-lead">We rebuilt the site, and some old addresses went with it. What you were looking for is probably on one of these.</p>
          <div className="lw-p-action">
            <Link href={HOME} className="lw-btn">Go to the homepage</Link>
          </div>
          <p className="lw-p-lead">
            <Link href={ROUTES.services}>Services</Link> · <Link href={ROUTES.whoWeHelp}>Who We Help</Link> · <Link href={ROUTES.work}>Work</Link> · <Link href={ROUTES.contact}>Contact</Link>
          </p>
        </div>
      </section>
    </SiteShell>
  )
}
