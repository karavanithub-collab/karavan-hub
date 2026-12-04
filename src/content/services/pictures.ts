import { about } from '@/content/about'
import type { DoodleName } from '@/components/home/doodles'

// What goes in each picture spot on the Services page and the four service pages (28 Nov, for Nyah's yes).
// Pictures are of things, not people (no photo shoot for launch, no made-up people). Sketches are hand-drawn, in the site's own line.

// "steps" = the drawn strip above "How It Runs": one line drawing and a two-word label per step, in the page's own order.
type Step = { doodle: DoodleName; label: string }

// "sketch" describes the drawing for screen readers; "before" and "after" are the handwritten labels under it.
export const servicePictures: Record<string, { sketch: string; before: string; after: string; work: string; steps: Step[] }> = {
  'websites-and-branding': {
    sketch: 'Before and after, hand-drawn: a quiet phone, then a phone that rings.',
    before: 'A quiet phone',
    after: 'A phone that rings',
    work: 'A real screen from this job.',
    steps: [{ doodle: 'call', label: 'The free call' }, { doodle: 'invoices', label: 'Words and design' }, { doodle: 'build', label: 'The build' }, { doodle: 'handover', label: 'Launch' }],
  },
  automation: {
    sketch: 'Before and after, hand-drawn: typing it twice, then typing it once.',
    before: 'Typed twice',
    after: 'Typed once',
    work: 'A real screen from this job.',
    steps: [{ doodle: 'call', label: 'The free call' }, { doodle: 'build', label: 'We connect' }, { doodle: 'laptop', label: 'You sign off' }, { doodle: 'handover', label: 'Handover' }],
  },
  'custom-software': {
    sketch: 'Before and after, hand-drawn: five spreadsheets, then one tool.',
    before: 'Five spreadsheets',
    after: 'One tool',
    work: 'A real screen from this job.',
    steps: [{ doodle: 'call', label: 'The free call' }, { doodle: 'screen', label: 'Screens drawn' }, { doodle: 'build', label: 'The build' }, { doodle: 'handover', label: 'Launch' }],
  },
  'security-check': {
    sketch: 'Before and after, hand-drawn: one shared password on a sticky note, then a login each.',
    before: 'One shared password',
    after: 'A login each',
    work: 'A real screen from this job.',
    steps: [{ doodle: 'call', label: 'The free call' }, { doodle: 'laptop', label: 'The check' }, { doodle: 'invoices', label: 'Your report' }, { doodle: 'build', label: 'Fixes, if you want' }],
  },
}

// One example of real work per service page, in the words already on the About page.
// The security check has none yet, so that page shows no example.
// Throws when no line matches, so a reworded About line can never quietly remove a page's proof again (1 Dec).
const pick = (start: string) => {
  const item = about.work.items.find((i) => i.what.startsWith(start))
  if (!item) throw new Error(`pictures.ts: no work item on the About page starts with "${start}"`)
  return item
}

export const serviceWork: Record<string, { what: string; how: string; link?: { label: string; href: string } } | undefined> = {
  // d47 row 8 (Nyah, 28 Nov): the website page leads with a website. Hewad Kabob follows (serviceWorkAlso).
  // The result line is the Work page's own (src/content/work.ts). Someone else's business: never 'ours'.
  'websites-and-branding': { ...pick('A five-villa'), how: `${pick('A five-villa').how} Bookings rose 60% against the four years before.` },
  automation: pick('A property management'),
  'custom-software': pick('A shop that sells'),
  'security-check': undefined,
}

// A second, shorter example under the first, where the page has room for two.
export const serviceWorkAlso: typeof serviceWork = {
  'websites-and-branding': pick('Hewad Kabob'),
}
