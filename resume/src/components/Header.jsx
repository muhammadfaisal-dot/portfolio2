import { createPortal } from 'react-dom'
import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { assetUrl } from '../lib/assetPath.js'

export default function Header({ onLogoClick }) {
  const navWrapRef = useRef(null)
  const { pathname } = useLocation()
  const initialPathRef = useRef(
    typeof window !== 'undefined' ? window.location.pathname : pathname,
  )
  const showIso56001Tagline =
    initialPathRef.current === '/knowledge/iso-56001-explorer' &&
    pathname === '/knowledge/iso-56001-explorer'

  useEffect(() => {
    const navWrapEl = navWrapRef.current
    if (!navWrapEl) return

    let navTarget = 0
    let navCurrent = 0
    let navFrame = null

    const easeOutCubic = (value) => 1 - (1 - value) ** 3

    const getScrollProgress = () => {
      const start = 8
      const distance = 180
      const raw = (window.scrollY - start) / distance
      const clamped = Math.max(0, Math.min(1, raw))
      return easeOutCubic(clamped)
    }

    const renderNav = () => {
      navTarget = getScrollProgress()
      navCurrent += (navTarget - navCurrent) * 0.14

      if (Math.abs(navTarget - navCurrent) < 0.0015) {
        navCurrent = navTarget
      }

      navWrapEl.style.setProperty('--nav-progress', navCurrent.toFixed(4))

      if (Math.abs(navTarget - navCurrent) > 0.0015) {
        navFrame = window.requestAnimationFrame(renderNav)
      } else {
        navFrame = null
      }
    }

    const requestNavRender = () => {
      navTarget = getScrollProgress()
      if (!navFrame) {
        navFrame = window.requestAnimationFrame(renderNav)
      }
    }

    window.addEventListener('scroll', requestNavRender, { passive: true })
    window.addEventListener('resize', requestNavRender)
    window.addEventListener('load', requestNavRender)
    requestNavRender()

    return () => {
      window.removeEventListener('scroll', requestNavRender)
      window.removeEventListener('resize', requestNavRender)
      window.removeEventListener('load', requestNavRender)
      if (navFrame) window.cancelAnimationFrame(navFrame)
    }
  }, [])

  const header = (
    <header className="site-header">
      <div ref={navWrapRef} className="nav-wrap">
        <div className="navbar">
          <div className="rectangle" />
          <div className="navbar-inner">
            <Link to="/" onClick={onLogoClick} className="brand-box" aria-label="Faisal home">
              <img src={assetUrl('assets/img/faisal-logo.svg')} alt="Faisal Logo" className="brand-logo" />
            </Link>

            <nav className="nav-links" aria-label="Primary navigation">
              <NavLink to="/resume" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                Resume
              </NavLink>
              <NavLink to="/projects" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                Projects
              </NavLink>
              <NavLink
                to="/knowledge"
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                Knowledge
              </NavLink>
              <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                Casefile
              </NavLink>
            </nav>

            <Link to="/contact" className="cta-shell" aria-label="Let's Talk">
              <img src={assetUrl('assets/img/lets_talk.svg')} alt="Let's Talk" className="nav-lets" />
            </Link>
          </div>
        </div>
        {showIso56001Tagline ? (
          <img
            className="site-header-tagline"
            src={assetUrl('assets/img/tagline.svg')}
            alt="Tagline"
            aria-hidden="true"
          />
        ) : null}
      </div>
    </header>
  )

  /* Render at document.body so position:fixed is always viewport-relative (avoids navbar scrolling away when #root or main create stacking/transform contexts — common on 4K / complex pages). */
  if (typeof document !== 'undefined') {
    return createPortal(header, document.body)
  }

  return header
}
