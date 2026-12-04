// The shape of one service page. One file per service in this folder.
// Words: website-copy/2026-10-26_copy-deck-draft.md, Part 2.
// Tiers, prices, add-ons and the set-up job: foundation/01-services.md, top section, as written there.
// A string that starts with "[" and ends with "]" is a placeholder: the page shows it in a dashed box.
// Nothing in brackets ships.

export type Tier = { name: string; price?: string }
export type TierRow = { label: string; values: [string, string, string] }
export type ServiceBlock = {
  h: string
  paras?: string[]
  items?: string[]
  terms?: { term: string; def: string }[]
}

export type Service = {
  slug: string
  number: 1 | 2 | 3 | 4
  seo: { title: string; description: string }
  h1: string
  // The industry names under the headline.
  label: string
  lead: string
  // The short version on the services overview (copy deck, Part 1, section 3).
  card: string
  familiar: string[]
  // Three tiers. The third has no price: it is quoted in writing.
  tiers: [Tier, Tier, Tier]
  // Rows exactly as the services file has them.
  tierRows: TierRow[]
  // Rows the copy deck adds that the services file does not have.
  deckRows?: TierRow[]
  customNote: string
  included: string[]
  addOns: string
  setUpJob?: { h: string; text: string; note: string }
  firstYear: string
  howYouPay: string
  countOn: string[]
  howItRuns: string[]
  whichOption: string
  // When set, "Which Option Is Right for Me?" shows open under the three options, one job per line, and the fold is dropped.
  // `tag` is the industry name for that job, shown small and grey beside the line (never inside the sentence).
  pick?: { lead: string; rows: { text: string; answer: string; more?: string; tag?: string }[]; close: string }
  // Replaces the second line of "Who You'll Deal With" (TEAM_BLOCK) on this page only. Security Check: nothing is built in a check.
  teamLine?: string
  // Sections the shorter drafts have that the 2.1 template does not.
  extras: ServiceBlock[]
  faq: { q: string; a: string }[]
  // The line above the form at the foot of the page.
  closing: string
}
