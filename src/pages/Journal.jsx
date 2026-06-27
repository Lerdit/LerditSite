import { Link } from 'react-router-dom'
import { JOURNAL } from '../data/journal'
import CtaBox from '../components/CtaBox'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

export default function Journal() {
  usePageTitle('Journal')
  useScrollReveal()

  return (
    <>
      {/* ── Page hero ──────────────────────────────────────────── */}
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow rv">Journal</span>
          <h1 className="rv">Notes from the studio.</h1>
          <p className="intro rv">
            Writing on engineering, process, and the craft of building software
            that holds up. Published when we have something worth saying.
          </p>
        </div>
      </div>

      {/* ── Article list ───────────────────────────────────────── */}
      <section style={{ padding: 'clamp(48px,7vw,96px) 0' }}>
        <div className="wrap">
          <div className="journal-list">
            {JOURNAL.map((article) => (
              <Link
                key={article.slug}
                to={`/journal/${article.slug}`}
                className="journal-row rv"
              >
                <div className="jr-meta">
                  <span>{formatDate(article.date)}</span>
                  <span className="jr-sep">·</span>
                  <span>{article.readTime}</span>
                  <span className="jr-sep">·</span>
                  <span>{article.category}</span>
                </div>
                <h2 className="jr-title">{article.title}</h2>
                <p className="jr-excerpt">{article.excerpt}</p>
                <span className="jr-go">Read →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBox eyebrow="Have something to build?" />
    </>
  )
}
