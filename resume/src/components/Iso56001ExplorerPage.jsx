import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ISO56001_EXPLORER_STARTER_DB } from '../data/iso56001ExplorerStarterDb.js'
import { assetUrl } from '../lib/assetPath.js'

const STORAGE_KEY = 'iso56001-explorer-progress-v1'

const TABS = [
  { id: 'checklist', label: 'Requirements Checklist' },
  { id: 'details', label: 'Details' },
  { id: 'documents', label: 'Documents requirement' },
]

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function safeParse(json) {
  try {
    return JSON.parse(json)
  } catch {
    return null
  }
}

function loadProgress() {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  const parsed = raw ? safeParse(raw) : null
  return parsed && typeof parsed === 'object' ? parsed : {}
}

function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max)
}

function hasLoadedChecklist(subclause) {
  return Array.isArray(subclause?.checklist) && subclause.checklist.length > 0
}

function makeSubKey(subclause) {
  return `${subclause.id}__${slugify(subclause.topic)}`
}

function getCheckedArray(progress, subclause) {
  const key = makeSubKey(subclause)
  const expectedLen = subclause.checklist.length
  const existing = progress[key]
  if (!Array.isArray(existing) || existing.length !== expectedLen) {
    return new Array(expectedLen).fill(false)
  }
  return existing
}

function countChecked(progress, subclause) {
  return getCheckedArray(progress, subclause).filter(Boolean).length
}

function getSubclauseStatus(progress, subclause) {
  if (!hasLoadedChecklist(subclause)) return 'template'
  const checkedCount = countChecked(progress, subclause)
  if (checkedCount === 0) return 'not-started'
  if (checkedCount === subclause.checklist.length) return 'in-place'
  return 'in-progress'
}

function getSubclausePercent(progress, subclause) {
  if (!hasLoadedChecklist(subclause)) return 0
  const total = subclause.checklist.length
  return total ? Math.round((countChecked(progress, subclause) / total) * 100) : 0
}

function getOverallMetrics(progress) {
  const loadedSubclauses = ISO56001_EXPLORER_STARTER_DB.clauses.flatMap((clause) =>
    clause.subclauses.filter(hasLoadedChecklist),
  )

  const counts = {
    'in-place': 0,
    'in-progress': 0,
    'not-started': 0,
  }

  let totalItems = 0
  let checkedItems = 0

  for (const sub of loadedSubclauses) {
    const status = getSubclauseStatus(progress, sub)
    if (counts[status] !== undefined) counts[status] += 1
    totalItems += sub.checklist.length
    checkedItems += countChecked(progress, sub)
  }

  const exploredPercent = totalItems ? Math.round((checkedItems / totalItems) * 100) : 0
  return { counts, exploredPercent }
}

function getClauseMetrics(progress, clause) {
  const loaded = clause.subclauses.filter(hasLoadedChecklist)
  const totalItems = loaded.reduce((sum, sub) => sum + sub.checklist.length, 0)
  const checkedItems = loaded.reduce((sum, sub) => sum + countChecked(progress, sub), 0)
  return totalItems ? Math.round((checkedItems / totalItems) * 100) : 0
}

