import Link from 'next/link'
import { CTA } from '@/components/home/Hero'
import { HOME, ROUTES, BOOK_HREF, OFFER_LINE, AREA_LINE } from '@/content/site'
import { MenuCloser } from './MenuCloser'
import { StickyBook } from '@/components/home/HomeApproved'

// Nav and footer for the new inner pages. Same look as the /v3 homepage (the lw-nav and lw-footer styles),
// with links that go to the new routes. The homepage's own nav and footer are left alone.

const links: [string, string][] = [
  [ROUTES.services, 'Services'],
  [ROUTES.whoWeHelp, 'Who We Help'],
  [ROUTES.about, 'About'],
]

export function SiteNav() {
  return (
    <nav className="lw-nav" aria-label="Main">
      <Link href={HOME} className="lw-wordmark" aria-label="Karavan IT Hub, home">
        <span className="lw-wordmark-k" aria-hidden="true">K</span>
        <span className="lw-wordmark-name" aria-hidden="true">Karavan <i>IT Hub</i></span>
      </Link>
      <div className="lw-menu">
        {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        <a href={BOOK_HREF} className="lw-btn is-small">{CTA}</a>
        <MenuCloser />
        <details className="lw-menu-mobile">
          <summary aria-label="Open menu">Menu</summary>
          <div className="lw-menu-sheet">
            <Link href={HOME}>Home</Link>
            {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            <a href={BOOK_HREF} className="lw-btn is-small lw-sheet-cta">{CTA}</a>
          </div>
        </details>
      </div>
    </nav>
  )
}

export function SiteFooter() {
  return (
    <footer className="lw-footer">
      <p className="lw-footer-about"><strong>{OFFER_LINE}</strong><br />{AREA_LINE}</p>
      <div>© 2026 Karavan IT Hub · Pelham, Ontario · Canadian-owned</div>
      <div>
        <Link href={HOME}>Home</Link>
        {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        {/* Insights sits in the footer first (4 Dec); the top menu is a separate yes from Nyah. */}
        <Link href={ROUTES.insights}>Insights</Link>
        {/* A plain text link in the footer only. The nav keeps the one button. */}
        <Link href={ROUTES.contact}>Contact</Link>
        <Link href={ROUTES.privacy}>Privacy</Link>
        <Link href={ROUTES.terms}>Terms</Link>
      </div>
    </footer>
  )
}

// The page wrapper: Light Warm ground (the /v3 version of it), nav on top, footer at the bottom.
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="lw is-v2 is-site" data-accent="lilac">
      <SiteNav />
      {children}
      <SiteFooter />
      {/* Phones: the same bottom "Book a free call" bar the homepage has. */}
      <StickyBook />
    </div>
  )
}

// A whole line in [brackets] is a placeholder for words that are still missing. Show it in a dashed box.
export const isPlaceholder = (s: string) => s.startsWith('[') && s.endsWith(']')

export function Words({ children }: { children: string }) {
  return isPlaceholder(children) ? <span className="lw-p-missing">{children}</span> : <>{children}</>
}
