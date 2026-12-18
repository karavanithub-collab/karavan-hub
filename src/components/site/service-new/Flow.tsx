'use client'
import { useEffect, useRef, useState } from 'react'

// TRY, 14 Dec 2026 (Nyah: "I need a really good way to show examples of our services ... very similar to Cohere ...
// visual representation always helps"; "more specific ... a whole like proper system"). One worked example for
// Workflow Automation: one job followed from the first call to paid. The steps are on the left, the screen for the
// chosen step sits on the leaf on the right, and each step says what happened before and what happens now.
// The handwritten note on each step is the owner's pain in owner words (research Part 6, the 10 pains; paraphrased,
// never a quoted person). Every word and every figure in the screens is Arthur's draft, and the whole thing is captioned "an example".

type Step = { id: string; name: string; pain: string; before: string; now: string; check?: string }

const steps: Step[] = [
  { id: 'call', pain: 'I was under a sink. They called the next name on Google.', name: 'The Call', before: 'You’re on a job. The call goes to voicemail, and the caller rings the next name on Google.', now: 'The caller gets a text back in seconds. It says it’s automatic, and they can reply or ask for a person.' },
  { id: 'quote', pain: 'I do quotes at night, after the kids go down.', name: 'The Quote', before: 'Typed tonight, from notes on the back of a receipt.', now: 'The details from the text fill in the quote.', check: 'You read it and press send.' },
  { id: 'booking', pain: 'None of my apps talk to each other.', name: 'The Booking', before: 'Copied into the calendar by hand, and once in a while into the wrong day.', now: 'The customer says yes, and the job lands in the calendar with the address.' },
  { id: 'invoice', pain: 'I type the same job again and again.', name: 'The Invoice', before: 'Typed a third time, after the job, when you get to it.', now: 'You mark the job done on your phone. The invoice is made from the quote.', check: 'You can change it before it goes.' },
  { id: 'reminder', pain: 'I hate chasing people for money.', name: 'The Reminder', before: 'You chase it when you remember, and it feels awkward every time.', now: 'A polite reminder goes out by itself. It says it’s automatic.' },
  { id: 'paid', pain: 'I never know who has paid.', name: 'Paid', before: 'You open the bank app to find out who paid.', now: 'Paid shows on one list, beside the job it belongs to.' },
]

// 15 Dec 2026 (Nyah: "Yes, build it"): the same block for Custom Software and Dashboards. Not one job through time
// but one shop, six parts of the business, each run from the same place. The shop "sells and services equipment",
// the same kind of business as the Custom Software proof card. Every word and figure is Arthur's draft.
const softwareSteps: Step[] = [
  { id: 'place', pain: 'The spreadsheet runs the business, and it keeps breaking.', name: 'One Place', before: 'One spreadsheet, emailed around. Nobody is sure which copy is the right one.', now: 'Everyone works in one place, at the counter or on a phone. There is one copy.' },
  { id: 'stock', pain: 'I find out we’re out when a customer asks.', name: 'Stock', before: 'Counted by hand on a quiet day, and wrong by the next busy one.', now: 'A sale takes the item off the count. Low stock shows before you run out.' },
  { id: 'repair', pain: 'Customers call to ask where their machine is, and I have to go and look.', name: 'Repairs', before: 'A paper tag on the machine, and a walk to the workshop for every call.', now: 'Each repair has a status anyone at the counter can read. The customer gets a text when it’s ready, and the text says it’s automatic.', check: 'The technician marks it ready.' },
  { id: 'customer', pain: 'It’s all in one person’s head.', name: 'Customers', before: 'What they bought and what you fixed lives in someone’s memory, or in a drawer.', now: 'One record for each customer: what they bought, what you repaired, what’s still under warranty.' },
  { id: 'books', pain: 'I type every sale into the accounting software again.', name: 'The Books', before: 'Typed into the accounting software at night, from the day’s slips.', now: 'Each sale and repair goes to your accounting software by itself.', check: 'Your bookkeeper reviews the month.' },
  { id: 'month', pain: 'I can’t see how the month is going without asking around.', name: 'The Month', before: 'You ask three people, then add it up on Sunday night.', now: 'Sales, repairs and stock on one screen, up to date, on your phone.' },
]

