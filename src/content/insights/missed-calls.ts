import type { Article } from './types'

// Rewritten 4 Dec 2026 from the old "What If You Never Had to Answer 'What Are Your Hours?' Again?" (3 Feb 2026).
// Arthur's draft, waiting for Nyah's read. What changed and why: website-copy/2026-12-04_insights-articles-check.md.
// The address is the old one, so links to the old article still open it.
// Rules that shaped it: an automatic reply says it is automatic and the caller can always reach a person (1 Dec);
// no number without a source the reader can open; "our team" voice (d46); one button phrase.
export const missedCalls: Article = {
  slug: 'auto-reply-automation',
  name: 'Text Back the Calls You Miss',
  seo: {
    title: 'Missed-Call Text Back for Small Businesses | Karavan IT Hub, Niagara',
    description:
      'What to send when you can’t pick up: three example texts for a clinic, a trade and a restaurant, and when you don’t need one. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  h1: 'Text Back the Calls You Miss',
  lead: 'You can’t pick up with a client in the chair or your hands under a sink. A short text can go back for you in seconds. Here is what it should say, and when you don’t need one.',
  // Nyah's picture from the old article (4 Dec: "I like the images that I used"), cropped; the original is auto-reply-hero.png.
  cover: { src: '/images/insights/missed-calls-cover.jpg', alt: 'A teal telephone receiver lying off the hook on a peach background.', width: 992, height: 591 },
  published: '2026-02-03',
  updated: '2026-12-04',
  service: 'automation',
  serviceLine: 'If your phone or booking tool already has a text back, switching it on and writing the message is our set-up job. If it doesn’t, we build one on your own business number.',
  setUpFirst: true,
  blocks: [
    { t: 'p', text: 'The phone rings. You’re with a customer. It rings out.' },
    { t: 'p', text: 'When you look, there’s a missed call and no voicemail. You call back at six and nobody answers. That person has found somebody else by then, and you never learn what they wanted.' },

    { t: 'h2', id: 'why', text: 'Why the Call Gets Missed' },
    { t: 'p', text: 'Nobody misses calls from being careless. A hairdresser has both hands in someone’s hair. A plumber is under a sink. A front desk has a patient standing at it. The call comes at the moment you’re doing the work you’re paid for.' },
    { t: 'p', text: 'People who phone a business usually want one of four things: a price, a time, whether you do the job, or how soon you can come. They want it now. When nobody answers, calling the next name on the list is easier than waiting for a callback.' },

    { t: 'p', text: 'The figure you’ll see quoted everywhere is that small businesses leave 62% of their calls unanswered. It comes from [one month-long test of 85 businesses in 2016](https://411locals.us/small-business-owners-dont-answer-62-of-phone-calls/), so treat it as a rough guide. The number that matters is the one on your own phone.' },

    { t: 'h2', id: 'what', text: 'What a Text Back Does' },
    { t: 'p', text: 'A text back is one small piece of automation. When a call to your business line rings out, the caller gets a text within a few seconds. It says you can’t answer right now, that the message is automatic, and how to book, ask a question or reach a person.' },
    { t: 'p', text: 'The caller learns that you’re open and that someone will come back to them. Most reply with what they need. You answer when your hands are free, and the conversation has already started.' },
    { t: 'hand', text: 'It answers at 9 pm on a Sunday, and it never puts anyone on hold.' },

    { t: 'h2', id: 'say', text: 'What the Text Should Say' },
    { t: 'p', text: 'Three things, in this order.' },
    {
      t: 'steps',
      items: [
        { name: 'Say it’s automatic.', text: 'People forgive a machine that says it’s a machine. They don’t forgive one that pretends to be you.' },
        { name: 'Give one next step.', text: 'A booking link, or “reply here with what you need”. One step gets used; a menu of five doesn’t.' },
        { name: 'Leave a way to reach a person.', text: 'A word to reply with, or a number to call, for the caller who can’t wait.' },
      ],
    },
    { t: 'p', text: 'Here are three you can copy. Put your own details where the words are underlined, and only promise a reply time you can keep. The clinic one asks for a name and a time, never the reason for the visit: health details don’t belong in a text.' },
    {
      t: 'text',
      label: 'for a clinic',
      body: 'Automatic text from {clinic name}: we’re with a patient and couldn’t pick up. To book or change a visit: {booking link}. Or reply with your name and a good time to call, and a person at our front desk will phone you back {today}. If it can’t wait, call {number} and press 1.',
    },
    {
      t: 'text',
      label: 'for a trade',
      body: 'Automatic text from {business name}: we’re on a job and missed your call. Reply with what you need and your address, and {your name} will text you back by {time}. Water coming in or no heat? Reply URGENT and we’ll call you within {15 minutes}.',
    },
    {
      t: 'text',
      label: 'for a restaurant',
      body: 'Thanks for calling {restaurant}. This is an automatic text: we’re in service and couldn’t answer. Hours: {hours}. Reserve a table: {link}. Menu: {link}. An allergy, or a group of eight or more? Reply here and a person will text you back.',
    },
    { t: 'p', text: 'The first text is a fixed message you wrote. It isn’t AI. If you later want an assistant that answers common questions from your own information, it says it’s an assistant, and a person on your team can always step in.' },

    { t: 'h2', id: 'skip', text: 'When You Don’t Need One' },
    { t: 'p', text: 'If someone at your front desk catches every call, keep your money. Before you decide, look at the missed-call list on your business phone for one week.' },
    {
      t: 'list',
      items: [
        'Two or three missed calls a week: call them back yourself. A text back is probably not worth paying for.',
        'Two or three a day: each one is a person who wanted to give you work. This is where a text back earns its keep.',
      ],
    },

    { t: 'h2', id: 'setup', text: 'How to Set It Up' },
    { t: 'p', text: 'Look in the tools you already pay for first. Some phone and booking tools have a missed-call text built in and switched off. If yours does, the job is to turn it on and write a good message.' },
    { t: 'p', text: 'If yours doesn’t, it can be built on your own business number and your own accounts, which stay in your name. That is the work on our [AI and Workflow Automation](/services/automation) page. Either way you see it working, and you sign off, before a single customer gets a text.' },
  ],
  // Opened and read on 4 Dec 2026. The other figures in the old article could not be found at their source and were cut.
  sources: [
    { label: '411 Locals, “SMBs Don’t Answer 62% of Phone Calls”, 18 January 2016. Calls to 85 businesses, tracked for 30 days.', href: 'https://411locals.us/small-business-owners-dont-answer-62-of-phone-calls/' },
  ],
}
