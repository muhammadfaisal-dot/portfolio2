import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Info } from 'lucide-react'

const BLUE = '#0092FD'
const SIZE = 760
const CX = SIZE / 2
const CY = SIZE / 2

const isoItems = [
  {
    id: '56000',
    title: 'ISO 56000',
    short: 'Fundamentals and vocabulary',
    description:
      'Defines the basic concepts, principles, and vocabulary used across the ISO 56000 innovation management family.',
    orbit: 0,
    angle: 18,
    speed: 0.11,
  },
  {
    id: '56002',
    title: 'ISO 56002',
    short: 'Implementation guidance',
    description:
      'Provides practical guidance on how to establish, implement, maintain, and improve an innovation management system.',
    orbit: 1,
    angle: 104,
    speed: 0.085,
  },
  {
    id: '56003',
    title: 'ISO 56003',
    short: 'Innovation partnerships',
    description:
      'Supports organizations in building and managing innovation partnerships for shared value creation.',
    orbit: 2,
    angle: 206,
    speed: 0.072,
  },
  {
    id: '56005',
    title: 'ISO 56005',
    short: 'Intellectual property management',
    description:
      'Guides organizations on linking intellectual property activities with innovation strategy and value creation.',
    orbit: 0,
    angle: 152,
    speed: 0.097,
  },
  {
    id: '56006',
    title: 'ISO 56006',
    short: 'Strategic intelligence management',
    description:
      'Helps organizations use insight, foresight, and intelligence to support better innovation decisions.',
    orbit: 1,
    angle: 320,
    speed: 0.078,
  },
  {
    id: '56007',
    title: 'ISO 56007',
    short: 'Managing opportunities and ideas',
    description:
      'Provides guidance for identifying, evaluating, refining, and progressing opportunities and ideas.',
    orbit: 2,
    angle: 28,
    speed: 0.066,
  },
  {
    id: '56008',
    title: 'ISO 56008',
    short: 'Innovation operation measurements',
    description:
      'Focuses on measuring innovation activities and operations to enable learning and performance improvement.',
    orbit: 1,
    angle: 220,
    speed: 0.088,
  },
]

const orbitDefs = [
  { rx: 240, ry: 108, rotation: 0 },
  { rx: 240, ry: 108, rotation: 60 },
  { rx: 240, ry: 108, rotation: -60 },
]

function getPointOnOrbit(orbitIndex, angleDeg) {
  const orbit = orbitDefs[orbitIndex]
  const angle = (angleDeg * Math.PI) / 180

  const x0 = orbit.rx * Math.cos(angle)
  const y0 = orbit.ry * Math.sin(angle)

  const r = (orbit.rotation * Math.PI) / 180
  const xr = x0 * Math.cos(r) - y0 * Math.sin(r)
  const yr = x0 * Math.sin(r) + y0 * Math.cos(r)

  return { x: CX + xr, y: CY + yr }
}

function OrbitPath({ rx, ry, rotation, opacity = 0.8 }) {
  return (
    <g transform={`rotate(${rotation} ${CX} ${CY})`}>
      <ellipse
        cx={CX}
        cy={CY}
        rx={rx}
        ry={ry}
        fill="none"
        stroke={`rgba(0,146,253,${opacity})`}
        strokeWidth="2.2"
      />
      <ellipse
        cx={CX}
        cy={CY}
        rx={rx}
        ry={ry}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="8"
        filter="url(#softGlow)"
      />
    </g>
  )
}

function Electron({ item, elapsed, active, onSelect }) {
  const angle = item.angle + elapsed * item.speed * 60
  const point = getPointOnOrbit(item.orbit, angle)
  const radialLen = Math.max(1, Math.hypot(point.x - CX, point.y - CY))
  const radialDirX = (point.x - CX) / radialLen
  const radialDirY = (point.y - CY) / radialLen
  const connectorStartX = point.x + radialDirX * 10
  const connectorStartY = point.y + radialDirY * 10
  const boxWidth = 156
  const boxHeight = 40
  const boxOffset = 14
  const boxX = connectorStartX + radialDirX * boxOffset - (radialDirX < 0 ? boxWidth : 0)
  const boxY = connectorStartY + radialDirY * boxOffset - boxHeight / 2
  const textX = boxX + 18
  const textY = boxY + 24

  return (
    <g>
      <line
        x1={connectorStartX}
        y1={connectorStartY}
        x2={radialDirX < 0 ? boxX + boxWidth : boxX}
        y2={point.y}
        stroke={active ? 'rgba(0,146,253,0.55)' : 'rgba(255,255,255,0.16)'}
        strokeWidth="1"
      />

      <circle cx={point.x} cy={point.y} r={active ? 16 : 14} fill={BLUE} opacity="0.18" filter="url(#blueGlow)" />
      <circle
        cx={point.x}
        cy={point.y}
        r={active ? 7.2 : 6.4}
        fill={BLUE}
        stroke="rgba(255,255,255,0.62)"
        strokeWidth="1.2"
        style={{ cursor: 'pointer' }}
        onClick={() => onSelect(item)}
      />
      <circle cx={point.x - 1.6} cy={point.y - 1.6} r="1.3" fill="rgba(255,255,255,0.9)" style={{ pointerEvents: 'none' }} />

      <g style={{ cursor: 'pointer' }} onClick={() => onSelect(item)}>
        <rect
          x={boxX}
          y={boxY}
          rx="12"
          width={boxWidth}
          height={boxHeight}
          fill="rgba(8,12,18,0.72)"
          stroke={active ? 'rgba(0,146,253,0.38)' : 'rgba(255,255,255,0.08)'}
        />
        <text
          x={textX}
          y={textY}
          fill="white"
          fontSize="13"
          fontWeight="600"
          letterSpacing="0.08em"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          {item.title}
        </text>
      </g>
    </g>
  )
}