// 16 Dec 2026 (Nyah: "Yes, build it"): the same block for Website Design and Branding. One visitor followed from the
// search to the call, through a landscaping business's new site. Pains are paraphrased from research Part 6
// (pains 2, 3, 6 and the approved homepage line). Every word and figure is Arthur's draft.
const websiteSteps: Step[] = [
  { id: 'search', pain: 'People look us up, then call someone else.', name: 'The Search', before: 'Your listing shows an old name and a line that says nothing about the work.', now: 'Your listing says what you do and where you work, in the words people type.' },
  { id: 'first', pain: 'Our website doesn’t look like us any more.', name: 'The First Screen', before: 'A stock photo, a slogan, and a menu to dig through.', now: 'What you do, where, and one button, all on the first phone screen.' },
  { id: 'price', pain: 'People ask what it costs, then go quiet.', name: 'The Price', before: '“Call for pricing.” A visitor has to phone just to learn the range.', now: 'Starting prices sit on the page, so a visitor knows the range before they ask.', check: 'You set every price.' },
  { id: 'proof', pain: 'Our best work is on my phone, not on the site.', name: 'The Proof', before: 'No photos of real jobs, and reviews nobody can find.', now: 'Real jobs with a before and an after, and what the customer said.', check: 'You choose which jobs go up.' },
  { id: 'ask', pain: 'Messages from the site land in an inbox nobody checks.', name: 'The Request', before: 'A long form, and an email that sits unread until the weekend.', now: 'One short form. The request reaches your phone, and the visitor gets a reply that says it’s automatic.' },
  { id: 'yours', pain: 'My website guy has all the logins.', name: 'Yours', before: 'The domain and the logins are in someone else’s name.', now: 'The domain, the site and every login are in your name. You can change the words yourself.' },
]

// 16 Dec 2026 (Nyah: "Yes, build it"): the same block for the Cybersecurity Check. Six things a person checks, in no
// order, at a six-person bookkeeping firm. Four of the six pains are the approved "Sound Familiar?" lines of the
// Security Check page; every fact (what is checked, the one-page report, three business days, no passwords asked)
// is from src/content/services/security-check.ts. The rest is Arthur's draft. A check-up, never a threat.
// REBUILT 16 Dec (Nyah: "Yes, rebuild it") from the deep round, research/Marketing - Customer Rx - Cybersecurity Pains
// Deep Round.md: the parts are the owners' six pains in the order of how often they came up (fake invoice email 19
// threads, "where do I start" 11, forms I can't answer 11, who holds the logins 10, backups, paying monthly without
// knowing what it covers 8). One moment only: the Check (from $495). Each "after" line is shown by its screen.
// Honest notes kept: no setting stops the fake invoice on its own; we don't sign a form for the owner; the report
// is not a compliance document. Pains are paraphrased, never a quoted person; lines 4 and 5 are approved page lines.
const securitySteps: Step[] = [
  { id: 'fake', pain: 'It looked exactly like our supplier’s email. We paid it.', name: 'Fake Invoices', before: 'A “we changed banks” email arrives, and nobody checks before paying.', now: 'You know if your email is sending copies outside. Your report carries one rule: phone a number you already know before any bank detail changes.' },
  { id: 'start', pain: 'Nobody here is the IT person. I don’t know where to start.', name: 'Where to Start', before: 'Too much advice, and no way to tell what matters first.', now: 'In about one to two hours a person on our team has looked at the five things that matter most: email, logins, old staff access, backups and website settings.' },
  { id: 'form', pain: 'The insurance renewal asks questions I can’t answer.', name: 'Insurance Form', before: 'You guess at the answers, or leave them blank.', now: 'You know the true answer to what these forms ask most: two-step sign-in, backups, and who still has access.' },
  { id: 'old', pain: 'Someone left last year. I’m not sure their login was switched off.', name: 'Old Logins', before: 'Nobody keeps a list of who can sign in to what.', now: 'One list of every person and every account, with the logins that should be switched off marked.', check: 'You sign in while we look. We never ask for your passwords.' },
  { id: 'backup', pain: 'I don’t know if our backup actually works.', name: 'Backups', before: 'A backup runs somewhere. Nobody has tried to get a file back.', now: 'You know when the last backup ran, what it covers, and whether anyone has tested it.' },
  { id: 'report', pain: 'We pay for IT every month, and I couldn’t tell you what it covers.', name: 'The Report', before: 'A long report nobody reads, or no report at all.', now: 'One page in plain words: what to fix first and what can wait. It’s yours to keep, and you don’t have to switch IT providers.' },
]

