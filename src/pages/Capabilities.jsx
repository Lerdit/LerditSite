import { Link } from 'react-router-dom'
import { CAPABILITIES } from '../data/capabilities'
import CtaBox from '../components/CtaBox'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'
import { ServiceIcon } from '../data/serviceIcons'

export default function Capabilities() {
  usePageTitle('Capabilities')
  useScrollReveal()

  return (
    <>
      {/* ── Page hero ────────────────────────────────────────── */}
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow rv">Capabilities</span>
          <h1 className="rv">Everything you need to ship, under one roof.</h1>
          <p className="intro rv">
            Six disciplines, one team. Whether you need a backend that scales, an
            app your users can't put down, or the infrastructure that keeps it
            all running — we build it and stay on it.
          </p>
        </div>
      </div>

      {/* ── Capabilities list ────────────────────────────────── */}
      <section>
        <div className="wrap">
          <div className="cap-list">
            {CAPABILITIES.map((cap) => (
              <div className="cap rv" key={cap.idx}>
                <span className="marker" aria-hidden="true" />
                <span className="idx">{cap.idx}</span>
                <div>
                  <ServiceIcon slug={cap.slug} />
                  <h3>{cap.name}</h3>
                  <div className="tags">
                    {cap.tags.map((t) => (
                      <span className="tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p>{cap.desc}</p>
                  <Link
                    to={`/capabilities/${cap.slug}`}
                    className="cap-explore"
                  >
                    Explore <span className="arr">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBox />
    </>
  )
}
