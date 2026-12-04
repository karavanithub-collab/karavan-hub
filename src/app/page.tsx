import type { Metadata } from 'next'
import { SiteNav, SiteFooter } from '@/components/site/Chrome'
import { WhoWeHelp } from '@/components/site/WhoWeHelp'
import { CallTap } from '@/components/site/CallTap'
import { HeroHome, StatementHome, FixHome, StepsHome, AboutHome, FaqHome, StickyBook } from '@/components/home/HomeApproved'
import { SERVING_LINE } from '@/content/site'
import { JsonLd, websiteLd, faqLd } from '@/components/site/JsonLd'
import { homeFaqs } from '@/content/home-faq'

// The homepage (switched on 1 Dec 2026; Nyah: "Yes, switch it on"). It was built and reviewed at /v3.
// What is on it and why: the header of src/components/home/HomeApproved.tsx. The look: DESIGN.md.
// The page that used to live here (the first Light Warm draft) and every preview route removed the same day
// are kept in website-current/2026-12-01_before-homepage-switch/. The approved /v2 is kept in design/v2-frozen/.

export const metadata: Metadata = {
  title: { absolute: 'Karavan IT Hub | Websites, Automation and Custom Software for Small Businesses' },
  // Its own description (2 Dec): the old one was the Services page's, word for word, and too long for Google to show whole.
  description: `Websites, AI automation and custom software for small businesses. ${SERVING_LINE}`,
  alternates: { canonical: '/' },
  // A page's openGraph replaces the layout's, so the three shared values are repeated here.
  openGraph: { type: 'website', locale: 'en_CA', siteName: 'Karavan IT Hub', url: '/' },
}

export default function Home() {
  return (
    <div className="lw is-v2 is-site is-home" data-accent="lilac">
      <SiteNav />
      <HeroHome />
      <StatementHome pick="A" />
      <FixHome />
      <WhoWeHelp />
      <StepsHome />
      <AboutHome />
      <FaqHome />
      <CallTap heading="Tell Us the Slow Part of Your Week." />
      <SiteFooter />
      <StickyBook />
      <JsonLd data={websiteLd} />
      <JsonLd data={faqLd(homeFaqs)} />
    </div>
  )
}