// 16 Dec 2026 (Nyah: "AI consulting specifically, that's fine. Work on it."): the same block for AI Consulting. One plan
// followed from the first call to the page the owner keeps, at a family-run catering company. Facts are the ones
// on the AI Consulting preview page and confirmed by Nyah (9 Dec): the whole path on one page, a person on our team
// writes the plan, from $950 as a starting price only, one-time with no monthly fee, the owner may take it to anyone,
// the plan's price comes off a build signed within 60 days. Build prices are the services' own from-prices.
// Pain 1 is the approved homepage line; the others are drafts from research Part 6 (pains 1, 3, 4, 8).
const consultingSteps: Step[] = [
  { id: 'c-call', pain: 'Everyone says use AI. I don’t know where it would help us.', name: 'The Call', before: 'You try a tool because someone online said it changed their business.', now: 'You walk us through a normal week on the phone. No tool is named yet.' },
  { id: 'c-path', pain: 'We keep paying for apps, and they still don’t talk to each other.', name: 'The Path', before: 'Each job lives in a different app, and partly in someone’s head.', now: 'The whole path of one job on one page: every step, the tool it uses and the person who does it.' },
  { id: 'c-tools', pain: 'There’s a new charge on the card every month. I couldn’t tell you what half of them are for.', name: 'The Tools', before: 'You pay for tools nobody has opened in months.', now: 'Every tool on one list, with what it costs and who uses it. The ones nobody uses are marked.' },
  { id: 'c-ai', pain: 'I don’t have time to fight a chatbot. Neither do my customers.', name: 'Where It Helps', before: 'A chatbot on the site, because everyone else has one.', now: 'The plan names the jobs where AI would save you time, and the jobs where it wouldn’t. You decide what goes ahead.' },
  { id: 'c-order', pain: 'Several things need fixing and I don’t know the order.', name: 'The Order', before: 'Everything feels urgent, so nothing starts.', now: 'Every step in order, each with its price in writing, and what to leave alone.' },
  { id: 'c-yours', pain: 'I don’t want advice that only works if I buy from the adviser.', name: 'Yours', before: 'A report written to sell you the next thing.', now: 'The plan is yours to keep. Take it to anyone you like. If we build it within 60 days, the plan’s price comes off.' },
]

const flows = {
  consulting: { steps: consultingSteps, leaf: '/images/services/leaf-consulting.jpg', ordered: true, label: 'Six steps of one plan', cap: 'an example: one plan, from the call to the page you keep' },
  security: { steps: securitySteps, leaf: '/images/services/leaf-security.jpg', ordered: false, label: 'Six things one check looks at', cap: 'an example: what a check looks at', labels: ['Before the check', 'After the check'] },
  websites: { steps: websiteSteps, leaf: '/images/services/leaf-websites.jpg', ordered: true, label: 'Six steps of one visitor', cap: 'an example: one visitor, from the search to the request' },
  automation: { steps, leaf: '/images/services/leaf-automation.jpg', ordered: true, label: 'The six steps of one job', cap: 'an example: one job, start to finish' },
  software: { steps: softwareSteps, leaf: '/images/services/leaf-software.jpg', ordered: false, label: 'Six parts of one shop', cap: 'an example: one shop, one place to run it' },
} as const
export type FlowName = keyof typeof flows

function Tick() {
  return <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 23 C10 26 13 30 16 33 C20 22 27 13 35 7" /></svg>
}

