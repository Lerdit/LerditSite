import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <>
      <header>
        <nav>
          <Link to="/" className="brand">
            LERDIT
            {/* <span className="coord">5.60°N&nbsp;0.18°W</span> */}
          </Link>

          <div className="nav-links">
            <NavLink to="/capabilities">Capabilities</NavLink>
            <NavLink to="/work">Work</NavLink>
            <NavLink to="/studio">Studio</NavLink>
            <NavLink to="/journal">Journal</NavLink>
            <Link to="/contact" className="nav-cta">
              Start a project <span className="arr">→</span>
            </Link>
          </div>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label="Open navigation menu"
          >
            Menu
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="mobile-menu-top">
            <Link to="/" className="brand" onClick={close}>
              LERDIT
              <span className="coord">5.60°N&nbsp;0.18°W</span>
            </Link>
            <button
              className="mobile-menu-close"
              onClick={close}
              aria-label="Close menu"
            >
              ✕ close
            </button>
          </div>

          <nav className="mobile-nav" aria-label="Mobile navigation">
            <Link to="/capabilities" onClick={close}>Capabilities</Link>
            <Link to="/work"         onClick={close}>Work</Link>
            <Link to="/studio"       onClick={close}>Studio</Link>
            <Link to="/journal"      onClick={close}>Journal</Link>
            <Link to="/contact"      onClick={close}>Start a project →</Link>
          </nav>
        </div>
      )}
    </>
  )
}
