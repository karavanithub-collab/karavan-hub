import { ROUTES, HEWAD_WORK } from './site'

// The words on /about. Rewritten 29 Nov 2026 from Nyah's own answer (website-copy/2026-11-29_about-interview.md).
// Voice: "our team" (Nyah, 29 Nov: "I'm not Karavan. Nyah is just the founder."). Nyah appears once, as the founder who saw the gap.
// Flow (fourth version, 29 Nov, after Nyah: "we just sound fake", "it just needs to flow"): plain facts in the order a reader asks them,
// as on Monadical's and Cohere's About pages: what Karavan is, why it exists, how we work, who does the work, where we are, how to start.
// The three "how we work" lines about plain words, honest advice and staying come from the live site's About page (website-current/text/about.txt).
// The version before this one is saved in website-current/about-content-before-2026-11-29-rewrite.ts.txt.
// No job titles or dates for Nyah, no engineer named, nothing that shows where past work was done.

export const about = {
  seo: {
    title: 'About Our Team | Karavan IT Hub, Niagara',
    // Ends with SERVING_LINE (src/content/site.ts). Keep the two the same.
    description:
      'Karavan IT Hub makes small businesses easier to run, with websites, custom software and AI explained in plain words and a price in writing first. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },

  // 1. What the owner's business gets, then what Karavan is (Nyah, 29 Nov, after Moov AI's About page: "it should have some business thing in there").
  // She liked "…Make Your Business Easier to Run" and does not like the word "technology". AI is named in the paragraph, never in the headline.
  hero: {
    h1: 'We Make Your Business Easier to Run',
    // One paragraph (on phones a second paragraph dropped below the button). The place is in the serving line under the button.
    paras: [
      'Karavan IT Hub builds websites and custom software for small businesses, and puts AI to work where it saves your team time. We start with what your business needs: more calls, less retyping, the numbers in one place. We explain it in plain words and put the price in writing before any work starts.',
    ],
  },

  // A reason to trust us, straight under the top. Each line is an approved public line from the work list below.
  proof: {
    label: "Work we've built",
    items: ['Landlord payments, from four days to one', 'An ordering app on iPhone and Android', 'One system for stock, quotes and invoices'],
    link: 'See the work',
  },

  // 2. Why Karavan exists: the gap Nyah saw, told as plain facts in her own words (her voice note of 29 Nov).
  // Nyah appears here once, in the third person. No job title, no dates for her, no place for past work.
  // The closing two sentences are from the live site's About page.
  why: {
    h2: "Built for Businesses That Don't Have an IT Department",
    // Caption under the painted stand-in. When Nyah's photo arrives, swap the picture in src/app/about/page.tsx and write her caption here.
    picture: 'Niagara, where we work from.',
    // Business first (Nyah, 29 Nov: "same Ogilvy style"), then her story as she told it on 30 Nov, twice: her public health work
    // (she asked for the Care Coordinator role and the Ontario government work to be named, for trust; this changes the older
    // "a nurse by background, never a job title" rule for this section, and waits for her yes on the exact wording), the data that
    // nobody could use, her E-Commerce brand, the Property Management company, the same disconnect, AI used on the right job, the team.
    // Capitals on role and trade names are hers (d45). No dates, no figures, no promise of revenue or growth (file 2, rule 49).
    paras: [
      'A big company has the staff and the budget to put the right systems in place. A small business has the owner, usually in the evening, after the real work is done.',
      "Nyah, our founder, worked as a nurse and Care Coordinator in Ontario's public health system. The data was there, but getting an answer out of it meant matching records by hand. She learned how those systems worked, and how much better they'd run with the right setup.",
      'That led her to build her own E-Commerce brand from scratch, and then to a Property Management company, where she helped automate parts of the daily work. In each one she found the same disconnect. The tools that could save time and cut costs were available, and nobody had set them up around how the business worked.',
      "AI has added more tools, and it only helps when it's used on the right job. Nyah has been learning which is which ever since. In 2024 she started Karavan with a team of experienced engineers and a designer, to build those systems for small businesses. We learn how your business runs, tell you what's worth paying for and what isn't, and build what makes it easier to run.",
    ],
  },

  // 3. How we work: what we care about, without the word "values". Plain words, honest advice and staying are the live site's three principles;
  // the price line is Nyah's position of 29 Nov (not a budget service, not exorbitant, a small first step). Never "affordable" or "budget".
  ways: {
    // 30 Nov: rewritten from the owner's side (Nyah: the old rows were about us, not the business owner).
    // Each row starts with what the owner gets, then the fact behind it. Row 4 answers "communication stopped" and "they leave you hanging" (phrase bank).
    h2: 'What You Can Expect From Us',
    rows: [
      { h: "You understand what you're paying for.", text: "We explain each step in everyday words, and the whole plan fits on one page. If a part isn't clear, ask us and we'll go through it again." },
      { h: "You hear it when you don't need something.", text: "If the software you already pay for can do the job, we set that up and don't sell you a new one. And where AI wouldn't save you time, we say so on the first call." },
      { h: 'You see the price before any work starts.', text: 'The price and the number of weeks are in writing first. You can begin with one small job and add to it later.' },
      { h: "You're not left halfway.", text: 'You hear back from a person on our team within one business day, during the job and after it. What we build is yours, and the accounts stay in your name. If something breaks six months later, we want to know about it.' },
    ],
  },

  // 6. How to start (the page ends here, as Monadical's does: what happens next, and the price before any billing).
  how: {
    h2: 'How to Start',
    rows: [
      {
        h: 'First, a free call.',
        text: "Twenty minutes, on the phone. You tell us the part of your week you'd hand to someone else if you could. We ask which tools you already pay for.",
      },
      {
        h: 'Then one page, yours to keep.',
        text: "Within three business days we send you a one-page plan: what we'd fix first and what we'd leave alone. Keep it whether you hire us or not.",
      },
      {
        h: 'A price in writing, before any work.',
        text: "The price and the number of weeks are on that page. We agree on them before anything starts. If the job won't save you time, we'll say so before you pay anything.",
        link: { label: 'Starting prices are on the services page.', href: ROUTES.services },
      },
    ],
  },

  // 4. Who does the work. The team as roles, never names.
  team: {
    h2: 'The People Who Do the Work',
    // 30 Nov (Nyah): experienced engineers, and Karavan as the bridge between what the owner needs and the technical work.
    // "Over fifteen years" is on record (foundation/00-team-evidence.md); "over 20" is not. No name, employer or place.
    paras: [
      'You deal with one person on our team from the first call to the last, so you never explain your business twice. They turn what you need into a plan our engineers can build, and bring it back to you in plain words.',
      "Our engineers bring over fifteen years of experience. Before Karavan they built customer portals, data dashboards and access-control systems for a large technology company. Our designer makes sure what we build is clear and easy to use.",
    ],
    // For readers from a technical background (Nyah, 30 Nov: "highlighted really well", grouped the way the old site grouped its stack).
    // Only skills on record in foundation/00-team-evidence.md. A labelled block, so industry terms are allowed here (file 2, rule 35).
    tech: {
      label: 'For the technically minded',
      h: 'What Our Engineers Build In',
      groups: [
        { h: 'Websites and Apps', items: ['React', 'Next.js', 'Angular', 'TypeScript', 'iPhone', 'Android'] },
        { h: 'Software Behind the Screen', items: ['Python', 'Go', 'Node', 'Java', 'PHP'] },
        { h: 'Where the Data Lives', items: ['PostgreSQL', 'MongoDB', 'MySQL'] },
        { h: 'Where It Runs', items: ['AWS', 'Docker', 'Kubernetes'] },
      ],
    },
  },

  // Proof. Hewad Kabob is the only client named. Every figure is from Nyah's case-study files, as used in the copy deck.
  work: {
    h2: "Work We've Built",
    items: [
      {
        what: 'Hewad Kabob, Niagara Falls and St. Catharines.',
        ...HEWAD_WORK,
      },
      {
        what: 'A property management company.',
        how: 'One workflow from lease to landlord payout, with messages to 400+ tenants. Landlord payments went from four days to one.',
      },
      {
        what: 'A shop that sells and services equipment.',
        how: 'One system for stock across two locations, quotes, invoices, tax reports and payroll, with separate access for the owner, the floor and the accountant.',
      },
      {
        what: "A restaurant we can't name.",
        how: 'An ordering app on iPhone and Android, a driver app, a kitchen screen that updates live and card payments, with backups in place.',
      },
      {
        what: 'A five-villa vacation rental brand.',
        how: 'Direct booking and one page per property, along with the brand, the words and the photos.',
      },
      {
        what: "A manufacturer's website that does a job.",
        how: 'Customers type a code to confirm a product is genuine and find a nearby retailer.',
      },
    ],
    note: 'Some of this was built by our team before Karavan existed. The same people would build yours.',
  },

  // Where we are and who we serve (Nyah, 29 Nov). Based in Niagara, never Niagara-only: the market rule of 27 Nov.
  // No drive times and no ranking of places. Never claims a US office. No mention of video calls or meeting in person (Nyah, 29 Nov).
  niagara: {
    h2: 'Based in Niagara. Serving Canada and the United States.',
    paras: [
      "Karavan is in Pelham, a small town in Niagara, Ontario. Whether you're in Niagara, Toronto, Buffalo or anywhere else in Canada or the United States, you get the same person from the first call to the last. We quote in Canadian or US dollars.",
    ],
    link: { label: 'See the six kinds of business we know best.', href: ROUTES.whoWeHelp },
    aside: "Pelham is a small town. If we let you down, we'll hear about it at the farmers' market.",
  },

  call: { h2: "Tell Us the Part of Your Week You'd Hand to Someone Else." },
}
