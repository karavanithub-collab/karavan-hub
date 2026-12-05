// Insights: the articles section (back on the site 4 Dec 2026, board task w11).
// One file per article in this folder; the index and the article layout are built from them.
// In any text: [words](address) makes a link, and {words} marks a blank the reader fills in (shown underlined, never in brackets).

export type Block =
  | { t: 'p'; text: string }
  | { t: 'h2'; text: string; id: string }
  | { t: 'list'; items: string[] }
  | { t: 'steps'; items: { name: string; text: string }[] }
  // An example text message, with a handwritten label saying who it is for.
  | { t: 'text'; label: string; body: string }
  // What the reader types to an assistant.
  | { t: 'ask'; label: string; body: string }
  // One handwritten line, the site's lilac note.
  | { t: 'hand'; text: string }

export type Source = { label: string; href: string }

export type Article = {
  slug: string
  // The short name used in lists and the browser tab.
  name: string
  seo: { title: string; description: string }
  h1: string
  // The one or two sentences under the headline, also shown on the Insights page.
  lead: string
  // ISO dates. published = the first version on the old site; updated = the rewrite.
  published: string
  updated: string
  // The service this article leads to (a slug from src/content/services).
  service: string
  // The picture at the top of the article and on its card on the Insights page. A file in public/, with its real size.
  cover?: { src: string; alt: string; width: number; height: number }
  serviceLine: string
  // true = the service row shows the set-up job’s price before the build price (both read from the service file).
  setUpFirst?: boolean
  blocks: Block[]
  sources: Source[]
}