export default function Iso56001AtomEcosystem() {
  const [selected, setSelected] = useState(isoItems[0])
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    let frame
    let start

    const animate = (t) => {
      if (!start) start = t
      setElapsed((t - start) / 1000)
      frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [])

  const selectedMeta = useMemo(
    () => ({
      label: selected.title,
      sub: selected.short,
      description: selected.description,
    }),
    [selected]
  )

  return (
    <section className="iso-atom-wrap">
      <div className="iso-atom-bg" />
      <div className="iso-atom-grid">
        <div className="iso-atom-svg-wrap">
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="iso-atom-svg">
            <defs>
              <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="5" result="blur" />
              </filter>
              <filter id="blueGlow" x="-300%" y="-300%" width="600%" height="600%">
                <feGaussianBlur stdDeviation="7" result="blur" />
              </filter>
              <radialGradient id="nucleusGlow" cx="35%" cy="30%">
                <stop offset="0%" stopColor="#57BEFF" />
                <stop offset="42%" stopColor="#0092FD" />
                <stop offset="100%" stopColor="#041A31" />
              </radialGradient>
            </defs>

            <OrbitPath {...orbitDefs[0]} opacity={0.58} />
            <OrbitPath {...orbitDefs[1]} opacity={0.48} />
            <OrbitPath {...orbitDefs[2]} opacity={0.48} />

            <circle cx={CX} cy={CY} r="116" fill="rgba(0,146,253,0.05)" filter="url(#blueGlow)" />
            <circle cx={CX} cy={CY} r="82" fill="url(#nucleusGlow)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" />
            <circle cx={CX} cy={CY} r="66" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

            <g opacity="0.85">
              <circle cx={CX - 18} cy={CY - 10} r="15" fill="rgba(255,255,255,0.12)" />
              <circle cx={CX + 15} cy={CY - 15} r="13" fill="rgba(0,146,253,0.34)" />
              <circle cx={CX + 7} cy={CY + 16} r="14" fill="rgba(255,255,255,0.1)" />
              <circle cx={CX - 14} cy={CY + 18} r="12" fill="rgba(0,146,253,0.28)" />
            </g>

            <text x={CX} y={CY - 4} textAnchor="middle" fill="white" fontSize="24" fontWeight="700" style={{ fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '0.02em' }}>
              ISO 56001
            </text>
            <text x={CX} y={CY + 22} textAnchor="middle" fill="rgba(255,255,255,0.66)" fontSize="15" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Requirements
            </text>

            {isoItems.map((item) => (
              <Electron key={item.id} item={item} elapsed={elapsed} active={selected.id === item.id} onSelect={setSelected} />
            ))}
          </svg>
        </div>

        <div className="iso-atom-panel">
          <div className="iso-atom-panel-head">
            <div>
              <div className="iso-atom-overline">Selected standard</div>
              <h3 className="iso-atom-label">{selectedMeta.label}</h3>
              <p className="iso-atom-sub">{selectedMeta.sub}</p>
            </div>
            <div className="iso-atom-icon">
              <Info size={18} />
            </div>
          </div>

          <div className="iso-atom-panel-body">
            <p>{selectedMeta.description}</p>

            {selected.id === '56000' && (
              <div className="iso-atom-iso56000-cta">
                <Link to="/knowledge/iso-56000" className="iso-atom-iso56000-link">
                  Open ISO 56000 guide
                  <ArrowUpRight size={16} aria-hidden />
                </Link>
              </div>
            )}

            <div className="iso-atom-note">
              <div>
                <div className="iso-atom-note-kicker">Interaction</div>
                <div className="iso-atom-note-text">
                  Click the electron or floating label to inspect each ISO standard.
                </div>
              </div>
              <div className="iso-atom-arrow">
                <ArrowUpRight size={16} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

