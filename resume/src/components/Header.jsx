import { Link } from 'react-router-dom'
import { assetUrl } from '../lib/assetPath.js'

export default function Header({ onLogoClick }) {
  return (
    <header className="fixed top-8 left-0 right-0 z-50 flex justify-center px-2">
      <div className="box">
        <nav className="glass-nav rectangle flex items-center justify-between gap-4 px-6 py-3 w-full rounded-[15px]">
          <div className="text-3xl font-black italic pt-2">
            <Link to="/" onClick={onLogoClick}>
              <img src={assetUrl('assets/img/faisal-logo.svg')} alt="Faisal Logo" />
            </Link>
          </div>
          <ul className="flex space-x-5 text-[12px] font-bold uppercase tracking-[0.2em] text-gray-400">
            <li className="hover:text-white cursor-pointer transition-colors">
              <Link to="/resume">Resume</Link>
            </li>
            <li className="hover:text-white cursor-pointer transition-colors">
              <Link to="/projects">Work</Link>
            </li>
            <li className="hover:text-white cursor-pointer transition-colors">
              <Link to="/knowledge">Knowledge</Link>
            </li>
            <li className="hover:text-white cursor-pointer transition-colors">
              <Link to="/about">Casefile</Link>
            </li>
          </ul>
          <Link
            to="/contact"
            className="bg-white text-[#0092FD] px-3 py-2.5 text-[12px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:bg-white hover:shadow-[0_0_18px_4px_rgba(1,91,183,0.55)] active:scale-95 whitespace-nowrap"
          >
            Let's Talk
          </Link>
        </nav>
      </div>
    </header>
  )
}
