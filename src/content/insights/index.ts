import type { Article, Block } from './types'
import { missedCalls } from './missed-calls'

// Newest rewrite first. Add an article: write its file in this folder and add it to this list;
// the Insights page, its own page, the sitemap and the search data follow.
// Held, 4 Dec (Nyah: "I don't know about Article 2"): first-draft.ts stays in this folder, unpublished. To bring it back,
// import firstDraft, add it to this list, give it a cover, and remove its redirect in next.config.js.
export const articles: Article[] = [missedCalls]

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug)
export const INSIGHTS_PATH = '/insights'
export const articlePath = (slug: string) => `${INSIGHTS_PATH}/${slug}`

// The Insights page itself. Arthur's draft words, waiting for Nyah's read.
export const insights = {
  seo: {
    title: 'Insights for Small Business Owners | Karavan IT Hub, Niagara',
    description:
      'Short, practical reads from our team on the jobs that eat a small business’s week, with wording you can copy. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  h1: 'Short Reads on the Jobs That Eat Your Week',
  lead: 'Written by our team for owners who’d rather be working. Each one takes a single slow job and shows what fixes it, with wording you can copy.',
}

const blockWords = (b: Block): string => {
  if (b.t === 'list') return b.items.join(' ')
  if (b.t === 'steps') return b.items.map((i) => `${i.name} ${i.text}`).join(' ')
  if (b.t === 'text' || b.t === 'ask') return b.body
  return b.text
}

// Reading time from the real word count, at about 220 words a minute.
export const readMinutes = (a: Article) =>
  Math.max(1, Math.round(`${a.lead} ${a.blocks.map(blockWords).join(' ')}`.split(/\s+/).length / 220))

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
// '2026-02-03' becomes '3 February 2026', with no time zone to shift the day.
export const longDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

export type { Article, Block }
