import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { assetUrl } from '../lib/assetPath.js'
import Footer from './Footer'

export default function KnowledgeHomePage() {
  useEffect(() => {
    document.body.classList.add('knowledge-page')
    return () => document.body.classList.remove('knowledge-page')
  }, [])

  return (
    <>
      <section id="knowledge-home-page" className="knowledge-home-page">
        <div className="knowledge-home-inner">
          <h1 className="knowledge-home-heading">
            Welcome to{' '}
            <span className="knowledge-home-heading-accent">My Knowledge Space</span>
          </h1>
          <p className="knowledge-home-intro">
            A curated collection of interactive explorations across innovation, governance, and design
            — built to make complex systems easier to understand, navigate, and apply.
          </p>
          <div className="knowledge-home-section-block">
            <h2 className="knowledge-home-section-title">ISO 56000 Family</h2>
            <p className="knowledge-home-section-text">
              Explore innovation management through three connected experiences: fundamentals, guidance, and
              requirements.
            </p>
            <div className="knowledge-home-card-row knowledge-iso-card-row">
              <Link
                to="/knowledge/iso-56000"
                className="knowledge-iso-56002-card knowledge-iso-56002-card--link"
                aria-label="ISO 56000 — open Decoding ISO 56000 Family guide"
              >
                <div className="knowledge-iso-56002-overlay">
                  <div className="knowledge-iso-56002-header">
                    <img
                      src={assetUrl('assets/img/book-3.svg')}
                      alt=""
                      className="knowledge-iso-56002-icon"
                    />
                    <div className="knowledge-iso-56002-title">ISO 56000</div>
                  </div>
                  <div className="knowledge-iso-56002-subtitle">
                    The fundamentals, principles, and vocabulary of innovation management.
                  </div>
                  <span className="knowledge-iso-56002-btn knowledge-iso-56002-btn--in-card-link">
                    EXPLORE
                  </span>
                </div>
              </Link>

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
                  <Link to="/knowledge/iso-56002" className="knowledge-iso-56002-btn">
                    EXPLORE
                  </Link>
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
                  <Link to="/knowledge/iso-56001-explorer" className="knowledge-iso-56002-btn">
                    EXPLORE
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="knowledge-home-section-block knowledge-home-upcoming-block">
            <h2 className="knowledge-home-section-title knowledge-home-section-title--upcoming">
              Upcoming Experiences
            </h2>
            <img
              src={assetUrl('assets/img/bulletpoint.svg')}
              alt=""
              className="knowledge-home-bulletpoint"
            />
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
