import Link from 'next/link'
import { articles, articlePath, readMinutes, insights, INSIGHTS_PATH } from '@/content/insights'

// TRY, 11 Dec 2026 (Nyah: "We need a section for insights or like blogs ... we do want to give out helpful content").
// The newest article, on the homepage, above the questions (made real 11 Dec 2026). Styles: .lw.is-home .lw-ins-* at the end of globals.css.
// The heading is the Insights page's own headline; the label and the two link texts are Arthur's drafts.
export function InsightsHome() {
  const a = articles[0]
  if (!a) return null
  return (
    <section id="insights" className="lw-section lw-ins-home">
      <div className="lw-ins-head">
        <span className="lw-hand lw-ins-label">Insights</span>
        <h2 className="lw-display">{insights.h1}</h2>
      </div>
      <Link href={articlePath(a.slug)} className="lw-ins-card" aria-label={`${a.name}. Read the article.`}>
        {a.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.cover.src} alt="" width={a.cover.width} height={a.cover.height} loading="lazy" />
        )}
        <div className="lw-ins-words">
          <span className="lw-ins-meta">{readMinutes(a)}-minute read</span>
          <h3 className="lw-display lw-ins-title">{a.name}</h3>
          <span className="lw-ins-lead">{a.lead}</span>
          <span className="lw-ins-go">Read the article</span>
        </div>
      </Link>
      {/* Shown from the second article on (Nyah, 11 Dec: "Yes, hide it"). */}
      {articles.length > 1 && <p className="lw-ins-all"><Link href={INSIGHTS_PATH}>All Insights</Link></p>}
    </section>
  )
}
