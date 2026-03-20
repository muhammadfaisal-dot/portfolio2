import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { assetUrl } from '../lib/assetPath.js'

export default function Header({ onLogoClick }) {
  const header = (
    <header className="site-header fixed top-8 left-0 right-0 z-[100] flex justify-center px-2">
      <div className="box">
        <nav className="rectangle flex items-center justify-between gap-4 px-1 h-full w-full">
          <div className="text-3xl font-black italic h-full flex items-center">
            <Link to="/" onClick={onLogoClick} className="flex items-center">
              <img
                src={assetUrl('assets/img/logo.svg')}
                alt="Faisal Logo"
                className="nav-logo"
              />
            </Link>
          </div>
          <ul className="nav-links">
            <li>
              <Link to="/resume">Resume</Link>
            </li>
            <li>
              <Link to="/projects">Projects</Link>
            </li>
            <li>
              <Link to="/knowledge">Knowledge</Link>
            </li>
            <li>
              <Link to="/about">Casefile</Link>
            </li>
          </ul>
          <Link
            to="/contact"
            className="nav-lets-btn"
            aria-label="Let's Talk"
          >
            <img
              src={assetUrl('assets/img/lets_talk.svg')}
              alt="Let's Talk"
              className="nav-lets"
            />
          </Link>
        </nav>
      </div>
    </header>
  )

  /* Render at document.body so position:fixed is always viewport-relative (avoids navbar scrolling away when #root or main create stacking/transform contexts — common on 4K / complex pages). */
  if (typeof document !== 'undefined') {
    return createPortal(header, document.body)
  }

  return header
}
