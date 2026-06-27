import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-col">
            <Link to="/" className="brand" style={{ fontSize: '24px' }}>
              LERDIT
              {/* <span className="coord">5.60°N&nbsp;0.18°W</span> */}
            </Link>
            <p
              className="mono"
              style={{ fontSize: '11px', color: 'var(--ink-2)', maxWidth: '30ch', lineHeight: '1.7', marginTop: '14px' }}
            >
              The reference point for serious software. Built in Accra, deployed worldwide.
            </p>
          </div>

          <div className="foot-col">
            <h5>Studio</h5>
            <Link to="/capabilities">Capabilities</Link>
            <Link to="/work">Work</Link>
            <Link to="/studio">Studio</Link>
            <Link to="/process">Process</Link>
            <Link to="/journal">Journal</Link>
            <Link to="/careers">Careers</Link>
          </div>

          <div className="foot-col">
            <h5>Connect</h5>
            <a href="mailto:hello@lerdit.com">hello@lerdit.com</a>
            <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>

          <div className="foot-col">
            <h5>Reference</h5>
            <span className="mono foot-coord">5.6037° N</span>
            <span className="mono foot-coord">0.1870° W</span>
            <span className="mono foot-coord">GMT +0</span>
          </div>
        </div>

        <div className="foot-bottom">
          <span className="mono">© 2026 LERDIT — ALL SYSTEMS NOMINAL</span>
          <span className="mono">v4.2.0</span>
        </div>
      </div>
    </footer>
  )
}
