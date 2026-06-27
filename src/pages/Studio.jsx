import { Link } from 'react-router-dom'
import CtaBox from '../components/CtaBox'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

const STORY = [
  "LERDIT started in Accra in 2018 as a small team solving a specific problem: the gap between what companies needed to build and what they could find. We decided the answer wasn't outsourcing or offshoring — it was building a studio where engineering was taken seriously as a discipline, end to end.",
  "Eight years and 160 projects later, that principle still runs the studio. We are not a consulting practice. We are not an agency. We are a team of engineers who design and build products and systems, then stay on them — monitoring, improving, and keeping them running at 3am when it matters.",
  "Our clients are companies with real operational stakes: logistics networks, financial infrastructure, healthcare platforms. They choose us because they need software that holds when the load is real.",
]

const VALUES = [
  {
    num: '01',
    title: 'Precision over decoration',
    body: 'A system that works is worth more than a system that looks good. We start from what it needs to do, and we build toward that with as little ambiguity as possible.',
  },
  {
    num: '02',
    title: 'Continuity over delivery',
    body: 'Shipping is not the end of the job. The moment something goes live is the moment the real work starts. We maintain what we build.',
  },
  {
    num: '03',
    title: 'Specificity over scale',
    body: 'We take on fewer projects so we can take each one seriously. We don\'t sell you a team of ten to do the work of three.',
  },
  {
    num: '04',
    title: 'Clarity over hype',
    body: 'We tell you what the system does, what it costs to run, and what we\'d change if we were in your seat. No buzzwords, no overselling.',
  },
]

const TEAM = [
  { initials: 'KA', name: 'Kofi Asante',   role: 'Founder / Engineering Lead' },
  { initials: 'AD', name: 'Ama Darko',     role: 'Product & Design' },
  { initials: 'KO', name: 'Kwame Osei',    role: 'Infrastructure & DevOps' },
  { initials: 'EM', name: 'Efua Mensah',   role: 'Mobile Engineering' },
  { initials: 'DT', name: 'Daniel Tetteh', role: 'Full-stack Engineering' },
  { initials: 'AB', name: 'Abena Boateng', role: 'Data & AI Engineering' },
]

export default function Studio() {
  usePageTitle('Studio')
  useScrollReveal()

  return (
    <>
      {/* ── Page hero ──────────────────────────────────────────── */}
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow rv">Studio</span>
          <h1 className="rv">A small team that builds like it matters.</h1>
          <p className="intro rv">
            Software engineering studio. Based in Accra, working worldwide since 2018.
          </p>
        </div>
      </div>

      {/* ── Story ──────────────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">Story</p>
          <div className="story rv">
            {STORY.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>

      {/* ── Values ─────────────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">Principles</p>
          <div className="values-list">
            {VALUES.map((v) => (
              <div className="value-item rv" key={v.num}>
                <span className="vi-num">{v.num}</span>
                <div className="vi-body">
                  <h3 className="vi-title">{v.title}</h3>
                  <p className="vi-text">{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Team ───────────────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">Team</p>
          <div className="team-grid">
            {TEAM.map((member) => (
              <div className="team-member rv" key={member.initials}>
                <div className="tm-avatar">{member.initials}</div>
                <div className="tm-name">{member.name}</div>
                <div className="tm-role">{member.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Location ───────────────────────────────────────────── */}
      {/* <div className="detail-section">
        <div className="wrap">
          <p className="detail-label rv">Location</p>
          <div className="location-readout rv">
            <div className="lr-row">
              <span className="lr-key">City</span>
              <span className="lr-val">Accra, Ghana</span>
            </div>
            <div className="lr-row">
              <span className="lr-key">Latitude</span>
              <span className="lr-val">5.6037° N</span>
            </div>
            <div className="lr-row">
              <span className="lr-key">Longitude</span>
              <span className="lr-val">0.1870° W</span>
            </div>
            <div className="lr-row">
              <span className="lr-key">Time zone</span>
              <span className="lr-val">GMT +0</span>
            </div>
            <div className="lr-row">
              <span className="lr-key">Operating since</span>
              <span className="lr-val">2018</span>
            </div>
            <div className="lr-row">
              <span className="lr-key">Clients</span>
              <span className="lr-val">Worldwide</span>
            </div>
          </div>
        </div>
      </div> */}

      {/* ── CTA ────────────────────────────────────────────────── */}
      <CtaBox eyebrow="Work with us" heading="Have something to build? Let's find your fixed point." />
    </>
  )
}