function Screen({ id }: { id: string }) {
  if (id === 'call') return (
    <div className="fx-screen">
      <div className="fx-bar">Messages<span>Tue 2:14 pm</span></div>
      <p className="fx-chip">Missed call · 2:14 pm</p>
      <ol className="fx-thread">
        <li className="is-us">This is an automatic text. Sorry we missed your call. Reply here, or text PERSON and one of us will call you back.</li>
        <li className="is-them">Water heater is leaking. Can someone come Thursday?</li>
      </ol>
    </div>
  )
  if (id === 'quote') return (
    <div className="fx-screen">
      <div className="fx-bar">Quote · draft<span>Filled in from the text</span></div>
      <ul className="fx-rows">
        <li><span>Customer<small>From the missed call</small></span><b>J. Martin</b></li>
        <li><span>Job<small>From the reply</small></span><b>Water heater, leaking</b></li>
        <li><span>Day asked for</span><b>Thursday</b></li>
        <li><span>Price<small>From your price list</small></span><b>$480</b></li>
      </ul>
      <p className="fx-btn">Waiting for you to read and send</p>
    </div>
  )
  if (id === 'booking') return (
    <div className="fx-screen">
      <div className="fx-bar">Calendar<span>Thursday</span></div>
      <ul className="fx-day">
        <li><i>9:00</i><span>Furnace check · Oak St.</span></li>
        <li className="is-new"><i>1:30</i><span>Water heater · J. Martin<small>Added when the quote was accepted</small></span></li>
        <li><i>4:00</i><span>Boiler quote · Pine Ave.</span></li>
      </ul>
    </div>
  )
  if (id === 'invoice') return (
    <div className="fx-screen">
      <div className="fx-bar">Invoice · ready<span>Made from the quote</span></div>
      <ul className="fx-rows">
        <li><span>J. Martin<small>Water heater, leaking</small></span><b>$480</b></li>
        <li><span>Job marked done</span><b>Thu 3:10 pm</b></li>
        <li><span>Sent to</span><b>The customer’s phone</b></li>
      </ul>
      <p className="fx-btn">Waiting for you to send</p>
    </div>
  )
  if (id === 'reminder') return (
    <div className="fx-screen">
      <div className="fx-bar">Messages<span>A week later</span></div>
      <p className="fx-chip">Invoice not paid yet</p>
      <ol className="fx-thread">
        <li className="is-us">This is an automatic reminder. Your invoice for Thursday’s visit is still open. You can pay from the link, or reply to reach a person.</li>
        <li className="is-them">Sorry, paying now.</li>
      </ol>
    </div>
  )
  if (id === 'search') return (
    <div className="fx-screen">
      <div className="fx-bar">Search<span>lawn care near me</span></div>
      <div className="fx-serp">
        <p className="fx-serp-url">yourbusiness.ca</p>
        <p className="fx-serp-title">Lawn Care and Garden Design in Your Town | Your Business</p>
        <p className="fx-serp-desc">Weekly lawn care, garden beds and spring clean-ups. Starting prices on the page. Ask for a quote in a minute.</p>
      </div>
      <ul className="fx-ticks"><li><Tick />Says what you do</li><li><Tick />Says where you work</li></ul>
    </div>
  )
  if (id === 'first') return (
    <div className="fx-screen">
      <div className="fx-bar">yourbusiness.ca<span>On a phone</span></div>
      <div className="fx-site">
        <p className="fx-site-h">Lawns and Gardens, Looked After All Season</p>
        <p className="fx-site-p">Weekly lawn care and garden design for homes in your town.</p>
        <p className="fx-site-b">Get a quote</p>
      </div>
    </div>
  )
  if (id === 'price') return (
    <div className="fx-screen">
      <div className="fx-bar">Prices<span>On the page</span></div>
      <ul className="fx-rows">
        <li><span>Weekly lawn care<small>Mow, trim, edges</small></span><b>From $45 a visit</b></li>
        <li><span>Spring clean-up<small>Beds, leaves, first cut</small></span><b>From $180</b></li>
        <li><span>Garden design<small>Plan and planting</small></span><b>From $1,200</b></li>
      </ul>
    </div>
  )
  if (id === 'proof') return (
    <div className="fx-screen">
      <div className="fx-bar">Our Work<span>Real jobs</span></div>
      <ul className="fx-rows">
        <li><span>Front garden, Elm St.<small>Before and after photos</small></span><em className="is-fine">On the site</em></li>
        <li><span>Back lawn, Birch Rd.<small>“It looks like a different house.”</small></span><em className="is-fine">On the site</em></li>
        <li><span>Corner lot, King St.<small>Waiting for you to choose</small></span><em>Not yet</em></li>
      </ul>
    </div>
  )
  if (id === 'ask') return (
    <div className="fx-screen">
      <div className="fx-bar">Quote request<span>Sat 9:40 am</span></div>
      <p className="fx-chip">Sent to your phone</p>
      <ol className="fx-thread">
        <li className="is-them">Weekly lawn care, corner lot. Can you start in May?</li>
        <li className="is-us">This is an automatic reply. We have your request, and one of us will call you within one business day. Reply here to reach a person.</li>
      </ol>
    </div>
  )
  if (id === 'yours') return (
    <div className="fx-screen">
      <div className="fx-bar">Your Website<span>Who holds what</span></div>
      <ul className="fx-rows">
        <li><span>Domain<small>yourbusiness.ca</small></span><em className="is-fine">In your name</em></li>
        <li><span>The site</span><em className="is-fine">In your name</em></li>
        <li><span>Logins</span><em className="is-fine">In your name</em></li>
      </ul>
      <ul className="fx-ticks"><li><Tick />You own it</li><li><Tick />Yours to keep</li></ul>
    </div>
  )
  if (id === 'fake') return (
    <div className="fx-screen">
      <div className="fx-bar">Email<span>Checked</span></div>
      <ul className="fx-rows">
        <li><span>Copies sent outside<small>A rule forwarding mail to another address</small></span><em>1 found</em></li>
        <li><span>Two-step sign-in on email</span><em className="is-fine">On</em></li>
        <li><span>Faked sender protection<small>Makes your address harder to fake</small></span><em>Off</em></li>
      </ul>
      <p className="fx-btn">No setting stops a fake invoice. A call to a number you know does.</p>
    </div>
  )
  if (id === 'start') return (
    <div className="fx-screen">
      <div className="fx-bar">The Check<span>1 to 2 hours, nothing installed</span></div>
      <ul className="fx-rows">
        <li><span>Email</span><em className="is-fine">Looked at</em></li>
        <li><span>Logins and two-step sign-in</span><em className="is-fine">Looked at</em></li>
        <li><span>Old staff access</span><em className="is-fine">Looked at</em></li>
        <li><span>Backups</span><em className="is-fine">Looked at</em></li>
        <li><span>Website settings</span><em className="is-fine">Looked at</em></li>
      </ul>
    </div>
  )
  if (id === 'form') return (
    <div className="fx-screen">
      <div className="fx-bar">Insurance Renewal<span>What it asks</span></div>
      <ul className="fx-rows">
        <li><span>Two-step sign-in on email?</span><em className="is-fine">Yes</em></li>
        <li><span>Backups tested?</span><em>Not yet</em></li>
        <li><span>Old staff access removed?</span><em>Not yet</em></li>
      </ul>
      <p className="fx-btn">You fill in the form, with true answers</p>
    </div>
  )
  if (id === 'old') return (
    <div className="fx-screen">
      <div className="fx-bar">Who Can Sign In<span>7 people</span></div>
      <ul className="fx-rows">
        <li><span>A. Clarke<small>Left last spring</small></span><em>Still open</em></li>
        <li><span>Email<small>6 people, one login each</small></span><em className="is-fine">Checked</em></li>
        <li><span>Accounting software<small>One password for everyone</small></span><em>Shared</em></li>
      </ul>
      <p className="fx-btn">One old login to switch off</p>
    </div>
  )
  if (id === 'backup') return (
    <div className="fx-screen">
      <div className="fx-bar">Backup<span>Checked</span></div>
      <ul className="fx-rows">
        <li><span>Last backup</span><b>Last night</b></li>
        <li><span>Covers</span><b>The shared files</b></li>
        <li><span>Tested<small>Has a file ever been brought back?</small></span><em>Not yet</em></li>
      </ul>
    </div>
  )
  if (id === 'report') return (
    <div className="fx-screen">
      <div className="fx-bar">Your Report<span>Within three business days</span></div>
      <ul className="fx-rows">
        <li><span>Fix first<small>Remove the forwarding rule, switch off one old login</small></span><em>Now</em></li>
        <li><span>Fix next<small>Own logins for accounting, test the backup, sender protection</small></span><em>This month</em></li>
        <li><span>Your rule<small>Phone a number you know before bank details change</small></span><em className="is-fine">In writing</em></li>
      </ul>
      <ul className="fx-ticks"><li><Tick />One page</li><li><Tick />Yours to keep</li><li><Tick />Keep your IT provider</li></ul>
    </div>
  )
  if (id === 'place') return (
    <div className="fx-screen">
      <div className="fx-bar">Your Shop<span>Counter · Workshop · Office</span></div>
      <ul className="fx-rows">
        <li><span>Stock<small>Parts and machines</small></span><b>214 items</b></li>
        <li><span>Repairs<small>In the workshop now</small></span><b>9 open</b></li>
        <li><span>Customers<small>With what they bought</small></span><b>1,180</b></li>
        <li><span>This Month<small>Sales and repairs</small></span><b>Up to date</b></li>
      </ul>
    </div>
  )
  if (id === 'stock') return (
    <div className="fx-screen">
      <div className="fx-bar">Stock<span>Counted as you sell</span></div>
      <ul className="fx-rows">
        <li><span>Trimmer line<small>42 on the shelf</small></span><em className="is-fine">Fine</em></li>
        <li><span>Chain oil, 1 L<small>3 on the shelf</small></span><em>Low</em></li>
        <li><span>Mower blade, 21 in<small>None on the shelf</small></span><em>On order</em></li>
      </ul>
      <p className="fx-btn">Chain oil is low</p>
    </div>
  )
  if (id === 'repair') return (
    <div className="fx-screen">
      <div className="fx-bar">Repairs<span>9 open</span></div>
      <ul className="fx-rows">
        <li><span>Ride-on mower<small>R. Singh</small></span><em>Waiting for a part</em></li>
        <li><span>Generator<small>Maple Farm</small></span><em>On the bench</em></li>
        <li><span>Chainsaw<small>L. Brown · automatic text sent</small></span><em className="is-fine">Ready</em></li>
      </ul>
    </div>
  )
  if (id === 'customer') return (
    <div className="fx-screen">
      <div className="fx-bar">Customer<span>L. Brown</span></div>
      <ul className="fx-rows">
        <li><span>Bought<small>In March</small></span><b>Chainsaw</b></li>
        <li><span>Repaired<small>Today</small></span><b>Chain and bar</b></li>
        <li><span>Warranty</span><b>Until next March</b></li>
      </ul>
    </div>
  )
  if (id === 'books') return (
    <div className="fx-screen">
      <div className="fx-bar">Sent to Your Books<span>Today</span></div>
      <ul className="fx-rows">
        <li><span>Sale<small>Trimmer</small></span><b>$240</b></li>
        <li><span>Repair<small>L. Brown, chainsaw</small></span><b>$95</b></li>
        <li><span>Sale<small>Chain oil, 1 L</small></span><b>$18</b></li>
      </ul>
      <ul className="fx-ticks"><li><Tick />Nothing typed twice</li></ul>
    </div>
  )
  if (id === 'month') return (
    <div className="fx-screen">
      <div className="fx-bar">This Month at a Glance<span>Up to date</span></div>
      <ul className="fx-rows">
        <li><span>Sales</span><b>$38,400</b></li>
        <li><span>Repairs finished</span><b>61</b></li>
        <li><span>Waiting for a part</span><b>4</b></li>
      </ul>
      <ul className="fx-ticks"><li><Tick />One place</li><li><Tick />Yours to keep</li></ul>
    </div>
  )
  return (
    <div className="fx-screen">
      <div className="fx-bar">This Week<span>One list</span></div>
      <ul className="fx-rows">
        <li><span>J. Martin<small>Water heater</small></span><em className="is-fine">Paid</em></li>
        <li><span>Oak St.<small>Furnace check</small></span><em className="is-fine">Paid</em></li>
        <li><span>Pine Ave.<small>Boiler quote</small></span><em>Quote sent</em></li>
      </ul>
      <ul className="fx-ticks"><li><Tick />Typed once</li><li><Tick />Nothing chased by hand</li></ul>
    </div>
  )
}

