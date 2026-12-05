import Link from 'next/link'
import Image from 'next/image'
import { SiteShell } from './Chrome'
import { CallTap } from './CallTap'
import { callForm } from '@/content/call-form'
import { getService, serviceNames, servicePath } from '@/content/services'
import { articles, articlePath, readMinutes, longDate, INSIGHTS_PATH, type Article, type Block } from '@/content/insights'
import './insights.css'

// The article layout for Insights (4 Dec 2026). A reading page: one column of text beside a short list of its parts,
// the site's handwriting for the asides, example texts drawn as message bubbles. The words live in src/content/insights/.

// Inline marks in the words: [label](address) is a link, {words} is a blank the reader fills in.
function rich(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\{[^}]+\})/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      return link[2].startsWith('/')
        ? <Link key={i} href={link[2]}>{link[1]}</Link>
        : <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>
    }
    const blank = part.match(/^\{([^}]+)\}$/)
    if (blank) return <span key={i} className="lw-in-blank">{blank[1]}</span>
    return part
  })
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'h2':
      return <h2 id={b.id} className="lw-display">{b.text}</h2>
    case 'p':
      return <p>{rich(b.text)}</p>
    case 'list':
      return <ul className="lw-in-list">{b.items.map((i) => <li key={i}>{rich(i)}</li>)}</ul>
    case 'steps':
      return (
        <ol className="lw-in-steps">
          {b.items.map((i) => <li key={i.name}><strong>{i.name}</strong> {rich(i.text)}</li>)}
        </ol>
      )
    case 'text':
      return (
        <figure className="lw-in-text">
          <figcaption className="lw-hand">{b.label}</figcaption>
          <p>{rich(b.body)}</p>
        </figure>
      )
    case 'ask':
      return (
        <figure className="lw-in-ask">
          <figcaption className="lw-hand">{b.label}</figcaption>
          <p>{rich(b.body)}</p>
        </figure>
      )
    case 'hand':
      return <p className="lw-hand lw-in-hand">{b.text}</p>
  }
}

export function ArticlePage({ article }: { article: Article }) {
  const parts = article.blocks.filter((b): b is Extract<Block, { t: 'h2' }> => b.t === 'h2')
  const service = getService(article.service)
  const others = articles.filter((a) => a.slug !== article.slug)
  const from = service?.tiers.find((t) => t.price)?.price
  // Prices are read from the service file, so an article can never disagree with the service page.
  const setUp = article.setUpFirst ? service?.setUpJob?.text.match(/From (\$[\d,]*\d)/)?.[1] : undefined
  const priceLine = !from ? '' : setUp ? ` The set-up job is from ${setUp}, a built one from ${from}, plus HST.` : ` From ${from}, plus HST.`

  return (
    <SiteShell>
      <section id="top" className="lw-section is-teal lw-p-hero">
        <div className="lw-hero-bg" aria-hidden="true" />
        <div className="lw-hero-sheen" aria-hidden="true" />
        <div className="lw-p-hero-in">
          <p className="lw-mono lw-p-crumb lw-in-crumb"><Link href={INSIGHTS_PATH}>Insights</Link></p>
          <h1 className="lw-display lw-p-h1">{article.h1}</h1>
          <p className="lw-p-lead">{article.lead}</p>
          <p className="lw-in-meta">
            By our team · {readMinutes(article)}-minute read · Updated {longDate(article.updated)}
          </p>
        </div>
      </section>

      <section className="lw-section lw-in-section">
        <div className="lw-in-wrap">
          <nav className="lw-in-parts" aria-label="In this article">
            <p>In This Article</p>
            <ol>
              {parts.map((p) => <li key={p.id}><a href={`#${p.id}`}>{p.text}</a></li>)}
            </ol>
          </nav>
          <article className="lw-in-body">
            {article.cover && (
              <figure className="lw-in-cover">
                <Image src={article.cover.src} alt={article.cover.alt} width={article.cover.width} height={article.cover.height} sizes="(max-width: 900px) 100vw, 660px" priority />
              </figure>
            )}
            {article.blocks.map((b, i) => <BlockView key={i} b={b} />)}

            {article.sources.length > 0 && (
              <div className="lw-in-sources">
                <h2>Where the Numbers Come From</h2>
                <ul>
                  {article.sources.map((s) => (
                    <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
                  ))}
                </ul>
                <p>First published {longDate(article.published)}. Rewritten {longDate(article.updated)}.</p>
              </div>
            )}
          </article>
        </div>
      </section>

      <section className="lw-section is-pale">
        <div className="lw-p-split">
          <h2 className="lw-display lw-p-h2">Where to Go From Here</h2>
          <div className="lw-p-body">
            <ul className="lw-p-index">
              {service && (
                <li>
                  <Link href={servicePath(service.slug)}>
                    <span className="lw-p-index-name">{serviceNames[service.slug]}</span>
                    <span className="lw-p-index-line">{article.serviceLine}{priceLine}</span>
                  </Link>
                </li>
              )}
              {others.map((a) => (
                <li key={a.slug}>
                  <Link href={articlePath(a.slug)}>
                    <span className="lw-p-index-name">{a.name}</span>
                    <span className="lw-p-index-line">{a.lead}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CallTap heading={callForm.defaultHeading} />
    </SiteShell>
  )
}
