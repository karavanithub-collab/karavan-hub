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

// The logo (d67, 6 Dec 2026; Nyah: "Yes, make it real"): the new logo in the menu and the footer, on every page. The files are
// copies of design/logo-2026-12/final/svg/, untouched (protocols/logo-guide.md: menu = mark + name, no line; footer = A, the
// handwritten line, only where the name is 32px tall or more, so phones get mark + name). Never redraw or retype it here.
// The K tile and typed name it replaces: website-current/2026-12-06_before-new-logo-in-menu/ and commit 900dc7a.

export function SiteNav() {
  return (
    <nav className="lw-nav" aria-label="Main">
      <Link href={HOME} className="lw-wordmark is-logo" aria-label="Karavan IT Hub, home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo/karavan-logo-on-light.svg" alt="" width={955} height={283} />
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

// next (TRY, 10 Dec; Nyah: "the footer definitely needs improvement"): the same words and links, set in columns.
// Made real on the homepage, 11 Dec (Nyah: "Yes, make real"): the homepage passes `cols`; the other pages keep the footer below
// until she says yes to the column footer on every page.
const footServices: [string, string][] = [['/services/websites-and-branding', 'Websites and Branding'], ['/services/automation', 'AI and Workflow Automation'], ['/services/custom-software', 'Custom Software'], ['/services/security-check', 'Security Check']]
function SiteFooterNext() {
  return (
    <footer className="lw-footer is-cols">
      <div className="lw-ft-brand">
        <Link href={HOME} className="lw-footer-logo" aria-label="Karavan IT Hub, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="is-line" src="/images/logo/karavan-logo-tagline-handwritten-on-light.svg" alt="" width={973} height={283} loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="is-plain" src="/images/logo/karavan-logo-on-light.svg" alt="" width={955} height={283} loading="lazy" />
        </Link>
        {/* 11 Dec (Nyah: "Yes, drop it"): no bold services line here; the Services column says it. */}
        <p className="lw-footer-about">{AREA_LINE}</p>
        {/* 11 Dec (Nyah: "showcase proudly Canadian on there with the Canadian flag"). The flag is drawn, so it shows on every device. */}
        <p className="lw-ft-ca">
          <svg viewBox="0 0 9600 4800" width="36" height="18" role="img" aria-label="The Canadian flag"><path fill="#d52b1e" d="m0 0h2400l99 99h4602l99-99h2400v4800h-2400l-99-99h-4602l-99 99H0z" /><path fill="#fff" d="m2400 0h4800v4800h-4800zm2490 4430-45-863a95 95 0 0 1 111-98l859 151-116-320a65 65 0 0 1 20-73l941-762-212-99a65 65 0 0 1-34-79l186-572-542 115a65 65 0 0 1-73-38l-105-247-423 454a65 65 0 0 1-111-57l204-1052-327 189a65 65 0 0 1-91-27l-332-652-332 652a65 65 0 0 1-91 27l-327-189 204 1052a65 65 0 0 1-111 57l-423-454-105 247a65 65 0 0 1-73 38l-542-115 186 572a65 65 0 0 1-34 79l-212 99 941 762a65 65 0 0 1 20 73l-116 320 859-151a95 95 0 0 1 111 98l-45 863z" /></svg>
          <span>Proudly Canadian</span>
        </p>
      </div>
      <nav className="lw-ft-cols" aria-label="Footer">
        <div>
          <p className="lw-ft-h">Services</p>
          {footServices.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          <Link href={ROUTES.services}>All Services</Link>
        </div>
        <div>
          <p className="lw-ft-h">Company</p>
          <Link href={ROUTES.whoWeHelp}>Who We Help</Link>
          <Link href={ROUTES.work}>Work</Link>
          <Link href={ROUTES.about}>About</Link>
          <Link href={ROUTES.insights}>Insights</Link>
          <Link href={ROUTES.contact}>Contact</Link>
        </div>
      </nav>
      <div className="lw-ft-end">
        <span>© 2026 Karavan IT Hub · Pelham, Ontario</span>
        <span><Link href={ROUTES.privacy}>Privacy</Link><Link href={ROUTES.terms}>Terms</Link></span>
      </div>
    </footer>
  )
}

export function SiteFooter({ cols = false }: { cols?: boolean } = {}) {
  if (cols) return <SiteFooterNext />
  return (
    <footer className="lw-footer">
      <Link href={HOME} className="lw-footer-logo" aria-label="Karavan IT Hub, home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="is-line" src="/images/logo/karavan-logo-tagline-handwritten-on-light.svg" alt="" width={973} height={283} loading="lazy" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="is-plain" src="/images/logo/karavan-logo-on-light.svg" alt="" width={955} height={283} loading="lazy" />
      </Link>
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
