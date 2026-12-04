// Every page now brings its own nav and footer (SiteNav and SiteFooter in src/components/site/Chrome.tsx).
// Until 1 Dec 2026 this file also wrapped the old pages in the old Navbar and Footer; those pages are gone.
// The old Navbar.tsx and Footer.tsx are still in this folder, unused, and can be deleted in a later tidy-up.
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <main id="main-content" role="main">
      {children}
    </main>
  )
}
