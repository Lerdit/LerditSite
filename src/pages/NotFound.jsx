import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

const LINKS = [
  { label: 'home',          path: '/',              desc: 'start here' },
  { label: 'work',          path: '/work',          desc: 'selected projects' },
  { label: 'capabilities',  path: '/capabilities',  desc: 'what we build' },
  { label: 'contact',       path: '/contact',       desc: 'start a project' },
]

export default function NotFound() {
  const { pathname } = useLocation()
  const [step, setStep] = useState(0)

  usePageTitle('404 — Not found')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(5)
      return
    }
    const delays = [400, 1000, 1600, 2100, 2700]
    const timers = delays.map((d, i) => setTimeout(() => setStep(i + 1), d))
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="notfound-wrap">
      <div className="notfound-terminal">
        <div className="nf-bar">
          <span className="nf-pip" />
          <span className="nf-title">lerdit — zsh — 80×24</span>
          <span className="nf-connected">
            <span className="nf-dot" />
            connected
          </span>
        </div>
        <div className="nf-body">

          {/* Command line — visible immediately */}
          <div className="nf-line">
            <span className="nf-prompt">lerdit ~/studio ›</span>{' '}
            <span className="nf-cmd">lerdit open {pathname}</span>
          </div>

          {/* Error */}
          {step >= 1 && (
            <div className="nf-out nf-err-line nf-fade">
              <span className="nf-err">error:</span> command not found — '{pathname}'
            </div>
          )}

          {/* Hint */}
          {step >= 2 && (
            <div className="nf-out nf-dim nf-fade" style={{ marginTop: '20px' }}>
              try one of these:
            </div>
          )}

          {/* Links */}
          {step >= 3 && (
            <div className="nf-links nf-fade">
              {LINKS.map((l) => (
                <Link key={l.path} to={l.path} className="nf-link">
                  <span className="nf-link-label">{l.label}</span>
                  <span className="nf-link-path">{l.path}</span>
                  <span className="nf-link-desc">{l.desc}</span>
                </Link>
              ))}
            </div>
          )}

          {/* Idle prompt */}
          {step >= 4 && (
            <div className="nf-cursor-line nf-fade">
              <span className="nf-prompt">lerdit ~/studio ›</span>
              <span className="nf-cursor" aria-hidden="true" />
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
