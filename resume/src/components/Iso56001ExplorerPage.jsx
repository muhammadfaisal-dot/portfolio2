import { useEffect, useMemo, useRef, useState } from 'react'
import { assetUrl } from '../lib/assetPath.js'
import { ISO_56001_CLAUSES, ISO_56001_STATUS_LABELS } from '../data/iso56001Data.js'

const STORAGE_KEY = 'iso56001.progress.v1'

function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max)
}

function safeParse(json) {
  try {
    return JSON.parse(json)
  } catch {
    return null
  }
}

function makeDefaultProgress() {
  /** @type {Record<string, Array<'not_started'|'in_progress'|'in_place'>>} */
  const base = {}
  for (const clause of ISO_56001_CLAUSES) {
    base[clause.clause] = clause.items.map(() => 'not_started')
  }
  return base
}

function loadProgress() {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return makeDefaultProgress()
  const parsed = safeParse(raw)
  if (!parsed || typeof parsed !== 'object') return makeDefaultProgress()

  const base = makeDefaultProgress()
  for (const clause of ISO_56001_CLAUSES) {
    const arr = parsed[clause.clause]
    if (!Array.isArray(arr)) continue
    base[clause.clause] = clause.items.map((_, i) => {
      const v = arr[i]
      return v === 'in_place' || v === 'in_progress' || v === 'not_started' ? v : 'not_started'
    })
  }
  return base
}

function saveProgress(progress) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

function calcSnapshot(progress) {
  let inPlace = 0
  let inProgress = 0
  let notStarted = 0
  let total = 0

  for (const clause of ISO_56001_CLAUSES) {
    const statuses = progress[clause.clause] || []
    for (const s of statuses) {
      total += 1
      if (s === 'in_place') inPlace += 1
      else if (s === 'in_progress') inProgress += 1
      else notStarted += 1
    }
  }

  const explored = total === 0 ? 0 : (inPlace + inProgress) / total
  const exploredPct = Math.round(explored * 100)
  return { inPlace, inProgress, notStarted, total, exploredPct }
}

function Ring({ exploredPct }) {
  const r = 44
  const c = 2 * Math.PI * r
  const pct = clamp(exploredPct, 0, 100)
  const dashOffset = c * (1 - pct / 100)

  return (
    <div className="iso56001-demo-ring" aria-label={`${pct} percent explored`}>
      <svg viewBox="0 0 120 120" className="iso56001-demo-ring-svg" aria-hidden="true">
        <circle cx="60" cy="60" r={r} className="iso56001-demo-ring-bg" />
        <circle
          cx="60"
          cy="60"
          r={r}
          className="iso56001-demo-ring-fg"
          style={{ strokeDasharray: c, strokeDashoffset: dashOffset }}
        />
      </svg>
      <div className="iso56001-demo-ring-label">
        <div className="iso56001-demo-ring-value">{pct}%</div>
        <div className="iso56001-demo-ring-sub">explored</div>
      </div>
    </div>
  )
}

