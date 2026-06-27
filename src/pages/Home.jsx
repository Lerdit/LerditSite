import { Link } from 'react-router-dom'
import Terminal from '../components/Terminal'
import CtaBox from '../components/CtaBox'
import { CAPABILITIES } from '../data/capabilities'
import { WORK } from '../data/work'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'
import { ServiceIcon } from '../data/serviceIcons'

const TERMINAL_PROGRAM = [
  {
    cmd: 'lerdit status --all',
    out: [
      '<span class="muted"># live across every product line</span>',
      '<span class="ok">✓</span> web        <span class="accent">12 services</span>     99.99% uptime',
      '<span class="ok">✓</span> mobile      <span class="accent"> 8 services</span>     99.97% uptime',
      '<span class="ok">✓</span> infra      <span class="accent">24 services</span>     100.0% uptime',
      '<span class="key">all systems nominal</span> · 82ms median response',
    ],
  },
  {
    cmd: 'lerdit deploy continental-bank --prod',
    out: [
      'building ............... <span class="ok">done in 4.2s</span>',
      'running 1,284 tests .... <span class="ok">1,284 passed</span>',
      '<span class="ok">✓</span> shipped to production · <span class="key">0 downtime</span>',
    ],
  },
]

const METRICS = [
  { num: '99.98', unit: '%',  label: 'avg. uptime' },
  { num: '160',   unit: '+',  label: 'projects shipped' },
  { num: '8',     unit: 'yr', label: 'in operation' },
  { num: '82',    unit: 'ms', label: 'median response' },
]

const PROCESS = [
  {
    num: '01',
    title: 'Calibrate',
    desc: 'We map the problem, the constraints, and the one number that defines success before a line of code is written.',
  },
  {
    num: '02',
    title: 'Draft',
    desc: 'Architecture and design in parallel. You see working prototypes early, not 40-page documents.',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'Engineering in two-week cadence, shipping to a real environment from day one. No big-bang reveals.',
  },
  {
    num: '04',
    title: 'Run',
    desc: 'Deploy, monitor, and maintain. We stay on the systems we build, with response times we put in writing.',
  },
]

export default function Home() {
  usePageTitle(null)
  useScrollReveal()

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero">
        <div className="wrap">

          <div className="hero-top rv">
            <span className="eyebrow">Software engineering studio — Accra · Worldwide</span>
            {/* <span className="eyebrow" style={{ opacity: 0.7 }}>Index — 2018 / 2026</span> */}
          </div>

          <h1 className="rv">
            Engineered to <span className="em">hold.</span>
          </h1>

          <div className="hero-grid">
            <div className="rv">
              <p className="hero-sub">
                LERDIT designs, builds, and runs the platforms companies stake
                their operations on — web apps, mobile, and the systems underneath.
                A reference point that doesn't move when you scale.
              </p>
              <div className="hero-actions">
                <Link to="/contact" className="btn-primary">
                  Start a project <span className="arr">→</span>
                </Link>
                <Link to="/work" className="btn-ghost">See selected work</Link>
              </div>
            </div>

            {/* <div className="readout rv">
              <div className="readout-head">
                <span className="status">
                  <span className="dot" />
                  All systems nominal
                </span>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--ink-2)' }}>LIVE</span>
              </div>
              <div className="readout-row">
                <span className="k">uptime / 90d</span>
                <span className="v">99.98%</span>
              </div>
              <div className="readout-row">
                <span className="k">deploys / week</span>
                <span className="v">240+</span>
              </div>
              <div className="readout-row">
                <span className="k">median response</span>
                <span className="v">82ms</span>
              </div>
              <div className="readout-row">
                <span className="k">projects shipped</span>
                <span className="v">160</span>
              </div>
            </div> */}
          </div>

          <div className="rv">
            <Terminal
              title="lerdit — zsh — 80×24"
              program={TERMINAL_PROGRAM}
              cliName="lerdit"
            />
          </div>

        </div>
      </section>

      {/* ── Capabilities ─────────────────────────────────────── */}
      <section id="capabilities">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="sec-title rv">
              Everything you need to ship, measured against one standard.
            </h2>
            <p className="sec-note rv">
              Six disciplines, one team. We take products from first sketch to the
              systems that keep them running at 3am.
            </p>
          </div>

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
                <p>{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Selected Work ────────────────────────────────────── */}
      <section id="work">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow rv">Selected work</span>
          </div>

          <div className="work-list">
            {WORK.slice(0, 4).map((project) => (
              <Link className="work-row rv" key={project.slug} to={`/work/${project.slug}`}>
                <span className="name">{project.name}</span>
                <span className="what">{project.what}</span>
                <span className="yr">{project.yr}</span>
                <span className="go" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>

          <div className="metrics rv" style={{ marginTop: 'clamp(48px, 7vw, 80px)' }}>
            {METRICS.map((m) => (
              <div className="metric metric-dark" key={m.label}>
                <div className="num">
                  {m.num}<span className="u">{m.unit}</span>
                </div>
                <div className="lbl">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section id="process">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="sec-title rv">A method, not a mood board.</h2>
            <p className="sec-note rv">
              Every engagement runs the same four phases — so you always know
              where the work stands.
            </p>
          </div>

          <div className="steps">
            {PROCESS.map((step) => (
              <div className="step rv" key={step.num}>
                <span className="num">{step.num}</span>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <CtaBox />
    </>
  )
}
