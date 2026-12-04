import { services, serviceNames } from '@/content/services'
import { PRICE_LINE } from '@/content/site'

// The homepage's questions. They live here, not in the page's component, so the same list feeds both
// the visible section and the FAQ data Google and AI tools read (JsonLd faqLd). One list, so they cannot disagree.
//
// "Do I have to learn new software?" and "Who owns what you build?" are the answers Nyah approved on /v2 (23 Oct).
// "Do you use AI?" is the 1 Dec wording (the copy audit's fix, Nyah's yes).
// 2 Dec, Arthur's words, waiting for Nyah's read: the US answer (the old one said "right across the border",
// which is only true for Buffalo), and two new questions built from lines already on the site: cost and the free call.

const from = (slug: string) => services.find((s) => s.slug === slug)?.tiers.find((t) => t.price)?.price
// "Websites and Branding from $2,500, ... and Security Check from $495": read from the services, never typed here.
const priced = services.map((s) => `${serviceNames[s.slug]} from ${from(s.slug)}`)
const priceList = `${priced.slice(0, -1).join(', ')} and ${priced[priced.length - 1]}`

export const homeFaqs: { q: string; a: string }[] = [
  { q: 'Do I have to learn new software?', a: 'No. We build around how your team already works.' },
  {
    q: 'Do you use AI?',
    a: "Yes, where it saves you time, and we tell you exactly where. Our team tests everything before it goes live. If it ever replies to your customers, the message says it's automatic, and they can always reach a person.",
  },
  {
    q: 'What does it cost?',
    a: `${priceList}, all plus HST. ${PRICE_LINE} You get your price in writing before we start.`,
  },
  {
    q: 'What happens on the free call?',
    a: "It's 20 minutes, on the phone, with a person from our team. No pitch. You describe what eats your week, in your own words. Within three business days you get a one-page plan, yours to keep.",
  },
  {
    q: 'Do you work with US businesses?',
    a: "Yes. We're based in Niagara, Ontario, and we work with small businesses across the United States. US clients get the quote in US dollars.",
  },
  { q: 'Who owns what you build?', a: 'You do. The site, the accounts, the code.' },
]
