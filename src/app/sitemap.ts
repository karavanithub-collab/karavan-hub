import { MetadataRoute } from 'next'
import { ROUTES, SITE_URL } from '@/content/site'
import { services, servicePath } from '@/content/services'
import { sectors, sectorPath } from '@/content/sectors'
import { articles, articlePath } from '@/content/insights'

// Built from the same lists the pages are built from, so a new service or trade page is added here by itself.
// A real date, changed by hand when pages change. A date that moves on every build teaches Google to ignore it.
const LAST_CHANGED = '2026-12-06'
const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
  url: `${SITE_URL}${path}`,
  lastModified: LAST_CHANGED,
  changeFrequency: 'monthly',
  priority,
})

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    page('', 1),
    page(ROUTES.services, 0.9),
    ...services.map((s) => page(servicePath(s.slug), 0.9)),
    page(ROUTES.whoWeHelp, 0.8),
    ...sectors.map((s) => page(sectorPath(s.slug), 0.8)),
    page(ROUTES.work, 0.7),
    page(ROUTES.insights, 0.6),
    ...articles.map((a) => page(articlePath(a.slug), 0.6)),
    page(ROUTES.about, 0.7),
    page(ROUTES.contact, 0.7),
    page(ROUTES.privacy, 0.2),
    page(ROUTES.terms, 0.2),
  ]
}
