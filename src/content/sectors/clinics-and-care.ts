import type { Sector } from './types'
import { SERVICE_PATHS, SET_UP_JOB_PATH } from '../site'

// Source: website-copy/2026-10-30_clinics-page-draft.md, sections 1 to 8.
export const clinicsAndCare: Sector = {
  slug: 'clinics-and-care',
  name: 'Clinics and Care Homes',
  line: 'Calls that get answered, and intake forms that arrive complete.',
  seo: {
    // Title pattern and serving line: d47 row 2. The description ends with SERVING_LINE (src/content/site.ts).
    title: 'Front Desk Help for Clinics | Karavan IT Hub, Niagara',
    description:
      'Reminders that send themselves, set up in the booking software you already pay for, and a text back for every missed call. For dental, physio, chiro and family clinics. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  hero: 'A',
  heroA: {
    h1: "When Patients Can't Get Through, They Call the Next Clinic.",
    paras: [
      "You're with a patient. The phone rings twice, then stops. If you run a dental, physio, chiro or family clinic, you know how often that happens.",
      'We set up the booking software you already pay for, so the reminders send themselves. Then we add a text back for every missed call, and the desk sees it.',
    ],
  },
  heroB: {
    h1: 'Less time on the phone and the forms. More time with the patient in the chair.',
    paras: [
      'If you run a clinic, you know when the forms get done. Before clinic hours, or after.',
      'We set up what you already pay for, so the reminders send themselves and nobody stays late to do them.',
    ],
  },
  week: {
    h2: 'Front Desk and Admin Help for Clinics',
    intro: '',
    said: [
      "Calls go unanswered, and voicemails don't get returned.",
      'The staff type the same patient details into two systems.',
      'The forms get done before or after clinic hours.',
      'Jane and Dentrix both have text reminders built in. Nobody has had an afternoon to set them up properly.',
    ],
    close:
      "Most of that is fixed inside the software you already have. It needs setting up with your clinic's wording, by someone you can still reach afterwards.",
  },
  setup: {
    h2: 'What We Set Up for Clinics',
    rows: [
      {
        problem: "The phone rings out while you're with a patient.",
        fix: 'Every missed call gets a text back, and the desk sees it. The caller can book by text without waiting on hold.',
        tags: [{ label: 'Automation · missed-call text-back', href: SERVICE_PATHS[2] }],
      },
      {
        problem: 'Recall waits for someone to have a spare minute.',
        fix: "Reminders that send themselves, by text, from the booking software you already have. Who's due and who's overdue, on one list.",
        tags: [{ label: 'The Set-Up Job', href: SET_UP_JOB_PATH }],
      },
      {
        problem: 'The same details, typed twice.',
        fix: "Type the patient's details once. The booking and the billing both have them. Intake forms arrive filled in before the patient walks in.",
        tags: [{ label: 'Automation · forms and reminders', href: SERVICE_PATHS[2] }],
      },
      {
        problem: 'The 1 March report.',
        fix: "Every health practice in Ontario sends the Information and Privacy Commissioner a count of the year's privacy breaches by 1 March. It's due even when the count is zero. Our privacy and safety check is a check-up, done by a person. We test your backup before anyone needs it and switch off old staff logins. Then you get one page in plain words on what to fix.",
        tags: [{ label: 'Security Check · privacy and safety', href: SERVICE_PATHS[4] }],
      },
      {
        problem: "A website patients can't book from.",
        fix: "A site written to your College's advertising rules, where patients book or leave a message without phoning.",
        tags: [{ label: 'Websites and Branding', href: SERVICE_PATHS[1] }],
      },
    ],
    promise: [
      "We won't put a bot between you and your patients. The desk reads every reply before it goes, and nothing we build answers a health question on its own. Patient files never go into public AI tools.",
    ],
    after: 'The desk ends the day with no voicemails waiting. You leave when the last patient does.',
    aside: "And yes, it all works alongside the fax machine. Nothing we've found gets rid of the fax machine.",
  },
  freeCall: {
    h2: 'Start With a Free Call',
    paras: [
      "Twenty minutes with our team. You tell us what the desk is fighting this month. We tell you what we'd set up first, and the price.",
      "You keep the one-page plan whether you go ahead or not. If it won't save your desk time, we'll say so before you pay anything.",
    ],
  },
  who: {
    h2: "Who You'll Be Talking To",
    paras: [
      'You deal with one person on our team from the first call to the last, so you never explain your business twice.',
      'Our engineers do the building. You hear back from a person on our team within one business day.',
    ],
  },
  cost: {
    h2: 'What It Costs',
    intro: 'First steps start at $495 and builds at $2,000, plus HST. The price is in writing before we start.',
    items: [
      { name: 'Privacy and safety check:', text: 'from $495, plus HST. One page on what to fix. Check and Fix: from $1,750.' },
      { name: 'Setting up the software you already pay for:', text: 'from $495, plus HST.' },
      { name: 'Missed-call text-back:', text: 'from $2,000, plus HST.' },
      { name: 'A website:', text: 'from $2,500, plus HST.' },
    ],
    tiersLine: 'The full tiers for each service are on its own page.',
    comparison:
      "For comparison, many dental offices already pay US$199 a month or more for a phone and texting tool (Weave's published starting price).",
  },
  faq: {
    h2: 'Questions Clinics Ask',
    items: [
      {
        q: 'Do we have to learn new software?',
        a: "Mostly no. We set up the software you already use, with your clinic's wording. Your desk gets a one-page guide and a short walk-through.",
      },
      {
        q: 'Does this replace my receptionist?',
        a: 'No. It backs up your front desk. Missed calls get a text back, and your receptionist still decides who to call first.',
      },
      {
        q: 'Do you see patient records?',
        a: "Only if a job needs it, and we'd tell you first. Our first projects for a clinic hold no patient health records. If we ever handle them for you, Ontario's health privacy law treats us as your agent, and we follow it.",
      },
      {
        q: 'What is the 1 March report?',
        a: "It's the yearly count of privacy breaches that every Ontario health practice sends the Information and Privacy Commissioner. It's due by 1 March, even if the count is zero. Our check gets you ready for it.",
      },
      {
        q: 'We run a retirement home. Is this for us?',
        a: 'Yes. We can set it up so every family that asks gets a call back the same day. Book a call and tell us how enquiries come in now.',
      },
      {
        q: "We're outside Ontario. Is this for us?",
        a: "Yes. The privacy report and its date on this page are Ontario's. Missed calls and reminders work the same everywhere. Tell us where you are on the free call, and we plan around the rules where you are.",
      },
    ],
  },
  call: { h2: 'Tell Us What the Desk Is Fighting' },
}
