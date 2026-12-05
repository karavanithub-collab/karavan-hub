import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePage } from '@/components/site/Article'
import { JsonLd, articleLd, breadcrumbLd } from '@/components/site/JsonLd'
import { articles, getArticle, articlePath, INSIGHTS_PATH } from '@/content/insights'

// One page per article. The template is ArticlePage; the words are in src/content/insights/.

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return { robots: { index: false } }
  return {
    title: { absolute: article.seo.title },
    description: article.seo.description,
    alternates: { canonical: articlePath(slug) },
    openGraph: {
      type: 'article',
      publishedTime: article.published,
      modifiedTime: article.updated,
      ...(article.cover ? { images: [{ url: article.cover.src, width: article.cover.width, height: article.cover.height, alt: article.cover.alt }] } : {}),
    },
  }
}

export default async function Page({ params }: Params) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()
  return (
    <>
      <JsonLd data={articleLd(article)} />
      <JsonLd data={breadcrumbLd([['Insights', INSIGHTS_PATH], [article.name, articlePath(article.slug)]])} />
      <ArticlePage article={article} />
    </>
  )
}
