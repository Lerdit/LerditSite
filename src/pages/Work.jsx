import { useState } from 'react'
import { Link } from 'react-router-dom'
import { WORK } from '../data/work'
import CtaBox from '../components/CtaBox'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

const FILTERS = [
  { label: 'All',            value: 'all' },
  { label: 'Web',            value: 'web' },
  { label: 'Mobile',         value: 'mobile' },
  { label: 'Infrastructure', value: 'infrastructure' },
  { label: 'Data & AI',      value: 'data-ai' },
]

export default function Work() {
  const [active, setActive] = useState('all')

  usePageTitle('Selected Work')
  useScrollReveal()

  const visible = active === 'all'
    ? WORK
    : WORK.filter((p) => p.services.includes(active))

  return (
    <>
      {/* ── Page hero ──────────────────────────────────────────── */}
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow rv">Selected Work</span>
          <h1 className="rv">Things we built that are still running.</h1>
          <p className="intro rv">
            A selection of client projects across software, mobile, infrastructure,
            and data. Every one of them is in production.
          </p>
        </div>
      </div>

      {/* ── Project grid ───────────────────────────────────────── */}
      <section style={{ padding: 'clamp(48px,7vw,96px) 0' }}>
        <div className="wrap">

          {/* Filter pills */}
          <div className="filter-row rv">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                className={`filter-pill${active === f.value ? ' active' : ''}`}
                onClick={() => setActive(f.value)}
                aria-pressed={active === f.value}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Card grid */}
          {visible.length === 0 ? (
            <div className="work-empty rv">No projects match this filter.</div>
          ) : (
            <div className="work-grid">
              {visible.map((project) => (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  className="wg-card rv"
                >
                  {/* Cover — update project.cover in work.js with real client screenshot */}
                  <div className="project-cover">
                    <img
                      src={project.cover}
                      alt={project.coverAlt}
                      width="1200"
                      height="750"
                      loading="lazy"
                    />
                  </div>

                  {/* Meta */}
                  <div className="wg-meta">
                    <div className="wg-name">{project.name}</div>
                    <div className="wg-what">{project.what}</div>
                    <div className="wg-info">
                      <span>{project.sector}</span>
                      <span className="wg-sep">·</span>
                      <span>{project.yr}</span>
                    </div>
                    <div className="wg-go">View case study →</div>
                  </div>
                </Link>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <CtaBox />
    </>
  )
}