export default function Iso56001ExplorerPage() {
  const [activeClauseIndex, setActiveClauseIndex] = useState(0)
  const [activeSubclauseIndex, setActiveSubclauseIndex] = useState(0)
  const [activeTab, setActiveTab] = useState('checklist')
  const [progress, setProgress] = useState(() => loadProgress())

  const explorerStartRef = useRef(null)

  useEffect(() => {
    document.body.classList.add('knowledge-page')
    return () => document.body.classList.remove('knowledge-page')
  }, [])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  const clauses = ISO56001_EXPLORER_STARTER_DB.clauses

  const safeIndexes = useMemo(() => {
    const nextClauseIndex = clamp(activeClauseIndex, 0, clauses.length - 1)
    const clause = clauses[nextClauseIndex]
    const maxSub = Math.max(0, clause.subclauses.length - 1)
    const nextSubIndex = clamp(activeSubclauseIndex, 0, maxSub)
    return { clauseIndex: nextClauseIndex, subIndex: nextSubIndex }
  }, [activeClauseIndex, activeSubclauseIndex, clauses])

  useEffect(() => {
    if (safeIndexes.clauseIndex !== activeClauseIndex) setActiveClauseIndex(safeIndexes.clauseIndex)
    if (safeIndexes.subIndex !== activeSubclauseIndex) setActiveSubclauseIndex(safeIndexes.subIndex)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safeIndexes.clauseIndex, safeIndexes.subIndex])

  const activeClause = clauses[safeIndexes.clauseIndex]
  const activeSubclause = activeClause?.subclauses?.[safeIndexes.subIndex] || null

  const overall = useMemo(() => getOverallMetrics(progress), [progress])
  const overallRingStyle = useMemo(
    () => ({ ['--p']: `${overall.exploredPercent * 3.6}deg` }),
    [overall.exploredPercent],
  )

  const clauseMeta = activeClause
    ? `${activeClause.title} • ${activeClause.subclauses.length} sub-clause${
        activeClause.subclauses.length === 1 ? '' : 's'
      }`
    : 'Choose a clause to explore its sub-clauses.'

  const onStartExploring = () => {
    explorerStartRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const onReset = () => {
    const confirmed = window.confirm('Reset all checklist progress in this browser?')
    if (!confirmed) return
    setProgress({})
  }

  const setCheckedValue = (subclause, index, value) => {
    const key = makeSubKey(subclause)
    setProgress((prev) => {
      const currentArr = getCheckedArray(prev, subclause)
      const nextArr = [...currentArr]
      nextArr[index] = value
      return { ...prev, [key]: nextArr }
    })
  }

  const subStatus = activeSubclause ? getSubclauseStatus(progress, activeSubclause) : 'template'
  const subPercent = activeSubclause ? getSubclausePercent(progress, activeSubclause) : 0

  const footerNote = activeClause?.subclauses?.length
    ? `You are viewing ${safeIndexes.subIndex + 1} of ${activeClause.subclauses.length} sub-clauses in ${
        activeClause.label
      }.`
    : 'No sub-clauses available yet in this clause.'

  const atFirst = safeIndexes.subIndex === 0
  const atLast = safeIndexes.subIndex === (activeClause?.subclauses?.length || 1) - 1

  return (
    <section className="iso56001-starter-page" aria-label="ISO 56001 Explorer">
      <div className="page">
        {/** Starter topbar intentionally omitted — site navbar remains the only navbar. */}
        <Link to="/knowledge" className="iso56001-starter-tagline-link" aria-label="Go to Knowledge page">
          <img
            className="iso56001-starter-tagline"
            src={assetUrl('assets/img/tagline.svg')}
            alt=""
          />
        </Link>

        <section className="hero">
          <div className="glass hero-card">
            <div>
              <div className="eyebrow">Interactive self-check experience</div>
              <h1 className="hero-title">Explore the ISO 56001 Requirements</h1>
              <p className="hero-copy">
                Understand what an innovation management system requires — and interact with the clauses in a simple,
                portfolio-friendly explorer.
              </p>
              <div className="hero-actions">
                <button type="button" className="btn" onClick={onStartExploring}>
                  Start Exploring
                </button>
                <button type="button" className="btn secondary" onClick={onReset}>
                  Reset Progress
                </button>
              </div>
            </div>
            <div className="hero-footnote">
              This interactive experience is designed for exploratory purposes. It is not a formal conformity
              assessment or certification tool.
            </div>
          </div>

          <div className="hero-right">
            <div className="glass side-card">
              <h2 className="card-title">System snapshot</h2>
              <div className="snapshot-wrap">
                <div className="progress-ring" style={overallRingStyle} aria-label={`${overall.exploredPercent}% explored`}>
                  <div className="progress-inner">
                    <div className="progress-value">{overall.exploredPercent}%</div>
                    <div className="progress-label">explored</div>
                  </div>
                </div>
                <div className="status-list" aria-label="Status summary">
                  <div className="status-row">
                    <span className="status-dot green" aria-hidden="true" />
                    <span>In place</span>
                    <strong className="status-count">{overall.counts['in-place']}</strong>
                  </div>
                  <div className="status-row">
                    <span className="status-dot yellow" aria-hidden="true" />
                    <span>In progress</span>
                    <strong className="status-count">{overall.counts['in-progress']}</strong>
                  </div>
                  <div className="status-row">
                    <span className="status-dot red" aria-hidden="true" />
                    <span>Not started</span>
                    <strong className="status-count">{overall.counts['not-started']}</strong>
                  </div>
                </div>
              </div>
              <p className="side-copy">
                Start clicking through the requirements to generate a live snapshot of your innovation system.
              </p>
            </div>

            <div className="glass side-card how-works">
              <h2 className="card-title">How this demo works</h2>
              <p className="side-copy">
                Choose a clause, open a requirement card, then tick each item as <strong>Not started</strong>,{' '}
                <strong>In progress</strong>, or <strong>In place</strong>. Everything updates instantly in the browser
                — no backend needed.
              </p>
            </div>
          </div>
        </section>

        <section className="glass clauses-shell" id="explorerStart" ref={explorerStartRef}>
          <div className="clauses-head">
            <div className="clauses-title">Clause navigator</div>
            <div className="clauses-meta">{clauseMeta}</div>
          </div>
          <div className="clause-track" aria-label="Clause list">
            {clauses.map((clauseItem, index) => {
              const percent = getClauseMetrics(progress, clauseItem)
              return (
                <button
                  key={clauseItem.id}
                  type="button"
                  className={`clause-btn${index === safeIndexes.clauseIndex ? ' active' : ''}`}
                  onClick={() => {
                    setActiveClauseIndex(index)
                    setActiveSubclauseIndex(0)
                  }}
                >
                  <div className="clause-kicker">
                    <span>Clause {clauseItem.id}</span>
                    <span>{percent}%</span>
                  </div>
                  <div className="clause-label">{clauseItem.label}</div>
                  <div className="clause-percent">
                    {clauseItem.subclauses.length} requirement{clauseItem.subclauses.length === 1 ? '' : 's'}
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        <section className="explorer-grid">
          <aside className="glass subclause-card">
            <div className="subclause-head">
              <h3>Pick a sub-clause</h3>
              <p>Use the list below to update the right-side explorer.</p>
            </div>

            <div className="subclause-list" aria-label="Sub-clause list">
              {activeClause?.subclauses?.length ? (
                activeClause.subclauses.map((subclause, index) => {
                  const percent = getSubclausePercent(progress, subclause)
                  const status = getSubclauseStatus(progress, subclause)
                  const bar = status === 'template' ? 0 : percent
                  return (
                    <button
                      key={`${subclause.id}-${subclause.topic}`}
                      type="button"
                      className={`subclause-item${index === safeIndexes.subIndex ? ' active' : ''}`}
                      onClick={() => setActiveSubclauseIndex(index)}
                    >
                      <div className="subclause-code">{subclause.id}</div>
                      <div className="subclause-topic">{subclause.topic}</div>
                      <div className="mini-progress">
                        <div className="mini-bar">
                          <span style={{ width: `${bar}%` }} />
                        </div>
                        <span>{status === 'template' ? 'Template' : `${percent}%`}</span>
                      </div>
                    </button>
                  )
                })
              ) : (
                <div className="empty-subclauses">No sub-clauses added yet for this section.</div>
              )}
            </div>
          </aside>

          <section className="glass explorer-card">
            <div className="tabs" aria-label="Explorer tabs">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`tab-btn${t.id === activeTab ? ' active' : ''}`}
                  onClick={() => setActiveTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="explorer-top">
              <div className="sub-meta">
                <div className="sub-number">{activeSubclause?.id || '—'}</div>
                <h2 className="sub-title">{activeSubclause?.topic || 'Select a sub-clause'}</h2>
                <div className="sub-percent">
                  {activeSubclause
                    ? hasLoadedChecklist(activeSubclause)
                      ? `${subPercent}% explored in this requirement`
                      : 'Starter template ready for your content'
                    : 'Select a sub-clause to start exploring.'}
                </div>
              </div>

              <div className="status-pills" aria-label="Current status">
                <div className={`status-pill red${subStatus === 'not-started' ? ' active red' : ''}`}>
                  <span className="dot" />
                  Not started
                </div>
                <div className={`status-pill yellow${subStatus === 'in-progress' ? ' active yellow' : ''}`}>
                  <span className="dot" />
                  In progress
                </div>
                <div className={`status-pill green${subStatus === 'in-place' ? ' active green' : ''}`}>
                  <span className="dot" />
                  In place
                </div>
              </div>
            </div>

            <div className="content-panel" aria-label="Tab content">
              {!activeSubclause ? (
                <div className="muted-box">Select a sub-clause to start exploring.</div>
              ) : activeTab === 'checklist' ? (
                !hasLoadedChecklist(activeSubclause) ? (
                  <div className="muted-box">
                    This sub-clause is currently a starter template only.
                    <br />
                    Paste your checklist items inside the <strong>DB</strong> to activate tracking here.
                  </div>
                ) : (
                  <div className="checklist-grid" aria-label="Checklist">
                    {activeSubclause.checklist.map((item, index) => {
                      const checked = getCheckedArray(progress, activeSubclause)[index]
                      return (
                        <button
                          key={`${activeSubclause.id}-check-${index}`}
                          type="button"
                          className={`check-item${checked ? ' done' : ''}`}
                          onClick={() => setCheckedValue(activeSubclause, index, !checked)}
                        >
                          <span className="fake-check" aria-hidden="true">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 13l4 4L19 7" />
                            </svg>
                          </span>
                          <span className="check-text">{item}</span>
                        </button>
                      )
                    })}
                  </div>
                )
              ) : activeTab === 'details' ? (
                activeSubclause.whatItMeans || activeSubclause.goodEvidence || activeSubclause.specialNotes ? (
                  <div className="details-grid">
                    <div className="detail-box">
                      <h4>What it means</h4>
                      <p>{activeSubclause.whatItMeans || '—'}</p>
                    </div>
                    <div className="detail-box">
                      <h4>What good evidence looks like</h4>
                      <p>{activeSubclause.goodEvidence || '—'}</p>
                    </div>
                    <div className="detail-box">
                      <h4>Special notes</h4>
                      <p>{activeSubclause.specialNotes || 'No special notes added yet.'}</p>
                    </div>
                  </div>
                ) : (
                  <div className="muted-box">
                    Add these fields in the <strong>DB</strong> for this sub-clause:
                    <br />
                    whatItMeans, goodEvidence, and specialNotes
                  </div>
                )
              ) : activeTab === 'documents' ? (
                activeSubclause.documentRequirement ? (
                  <div className="doc-card">{activeSubclause.documentRequirement}</div>
                ) : (
                  <div className="muted-box">
                    Add the <strong>documentRequirement</strong> value in the <strong>DB</strong> to show it here.
                  </div>
                )
              ) : null}
            </div>

            <div className="explorer-footer">
              <div className="footer-note">{footerNote}</div>
              <div className="footer-actions">
                <button
                  type="button"
                  className="btn secondary"
                  disabled={atFirst}
                  onClick={() => {
                    if (atFirst) return
                    setActiveSubclauseIndex((v) => Math.max(0, v - 1))
                  }}
                >
                  Previous clause
                </button>
                <button
                  type="button"
                  className="btn"
                  disabled={atLast}
                  onClick={() => {
                    if (atLast) return
                    setActiveSubclauseIndex((v) => v + 1)
                  }}
                >
                  Next clause
                </button>
              </div>
            </div>
          </section>
        </section>
      </div>
    </section>
  )
}

