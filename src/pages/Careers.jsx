import { Link } from 'react-router-dom'
import CtaBox from '../components/CtaBox'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

const WHY = [
  "We're a small team. That means you'll work on everything — backend, infrastructure, client conversations, architecture decisions. There's no JIRA ticket that lives in a swimlane forever.",
  "We care about craft. Code quality, system design, documentation, and operational practice are all taken seriously. We have opinions and we're willing to argue about them — we expect you to do the same.",
  "We build for the long term. We stay on our systems after we ship them. If you want to see how your decisions hold up under real load, over real time, this is the place.",
]

const ROLES = [
  {
    title: 'Senior Full-stack Engineer',
    team: 'Engineering',
    location: 'Accra / Remote',
    type: 'Full-time',
  },
  {
    title: 'iOS Engineer',
    team: 'Mobile',
    location: 'Accra / Remote',
    type: 'Full-time',
  },
  {
    title: 'DevOps / Infrastructure Engineer',
    team: 'Infrastructure',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'Product Designer',
    team: 'Design',
    location: 'Accra',
    type: 'Full-time',
  },
]

const HIRING = [
  {
    num: '01',
    title: 'Intro call',
    desc: "30 minutes. We find out if there's a fit. You ask the hard questions about how we work. We ask about what you've built and what you want to build next.",
  },
  {
    num: '02',
    title: 'Technical review',
    desc: "A small, paid task relevant to the role. Not a whiteboard. Not a trivia quiz. Work that resembles actual work — time-boxed, scoped, reviewed seriously.",
  },
  {
    num: '03',
    title: 'Team conversation',
    desc: "You meet the team. We talk through a recent project in depth. References both ways — we'll tell you what it's like to work here, and we'll ask to speak to someone who's worked with you.",
  },
]

export default function Careers() {
  usePageTitle('Careers')
  useScrollReveal()

  return (
    <>
      {/* ── Page hero ──────────────────────────────────────────── */}
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow rv">Careers</span>
          <h1 className="rv">Build things that stay built.</h1>
          <p className="intro rv">
            We're a small team in Accra building software for companies with real
            operational stakes. We take on fewer projects so we can take each one seriously.
          </p>
        </div>
      </div>

      {/* ── Why work here ──────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">Why work here</p>
          <div className="story rv">
            {WHY.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>

      {/* ── Open roles ─────────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">Open roles</p>
          <div className="roles-list">
            {ROLES.map((role) => (
              <a
                href={`mailto:hello@lerdit.com?subject=Application — ${role.title}`}
                className="role-row rv"
                key={role.title}
              >
                <span className="rr-title">{role.title}</span>
                <span className="rr-team">{role.team}</span>
                <span className="rr-location">{role.location}</span>
                <span className="rr-type">{role.type}</span>
                <span className="rr-go">Apply →</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── How we hire ────────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">How we hire</p>
          <div className="what-list">
            {HIRING.map((step) => (
              <div className="what-item rv" key={step.num}>
                <span className="wi-num">{step.num}</span>
                <div>
                  <div className="wi-title">{step.title}</div>
                  <span className="wi-text">{step.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <CtaBox
        eyebrow="Don't see your role?"
        heading="Send us a note anyway. We're always interested in good engineers."
        ctaLabel="Say hello →"
        ctaTo="/contact"
      />
    </>
  )
}