export default function Iso56001ExplorerPage() {
  const [activeClause, setActiveClause] = useState(ISO_56001_CLAUSES[0]?.clause || '10.1')
  const [progress, setProgress] = useState(() => loadProgress())
  const explorerRef = useRef(null)

  useEffect(() => {
    document.body.classList.add('knowledge-page')
    return () => document.body.classList.remove('knowledge-page')
  }, [])

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  const snapshot = useMemo(() => calcSnapshot(progress), [progress])
  const activeMeta = useMemo(
    () => ISO_56001_CLAUSES.find((c) => c.clause === activeClause) || ISO_56001_CLAUSES[0],
    [activeClause],
  )

  const onStartExploring = () => {
    explorerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const onReset = () => {
    const next = makeDefaultProgress()
    setProgress(next)
    window.localStorage.removeItem(STORAGE_KEY)
  }

  const setItemStatus = (clauseId, idx, nextStatus) => {
    setProgress((prev) => {
      const next = { ...prev }
      const arr = Array.isArray(next[clauseId]) ? [...next[clauseId]] : []
      arr[idx] = nextStatus
      next[clauseId] = arr
      return next
    })
  }

  return (
    <section className="iso56001-demo-page iso56001-explorer-page" aria-label="ISO 56001 Explorer">
      <div className="iso56001-demo-inner">
        <div className="iso56001-demo-stage">
          <div className="iso56001-demo-window">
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
                      <button type="button" className="iso56001-demo-btn iso56001-demo-btn--primary" onClick={onStartExploring}>
                        Start Exploring
                      </button>
                      <button type="button" className="iso56001-demo-btn iso56001-demo-btn--ghost" onClick={onReset}>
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
                        <Ring exploredPct={snapshot.exploredPct} />

                        <ul className="iso56001-demo-legend" aria-label="Status legend">
                          <li>
                            <span className="iso56001-demo-dot iso56001-demo-dot--green" aria-hidden="true" />
                            <span>In place</span>
                            <span className="iso56001-demo-legend-num">{snapshot.inPlace}</span>
                          </li>
                          <li>
                            <span className="iso56001-demo-dot iso56001-demo-dot--yellow" aria-hidden="true" />
                            <span>In progress</span>
                            <span className="iso56001-demo-legend-num">{snapshot.inProgress}</span>
                          </li>
                          <li>
                            <span className="iso56001-demo-dot iso56001-demo-dot--red" aria-hidden="true" />
                            <span>Not started</span>
                            <span className="iso56001-demo-legend-num">{snapshot.notStarted}</span>
                          </li>
                        </ul>
                      </div>
                      <p className="iso56001-demo-mini">
                        Start clicking through the requirements to generate a live snapshot of your innovation system.
                      </p>
                    </section>

                    <section className="iso56001-demo-card iso56001-demo-card--how">
                      <div className="iso56001-demo-card-title">HOW THIS EXPLORER WORKS</div>
                      <p className="iso56001-demo-mini">
                        Choose a clause, open a requirement card, then tick each item as <strong>Not started</strong>,{' '}
                        <strong>In progress</strong>, or <strong>In place</strong>. Everything updates instantly in the
                        browser — no backend needed.
                      </p>
                    </section>
                  </aside>
                </div>

                <div className="iso56001-explorer" ref={explorerRef}>
                  <div className="iso56001-explorer-head">
                    <div className="iso56001-explorer-overline">ISO 56001 clauses</div>
                    <h3 className="iso56001-explorer-title">Select a clause to inspect requirements</h3>
                  </div>

                  <div className="iso56001-explorer-body" ref={explorerRef}>
                    <aside className="iso56001-explorer-list" aria-label="Clause list">
                      {ISO_56001_CLAUSES.map((c) => (
                        <button
                          key={c.clause}
                          type="button"
                          className={`iso56001-explorer-clause${c.clause === activeClause ? ' is-active' : ''}`}
                          onClick={() => setActiveClause(c.clause)}
                          aria-pressed={c.clause === activeClause}
                        >
                          <span className="iso56001-explorer-clause-id">{c.clause}</span>
                          <span className="iso56001-explorer-clause-title">{c.title}</span>
                        </button>
                      ))}
                    </aside>

                    <section className="iso56001-explorer-card" aria-label="Requirement card">
                      {activeMeta ? (
                        <>
                          <div className="iso56001-explorer-card-top">
                            <div>
                              <div className="iso56001-explorer-card-kicker">CLAUSE {activeMeta.clause}</div>
                              <h4 className="iso56001-explorer-card-title">{activeMeta.title}</h4>
                              {activeMeta.summary ? (
                                <p className="iso56001-explorer-card-summary">{activeMeta.summary}</p>
                              ) : null}
                            </div>
                          </div>

                          <ul className="iso56001-explorer-items" aria-label="Checklist items">
                            {activeMeta.items.map((text, idx) => {
                              const status = progress[activeMeta.clause]?.[idx] || 'not_started'
                              return (
                                <li key={`${activeMeta.clause}-${idx}`} className="iso56001-explorer-item">
                                  <div className="iso56001-explorer-item-text">{text}</div>
                                  <div className="iso56001-explorer-item-actions" role="group" aria-label="Set status">
                                    {/** order matches screenshot legend */}
                                    <button
                                      type="button"
                                      className={`iso56001-explorer-pill${status === 'not_started' ? ' is-active' : ''}`}
                                      onClick={() => setItemStatus(activeMeta.clause, idx, 'not_started')}
                                    >
                                      {ISO_56001_STATUS_LABELS.not_started}
                                    </button>
                                    <button
                                      type="button"
                                      className={`iso56001-explorer-pill${status === 'in_progress' ? ' is-active' : ''}`}
                                      onClick={() => setItemStatus(activeMeta.clause, idx, 'in_progress')}
                                    >
                                      {ISO_56001_STATUS_LABELS.in_progress}
                                    </button>
                                    <button
                                      type="button"
                                      className={`iso56001-explorer-pill${status === 'in_place' ? ' is-active' : ''}`}
                                      onClick={() => setItemStatus(activeMeta.clause, idx, 'in_place')}
                                    >
                                      {ISO_56001_STATUS_LABELS.in_place}
                                    </button>
                                  </div>
                                </li>
                              )
                            })}
                          </ul>
                        </>
                      ) : (
                        <div className="iso56001-explorer-empty">No clause data available.</div>
                      )}
                    </section>
                  </div>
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

