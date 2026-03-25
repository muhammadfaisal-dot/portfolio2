import { useEffect } from 'react'
import { assetUrl } from '../lib/assetPath.js'

export default function Iso56001ExplorerDemo() {
  useEffect(() => {
    document.body.classList.add('knowledge-page')
    return () => document.body.classList.remove('knowledge-page')
  }, [])

  return (
    <section className="iso56001-demo-page" aria-label="ISO 56001 Explorer Demo">
      <div className="iso56001-demo-inner">
        <div className="iso56001-demo-stage">
          <div className="iso56001-demo-window" role="img" aria-label="ISO 56001 Explorer demo mock UI">
            <div className="iso56001-demo-app">
              <div className="iso56001-demo-content">
                <div className="iso56001-demo-grid">
                  <section className="iso56001-demo-card iso56001-demo-card--left">
                    <div className="iso56001-demo-kicker">INTERACTIVE SELF-CHECK EXPERIENCE</div>
                    <h2 className="iso56001-demo-h2">
                      Explore the ISO
                      <br />
                      56001 Requirements
                    </h2>
                    <p className="iso56001-demo-p">
                      Understand what an innovation management system requires — and interact with the clauses in a
                      simple, portfolio-friendly explorer.
                    </p>

                    <div className="iso56001-demo-actions">
                      <button type="button" className="iso56001-demo-btn iso56001-demo-btn--primary">
                        Start Exploring
                      </button>
                      <button type="button" className="iso56001-demo-btn iso56001-demo-btn--ghost">
                        Reset Progress
                      </button>
                    </div>

                    <p className="iso56001-demo-note">
                      This interactive experience is designed for exploratory purposes. It is not a formal conformity
                      assessment or certification tool.
                    </p>
                  </section>

                  <aside className="iso56001-demo-rightcol" aria-label="System snapshot and how it works">
                    <section className="iso56001-demo-card iso56001-demo-card--snapshot">
                      <div className="iso56001-demo-card-title">SYSTEM SNAPSHOT</div>
                      <div className="iso56001-demo-snapshot-row">
                        <div className="iso56001-demo-ring" aria-label="89 percent explored">
                          <svg viewBox="0 0 120 120" className="iso56001-demo-ring-svg" aria-hidden="true">
                            <circle cx="60" cy="60" r="44" className="iso56001-demo-ring-bg" />
                            <circle cx="60" cy="60" r="44" className="iso56001-demo-ring-fg" />
                          </svg>
                          <div className="iso56001-demo-ring-label">
                            <div className="iso56001-demo-ring-value">89%</div>
                            <div className="iso56001-demo-ring-sub">explored</div>
                          </div>
                        </div>

                        <ul className="iso56001-demo-legend" aria-label="Status legend">
                          <li>
                            <span className="iso56001-demo-dot iso56001-demo-dot--green" aria-hidden="true" />
                            <span>In place</span>
                            <span className="iso56001-demo-legend-num">4</span>
                          </li>
                          <li>
                            <span className="iso56001-demo-dot iso56001-demo-dot--yellow" aria-hidden="true" />
                            <span>In progress</span>
                            <span className="iso56001-demo-legend-num">1</span>
                          </li>
                          <li>
                            <span className="iso56001-demo-dot iso56001-demo-dot--red" aria-hidden="true" />
                            <span>Not started</span>
                            <span className="iso56001-demo-legend-num">0</span>
                          </li>
                        </ul>
                      </div>
                      <p className="iso56001-demo-mini">
                        Start clicking through the requirements to generate a live snapshot of your innovation system.
                      </p>
                    </section>

                    <section className="iso56001-demo-card iso56001-demo-card--how">
                      <div className="iso56001-demo-card-title">HOW THIS DEMO WORKS</div>
                      <p className="iso56001-demo-mini">
                        Choose a clause, open a requirement card, then tick each item as <strong>Not started</strong>,{' '}
                        <strong>In progress</strong>, or <strong>In place</strong>. Everything updates instantly in the
                        browser — no backend needed.
                      </p>
                    </section>
                  </aside>
                </div>
              </div>
            </div>
          </div>

          <img className="iso56001-demo-shadowline" src={assetUrl('assets/img/line-2.svg')} alt="" />
        </div>
      </div>
    </section>
  )
}

