import { Link } from 'react-router-dom'
import CtaBox from '../components/CtaBox'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

const PHASES = [
  {
    num: '01',
    title: 'Calibrate',
    duration: '1 – 2 weeks',
    summary: 'We map the problem, the constraints, and the one number that defines success — before a line of code is written.',
    body: 'Most projects fail in the first week, even if nobody notices until month four. Calibrate is designed to surface the real problem — not the problem as initially described. We review existing systems, talk to end users and stakeholders, map the data flows, and agree on a single success metric that everything else will be measured against.',
    clientSees: [
      'A shared problem statement, written down',
      'A functional scope — what\'s in, what\'s out, and why',
      'A technical plan: stack, architecture, risks, timeline',
      'A fixed-price proposal for the next phase',
    ],
    artifact: 'lerdit calibrate --project your-project',
    artifactOut: ['✓ scope locked', '✓ architecture approved', '✓ sprint plan ready'],
  },
  {
    num: '02',
    title: 'Draft',
    duration: '2 – 4 weeks',
    summary: 'Architecture and design in parallel. You see working prototypes early — not 40-page documents.',
    body: 'Draft runs design and engineering simultaneously. The design team works in the product, not in isolation — every screen is reviewed against the technical constraints before it\'s presented to you. We ship a working prototype to a staging environment in week one. By the end of Draft, you have seen the product move, not just a slide deck.',
    clientSees: [
      'Interactive prototype on staging, not a PDF',
      'Design system (tokens, components, patterns)',
      'Data models and API contracts',
      'Acceptance criteria for every feature in Build',
    ],
    artifact: 'lerdit draft --output staging',
    artifactOut: ['✓ design system committed', '✓ prototype deployed', '✓ api contracts signed off'],
  },
  {
    num: '03',
    title: 'Build',
    duration: '2 – 8 weeks per cycle',
    summary: 'Engineering in two-week cadence, shipping to a real environment from day one. No big-bang reveals.',
    body: 'Build runs in two-week cycles. Each cycle ends with a deployed increment you can use — not a demo you watch. We run daily async updates and a short call at each cycle boundary. Scope changes are handled through the backlog, not as surprises: if something new comes in, we tell you what moves.',
    clientSees: [
      'A deployed increment every two weeks',
      'A short written update every day',
      'A live test environment from day one',
      'A clear backlog — you know exactly what\'s next',
    ],
    artifact: 'lerdit build --cycle 3 --env staging',
    artifactOut: ['building ............... done in 4.2s', 'running 1,284 tests .... 1,284 passed', '✓ deployed to staging · ready for review'],
  },
  {
    num: '04',
    title: 'Run',
    duration: 'Ongoing',
    summary: 'Deploy, monitor, and maintain. We stay on the systems we build — with response times we put in writing.',
    body: 'Run is not an afterthought. We set up observability, alerting, and runbooks before go-live, not after the first incident. Response SLAs are in the contract. The team that built the system is the team that runs it — no handoff to a support desk that doesn\'t know the codebase.',
    clientSees: [
      'A go-live checklist, signed off together',
      'Monitoring dashboards you can read',
      'A response SLA in the contract',
      'Monthly engineering review — performance, incidents, next quarter',
    ],
    artifact: 'lerdit monitor --env prod --alert on',
    artifactOut: ['✓ web        12 services   99.99% uptime', '✓ mobile      8 services   99.97% uptime', '✓ infra      24 services   100.0% uptime', 'all systems nominal · 82ms median response'],
  },
]

export default function Process() {
  usePageTitle('Process')
  useScrollReveal()

  return (
    <>
      {/* ── Page hero ──────────────────────────────────────────── */}
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow rv">Process</span>
          <h1 className="rv">A method, not a mood board.</h1>
          <p className="intro rv">
            Every engagement runs the same four phases, in the same order, for the same reason:
            so you always know where the work stands.
          </p>
        </div>
      </div>

      {/* ── Phases ─────────────────────────────────────────────── */}
      {PHASES.map((phase) => (
        <div className="process-phase" key={phase.num}>
          <div className="wrap">
            <div className="pp-header rv">
              <div className="pp-num">{phase.num}</div>
              <div className="pp-title-block">
                <h2 className="pp-title">{phase.title}</h2>
                <span className="pp-duration">{phase.duration}</span>
              </div>
            </div>

            <div className="pp-body">
              <div className="pp-text rv">
                <p className="pp-summary">{phase.summary}</p>
                <p className="pp-detail">{phase.body}</p>
              </div>

              <div className="pp-right">
                {/* What the client sees */}
                <div className="pp-client rv">
                  <p className="detail-label" style={{ marginBottom: '16px' }}>What you see</p>
                  <ul className="pp-checklist">
                    {phase.clientSees.map((item, i) => (
                      <li key={i}>
                        <span className="pp-check" aria-hidden="true">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mini terminal artifact */}
                <div className="pp-artifact rv">
                  <div className="artifact-bar">
                    <span className="artifact-dot" />
                    <span className="artifact-title">lerdit — zsh — 80×24</span>
                  </div>
                  <div className="artifact-body">
                    <div className="artifact-cmd">
                      <span className="art-prompt">lerdit ~/studio ›</span>{' '}
                      <span className="art-command">{phase.artifact}</span>
                    </div>
                    {phase.artifactOut.map((line, i) => (
                      <div className="artifact-out" key={i}>{line}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* ── CTA ────────────────────────────────────────────────── */}
      <CtaBox eyebrow="Ready to calibrate" heading="Know what you need to build. Let's map it out." />
    </>
  )
}