// Round 2 (Nyah: "it should be contained within [the leaf backdrop] in itself, similar to Cohere", "in like a block"):
// everything sits inside one leaf block: the six steps across the top, the pain, before and now on the left, the
// screen on the right. Nothing opens or closes, so nothing jumps and there is nothing to scroll back to.
export function Flow({ which = 'automation' }: { which?: FlowName }) {
  // 15 Dec (Nyah: "Yes, remove them"): a block whose parts have no order shows no numbers, no "3 of 6" and no "Next:".
  const { steps, leaf, label, cap, ordered } = flows[which]
  const [beforeLabel, nowLabel] = 'labels' in flows[which] ? (flows[which] as { labels: readonly [string, string] }).labels : ['Before', 'Now']
  const [on, setOnRaw] = useState(0)
  const block = useRef<HTMLElement>(null)
  const want = useRef(false)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  // 17 Dec: inside a real page the page's own sticky call bar would sit on this block's Back and Next row on phones.
  // While the block is on screen the page carries a class that slides that bar away (flow.css).
  useEffect(() => {
    const el = block.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => document.documentElement.classList.toggle('fx-on-screen', e.isIntersecting))
    io.observe(el)
    return () => { io.disconnect(); document.documentElement.classList.remove('fx-on-screen') }
  }, [])
  // After Impeccable (24 / 21 / 20): on phones and tablets a new step starts at the top of the block, under the menu,
  // so the reader never has to scroll back up; the tabs are real tabs (names, a panel, arrow keys).
  const setOn = (i: number) => {
    setOnRaw(i)
    // Only when the top of the block has gone under the menu: a tap never moves a block that is already in view.
    want.current = window.matchMedia('(max-width: 900px)').matches && !!block.current && block.current.getBoundingClientRect().top < 76
  }
  // After the new step is on the page, bring the top of the block back under the menu.
  // Phones: keep the chosen step's chip in view in its sliding row.
  useEffect(() => {
    const t = tabs.current[on]; const row = t?.parentElement
    if (t && row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }, [on])
  useEffect(() => {
    if (!want.current) return
    want.current = false
    const el = block.current
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'instant' })
  }, [on])
  const key = (e: React.KeyboardEvent, i: number) => {
    const to = e.key === 'ArrowRight' ? (i + 1) % steps.length : e.key === 'ArrowLeft' ? (i + steps.length - 1) % steps.length : e.key === 'Home' ? 0 : e.key === 'End' ? steps.length - 1 : -1
    if (to < 0) return
    e.preventDefault(); setOnRaw(to); tabs.current[to]?.focus()
  }
  const s = steps[on]
  return (
    <figure className="fx-block" ref={block} data-flow={which}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="fx-leaf" src={leaf} alt="" />
      <div className="fx-tabs" role="tablist" aria-label={label}>
        {steps.map((t, i) => (
          <button key={t.id} ref={(el) => { tabs.current[i] = el }} id={'fx-tab-' + t.id} type="button" role="tab" aria-selected={i === on} aria-controls="fx-panel" aria-label={ordered ? 'Step ' + (i + 1) + ': ' + t.name : t.name} tabIndex={i === on ? 0 : -1} onKeyDown={(e) => key(e, i)} className={i < on ? "is-done" : i === on ? "is-on" : undefined} onClick={() => setOn(i)}>
            {ordered && <span className="fx-num" aria-hidden="true">{i + 1}</span>}<span className="fx-tabname">{t.name}</span>
          </button>
        ))}
      </div>
      <div className="fx-body" key={s.id} id="fx-panel" role="tabpanel" aria-labelledby={'fx-tab-' + s.id}>
        <div className="fx-words">
          <p className="fx-stepname lw-display">{ordered && <span>{on + 1} of {steps.length}</span>}{s.name}</p>
          <p className="lw-hand fx-note"><span className="sr-only">What owners tell us: </span>“{s.pain}”</p>
          <p className="fx-before"><b>{beforeLabel}</b>{s.before}</p>
          <p className="fx-now"><b>{nowLabel}</b>{s.now}</p>
          {s.check && <p className="fx-check"><Tick />A person still checks. {s.check}</p>}
        </div>
        <div className="fx-screenwrap"><Screen id={s.id} /></div>
      </div>
      <div className="fx-foot">
        <figcaption className="lw-hand fx-cap">{cap}</figcaption>
        <div className="fx-nav">
          <button type="button" onClick={() => setOn(on === 0 ? steps.length - 1 : on - 1)} disabled={ordered && on === 0}>Back</button>
          <button type="button" className="is-next" onClick={() => setOn(on === steps.length - 1 ? 0 : on + 1)}>{ordered ? (on === steps.length - 1 ? "Start again" : "Next: " + steps[on + 1].name) : steps[(on + 1) % steps.length].name}</button>
        </div>
      </div>
    </figure>
  )
}
