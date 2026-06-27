import { useParams, Link, Navigate } from 'react-router-dom'
import { JOURNAL } from '../data/journal'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

function Block({ block, i }) {
  if (block.type === 'p')     return <p key={i}>{block.text}</p>
  if (block.type === 'h2')    return <h2 key={i}>{block.text}</h2>
  if (block.type === 'quote') return (
    <blockquote key={i}>
      <p>"{block.text}"</p>
      {block.cite && <cite>{block.cite}</cite>}
    </blockquote>
  )
  if (block.type === 'code')  return (
    <div key={i} className="ab-code">
      <div className="ab-code-bar">
        <span className="ab-code-pip" />
        <span className="ab-code-label">{block.label}</span>
      </div>
      <div className="ab-code-body">
        {block.lines.map((line, j) => (
          <div className="ab-code-line" key={j}>{line}</div>
        ))}
      </div>
    </div>
  )
  return null
}

export default function Article() {
  const { slug } = useParams()
  const article = JOURNAL.find((a) => a.slug === slug)

  usePageTitle(article ? article.title : null)
  useScrollReveal()

  if (!article) return <Navigate to="/journal" replace />

  const more = JOURNAL.filter((a) => a.slug !== slug).slice(0, 2)

  return (
    <>
      {/* ── Article hero ───────────────────────────────────────── */}
      <div className="page-hero page-hero--narrow">
        <div className="wrap">
          <div className="article-meta rv">
            <span>{formatDate(article.date)}</span>
            <span className="am-sep">·</span>
            <span>{article.readTime} read</span>
            <span className="am-sep">·</span>
            <span>{article.category}</span>
          </div>
          <h1 className="rv">{article.title}</h1>
          <div className="article-byline rv">
            <span className="ab-name">{article.author.name}</span>
            <span className="ab-role">{article.author.role}</span>
          </div>
        </div>
      </div>

      {/* ── Article body ───────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <div className="article-body rv">
            {article.body.map((block, i) => (
              <Block key={i} block={block} i={i} />
            ))}
          </div>
        </div>
      </div>

      {/* ── More from the journal ──────────────────────────────── */}
      {more.length > 0 && (
        <div className="detail-section">
          <div className="wrap">
            <p className="detail-label" style={{ marginBottom: '32px' }}>More from the journal</p>
            <div className="journal-list journal-list--compact">
              {more.map((a) => (
                <Link key={a.slug} to={`/journal/${a.slug}`} className="journal-row rv">
                  <div className="jr-meta">
                    <span>{formatDate(a.date)}</span>
                    <span className="jr-sep">·</span>
                    <span>{a.readTime}</span>
                    <span className="jr-sep">·</span>
                    <span>{a.category}</span>
                  </div>
                  <h2 className="jr-title jr-title--sm">{a.title}</h2>
                  <span className="jr-go">Read →</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
