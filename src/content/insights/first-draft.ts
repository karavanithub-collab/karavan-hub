import type { Article } from './types'

// Rewritten 4 Dec 2026 from the old "Your Business Doesn't Need More Hours. It Needs an AI Admin." (10 Jul 2026).
// Arthur's draft, waiting for Nyah's read. What changed and why: website-copy/2026-12-04_insights-articles-check.md.
// The address is the old one, so links to the old article still open it.
// Rules that shaped it: AI named plainly in the text, never in the headline; no customer details in a public AI tool;
// no number without a source the reader can open; "our team" voice (d46); one button phrase.
export const firstDraft: Article = {
  slug: 'llm-personal-admin',
  name: 'The First Draft Is the Slow Part. Hand It Over.',
  seo: {
    title: 'How to Use ChatGPT, Claude or Gemini for Business Emails and Quotes | Karavan IT Hub, Niagara',
    description:
      'Six writing jobs a small business owner can hand to an AI assistant today, how to ask so the draft is worth reading, and what stays with you. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  h1: 'The First Draft Is the Slow Part. Hand It Over.',
  lead: 'Emails, quotes, meeting notes. An AI assistant like ChatGPT, Claude or Gemini writes the first version in a minute. You check it and send it. Here is how to ask so the draft is worth reading.',
  published: '2026-07-10',
  updated: '2026-12-04',
  service: 'automation',
  serviceLine: 'When the same message comes in every day, we connect it to your tools: a reply is drafted from your own information and waits for a person on your team to approve it.',
  blocks: [
    { t: 'p', text: 'Sunday night. The emails you meant to answer on Thursday, and a quote you promised for Monday.' },
    { t: 'p', text: 'None of it is hard. All of it is slow, because every one starts from a blank page.' },
    { t: 'p', text: 'An AI assistant is good at that part. You tell it who you’re writing to and what you want, and it writes a first version in under a minute. You read it, fix what’s off and send it. The judgement stays with you.' },

    { t: 'h2', id: 'what', text: 'What It Is, in One Paragraph' },
    { t: 'p', text: 'ChatGPT, Claude and Gemini are writing assistants you type to in plain sentences. They have read a great deal of text, so they’re good at producing a clear draft of almost anything written. They don’t know your customers, your prices or your history unless you tell them. Treat one like a new hire on day one: quick, well read, and in need of a proper brief.' },
    { t: 'p', text: 'It does save time. In [a 2023 study in the journal Science](https://www.science.org/doi/10.1126/science.adh2586), 453 professionals did everyday writing tasks, some of them with ChatGPT. The ones who used it finished 40% faster, and their work was rated higher.' },

    { t: 'h2', id: 'jobs', text: 'Six Jobs to Hand Over First' },
    {
      t: 'steps',
      items: [
        { name: 'Replies to email.', text: 'The follow-up after a call, the polite no, the request for a missing document. You’ve written each one a hundred times.' },
        { name: 'Quotes and proposals.', text: 'Give it the job, the price and the dates. It lays them out as a clean document: what’s included, the timeline, the price, what happens next.' },
        { name: 'Meeting notes.', text: 'Paste your rough notes. Ask for what was decided, who does what, and by when. Send that to everyone who was in the room.' },
        { name: 'The questions you get every week.', text: 'Hours, turnaround, what’s included, how to pay. Write each answer once, properly, and save it.' },
        { name: 'Job postings.', text: 'Describe the role and the person you’re hoping for. Ask for a posting that’s specific and honest about the work.' },
        { name: 'Posts and announcements.', text: 'You decide what to say. It turns one piece of news into an email, a post and a caption. Pick the one that sounds like you.' },
      ],
    },

    { t: 'h2', id: 'ask', text: 'How to Ask: Four Things in Every Request' },
    { t: 'p', text: 'Most people who give up on these tools typed one vague line and got one vague answer. A request that works has four parts.' },
    {
      t: 'steps',
      items: [
        { name: 'Who it’s helping.', text: '“You’re helping me run a six-person bookkeeping office.”' },
        { name: 'The situation.', text: 'Who you’re writing to, and what just happened.' },
        { name: 'The job.', text: 'Exactly what you want back: “a reply that explains the invoice”.' },
        { name: 'The limits.', text: 'Length, tone, what to leave out.' },
      ],
    },
    {
      t: 'ask',
      label: 'what you type',
      body: 'You’re helping me run a six-person bookkeeping office. A client emailed to ask why this month’s invoice is higher than last month’s. The reason: we filed two extra returns for them. Write a reply that explains it plainly. Under 100 words, friendly, no jargon. Don’t apologise for the price.',
    },
    { t: 'p', text: 'If the draft is off, say so, the way you would to a person: “shorter”, “less formal”, “add our turnaround time”. You don’t start again.' },
    { t: 'hand', text: 'It never gets tired of rewriting. You will, so stop at two rounds.' },

    { t: 'h2', id: 'yours', text: 'What Stays With You' },
    {
      t: 'list',
      items: [
        'The facts. An assistant can state a wrong date or a wrong number with complete confidence. Check every name, figure and date before you send.',
        'The relationship. It doesn’t know that this client has been with you for nine years, or that the last job ran late. You do.',
        'Anything legal, medical or financial. It can draft a contractor agreement. Only a lawyer can tell you whether it holds up.',
        'Your customers’ privacy. Never paste a customer’s name, health details or account numbers into a free AI tool. Describe the situation instead: “a client in health care”, not a name.',
      ],
    },

    { t: 'h2', id: 'start', text: 'Start With One Email' },
    { t: 'p', text: 'There’s one email you’ve been putting off. You know which one.' },
    { t: 'p', text: 'Open the assistant you like. Paste the email in, with the names taken out. Type: “Help me reply. I want to {the outcome you want}. Warm, direct, under 100 words.” Read what comes back, change two things and send it.' },

    { t: 'h2', id: 'next', text: 'When the Drafts Should Write Themselves' },
    { t: 'p', text: 'Typing a request each time works for a handful of emails a week. When the same kind of message comes in every day, like booking questions, quote requests or invoice reminders, the better fix is to connect the drafting to the tools you already use. The reply is written from your own information and waits for a person on your team to approve it.' },
    { t: 'p', text: 'That is the work on our [AI and Workflow Automation](/services/automation) page. On the free call we look at your week and tell you where it would save time, and where it wouldn’t be worth paying for.' },
  ],
  // Opened and read on 4 Dec 2026. The figures in the old article could not be found at their source and were cut.
  sources: [
    { label: 'Shakked Noy and Whitney Zhang, “Experimental evidence on the productivity effects of generative artificial intelligence”, Science, 14 July 2023.', href: 'https://www.science.org/doi/10.1126/science.adh2586' },
  ],
}
