import type { Metadata } from 'next'
import { SiteNav, SiteFooter } from '@/components/site/Chrome'
import { WhoWeHelp } from '@/components/site/WhoWeHelp'
import { CallTap } from '@/components/site/CallTap'
import { InsightsHome } from '@/components/home/InsightsHome'
import { HeroHome, StatementHome, FixHome, StepsHome, AboutHome, FaqHome, StickyBook, type Photos } from '@/components/home/HomeApproved'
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

// The polaroids (5 Dec 2026; Nyah: "Yes, do it"): ten photos in the polaroid frame of the design she approved on 23 Oct.
// Two were swapped the same day for better ones (Nyah: "Yes, save them"): step 2 and step 3. Niagara was swapped too and
// put back within the hour, at her word.
// Every one is a free Unsplash photo with no people in view, saved into public/images/home/ (the site loads no outside
// picture hosts). Where each came from: design/polaroid-preview-2026-12-04/photo-sources.md (in the project folder).
const H = '/images/home'
// The hero (d50, 5 Dec; Nyah: "A, no frame"): the desk photo she picked on 4 Dec fills the right half of the teal panel,
// edge to edge, with no frame. The styles cut it to its lower part, so the framed photo of two people on the wall above
// the desk never shows. The tilted snapshot it replaces is in commit c47f4bd.
// The new top (d61, 6 Dec; Nyah: "Yes, put it live"): her headline "We Make Your Business Easier to Run." with "Easier"
// circled (words="easier"), and in place of the two sticky notes a drawn example screen pinned to the monitor with the
// lilac caption "An example" (marks). On phones the photo comes first. The top it replaces ("The Slow Part of Your Week,
// Handled.") is in commit df124aa. Eight rounds and their Impeccable scores: website-copy/2026-12-05_homepage-personality-round.md.
// The photo (d62, 6 Dec; Nyah: "we need to show a sunlit room with a laptop", chose B, then "A, save photo"): a sunlit desk
// by a balcony window, saved from Unsplash (photo-1744051515057, free; source in design/polaroid-preview-2026-12-04/photo-sources.md).
// Plain, no drawn screen and no sticky notes; the CSS for it is keyed to the number in the file name. On phones it comes first,
// edge to edge (Impeccable, 6 Dec: 20/28 before, 22 with this photo, fixes applied after). The desk photo it replaces is in commit 5e31336.
const HERO = { photo: `${H}/hero-sunlit-desk-1744051515057.jpg`, photoLayout: 'half' as const, words: 'easier' as const }
const photos: Photos = {
  // What We Fix (d65, 6 Dec; Nyah: "Yes, make it real"): the five service pictures she loved on the Google profile, a warm photo
  // with our own example on the screen or page. Cut from the finished pictures in google-profile/service-creatives-2026-12-05/round-2/
  // (recipe and photo sources in its README.md); free Unsplash photos, no faces (hands are fine, d59), no real business on a screen.
  // The five plain photos they replace are in commit 25a163e.
  'websites-and-branding': `${H}/fix-websites-example-site.jpg`, // a laptop on a sunlit desk showing the plumbing example site
  automation: `${H}/fix-automation-text-back.jpg`, // a phone on a teal notebook showing a missed-call text back
  'custom-software': `${H}/fix-custom-software-dashboard.jpg`, // hands on a tablet showing "This Month at a Glance"
  'security-check': `${H}/fix-security-check-phone.jpg`, // a phone on a stand showing "Who Can Get Into Your Accounts"
  plan: `${H}/fix-plan-one-page.jpg`, // "Your One-Page Plan" on a page in the sun, a pen across it
  // How It Goes (d71 words and button; photos d72, 7 Dec; Nyah: "we need better pictures.. search unsplash... it needs to go with
  // our brand and feel real", then "Your picks 1C 2C 3A"): three plain, real, free Unsplash photos, a hand doing the thing in each,
  // no faces (d59), nothing drawn on a screen. Sources: design/homepage-how-it-goes-2026-12-06/round-2-real-photos-2026-12-07/candidates.md.
  // The three made pictures they replace (our example drawn on a phone, a page and a laptop) were never pushed; they are kept in
  // design/homepage-how-it-goes-2026-12-06/pictures-in-your-hands/.
  step1: `${H}/step-1-phone-in-sunlit-hand.jpg`, // Kaboompics 38981 (Nyah picked it): a hand holding a phone, sun on the hand, a dark ribbed wall
    step2: `${H}/step-2-hands-typing-laptop.jpg`, // Kaboompics 38976: two hands typing on a laptop, a cream sleeve
    step3: `${H}/step-3-laptop-by-window.jpg`, // Kaboompics 38972 (Nyah picked it): a laptop on a wooden desk by a window, a hand on the keys; the site name on the screen is softened
  about: `${H}/niagara-falls.jpg`, // Niagara Falls with the tour boat. Nyah, 5 Dec: "that picture ... was perfect". Leave it.
}

// The photo beside the questions (d90, made real 9 Dec). Kaboompics 38983, free for commercial use; computers only.
const FAQ_PHOTO = { src: '/images/home/faq-on-a-call-window-light.jpg', alt: 'A woman on a phone call, standing in a patch of sunlight by a doorway, her face turned away.', caption: 'ask us on the free call' }

export default function Home() {
  return (
    <div className="lw is-v2 is-site is-home" data-accent="lilac">
      <SiteNav />
      <HeroHome {...HERO} />
      <StatementHome pick="A" />
      <FixHome pictures="polaroid" photos={photos} />
      <WhoWeHelp />
      <StepsHome pictures="polaroid" photos={photos} />
      <AboutHome pictures="polaroid" photos={photos} />
      {/* Insights, the form and the footer (11 Dec 2026; Nyah: "Yes, make real"; Impeccable 26 / 26 / 25).
          Insights sits above the questions, so the page ends questions, then the form.
          The form asks one thing, what they are looking for (sent as fixFirst, so the email needs no change), with an
          optional line for "Not Sure Yet" and "Something Else"; no budget question (Nyah: "No budget").
          The footer is in columns with "Proudly Canadian"; the other pages keep the old footer until she says yes. */}
      <InsightsHome />
      <FaqHome mark photo={FAQ_PHOTO} />
      <CallTap heading="Tell Us What You’re Looking For." lead="Leave your name and a phone number or email, and our team gets back to you within one business day."
        taps={[{ name: 'fixFirst', question: 'Pick the closest one (you can skip this)', options: ['Website Design', 'Custom Software', 'Dashboards', 'Workflow Automation', 'AI Consulting', 'Cybersecurity', 'Not Sure Yet', 'Something Else'] }]}
        more={{ label: 'Tell us in a line (optional)', after: ['Not Sure Yet', 'Something Else'] }} />
      <SiteFooter cols />
      <StickyBook />
      <JsonLd data={websiteLd} />
      <JsonLd data={faqLd(homeFaqs)} />
    </div>
  )
}
