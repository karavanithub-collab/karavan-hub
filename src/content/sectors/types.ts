// The shape of one "Who We Help" page. One file per sector in this folder.
// Every word comes from the page drafts in website-copy/ (sections 1 to 8). Prices stay in [brackets].

export type SectorHero = { h1: string; paras: string[] }

// A small label under each row that points to the service it belongs to.
export type SectorTag = { label: string; href?: string }

export type SectorRow = { problem: string; fix: string; tags: SectorTag[] }

export type Sector = {
  slug: string
  // Name and one line from the copy deck, Part 1, section 4. Used on the index, the homepage band and the breadcrumb.
  name: string
  line: string
  seo: { title: string; description: string }
  // Which hero the page shows. Change 'A' to 'B' to switch.
  hero: 'A' | 'B'
  heroA: SectorHero
  heroB: SectorHero
  week: { h2: string; intro: string; said: string[]; close: string }
  setup: { h2: string; rows: SectorRow[]; promise: string[]; after: string; aside: string }
  freeCall: { h2: string; paras: string[] }
  who: { h2: string; paras: string[]; work?: { label: string; paras: string[]; link?: { label: string; href: string } } }
  cost: {
    h2: string
    intro: string
    items: { name: string; text: string }[]
    tiersLine: string
    afterTiers?: string
    comparison: string
  }
  faq: { h2: string; items: { q: string; a: string }[] }
  call: { h2: string }
}
