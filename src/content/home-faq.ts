import { services } from '@/content/services'
import { PRICE_LINE } from '@/content/site'

// The homepage's questions. They live here, not in the page's component, so the same list feeds both
// the visible section and the FAQ data Google and AI tools read (JsonLd faqLd). One list, so they cannot disagree.
//
// The eight (d75 the questions, d78 the answers, d79 made real; 8 Dec 2026). The questions are the words owners type into
// Google (research/Marketing - Customer Rx - SMBs Search Intent Info.md, Part 4, "For the homepage"). The answers are
// round 3, which Nyah approved the same day ("Yes, these are right", then "This is okay for now. We'll review it again").
// Her rules for every FAQ: name the service words people search for ("AI receptionist, AI consulting, workflow automation
// ... custom APIs ... custom dashboards"); on price say where plans start, that there is a Custom option, and that a
// monthly plan and its length are told first ("how do we reassure somebody who doesn't know anything about us?"); show
// that people stay in charge ("we still understand the importance of human oversight"). Her direction lifts "AI at most
// once per section" for this section. Fuller answers are fine: the section is a drop-down.
// The first sentence of each answer is the answer: the page shows it on its own line, and it is what Google quotes.
// Never put "[" in an answer: faqLd drops any answer that has one.
// Prices are read from the service files. Still owed by Nyah: what the AI receptionist does and its price (d74), so
// answer 3 names it with no price. Folded in from the six questions these replace (they are in commit 68209e4 and at the
// end of website-copy/2026-12-08_homepage-questions-draft.md, with rounds 1 and 2): "Who owns what you build?" (1),
// "Do I have to learn new software?" (4), "Do you use AI?" (5).

const from = (slug: string) => services.find((s) => s.slug === slug)?.tiers.find((t) => t.price)?.price

export const homeFaqs: { q: string; a: string }[] = [
  {
    q: 'How much does a website cost for a small business?',
    a: `A website with us starts from ${from('websites-and-branding')}, plus HST, with a Custom option for bigger sites. You get your price in writing before we start, so nothing comes as a surprise, and you own the domain, the site and every file. ${PRICE_LINE}`,
  },
  {
    q: 'Is there a monthly fee?',
    a: 'Only if your project needs one, and you see it in writing first. Every service has a starting price and a Custom option. If you choose a monthly plan, your quote shows the monthly cost and how long it runs before you agree to anything. Website care, for example, is from $129 a month, plus HST.',
  },
  {
    q: 'I keep missing calls when I’m on a job. What can I do?',
    a: `Have every missed call texted back. The caller gets a text in your name, in words you approved, saying it’s an automatic reply, and you call back when you’re free. If you’d rather every call is answered, we also set up an AI receptionist. It says it’s an assistant, and the caller can always reach a person. Text back is part of Automation, from ${from('automation')}, plus HST.`,
  },
  {
    q: 'My apps don’t talk to each other. Can you connect them?',
    a: `Usually, yes. This is workflow automation and API integration: we connect the tools you already pay for, like QuickBooks, Jane, Jobber, Square and your Google or Microsoft accounts, so you type things once. Connecting one or two tools is Automation, from ${from('automation')}. If they can’t share well, we build Custom Software around how your team already works, such as a custom dashboard or a custom API between your systems, from ${from('custom-software')}. Both are plus HST.`,
  },
  {
    q: 'How can AI help my small business?',
    a: 'AI takes the repeat work off your team: details typed once, enquiries sorted with a reply drafted, invoices that chase themselves. That is AI automation. We also set up AI agents and assistants that answer common questions from your own information. People stay in charge. Our team tests everything before it goes live, a person on your team can always step in, and when a customer is talking to an assistant, it says so. Not sure where AI fits? Our AI consulting gives you a written plan of where it would save you time and where it wouldn’t, from $950, credited to any build you sign within 60 days.',
  },
  {
    q: 'Someone who left might still get into our email. Can you check?',
    a: `Yes, that’s what the Security Check is for. You sign in while a person on our team looks at who can still get into your email, files and accounts. It takes about one to two hours, and we never ask for your passwords. Within three business days you get a one-page report. It’s a one-time job, from ${from('security-check')}, plus HST, with nothing monthly after it.`,
  },
  {
    q: 'You’re in Canada. Can you work with my business in the US?',
    a: 'Yes. We’re a Canadian team based in Niagara, Ontario, just across the border from Buffalo, and we work with small businesses across the United States. US clients get the quote in US dollars, and the free call is on the phone.',
  },
  {
    q: 'What happens on the free call?',
    a: 'It’s 20 minutes, on the phone, with a person from our team. You describe what eats your week, in your own words. Within three business days you get a one-page plan, yours to keep.',
  },
]
