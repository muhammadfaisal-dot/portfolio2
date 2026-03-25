import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { assetUrl } from '../lib/assetPath.js'
import Iso56001AtomEcosystem from './Iso56001AtomEcosystem'
import Footer from './Footer'

export default function InnovationStoryPage() {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    document.body.classList.add('knowledge-page')
    return () => document.body.classList.remove('knowledge-page')
  }, [])

  /* Deep link from home “Now live” → scroll to ISO 56001 Explorer */
  useEffect(() => {
    if (location.pathname !== '/knowledge/iso-56001') return
    const id = window.setTimeout(() => {
      const el = document.getElementById('iso-56001-explorer')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 200)
    return () => clearTimeout(id)
  }, [location.pathname])

  return (
    <>
      <section id="knowledge-iso-page" className="knowledge-iso-page">
        <article className="knowledge-iso-content">
        <div className="knowledge-iso-hero">
        <h1 className="knowledge-iso-title">Decoding ISO 56000 Family</h1>
        <p className="knowledge-iso-subtitle">
          Learn the logic behind innovation management systems
        </p>
        <img
          src={assetUrl('assets/img/line-2.svg')}
          alt=""
          className="knowledge-iso-line"
        />
        </div>

        <div className="knowledge-iso-main">
        <div className="knowledge-iso-section knowledge-iso-section--intro">
          <div className="knowledge-iso-section-label">INTRODUCTION</div>
          <h2 className="knowledge-iso-section-title knowledge-iso-section-title--intro">
            Why Innovation Needed an ISO Standard
          </h2>
          <p className="knowledge-iso-paragraph">
            Like quality, risk, and environment before it, <strong>innovation</strong> became too
            important to be left unmanaged. The <strong>ISO 56000 family</strong> was created to
            give organizations a <strong>shared language</strong> and a <strong>structured system</strong>{' '}
            for turning uncertainty into repeatable value.
          </p>
        </div>

        <div className="knowledge-iso-section knowledge-iso-section--inside">
          <h2 className="knowledge-iso-section-title">
            Inside the ISO 56000 Family
          </h2>
          <p className="knowledge-iso-hint">click the electron to inspect the ISO 56000 Family</p>
        </div>

        <div id="iso-56001-explorer" className="knowledge-iso-56001-explorer-anchor">
          <Iso56001AtomEcosystem />
        </div>
        <div className="knowledge-iso-innovation-block">
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2"
          />
          <p className="knowledge-iso-innovation-text">INNOVATION</p>
          <h2 className="knowledge-iso-section-title">
            What is Innovation in General?
          </h2>
          <p className="knowledge-iso-paragraph">
            As per Merriam-Webster, Innovation is “A new idea, method, or device; the introduction of something new.”
          </p>
          <p className="knowledge-iso-paragraph">
            But ISO defined it in a different way. Let’s explore.
          </p>
          <h2 className="knowledge-iso-section-title knowledge-iso-section-title--core">
            The Core Definition of Innovation
          </h2>
          <img
            src={assetUrl('assets/img/table_structure.svg')}
            alt="The Core Definition of Innovation"
            className="knowledge-iso-table-structure"
          />
          <h2 className="knowledge-iso-section-title knowledge-iso-section-title--mapping">
            Mapping the Innovation Spectrum
          </h2>
          <img
            src={assetUrl('assets/img/wave.svg')}
            alt=""
            className="knowledge-iso-wave"
          />
          <h2 className="knowledge-iso-section-title knowledge-iso-section-title--continuous">
            Continuous Value Realization
          </h2>
          <img
            src={assetUrl('assets/img/graphs.svg')}
            alt=""
            className="knowledge-iso-graphs"
          />
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2-after-graphs"
          />
          <div className="knowledge-iso-journey-block">
          <h2 className="knowledge-iso-section-title knowledge-iso-section-title--journey">
            Continue the Journey
          </h2>
          <p className="knowledge-iso-journey-blue">
            ISO 56000 is the just the foundation.
          </p>
          <div className="knowledge-iso-card-row">
            <div className="knowledge-iso-56002-card">
              <div className="knowledge-iso-56002-overlay">
                <div className="knowledge-iso-56002-header">
                  <img
                    src={assetUrl('assets/img/book.svg')}
                    alt=""
                    className="knowledge-iso-56002-icon"
                  />
                  <div className="knowledge-iso-56002-title">ISO 56002</div>
                </div>

                <div className="knowledge-iso-56002-subtitle">
                  How innovation systems are designed, implemented, and improved.
                </div>

                <button
                  type="button"
                  className="knowledge-iso-56002-btn"
                  onClick={() => navigate('/knowledge/iso-56002')}
                >
                  EXPLORE
                </button>
              </div>
            </div>

            <div className="knowledge-iso-56002-card">
              <div className="knowledge-iso-56002-overlay">
                <div className="knowledge-iso-56002-header">
                  <img
                    src={assetUrl('assets/img/book-1.svg')}
                    alt=""
                    className="knowledge-iso-56002-icon"
                  />
                  <div className="knowledge-iso-56002-title">ISO 56001</div>
                </div>

                <div className="knowledge-iso-56002-subtitle">
                  What organizations need in place to manage innovation systematically.
                </div>

                <button
                  type="button"
                  className="knowledge-iso-56002-btn"
                  onClick={() => navigate('/knowledge/iso-56001-explorer')}
                >
                  EXPLORE
                </button>
              </div>
            </div>
          </div>
          <p className="knowledge-iso-after-cards-note">
            Begin with ISO 56002 to understand the guidance behind the system before diving into the
            requirements of ISO 56001.
          </p>
          </div>
        </div>
        </div>
        </article>
      </section>
      <Footer />
    </>
  )
}
