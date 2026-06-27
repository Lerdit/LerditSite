import { useParams, Link, Navigate } from 'react-router-dom'
import { SERVICE_DETAILS } from '../data/serviceDetails'
import Terminal from '../components/Terminal'
import CtaBox from '../components/CtaBox'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'
import { ServiceIcon } from '../data/serviceIcons'

export default function CapabilityDetail() {
  const { slug } = useParams()
  const service = SERVICE_DETAILS.find((s) => s.slug === slug)

  usePageTitle(service ? service.name : null)
  useScrollReveal()

  if (!service) return <Navigate to="/capabilities" replace />

  const terminalProgram = [{ cmd: service.terminal.cmd, out: service.terminal.out }]

  return (
    <>
      {/* ── Page hero ────────────────────────────────────────── */}
      <div className="page-hero">
        <div className="wrap">
          <ServiceIcon slug={service.slug} lg />
          <span className="eyebrow rv">{service.eyebrow}</span>
          <h1 className="rv">{service.title}</h1>
          <p className="intro rv">{service.lede}</p>
        </div>
      </div>

      {/* ── What we do ───────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">What we do</p>
          <div className="what-list">
            {service.whatWeDo.map((item) => (
              <div className="what-item rv" key={item.num}>
                <span className="wi-num">{item.num}</span>
                <span className="wi-text">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Terminal accent ───────────────────────────────────── */}
      <div className="terminal-section">
        <div className="wrap">
          <Terminal
            title={`lerdit — ${service.slug} — 80×24`}
            program={terminalProgram}
            cliName="lerdit"
          />
        </div>
      </div>

      {/* ── How it fits the process ───────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <div className="process-note rv">
            <div>
              <p className="detail-label" style={{ marginBottom: '16px' }}>
                How it fits the process
              </p>
              <p>{service.processNote}</p>
            </div>
            <Link to="/process" className="btn-ghost" style={{ whiteSpace: 'nowrap' }}>
              See how we work →
            </Link>
          </div>
        </div>
      </div>

      {/* ── Relevant work ─────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">Relevant work</p>
          <div className="work-cards">
            {service.work.map((project) => (
              <Link
                to={`/work/${project.slug}`}
                className="work-card rv"
                key={project.slug}
              >
                <div className="wc-name">{project.name}</div>
                <div className="wc-meta">{project.sector} · {project.yr}</div>
                <p className="wc-outcome">{project.outcome}</p>
                <span className="wc-go">View case study →</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tech we reach for ─────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">Tech we reach for</p>
          <div className="tags rv">
            {service.tech.map((t) => (
              <span className="tag" key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <CtaBox />
    </>
  )
}
