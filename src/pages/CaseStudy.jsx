import { useParams, Link, Navigate } from 'react-router-dom'
import { WORK } from '../data/work'
import CtaBox from '../components/CtaBox'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

export default function CaseStudy() {
  const { slug } = useParams()
  const project = WORK.find((p) => p.slug === slug)

  usePageTitle(project ? project.name : null)
  useScrollReveal()

  if (!project) return <Navigate to="/work" replace />

  const nextProject = WORK.find((p) => p.slug === project.next)

  return (
    <>
      {/* ── Page hero ──────────────────────────────────────────── */}
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow rv">{project.sector} · {project.yr}</span>
          <h1 className="rv">{project.name}</h1>
          <p className="intro rv">{project.summary}</p>
          <div className="rv" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '24px' }}>
            {project.services.map((s) => (
              <span className="tag" key={s} style={{ textTransform: 'capitalize' }}>
                {s.replace('-', ' & ')}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Cover — update project.cover in work.js with real client screenshot */}
      <div className="cs-cover">
        <img
          src={project.cover}
          alt={project.coverAlt}
          width="1200"
          height="750"
          loading="lazy"
        />
      </div>

      {/* ── The brief ──────────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">The brief</p>
          <div className="cs-brief rv">
            {project.brief.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>

      {/* ── What we built ──────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">What we built</p>
          <div className="what-list">
            {project.whatWeBuilt.map((item, i) => (
              <div className="what-item rv" key={i}>
                <span className="wi-num">0{i + 1}</span>
                <span className="wi-text">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Results ────────────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">Results</p>
          <div className="metrics rv" style={{ '--metric-bg': 'var(--paper-2)', '--metric-ink': 'var(--ink)', '--metric-label': 'var(--ink-2)' }}>
            {project.results.map((r, i) => (
              <div className="metric" key={i} style={{ background: 'var(--paper-2)' }}>
                <div className="m-num" style={{ color: 'var(--ink)' }}>
                  {r.num}<sup style={{ color: 'var(--accent)' }}>{r.unit}</sup>
                </div>
                <div className="m-label" style={{ color: 'var(--ink-2)' }}>{r.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Pull quote ─────────────────────────────────────────── */}
      <div className="pull-quote-section">
        <div className="wrap">
          <div className="pull-quote rv">
            <blockquote>"{project.quote.text}"</blockquote>
            <cite>{project.quote.author} — {project.quote.role}</cite>
          </div>
        </div>
      </div>

      {/* ── Next project ───────────────────────────────────────── */}
      {nextProject && (
        <div className="detail-section">
          <div className="wrap">
            <p className="detail-label" style={{ marginBottom: '24px' }}>Next project</p>
            <Link to={`/work/${nextProject.slug}`} className="next-project">
              <div>
                <div className="np-label">Next</div>
                <div className="np-name">{nextProject.name}</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: 'var(--ink-2)', marginTop: '6px', letterSpacing: '0.06em' }}>
                  {nextProject.sector} · {nextProject.yr}
                </div>
              </div>
              <span className="np-go">→</span>
            </Link>
          </div>
        </div>
      )}

      {/* ── CTA ────────────────────────────────────────────────── */}
      <CtaBox />
    </>
  )
}
