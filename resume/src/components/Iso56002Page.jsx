import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { assetUrl } from '../lib/assetPath.js'
import Iso56001AtomEcosystem from './Iso56001AtomEcosystem'
import PrincipleFlipCard from './PrincipleFlipCard'
import Footer from './Footer'

const ISO_56002_PRINCIPLE_FLIP_PAIRS = [
  {
    frontPath: 'assets/img/f1.svg',
    backPath: 'assets/img/f1.1.svg',
    flipLabel: 'Principle 1 — flip to see details',
    flipBackLabel: 'Principle 1 — flip to front',
  },
  {
    frontPath: 'assets/img/f2.svg',
    backPath: 'assets/img/f2.1.svg',
    flipLabel: 'Principle 2 — flip to see details',
    flipBackLabel: 'Principle 2 — flip to front',
  },
  {
    frontPath: 'assets/img/f3.svg',
    backPath: 'assets/img/f3.1.svg',
    flipLabel: 'Principle 3 — flip to see details',
    flipBackLabel: 'Principle 3 — flip to front',
  },
  {
    frontPath: 'assets/img/f4.svg',
    backPath: 'assets/img/f4.1.svg',
    flipLabel: 'Principle 4 — flip to see details',
    flipBackLabel: 'Principle 4 — flip to front',
  },
  {
    frontPath: 'assets/img/f5.svg',
    backPath: 'assets/img/f5.1.svg',
    flipLabel: 'Principle 5 — flip to see details',
    flipBackLabel: 'Principle 5 — flip to front',
  },
  {
    frontPath: 'assets/img/f6.svg',
    backPath: 'assets/img/f6.1.svg',
    flipLabel: 'Principle 6 — flip to see details',
    flipBackLabel: 'Principle 6 — flip to front',
  },
  {
    frontPath: 'assets/img/f7.svg',
    backPath: 'assets/img/f7.1.svg',
    flipLabel: 'Principle 7 — flip to see details',
    flipBackLabel: 'Principle 7 — flip to front',
  },
  {
    frontPath: 'assets/img/f8.svg',
    backPath: 'assets/img/f8.1.svg',
    flipLabel: 'Principle 8 — flip to see details',
    flipBackLabel: 'Principle 8 — flip to front',
  },
]

const IMS_CIRCLE_BUBBLES = [
  {
    id: 'context',
    x: 61.09,
    y: 12.84,
    title: 'Context',
    clause: 'Clause 4',
    copy: 'The organization should scan external and internal trends, stakeholder needs, and strategic realities to identify the opportunities and challenges that should trigger innovation activity.',
  },
  {
    id: 'leadership',
    x: 66.17,
    y: 21.66,
    title: 'Leadership',
    clause: 'Clause 5',
    copy: 'Leadership should set the innovation direction, demonstrate commitment, assign responsibilities, and create a culture where experimentation, learning, and value creation are actively supported.',
  },
  {
    id: 'planning',
    x: 69.79,
    y: 32.53,
    title: 'Planning',
    clause: 'Clause 6',
    copy: 'The organization should define innovation objectives and plan actions to address risks, opportunities, priorities, and change so innovation effort is intentional rather than ad hoc.',
  },
  {
    id: 'operations',
    x: 75.05,
    y: 49.24,
    title: 'Operations',
    clause: 'Clause 8',
    copy: 'Operations turn intent into action by running innovation initiatives, managing portfolios, validating ideas, and moving opportunities through structured activities toward tangible innovation value.',
  },
  {
    id: 'support',
    x: 72.65,
    y: 66.3,
    title: 'Support',
    clause: 'Clause 7',
    copy: 'Support provides the resources, competencies, knowledge, communication, and documented information needed for the innovation management system to function effectively.',
  },
  {
    id: 'evaluation',
    x: 68.87,
    y: 76.59,
    title: 'Evaluation',
    clause: 'Clause 9',
    copy: 'The organization should monitor performance, review evidence, assess whether the system is working as intended, and use audits and reviews to guide informed decisions.',
  },
  {
    id: 'improvement',
    x: 65.23,
    y: 83.13,
    title: 'Improvement',
    clause: 'Clause 10',
    copy: 'Improvement means correcting issues, learning from results, and continually strengthening the innovation management system so it becomes more useful, resilient, and value-focused over time.',
  },
]

const IMS_CIRCLE_ORDER = IMS_CIRCLE_BUBBLES.map((item) => item.id)

const CLAUSE_4_BLOCK_HOTSPOTS = [
  {
    id: 'external',
    x: 24.72,
    y: 26.8,
    accent: '#038DF3',
    accentRgb: '3,141,243',
    panelX: 545,
    panelY: 96,
    panelW: 940,
    title: 'External Issues',
    points: ['economic conditions', 'technological change', 'regulations', 'geopolitical factors', 'environmental trends', 'market dynamics'],
    summary: 'These factors influence how innovation opportunities emerge.',
  },
  {
    id: 'internal',
    x: 24.72,
    y: 51.55,
    accent: '#42E684',
    accentRgb: '66,230,132',
    panelX: 548,
    panelY: 335,
    panelW: 900,
    title: 'Internal Issues',
    points: [
      'strategic direction and ambition',
      'organizational structure',
      'existing management practices',
      'operational performance',
      'innovation maturity',
      'knowledge, skills, and technologies',
    ],
    summary: '',
  },
  {
    id: 'areas',
    x: 24.72,
    y: 75.24,
    accent: '#FBB238',
    accentRgb: '251,178,56',
    panelX: 548,
    panelY: 520,
    panelW: 980,
    title: 'Areas of Opportunities',
    points: ['Based on the context analysis, organizations identify areas where innovation could create potential value.'],
    summary: '',
  },
  {
    id: 'needs',
    x: 48.71,
    y: 53.15,
    accent: '#F65A5D',
    accentRgb: '246,90,93',
    panelX: 590,
    panelY: 118,
    panelW: 980,
    title: 'Needs & Expectations',
    points: [
      'Organizations must also understand stakeholders that influence innovation.',
      'Interested parties may include:',
      'customers and users',
      'employees',
      'partners and suppliers',
      'regulators',
      'investors',
      'communities',
      'Organizations determine:',
      'their needs and expectations',
      'applicable requirements',
      'how to engage them in innovation activities.',
    ],
    summary: '',
  },
  {
    id: 'ims',
    x: 95.75,
    y: 51.55,
    accent: '#1E3E56',
    accentRgb: '30,62,86',
    panelX: 960,
    panelY: 98,
    panelW: 920,
    title: 'The IMS Scope',
    points: [
      'The scope specifies:',
      'what offerings are included',
      'which processes are covered',
      'which organizational units participate',
      'where innovation activities apply',
    ],
    summary: '',
  },
]

const CLAUSE_4_ORDER = ['external', 'internal', 'areas', 'needs', 'ims']
const CLAUSE_4_PANEL_BASE_WIDTH = 2047
const CLAUSE_4_PANEL_BASE_HEIGHT = 1127

const CLAUSE_5_STEPS_HOTSPOTS = [
  {
    id: 'leadership',
    title: 'Leadership and Commitment',
    clause: 'Clause 5.1',
    x: 71.22,
    y: 84.89,
    panelX: 520,
    panelY: 360,
    panelW: 900,
    copy: 'Top management is accountable for the innovation management system. They align innovation with the organization’s context and strategic direction, provide the needed structures and resources, support leaders at all levels, and help the system achieve its intended outcomes.',
  },
  {
    id: 'focus',
    title: 'Focus on Value Realization',
    clause: 'Clause 5.1.2',
    x: 96.39,
    y: 17.88,
    panelX: 1120,
    panelY: 78,
    panelW: 720,
    copy: 'Leadership is not just about managing activity. It is about identifying opportunities, balancing opportunities and risks, defining risk appetite, enabling experimentation, and ensuring innovations are eventually deployed to create value.',
  },
  {
    id: 'vision',
    title: 'Innovation Vision',
    clause: 'Clause 5.1.3',
    x: 43.02,
    y: 39.19,
    panelX: 420,
    panelY: 205,
    panelW: 760,
    copy: 'The innovation vision describes the future state the organization aspires to create through innovation. It should be ambitious, challenge the status quo, guide strategic choices, inspire people internally, and strengthen the organization’s reputation externally.',
  },
  {
    id: 'strategy',
    title: 'Innovation Strategy',
    clause: 'Clause 5.1.4',
    x: 79.05,
    y: 39.26,
    panelX: 960,
    panelY: 210,
    panelW: 800,
    copy: 'The innovation strategy explains why innovation matters to the organization and how it will be pursued. It should remain flexible, adapt through feedback and performance, and help people understand the choices being made under uncertainty.',
  },
  {
    id: 'policy',
    title: 'Innovation Policy',
    clause: 'Clause 5.2',
    x: 61.62,
    y: 14.16,
    panelX: 610,
    panelY: 120,
    panelW: 860,
    copy: 'The innovation policy is the formal expression of commitment. It should fit the organization’s purpose and context, support strategic direction, provide a framework for strategy and objectives, reflect innovation management principles, and support continual improvement.',
  },
  {
    id: 'roles',
    title: 'Roles & Responsibilities',
    clause: 'Clause 5.3',
    x: 12.48,
    y: 17.95,
    panelX: 180,
    panelY: 90,
    panelW: 730,
    copy: 'Innovation needs visible ownership. Responsibilities and authorities should be assigned, communicated, and understood so the system is maintained, performance is reported upward, and its integrity is preserved over time.',
  },
]

const CLAUSE_5_ORDER = CLAUSE_5_STEPS_HOTSPOTS.map((item) => item.id)

const CLAUSE_6_STEP_TABS = [
  {
    id: 'actions',
    tabLines: ['Actions to address', 'opportunities and risks'],
    accent: '#0092FD',
    checkColor: '#0092FD',
    panelTitle: 'Identify Opportunities & Risks',
    panelBody:
      'Consider context issues and stakeholder needs and expectations. Determine opportunities and risks affecting the innovation management system. Define uncertainties and risk acceptance criteria.',
    panelSubTitle: 'Plan Actions',
    panelSubBody:
      'Integrate actions into innovation management processes and evaluate the effectiveness of those actions. Balance prevention versus risk acceptance to achieve continual improvement.',
  },
  {
    id: 'objectives',
    tabLines: ['Planning to achieve', 'Innovation Objectives'],
    accent: '#40E184',
    checkColor: '#40E184',
    panelTitle: 'Innovation Objectives',
    panelBody:
      'Innovation objectives translate policy and vision into clear targets. They should be aligned across functions and levels, communicated, monitored, and updated when needed.',
    panelSubTitle: 'Planning to Achieve Them',
    panelSubBody:
      'The organization plans what will be done, who will be involved, what support is required, how success will be evaluated, and how results will be communicated, protected, and exploited.',
  },
  {
    id: 'structures',
    tabLines: ['Organizational Structures'],
    accent: '#F5B335',
    checkColor: '#F5B335',
    panelTitle: 'Organizational Structures',
    panelBody:
      'Innovation needs adaptable structures. The organization should ensure that exploration and creativity can co-exist with deployment and efficiency, and create dedicated structures where uncertainty or disruption requires them.',
    panelSubTitle: 'Design for Two Speeds',
    panelSubBody: 'Create structures that support both exploration and execution.',
  },
  {
    id: 'portfolio',
    tabLines: ['Innovation Portfolio'],
    accent: '#FF5860',
    checkColor: '#FF5860',
    panelTitle: 'Innovation Portfolios',
    panelBody:
      'Innovation initiatives should be managed as a portfolio. The organization balances risk and return, novelty and time horizon, aligns initiatives with strategy, and regularly evaluates and adjusts the portfolio.',
    panelSubTitle: 'Balance the Portfolio',
    panelSubBody: 'Prioritize initiatives across risk, return, novelty, and time horizon.',
  },
]

const CLAUSE_6_STEP_ORDER = CLAUSE_6_STEP_TABS.map((item) => item.id)
const CLAUSE_5_PANEL_BASE_WIDTH = 2048
const CLAUSE_5_PANEL_BASE_HEIGHT = 839

/** Clause 7 bubble diagram — aligned with support-hotspots-multicolor-v2.html */
const SUPPORT_BUBBLE_HOTSPOTS = [
  {
    id: 'resources',
    title: 'Resources',
    accent: '#34F5A7',
    accentRgb: '52,245,167',
    x: 97.13,
    y: 35.31,
    panelX: 1110,
    panelY: 210,
    panelW: 780,
    htmlContent: `
      <p>Innovation needs the right support to exist and improve over time. This includes people, time, knowledge, finance, and infrastructure provided in a timely and adaptable way.</p>
      <ul>
        <li><strong>People</strong> — attract, retain, protect, and connect diverse talent.</li>
        <li><strong>Time</strong> — allocate time for innovation work, learning, and initiatives.</li>
        <li><strong>Knowledge</strong> — capture, access, reuse, and protect what the organization knows.</li>
        <li><strong>Finance</strong> — fund innovation across risks, horizons, and opportunity types.</li>
        <li><strong>Infrastructure</strong> — provide the physical and virtual environments that support innovation.</li>
      </ul>
    `,
  },
  {
    id: 'competence',
    title: 'Competence',
    accent: '#F5B437',
    accentRgb: '245,180,55',
    x: 97.13,
    y: 64.62,
    panelX: 1080,
    panelY: 760,
    panelW: 760,
    htmlContent: `
      <p>The organization should identify the competencies needed for innovation, understand current gaps, and continuously build or access the skills required to manage innovation effectively.</p>
      <p><strong>Build, renew, and connect the competencies needed to innovate.</strong></p>
    `,
  },
  {
    id: 'awareness',
    title: 'Awareness',
    accent: '#FF5D66',
    accentRgb: '255,93,102',
    x: 73.67,
    y: 94.95,
    panelX: 880,
    panelY: 1260,
    panelW: 800,
    htmlContent: `
      <p>People should understand the innovation vision, strategy, policy, and objectives — as well as why innovation matters, how they contribute, and what support is available to them.</p>
      <p><strong>Make innovation meaningful, visible, and understood across the organization.</strong></p>
    `,
  },
  {
    id: 'communication',
    title: 'Communication',
    accent: '#0FA3FF',
    accentRgb: '15,163,255',
    x: 26.26,
    y: 95.07,
    panelX: 300,
    panelY: 1270,
    panelW: 780,
    htmlContent: `
      <p>Innovation requires deliberate communication. The organization should define what to communicate, why, when, how, with whom, and who is responsible for doing it.</p>
      <p><strong>Plan communication intentionally across internal and external audiences.</strong></p>
    `,
  },
  {
    id: 'documented',
    title: 'Documented Information',
    accent: '#34F5A7',
    accentRgb: '52,245,167',
    x: 2.8,
    y: 64.5,
    panelX: 120,
    panelY: 740,
    panelW: 820,
    htmlContent: `
      <p>The innovation management system should maintain the information needed to operate effectively. That information should be created, updated, reviewed, approved, protected, and controlled appropriately.</p>
      <p><strong>Keep innovation information useful, current, controlled, and protected.</strong></p>
    `,
  },
  {
    id: 'tools',
    title: 'Tools & Methods',
    accent: '#F5B437',
    accentRgb: '245,180,55',
    x: 2.8,
    y: 35.31,
    panelX: 120,
    panelY: 210,
    panelW: 820,
    htmlContent: `
      <p>The organization should provide and maintain appropriate tools and methods for innovation, ensure access and awareness, and support learning, sharing, and reuse across innovation activities.</p>
      <p><strong>Equip the system with methods, tools, and shared ways of working.</strong></p>
    `,
  },
  {
    id: 'strategic',
    title: 'Strategic Intelligence',
    accent: '#FF5D66',
    accentRgb: '255,93,102',
    x: 26.62,
    y: 3.86,
    panelX: 360,
    panelY: 105,
    panelW: 840,
    htmlContent: `
      <p>Innovation depends on useful intelligence. The organization should gather, interpret, analyse, and apply insight from internal and external sources to support better decisions and future-oriented action.</p>
      <p><strong>Turn signals from the environment into informed innovation decisions.</strong></p>
    `,
  },
  {
    id: 'ip',
    title: 'Intellectual Property',
    accent: '#0FA3FF',
    accentRgb: '15,163,255',
    x: 72.49,
    y: 4.23,
    panelX: 920,
    panelY: 105,
    panelW: 830,
    htmlContent: `
      <p>The organization should manage intellectual property in a way that supports its innovation strategy — deciding what to protect, what not to protect, how ownership is handled, and how value is realized from intellectual assets.</p>
      <p><strong>Protect, manage, and realize value from intellectual assets strategically.</strong></p>
    `,
  },
]

const SUPPORT_BUBBLE_ORDER = SUPPORT_BUBBLE_HOTSPOTS.map((item) => item.id)
const SUPPORT_BUBBLE_PANEL_BASE_WIDTH = 2048

/** Clause 8 ring — innovation-cycle-hotspots.html */
const INNOVATION_CYCLE_HOTSPOTS = [
  {
    id: 'identify',
    title: 'Identify Opportunities',
    accent: '#30C8D2',
    accentRgb: '48,200,210',
    x: 21.12,
    y: 31.5,
    panelX: 280,
    panelY: 150,
    panelW: 700,
    htmlContent: `
      <p>Typical inputs:</p>
      <ul>
        <li>market changes</li>
        <li>technology shifts</li>
        <li>user needs</li>
        <li>regulatory change</li>
        <li>internal insights</li>
      </ul>
      <p><strong>Goal:</strong> identify potential areas where value could be created.</p>
    `,
  },
  {
    id: 'create',
    title: 'Create Concepts',
    accent: '#3ED0C7',
    accentRgb: '62,208,199',
    x: 62.96,
    y: 11.44,
    panelX: 760,
    panelY: 70,
    panelW: 710,
    htmlContent: `
      <p>Activities may include:</p>
      <ul>
        <li>ideation</li>
        <li>concept development</li>
        <li>early feasibility thinking</li>
      </ul>
      <p><strong>Goal:</strong> create possible innovation concepts.</p>
    `,
  },
  {
    id: 'validate',
    title: 'Concept Validation',
    accent: '#86C83A',
    accentRgb: '134,200,58',
    x: 77.67,
    y: 32.87,
    panelX: 1140,
    panelY: 185,
    panelW: 700,
    htmlContent: `
      <p>Activities may include:</p>
      <ul>
        <li>prototyping</li>
        <li>testing assumptions</li>
        <li>user feedback</li>
        <li>technical validation</li>
      </ul>
      <p><strong>Goal:</strong> reduce uncertainty before committing resources.</p>
    `,
  },
  {
    id: 'develop',
    title: 'Solution Development',
    accent: '#F2A52E',
    accentRgb: '242,165,46',
    x: 74.5,
    y: 79.92,
    panelX: 1040,
    panelY: 810,
    panelW: 760,
    htmlContent: `
      <p>Activities may include:</p>
      <ul>
        <li>engineering</li>
        <li>design refinement</li>
        <li>production planning</li>
        <li>system integration</li>
      </ul>
      <p><strong>Goal:</strong> transform the concept into a deployable solution.</p>
    `,
  },
  {
    id: 'deploy',
    title: 'Solution Deployment',
    accent: '#FF5C73',
    accentRgb: '255,92,115',
    x: 26.1,
    y: 79.65,
    panelX: 220,
    panelY: 810,
    panelW: 740,
    htmlContent: `
      <p>Activities may include:</p>
      <ul>
        <li>launch</li>
        <li>implementation</li>
        <li>adoption</li>
        <li>scaling</li>
      </ul>
      <p><strong>Goal:</strong> realized value, not just an idea.</p>
    `,
  },
]

const INNOVATION_CYCLE_ORDER = INNOVATION_CYCLE_HOTSPOTS.map((item) => item.id)
const INNOVATION_CYCLE_PANEL_BASE_WIDTH = 2048

/** Hierarchy floors — strategic-tactical-operational-hotspots-v3.html */
const FLOORS_LEVEL_HOTSPOTS = [
  {
    id: 'strategic',
    x: 5.35,
    y: 12.4,
    accent: '#3da8ff',
    accentRgb: '61,168,255',
    panelWidth: 760,
    title: 'STRATEGIC LEVEL - THE WHY',
    htmlContent: `
      <p>At the strategic level, leadership defines the organization’s innovation direction and boundaries.</p>
      <p><strong>Innovation Intent (clause 4)</strong><br>Defines the ambition and purpose of innovation within the organization.</p>
      <p><strong>Innovation Policy (clause 5)</strong><br>Establishes principles and commitments that guide innovation activities.</p>
      <p><strong>Innovation Strategy (clause 5)</strong><br>Sets priorities, focus areas, and long-term innovation goals.</p>
      <p><strong>Why are we innovating and where do we want to go?</strong></p>
    `,
  },
  {
    id: 'tactical',
    x: 5.25,
    y: 40.15,
    accent: '#46db8f',
    accentRgb: '70,219,143',
    panelWidth: 730,
    title: 'TACTICAL LEVEL - THE WHAT',
    htmlContent: `
      <p>The tactical level translates strategy into actionable priorities.</p>
      <p><strong>Innovation Objectives (clause 6)</strong><br>Specific targets derived from the innovation strategy.</p>
      <p><strong>Innovation Portfolio (clause 6)</strong><br>A structured collection of innovation initiatives that balance risk, investment, and impact.</p>
      <p><strong>What innovation initiatives should we pursue?</strong></p>
    `,
  },
  {
    id: 'operational',
    x: 5.2,
    y: 66.85,
    accent: '#ff6b30',
    accentRgb: '255,107,48',
    panelWidth: 720,
    title: 'OPERATIONAL LEVEL - THE HOW',
    htmlContent: `
      <p>At the operational level, innovation initiatives are executed and managed.</p>
      <p><strong>Innovation Initiatives (clause 8)</strong><br>Concrete projects, experiments, or programs.</p>
      <p><strong>Innovation Processes (clause 8)</strong><br>Structured methods that guide idea development, validation, and deployment.</p>
      <p><strong>How will innovation actually happen?</strong></p>
    `,
  },
]

const FLOORS_LEVEL_ORDER = FLOORS_LEVEL_HOTSPOTS.map((item) => item.id)

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

function estimateClause4PanelWidth(item, stageWidth, scale, pad) {
  const text = `${item.title} ${item.points.join(' ')} ${item.summary || ''}`.trim()
  const length = text.length
  const base = Math.max(560, (item.panelW || 760) * scale * 0.82)
  const extra = Math.min(220, Math.max(0, (length - 180) * 0.55 * scale))
  const width = base + extra
  const maxWidth = stageWidth - pad * 2
  return clamp(width, Math.min(520, maxWidth), Math.max(520, maxWidth))
}

function estimateClause5PanelWidth(item, stageWidth, scale, pad) {
  const text = `${item.title} ${item.copy}`.trim()
  const length = text.length
  const base = Math.max(580, (item.panelW || 760) * scale * 0.82)
  const extra = Math.min(220, Math.max(0, (length - 170) * 0.52 * scale))
  const width = base + extra
  const maxWidth = stageWidth - pad * 2
  return clamp(width, Math.min(540, maxWidth), Math.max(540, maxWidth))
}

function stripHtmlForWidthEstimate(html) {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
}

function estimateSupportBubblePanelWidth(item, stageWidth, scale, pad) {
  const text = `${item.title} ${stripHtmlForWidthEstimate(item.htmlContent || '')}`.trim()
  const length = text.length
  const base = Math.max(560, (item.panelW || 760) * scale * 0.8)
  const extra = Math.min(180, Math.max(0, (length - 220) * 0.42 * scale))
  const width = base + extra
  const maxWidth = stageWidth - pad * 2
  return clamp(width, Math.min(540, maxWidth), Math.max(540, maxWidth))
}

function estimateInnovationCyclePanelWidth(item, stageWidth, scale, pad) {
  const text = `${item.title} ${stripHtmlForWidthEstimate(item.htmlContent || '')}`.trim()
  const length = text.length
  const base = Math.max(540, (item.panelW || 720) * scale * 0.76)
  const extra = Math.min(140, Math.max(0, (length - 180) * 0.3 * scale))
  const width = base + extra
  const maxWidth = stageWidth - pad * 2
  return clamp(width, Math.min(500, maxWidth), Math.max(520, maxWidth))
}

export default function Iso56002Page() {
  const [activeBubbleId, setActiveBubbleId] = useState(null)
  const [activeClause4HotspotId, setActiveClause4HotspotId] = useState(null)
  const [activeClause5HotspotId, setActiveClause5HotspotId] = useState(null)
  const [activeClause6StepId, setActiveClause6StepId] = useState(CLAUSE_6_STEP_ORDER[0])
  const [activeSupportHotspotId, setActiveSupportHotspotId] = useState(null)
  const [activeInnovationCycleHotspotId, setActiveInnovationCycleHotspotId] = useState(null)
  const [activeFloorsHotspotId, setActiveFloorsHotspotId] = useState(null)
  const [panelPosition, setPanelPosition] = useState({ left: 24, top: 24 })
  const [clause4PanelPosition, setClause4PanelPosition] = useState({ left: 24, top: 24 })
  const [clause5PanelPosition, setClause5PanelPosition] = useState({ left: 24, top: 24 })
  const [supportPanelPosition, setSupportPanelPosition] = useState({ left: 24, top: 24 })
  const [innovationCyclePanelPosition, setInnovationCyclePanelPosition] = useState({ left: 24, top: 24 })
  const [floorsPanelPosition, setFloorsPanelPosition] = useState({ left: 24, top: 24 })
  const circleWrapRef = useRef(null)
  const panelRef = useRef(null)
  const clause4WrapRef = useRef(null)
  const clause4PanelRef = useRef(null)
  const clause5WrapRef = useRef(null)
  const clause5PanelRef = useRef(null)
  const supportBubbleWrapRef = useRef(null)
  const supportBubblePanelRef = useRef(null)
  const innovationCycleWrapRef = useRef(null)
  const innovationCyclePanelRef = useRef(null)
  const floorsWrapRef = useRef(null)
  const floorsPanelRef = useRef(null)
  const activeBubble = useMemo(
    () => IMS_CIRCLE_BUBBLES.find((item) => item.id === activeBubbleId) || null,
    [activeBubbleId],
  )
  const activeClause4Hotspot = useMemo(
    () => CLAUSE_4_BLOCK_HOTSPOTS.find((item) => item.id === activeClause4HotspotId) || null,
    [activeClause4HotspotId],
  )
  const activeClause5Hotspot = useMemo(
    () => CLAUSE_5_STEPS_HOTSPOTS.find((item) => item.id === activeClause5HotspotId) || null,
    [activeClause5HotspotId],
  )
  const activeSupportHotspot = useMemo(
    () => SUPPORT_BUBBLE_HOTSPOTS.find((item) => item.id === activeSupportHotspotId) || null,
    [activeSupportHotspotId],
  )
  const activeInnovationCycleHotspot = useMemo(
    () => INNOVATION_CYCLE_HOTSPOTS.find((item) => item.id === activeInnovationCycleHotspotId) || null,
    [activeInnovationCycleHotspotId],
  )
  const activeFloorsHotspot = useMemo(
    () => FLOORS_LEVEL_HOTSPOTS.find((item) => item.id === activeFloorsHotspotId) || null,
    [activeFloorsHotspotId],
  )

  useEffect(() => {
    document.body.classList.add('knowledge-page')
    return () => document.body.classList.remove('knowledge-page')
  }, [])

  useEffect(() => {
    const updatePanelPosition = () => {
      if (!activeBubbleId || !circleWrapRef.current || !panelRef.current) return

      const wrapEl = circleWrapRef.current
      const panelEl = panelRef.current
      const hotspotEl = wrapEl.querySelector(`[data-key="${activeBubbleId}"]`)
      if (!hotspotEl) return

      const wrapRect = wrapEl.getBoundingClientRect()
      const hotspotRect = hotspotEl.getBoundingClientRect()

      // Set a temporary position first so we can measure panel dimensions reliably.
      panelEl.style.left = '24px'
      panelEl.style.top = '24px'

      const panelRect = panelEl.getBoundingClientRect()
      const gap = 20
      const padding = 12

      const hotspotCenterX = hotspotRect.left - wrapRect.left + hotspotRect.width / 2
      const hotspotCenterY = hotspotRect.top - wrapRect.top + hotspotRect.height / 2

      // Prefer placing to the left of the clicked hotspot.
      let left = hotspotCenterX - panelRect.width - gap
      if (left < padding) {
        left = hotspotCenterX + gap
      }

      let top = hotspotCenterY - panelRect.height / 2
      if (top < padding) top = padding
      if (top + panelRect.height > wrapRect.height - padding) {
        top = wrapRect.height - panelRect.height - padding
      }

      left = Math.max(padding, Math.min(left, wrapRect.width - panelRect.width - padding))
      setPanelPosition({ left, top })
    }

    updatePanelPosition()
    window.addEventListener('resize', updatePanelPosition)
    return () => window.removeEventListener('resize', updatePanelPosition)
  }, [activeBubbleId])

  useEffect(() => {
    const updateClause4PanelPosition = () => {
      if (!activeClause4HotspotId || !clause4WrapRef.current || !clause4PanelRef.current) return

      const wrapEl = clause4WrapRef.current
      const panelEl = clause4PanelRef.current
      const wrapRect = wrapEl.getBoundingClientRect()
      const hotspotMeta = CLAUSE_4_BLOCK_HOTSPOTS.find((item) => item.id === activeClause4HotspotId)
      if (!hotspotMeta) return

      const scale = wrapRect.width / CLAUSE_4_PANEL_BASE_WIDTH
      const pad = window.innerWidth <= 760 ? 10 : 24
      const desiredWidth = estimateClause4PanelWidth(hotspotMeta, wrapRect.width, scale, pad)
      panelEl.style.width = `${desiredWidth}px`

      const desiredLeft = hotspotMeta.panelX * scale
      const desiredTop = hotspotMeta.panelY * scale
      const left = clamp(desiredLeft, pad, wrapRect.width - desiredWidth - pad)
      const top = clamp(desiredTop, pad, wrapRect.height - panelEl.offsetHeight - pad)
      setClause4PanelPosition({ left, top })
    }

    updateClause4PanelPosition()
    window.addEventListener('resize', updateClause4PanelPosition)
    return () => window.removeEventListener('resize', updateClause4PanelPosition)
  }, [activeClause4HotspotId])

  useEffect(() => {
    const updateClause5PanelPosition = () => {
      if (!activeClause5HotspotId || !clause5WrapRef.current || !clause5PanelRef.current) return

      const wrapEl = clause5WrapRef.current
      const panelEl = clause5PanelRef.current
      const wrapRect = wrapEl.getBoundingClientRect()
      const hotspotMeta = CLAUSE_5_STEPS_HOTSPOTS.find((item) => item.id === activeClause5HotspotId)
      if (!hotspotMeta) return

      const scale = wrapRect.width / CLAUSE_5_PANEL_BASE_WIDTH
      const pad = window.innerWidth <= 760 ? 10 : 24
      const desiredWidth = estimateClause5PanelWidth(hotspotMeta, wrapRect.width, scale, pad)
      panelEl.style.width = `${desiredWidth}px`

      const desiredLeft = hotspotMeta.panelX * scale
      const desiredTop = hotspotMeta.panelY * scale
      const left = clamp(desiredLeft, pad, wrapRect.width - desiredWidth - pad)
      const top = clamp(desiredTop, pad, wrapRect.height - panelEl.offsetHeight - pad)
      setClause5PanelPosition({ left, top })
    }

    updateClause5PanelPosition()
    window.addEventListener('resize', updateClause5PanelPosition)
    return () => window.removeEventListener('resize', updateClause5PanelPosition)
  }, [activeClause5HotspotId])

  useEffect(() => {
    const updateSupportPanelPosition = () => {
      if (!activeSupportHotspotId || !supportBubbleWrapRef.current || !supportBubblePanelRef.current) return

      const wrapEl = supportBubbleWrapRef.current
      const panelEl = supportBubblePanelRef.current
      const wrapRect = wrapEl.getBoundingClientRect()
      const hotspotMeta = SUPPORT_BUBBLE_HOTSPOTS.find((item) => item.id === activeSupportHotspotId)
      if (!hotspotMeta) return

      const scale = wrapRect.width / SUPPORT_BUBBLE_PANEL_BASE_WIDTH
      const pad = window.innerWidth <= 760 ? 10 : 24
      const desiredWidth = estimateSupportBubblePanelWidth(hotspotMeta, wrapRect.width, scale, pad)
      panelEl.style.width = `${desiredWidth}px`

      const desiredLeft = hotspotMeta.panelX * scale
      const desiredTop = hotspotMeta.panelY * scale
      const measuredHeight = panelEl.offsetHeight
      const left = clamp(desiredLeft, pad, wrapRect.width - desiredWidth - pad)
      const top = clamp(desiredTop, pad, wrapRect.height - measuredHeight - pad)
      setSupportPanelPosition({ left, top })
    }

    updateSupportPanelPosition()
    window.addEventListener('resize', updateSupportPanelPosition)
    return () => window.removeEventListener('resize', updateSupportPanelPosition)
  }, [activeSupportHotspotId])

  useEffect(() => {
    const updateInnovationCyclePanelPosition = () => {
      if (!activeInnovationCycleHotspotId || !innovationCycleWrapRef.current || !innovationCyclePanelRef.current)
        return

      const wrapEl = innovationCycleWrapRef.current
      const panelEl = innovationCyclePanelRef.current
      const wrapRect = wrapEl.getBoundingClientRect()
      const hotspotMeta = INNOVATION_CYCLE_HOTSPOTS.find((item) => item.id === activeInnovationCycleHotspotId)
      if (!hotspotMeta) return

      const scale = wrapRect.width / INNOVATION_CYCLE_PANEL_BASE_WIDTH
      const pad = window.innerWidth <= 760 ? 10 : 24
      const desiredWidth = estimateInnovationCyclePanelWidth(hotspotMeta, wrapRect.width, scale, pad)
      panelEl.style.width = `${desiredWidth}px`

      const desiredLeft = hotspotMeta.panelX * scale
      const desiredTop = hotspotMeta.panelY * scale
      const measuredHeight = panelEl.offsetHeight
      const left = clamp(desiredLeft, pad, wrapRect.width - desiredWidth - pad)
      const top = clamp(desiredTop, pad, wrapRect.height - measuredHeight - pad)
      setInnovationCyclePanelPosition({ left, top })
    }

    updateInnovationCyclePanelPosition()
    window.addEventListener('resize', updateInnovationCyclePanelPosition)
    return () => window.removeEventListener('resize', updateInnovationCyclePanelPosition)
  }, [activeInnovationCycleHotspotId])

  useLayoutEffect(() => {
    if (!activeFloorsHotspotId || !floorsWrapRef.current || !floorsPanelRef.current) return

    const updateFloorsPanelPosition = () => {
      const wrapEl = floorsWrapRef.current
      const panelEl = floorsPanelRef.current
      if (!wrapEl || !panelEl) return

      const hotspotEl = wrapEl.querySelector(`[data-sto-id="${activeFloorsHotspotId}"]`)
      const meta = FLOORS_LEVEL_HOTSPOTS.find((item) => item.id === activeFloorsHotspotId)
      if (!hotspotEl || !meta) return

      const stageRect = wrapEl.getBoundingClientRect()
      const hsRect = hotspotEl.getBoundingClientRect()
      const maxWidth = Math.min(meta.panelWidth, stageRect.width - 24)
      panelEl.style.width = `${maxWidth}px`

      const isCompact = stageRect.width < 1150
      const margin = isCompact ? 12 : 18
      const offsetX = isCompact ? 18 : 26
      const offsetY = isCompact ? 8 : -8

      let left = hsRect.right - stageRect.left + offsetX
      let top = hsRect.top - stageRect.top + offsetY

      const panelWidth = panelEl.offsetWidth
      const panelHeight = panelEl.offsetHeight

      if (left + panelWidth > stageRect.width - margin) {
        left = hsRect.left - stageRect.left - panelWidth - offsetX
      }
      if (left < margin) {
        left = margin
      }

      if (top + panelHeight > stageRect.height - margin) {
        top = stageRect.height - panelHeight - margin
      }
      if (top < margin) {
        top = margin
      }

      setFloorsPanelPosition({ left: Math.round(left), top: Math.round(top) })
    }

    updateFloorsPanelPosition()
    const raf = requestAnimationFrame(updateFloorsPanelPosition)
    window.addEventListener('resize', updateFloorsPanelPosition)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', updateFloorsPanelPosition)
    }
  }, [activeFloorsHotspotId])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setActiveFloorsHotspotId(null)
        setActiveSupportHotspotId(null)
        setActiveInnovationCycleHotspotId(null)
        return
      }
      if (event.key === 'ArrowRight') {
        if (activeFloorsHotspotId) {
          event.preventDefault()
          setActiveFloorsHotspotId((prev) => {
            const currentIndex = prev ? FLOORS_LEVEL_ORDER.indexOf(prev) : 0
            const nextIndex = (currentIndex + 1 + FLOORS_LEVEL_ORDER.length) % FLOORS_LEVEL_ORDER.length
            return FLOORS_LEVEL_ORDER[nextIndex]
          })
          return
        }
        event.preventDefault()
        if (activeInnovationCycleHotspotId) {
          setActiveInnovationCycleHotspotId((prev) => {
            if (!prev) return INNOVATION_CYCLE_ORDER[0]
            const i = INNOVATION_CYCLE_ORDER.indexOf(prev)
            return INNOVATION_CYCLE_ORDER[(i + 1 + INNOVATION_CYCLE_ORDER.length) % INNOVATION_CYCLE_ORDER.length]
          })
          return
        }
        setActiveSupportHotspotId((prev) => {
          if (!prev) return SUPPORT_BUBBLE_ORDER[0]
          const i = SUPPORT_BUBBLE_ORDER.indexOf(prev)
          return SUPPORT_BUBBLE_ORDER[(i + 1 + SUPPORT_BUBBLE_ORDER.length) % SUPPORT_BUBBLE_ORDER.length]
        })
        return
      }
      if (event.key === 'ArrowLeft') {
        if (activeFloorsHotspotId) {
          event.preventDefault()
          setActiveFloorsHotspotId((prev) => {
            const currentIndex = prev ? FLOORS_LEVEL_ORDER.indexOf(prev) : 0
            const nextIndex = (currentIndex - 1 + FLOORS_LEVEL_ORDER.length) % FLOORS_LEVEL_ORDER.length
            return FLOORS_LEVEL_ORDER[nextIndex]
          })
          return
        }
        event.preventDefault()
        if (activeInnovationCycleHotspotId) {
          setActiveInnovationCycleHotspotId((prev) => {
            if (!prev) return INNOVATION_CYCLE_ORDER[0]
            const i = INNOVATION_CYCLE_ORDER.indexOf(prev)
            return INNOVATION_CYCLE_ORDER[(i - 1 + INNOVATION_CYCLE_ORDER.length) % INNOVATION_CYCLE_ORDER.length]
          })
          return
        }
        setActiveSupportHotspotId((prev) => {
          if (!prev) return SUPPORT_BUBBLE_ORDER[0]
          const i = SUPPORT_BUBBLE_ORDER.indexOf(prev)
          return SUPPORT_BUBBLE_ORDER[(i - 1 + SUPPORT_BUBBLE_ORDER.length) % SUPPORT_BUBBLE_ORDER.length]
        })
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [activeFloorsHotspotId, activeInnovationCycleHotspotId, activeSupportHotspotId])

  const goToRelativeBubble = (step) => {
    if (!activeBubbleId) {
      setActiveBubbleId(IMS_CIRCLE_ORDER[0])
      return
    }
    const currentIndex = IMS_CIRCLE_ORDER.indexOf(activeBubbleId)
    const nextIndex = (currentIndex + step + IMS_CIRCLE_ORDER.length) % IMS_CIRCLE_ORDER.length
    setActiveBubbleId(IMS_CIRCLE_ORDER[nextIndex])
  }

  const goToRelativeClause4 = (step) => {
    if (!activeClause4HotspotId) {
      setActiveClause4HotspotId(CLAUSE_4_ORDER[0])
      return
    }
    const currentIndex = CLAUSE_4_ORDER.indexOf(activeClause4HotspotId)
    const nextIndex = (currentIndex + step + CLAUSE_4_ORDER.length) % CLAUSE_4_ORDER.length
    setActiveClause4HotspotId(CLAUSE_4_ORDER[nextIndex])
  }

  const goToRelativeClause5 = (step) => {
    if (!activeClause5HotspotId) {
      setActiveClause5HotspotId(CLAUSE_5_ORDER[0])
      return
    }
    const currentIndex = CLAUSE_5_ORDER.indexOf(activeClause5HotspotId)
    const nextIndex = (currentIndex + step + CLAUSE_5_ORDER.length) % CLAUSE_5_ORDER.length
    setActiveClause5HotspotId(CLAUSE_5_ORDER[nextIndex])
  }

  const onClause6TabKeyDown = (event, id) => {
    const currentIndex = CLAUSE_6_STEP_ORDER.indexOf(id)
    let nextIndex = null

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % CLAUSE_6_STEP_ORDER.length
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + CLAUSE_6_STEP_ORDER.length) % CLAUSE_6_STEP_ORDER.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = CLAUSE_6_STEP_ORDER.length - 1
    }

    if (nextIndex === null) return
    event.preventDefault()
    const nextId = CLAUSE_6_STEP_ORDER[nextIndex]
    setActiveClause6StepId(nextId)
    document.getElementById(`iso56002-clause6-tab-${nextId}`)?.focus()
  }

  const goToRelativeSupport = (step) => {
    setActiveSupportHotspotId((prev) => {
      if (!prev) return SUPPORT_BUBBLE_ORDER[0]
      const i = SUPPORT_BUBBLE_ORDER.indexOf(prev)
      return SUPPORT_BUBBLE_ORDER[(i + step + SUPPORT_BUBBLE_ORDER.length) % SUPPORT_BUBBLE_ORDER.length]
    })
  }

  const goToRelativeInnovationCycle = (step) => {
    setActiveInnovationCycleHotspotId((prev) => {
      if (!prev) return INNOVATION_CYCLE_ORDER[0]
      const i = INNOVATION_CYCLE_ORDER.indexOf(prev)
      return INNOVATION_CYCLE_ORDER[(i + step + INNOVATION_CYCLE_ORDER.length) % INNOVATION_CYCLE_ORDER.length]
    })
  }

  const goToRelativeFloors = (step) => {
    setActiveFloorsHotspotId((prev) => {
      const currentIndex = prev ? FLOORS_LEVEL_ORDER.indexOf(prev) : 0
      const nextIndex = (currentIndex + step + FLOORS_LEVEL_ORDER.length) % FLOORS_LEVEL_ORDER.length
      return FLOORS_LEVEL_ORDER[nextIndex]
    })
  }

  return (
    <>
      <section id="knowledge-iso-56002-page" className="knowledge-iso-56002-page">
        <div className="knowledge-home-inner">
          <h1 className="knowledge-home-heading">ISO 56002</h1>
          <p className="knowledge-home-heading knowledge-home-heading-accent knowledge-iso-56002-tagline">
            Innovation Management System Guidance
          </p>
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2"
          />
        </div>

        <article className="knowledge-iso-content knowledge-iso-56002-atom-article">
          <div className="knowledge-iso-main knowledge-iso-56002-atom-main">
            <div id="iso-56002-family-atom" className="knowledge-iso-56001-explorer-anchor">
              <Iso56001AtomEcosystem />
            </div>
          </div>
        </article>

        <div className="knowledge-home-inner knowledge-iso-56002-bottom-inner">
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2-after-atom"
          />
          <p className="knowledge-home-intro knowledge-iso-56002-lead">
            If ISO 56000 defines the language of innovation, <strong>ISO 56002</strong> shows how to build the
            system behind it. It provides guidance for establishing, implementing, maintaining, and continually improving an
            innovation management system — turning innovation from scattered activity into a managed
            organizational capability.
          </p>
          <h2 className="knowledge-home-section-title knowledge-iso-56002-systems-heading">
            The Shift to Systems Thinking
          </h2>
          <div className="knowledge-iso-56002-myth-block">
            <img
              src={assetUrl('assets/img/stars.svg')}
              alt=""
              className="knowledge-iso-56002-stars"
            />
            <div className="knowledge-iso-56002-myth-copy">
              <h3 className="knowledge-home-section-title knowledge-iso-56002-myth-heading">The Myth:</h3>
              <p className="knowledge-home-intro knowledge-iso-56002-myth-body">
                <span className="knowledge-iso-56002-myth-line">
                  Innovation relies on serendipity, ad hoc activities,
                </span>
                <span className="knowledge-iso-56002-myth-line">
                  and isolated flashes of genius.
                </span>
              </p>
            </div>
          </div>
          <img
            src={assetUrl('assets/img/full-line.svg')}
            alt=""
            className="knowledge-iso-56002-full-line"
          />
          <div className="knowledge-iso-56002-reality-block">
            <img
              src={assetUrl('assets/img/rocket.svg')}
              alt=""
              className="knowledge-iso-56002-rocket"
            />
            <div className="knowledge-iso-56002-reality-copy">
              <h3 className="knowledge-home-section-title knowledge-iso-56002-reality-heading">The Reality:</h3>
              <p className="knowledge-home-intro knowledge-iso-56002-reality-body">
                <span className="knowledge-iso-56002-reality-line">
                  Systematic innovation manages the trade-off between
                </span>
                <span className="knowledge-iso-56002-reality-line">
                  optimizing current performance and
                </span>
                <span className="knowledge-iso-56002-reality-line">
                  exploring new opportunities.
                </span>
              </p>
            </div>
          </div>
          <img
            src={assetUrl('assets/img/full-line.svg')}
            alt=""
            className="knowledge-iso-56002-full-line"
          />
          <img
            src={assetUrl('assets/img/box-text.svg')}
            alt=""
            className="knowledge-iso-56002-box-text"
          />
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2-after-box-text"
          />
          <h2 className="knowledge-home-section-title knowledge-iso-56002-principles-heading">
            The 8 Principles of Innovation Management
          </h2>
          <div className="knowledge-iso-56002-principles-row">
            {ISO_56002_PRINCIPLE_FLIP_PAIRS.slice(0, 4).map((pair) => (
              <PrincipleFlipCard key={pair.frontPath} {...pair} />
            ))}
          </div>
          <div className="knowledge-iso-56002-principles-row">
            {ISO_56002_PRINCIPLE_FLIP_PAIRS.slice(4, 8).map((pair) => (
              <PrincipleFlipCard key={pair.frontPath} {...pair} />
            ))}
          </div>
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2-after-principles"
          />
          <h2 className="knowledge-home-section-title knowledge-iso-56002-ims-architecture-heading">
            The IMS Architecture
          </h2>
          <div className="knowledge-iso-56002-circle-wrap" ref={circleWrapRef}>
            <img
              src={assetUrl('assets/img/circle.svg')}
              alt=""
              className="knowledge-iso-56002-circle"
            />
            {IMS_CIRCLE_BUBBLES.map((item) => (
              <button
                key={item.id}
                className="knowledge-iso-56002-circle-bubble"
                type="button"
                data-key={item.id}
                data-open={activeBubbleId === item.id ? 'true' : 'false'}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                onClick={() =>
                  setActiveBubbleId((prev) => (prev === item.id ? null : item.id))
                }
                aria-label={`Open ${item.title} details`}
                aria-pressed={activeBubbleId === item.id}
              >
                <span className="knowledge-iso-56002-circle-bubble-plus" aria-hidden="true" />
              </button>
            ))}
            <aside
              ref={panelRef}
              className={`knowledge-iso-56002-circle-panel${activeBubble ? ' visible' : ''}`}
              style={{ left: `${panelPosition.left}px`, top: `${panelPosition.top}px` }}
              aria-live="polite"
            >
              {activeBubble && (
                <>
                  <div className="knowledge-iso-56002-circle-panel-top">
                    <h3 className="knowledge-iso-56002-circle-panel-title">
                      {activeBubble.title} <span>({activeBubble.clause})</span>
                    </h3>
                    <div className="knowledge-iso-56002-circle-panel-controls">
                      <div className="knowledge-iso-56002-circle-panel-nav-pair">
                        <button
                          type="button"
                          className="knowledge-iso-56002-circle-panel-nav-btn"
                          onClick={() => goToRelativeBubble(-1)}
                          aria-label="Previous topic"
                        >
                          &#9664;
                        </button>
                        <button
                          type="button"
                          className="knowledge-iso-56002-circle-panel-nav-btn"
                          onClick={() => goToRelativeBubble(1)}
                          aria-label="Next topic"
                        >
                          &#9654;
                        </button>
                      </div>
                      <button
                        type="button"
                        className="knowledge-iso-56002-circle-panel-close"
                        onClick={() => setActiveBubbleId(null)}
                        aria-label="Close details"
                      >
                        <span className="knowledge-iso-56002-circle-panel-close-icon" aria-hidden="true">
                          ×
                        </span>
                      </button>
                    </div>
                  </div>
                  <p className="knowledge-iso-56002-circle-panel-copy">{activeBubble.copy}</p>
                </>
              )}
            </aside>
          </div>
          <h3 className="knowledge-home-section-title knowledge-iso-56002-unified-heading">
            <span className="knowledge-iso-56002-unified-line">
              True innovation capability requires both the
            </span>
            <span className="knowledge-iso-56002-unified-line">
              <span className="knowledge-iso-56002-unified-accent">hardware (architecture)</span> and{' '}
              <span className="knowledge-iso-56002-unified-accent">software (principles)</span>
            </span>
            <span className="knowledge-iso-56002-unified-line">
              functioning as single unified system.
            </span>
          </h3>
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2-after-unified"
          />
          <p className="knowledge-iso-56002-clause-label">CLAUSE 4</p>
          <h2 className="knowledge-home-section-title knowledge-iso-56002-clause-heading">
            Understanding the Innovation Context
          </h2>
          <p className="knowledge-home-intro knowledge-iso-56002-clause-text">
            Before implementing an Innovation Management System, organizations must understand the environment in which
            innovation will operate.
          </p>
          <p className="knowledge-home-intro knowledge-iso-56002-clause-text knowledge-iso-56002-clause-text-followup">
            ISO defines this through key steps.
          </p>
          <div className="knowledge-iso-56002-clause-blocks-wrap" ref={clause4WrapRef}>
            <img
              src={assetUrl('assets/img/blocks.svg')}
              alt=""
              className="knowledge-iso-56002-clause-blocks"
            />
            {CLAUSE_4_BLOCK_HOTSPOTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="knowledge-iso-56002-clause-hotspot"
                data-open={activeClause4HotspotId === item.id ? 'true' : 'false'}
                style={{
                  left: `${item.x}%`,
                  top: `${item.y}%`,
                  '--accent': item.accent,
                  '--accent-rgb': item.accentRgb,
                }}
                onClick={() => setActiveClause4HotspotId(item.id)}
                data-key={item.id}
                aria-label={`Open ${item.title} details`}
                aria-pressed={activeClause4HotspotId === item.id}
              >
                <span className="knowledge-iso-56002-clause-pulse knowledge-iso-56002-clause-pulse-p1" aria-hidden="true" />
                <span className="knowledge-iso-56002-clause-pulse knowledge-iso-56002-clause-pulse-p2" aria-hidden="true" />
                <span className="knowledge-iso-56002-clause-pulse knowledge-iso-56002-clause-pulse-p3" aria-hidden="true" />
                <span className="knowledge-iso-56002-clause-plus-core" aria-hidden="true" />
              </button>
            ))}
            <aside
              ref={clause4PanelRef}
              className={`knowledge-iso-56002-circle-panel knowledge-iso-56002-clause-panel${activeClause4Hotspot ? ' visible' : ''}`}
              style={{ left: `${clause4PanelPosition.left}px`, top: `${clause4PanelPosition.top}px` }}
              aria-live="polite"
            >
              {activeClause4Hotspot && (
                <>
                  <div className="knowledge-iso-56002-circle-panel-top">
                    <h3 className="knowledge-iso-56002-circle-panel-title">{activeClause4Hotspot.title}</h3>
                    <div className="knowledge-iso-56002-circle-panel-controls">
                      <div className="knowledge-iso-56002-circle-panel-nav-pair">
                        <button
                          type="button"
                          className="knowledge-iso-56002-circle-panel-nav-btn"
                          onClick={() => goToRelativeClause4(-1)}
                          aria-label="Previous topic"
                        >
                          &#9664;
                        </button>
                        <button
                          type="button"
                          className="knowledge-iso-56002-circle-panel-nav-btn"
                          onClick={() => goToRelativeClause4(1)}
                          aria-label="Next topic"
                        >
                          &#9654;
                        </button>
                      </div>
                      <button
                        type="button"
                        className="knowledge-iso-56002-circle-panel-close"
                        onClick={() => setActiveClause4HotspotId(null)}
                        aria-label="Close details"
                      >
                        <span className="knowledge-iso-56002-circle-panel-close-icon" aria-hidden="true">
                          ×
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="knowledge-iso-56002-clause-panel-body">
                    <ul className="knowledge-iso-56002-clause-panel-list">
                      {activeClause4Hotspot.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    {activeClause4Hotspot.summary ? (
                      <p className="knowledge-iso-56002-circle-panel-copy">{activeClause4Hotspot.summary}</p>
                    ) : null}
                  </div>
                </>
              )}
            </aside>
          </div>
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2-after-clause4-blocks"
          />
          <p className="knowledge-iso-56002-clause-label knowledge-iso-56002-clause5-label">CLAUSE 5</p>
          <h2 className="knowledge-home-section-title knowledge-iso-56002-clause-heading">
            Leadership and The Drive For Value
          </h2>
          <p className="knowledge-home-intro knowledge-iso-56002-clause-text knowledge-iso-56002-clause5-text">
            <span className="knowledge-iso-56002-clause5-line">
              Clause 5 makes innovation a leadership responsibility. It asks top management to do more than sponsor ideas
            </span>
            <span className="knowledge-iso-56002-clause5-line">
              from a distance: they need to set direction, define policy and strategy, shape the culture, and assign clear
            </span>
            <span className="knowledge-iso-56002-clause5-line">
              responsibilities so innovation can consistently realize value. ISO 56000 positions the innovation management
            </span>
            <span className="knowledge-iso-56002-clause5-line">
              system around value realization for users, customers, and other interested parties.
            </span>
          </p>
          <div className="knowledge-iso-56002-steps-wrap" ref={clause5WrapRef}>
            <img
              src={assetUrl('assets/img/steps.svg')}
              alt=""
              className="knowledge-iso-56002-steps"
            />
            {CLAUSE_5_STEPS_HOTSPOTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="knowledge-iso-56002-clause5-hotspot"
                data-open={activeClause5HotspotId === item.id ? 'true' : 'false'}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                onClick={() => setActiveClause5HotspotId(item.id)}
                aria-label={`Open ${item.title} details`}
                aria-pressed={activeClause5HotspotId === item.id}
              >
                <span className="knowledge-iso-56002-clause5-pulse knowledge-iso-56002-clause5-pulse-p1" aria-hidden="true" />
                <span className="knowledge-iso-56002-clause5-pulse knowledge-iso-56002-clause5-pulse-p2" aria-hidden="true" />
                <span className="knowledge-iso-56002-clause5-pulse knowledge-iso-56002-clause5-pulse-p3" aria-hidden="true" />
                <span className="knowledge-iso-56002-clause5-plus-core" aria-hidden="true" />
              </button>
            ))}
            <aside
              ref={clause5PanelRef}
              className={`knowledge-iso-56002-clause5-panel${activeClause5Hotspot ? ' visible' : ''}`}
              style={{ left: `${clause5PanelPosition.left}px`, top: `${clause5PanelPosition.top}px` }}
              aria-live="polite"
            >
              {activeClause5Hotspot && (
                <>
                  <div className="knowledge-iso-56002-clause5-panel-top">
                    <h3 className="knowledge-iso-56002-clause5-panel-title">
                      {activeClause5Hotspot.title}
                      <span className="knowledge-iso-56002-clause5-panel-clause">{activeClause5Hotspot.clause}</span>
                    </h3>
                    <div className="knowledge-iso-56002-clause5-panel-controls">
                      <div className="knowledge-iso-56002-clause5-nav-pair">
                        <button
                          type="button"
                          className="knowledge-iso-56002-clause5-icon-btn knowledge-iso-56002-clause5-nav-btn"
                          onClick={() => goToRelativeClause5(-1)}
                          aria-label="Previous item"
                        >
                          &#9664;
                        </button>
                        <button
                          type="button"
                          className="knowledge-iso-56002-clause5-icon-btn knowledge-iso-56002-clause5-nav-btn knowledge-iso-56002-clause5-nav-next"
                          onClick={() => goToRelativeClause5(1)}
                          aria-label="Next item"
                        >
                          &#9664;
                        </button>
                      </div>
                      <button
                        type="button"
                        className="knowledge-iso-56002-clause5-icon-btn knowledge-iso-56002-clause5-close-btn"
                        onClick={() => setActiveClause5HotspotId(null)}
                        aria-label="Close panel"
                      >
                        <span className="knowledge-iso-56002-circle-panel-close-icon" aria-hidden="true">
                          ×
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="knowledge-iso-56002-clause5-panel-copy">
                    <p>{activeClause5Hotspot.copy}</p>
                  </div>
                </>
              )}
            </aside>
          </div>
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2-after-clause5-steps"
          />
          <p className="knowledge-iso-56002-clause-label knowledge-iso-56002-clause6-label">CLAUSE 6</p>
          <h2 className="knowledge-home-section-title knowledge-iso-56002-clause-heading">
            Planning the Innovation System
          </h2>
          <p className="knowledge-home-intro knowledge-iso-56002-clause-text knowledge-iso-56002-clause6-text">
            Planning begins with uncertainty. The organization identifies the opportunities and risks that could affect
            the innovation management system, then plans actions to enhance desired effects, reduce undesired ones, and
            improve the system over time.
          </p>
          <div className="knowledge-iso-56002-clause6-tabs-board">
            <div className="knowledge-iso-56002-clause6-tabs-col" role="tablist" aria-label="Planning interaction tabs">
              {CLAUSE_6_STEP_TABS.map((item) => {
                const isActive = activeClause6StepId === item.id
                return (
                  <button
                    key={item.id}
                    id={`iso56002-clause6-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive ? 'true' : 'false'}
                    aria-controls={`iso56002-clause6-panel-${item.id}`}
                    className={`knowledge-iso-56002-clause6-tab${isActive ? ' active' : ''}`}
                    style={{ '--accent': item.accent }}
                    onClick={() => setActiveClause6StepId(item.id)}
                    onKeyDown={(event) => onClause6TabKeyDown(event, item.id)}
                  >
                    <span className="knowledge-iso-56002-clause6-tab-icon-wrap" aria-hidden="true">
                      <svg className="knowledge-iso-56002-clause6-tab-check" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M20.2 6.3L9.6 16.9L4 11.3"
                          stroke={item.checkColor}
                          strokeWidth="3.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="knowledge-iso-56002-clause6-tab-title">
                      {item.tabLines.map((line) => (
                        <span key={line} className="knowledge-iso-56002-clause6-tab-title-line">
                          {line}
                        </span>
                      ))}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="knowledge-iso-56002-clause6-content-panel">
              {CLAUSE_6_STEP_TABS.map((item) => {
                const isActive = activeClause6StepId === item.id
                return (
                  <article
                    key={item.id}
                    id={`iso56002-clause6-panel-${item.id}`}
                    role="tabpanel"
                    aria-labelledby={`iso56002-clause6-tab-${item.id}`}
                    className={`knowledge-iso-56002-clause6-content${isActive ? ' active' : ''}`}
                  >
                    <h3>{item.panelTitle}</h3>
                    <p>{item.panelBody}</p>
                    <h4>{item.panelSubTitle}</h4>
                    <p>{item.panelSubBody}</p>
                  </article>
                )
              })}
            </div>
          </div>
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2-after-clause6-text"
          />
          <p className="knowledge-iso-56002-clause-label knowledge-iso-56002-clause7-label">CLAUSE 7</p>
          <h2 className="knowledge-home-section-title knowledge-iso-56002-clause-heading">
            The Innovation Support System
          </h2>
          <p className="knowledge-home-intro knowledge-iso-56002-clause-text knowledge-iso-56002-clause7-text">
            Clause 7 provides the enabling conditions for innovation. It covers the resources, skills, awareness,
            communication, information, tools, intelligence, and intellectual property practices that help the
            innovation management system function effectively.
          </p>
          <div
            className="knowledge-iso-56002-support-wrap"
            ref={supportBubbleWrapRef}
            onClick={(e) => {
              if (!activeSupportHotspotId) return
              if (supportBubblePanelRef.current?.contains(e.target)) return
              if (e.target instanceof Element && e.target.closest('.knowledge-iso-56002-support-hotspot')) return
              setActiveSupportHotspotId(null)
            }}
          >
            <div className="knowledge-iso-56002-support-img-clip" aria-hidden="true">
              <img
                src={assetUrl('assets/img/bubble.svg')}
                alt=""
                className="knowledge-iso-56002-support-stage-img"
              />
            </div>
            {SUPPORT_BUBBLE_HOTSPOTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="knowledge-iso-56002-support-hotspot"
                data-open={activeSupportHotspotId === item.id ? 'true' : 'false'}
                style={{ left: `${item.x}%`, top: `${item.y}%`, '--accent-rgb': item.accentRgb }}
                onClick={(e) => {
                  e.stopPropagation()
                  setActiveSupportHotspotId(item.id)
                }}
                aria-label={`Open ${item.title}`}
                aria-pressed={activeSupportHotspotId === item.id}
              >
                <span
                  className="knowledge-iso-56002-support-pulse knowledge-iso-56002-support-pulse-p1"
                  aria-hidden="true"
                />
                <span
                  className="knowledge-iso-56002-support-pulse knowledge-iso-56002-support-pulse-p2"
                  aria-hidden="true"
                />
                <span
                  className="knowledge-iso-56002-support-pulse knowledge-iso-56002-support-pulse-p3"
                  aria-hidden="true"
                />
                <span className="knowledge-iso-56002-support-plus-core" aria-hidden="true" />
                <span className="knowledge-iso-56002-support-screen-reader">{item.title}</span>
              </button>
            ))}
            <aside
              ref={supportBubblePanelRef}
              className={`knowledge-iso-56002-support-panel${activeSupportHotspot ? ' visible' : ''}`}
              style={{ left: `${supportPanelPosition.left}px`, top: `${supportPanelPosition.top}px` }}
              aria-live="polite"
              aria-labelledby={activeSupportHotspot ? 'iso56002-support-panel-title' : undefined}
              onClick={(e) => e.stopPropagation()}
            >
              {activeSupportHotspot && (
                <>
                  <div className="knowledge-iso-56002-support-panel-top">
                    <h3 className="knowledge-iso-56002-support-panel-title" id="iso56002-support-panel-title">
                      {activeSupportHotspot.title}
                    </h3>
                    <div className="knowledge-iso-56002-support-panel-controls">
                      <div className="knowledge-iso-56002-support-nav-pair">
                        <button
                          type="button"
                          className="knowledge-iso-56002-support-icon-btn knowledge-iso-56002-support-nav-btn"
                          onClick={() => goToRelativeSupport(-1)}
                          aria-label="Previous item"
                        >
                          <svg viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path
                              d="M2.03411 9.94022C0.654803 9.14387 0.654801 7.15301 2.03411 6.35666L10.8272 1.27996C12.2065 0.483614 13.9307 1.47904 13.9307 3.07174L13.9307 13.2251C13.9307 14.8178 12.2065 15.8133 10.8272 15.0169L2.03411 9.94022Z"
                              fill="white"
                            />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="knowledge-iso-56002-support-icon-btn knowledge-iso-56002-support-nav-btn knowledge-iso-56002-support-nav-next"
                          onClick={() => goToRelativeSupport(1)}
                          aria-label="Next item"
                        >
                          <svg viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path
                              d="M2.03411 9.94022C0.654803 9.14387 0.654801 7.15301 2.03411 6.35666L10.8272 1.27996C12.2065 0.483614 13.9307 1.47904 13.9307 3.07174L13.9307 13.2251C13.9307 14.8178 12.2065 15.8133 10.8272 15.0169L2.03411 9.94022Z"
                              fill="white"
                            />
                          </svg>
                        </button>
                      </div>
                      <button
                        type="button"
                        className="knowledge-iso-56002-support-icon-btn knowledge-iso-56002-support-close-btn"
                        onClick={() => setActiveSupportHotspotId(null)}
                        aria-label="Close panel"
                      >
                        <svg viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                          <circle cx="11.5" cy="11.5" r="11.5" fill="white" />
                          <path
                            d="M16.679 14.6727L13.792 11.7857L16.679 8.89873C17.2294 8.34828 17.2294 7.44331 16.679 6.89287C16.1286 6.34242 15.2236 6.34242 14.6731 6.89287L11.7861 9.77987L8.89913 6.89287C8.34868 6.34242 7.44371 6.34242 6.89327 6.89287C6.34282 7.44331 6.34282 8.34828 6.89327 8.89873L9.78027 11.7857L6.89327 14.6727C6.34282 15.2232 6.34282 16.1282 6.89327 16.6786C7.44371 17.229 8.34868 17.229 8.89913 16.6786L11.7861 13.7916L14.6731 16.6786C15.2236 17.229 16.1286 17.229 16.679 16.6786C17.2294 16.1282 17.2294 15.2232 16.679 14.6727Z"
                            fill="black"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div
                    className="knowledge-iso-56002-support-panel-copy"
                    dangerouslySetInnerHTML={{ __html: activeSupportHotspot.htmlContent }}
                  />
                </>
              )}
            </aside>
          </div>
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2-after-clause7-support"
          />
          <p className="knowledge-iso-56002-clause-label knowledge-iso-56002-clause8-label">CLAUSE 8</p>
          <h2 className="knowledge-home-section-title knowledge-iso-56002-clause-heading">
            ISO Innovation Process
          </h2>
          <p className="knowledge-home-intro knowledge-iso-56002-clause-text knowledge-iso-56002-clause8-text">
            Innovation is not a straight line. Concepts may return to earlier stages as learning emerges.
          </p>
          <div
            className="knowledge-iso-56002-cycle-wrap"
            ref={innovationCycleWrapRef}
            onClick={(e) => {
              if (!activeInnovationCycleHotspotId) return
              if (innovationCyclePanelRef.current?.contains(e.target)) return
              if (e.target instanceof Element && e.target.closest('.knowledge-iso-56002-cycle-hotspot')) return
              setActiveInnovationCycleHotspotId(null)
            }}
          >
            <div className="knowledge-iso-56002-cycle-img-clip" aria-hidden="true">
              <img
                src={assetUrl('assets/img/ring.svg')}
                alt=""
                className="knowledge-iso-56002-cycle-stage-img"
              />
            </div>
            {INNOVATION_CYCLE_HOTSPOTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="knowledge-iso-56002-cycle-hotspot"
                data-open={activeInnovationCycleHotspotId === item.id ? 'true' : 'false'}
                style={{ left: `${item.x}%`, top: `${item.y}%`, '--accent-rgb': item.accentRgb }}
                onClick={(e) => {
                  e.stopPropagation()
                  setActiveInnovationCycleHotspotId(item.id)
                }}
                aria-label={`Open ${item.title}`}
                aria-pressed={activeInnovationCycleHotspotId === item.id}
              >
                <span
                  className="knowledge-iso-56002-cycle-pulse knowledge-iso-56002-cycle-pulse-p1"
                  aria-hidden="true"
                />
                <span
                  className="knowledge-iso-56002-cycle-pulse knowledge-iso-56002-cycle-pulse-p2"
                  aria-hidden="true"
                />
                <span
                  className="knowledge-iso-56002-cycle-pulse knowledge-iso-56002-cycle-pulse-p3"
                  aria-hidden="true"
                />
                <span className="knowledge-iso-56002-cycle-plus-core" aria-hidden="true" />
                <span className="knowledge-iso-56002-cycle-screen-reader">{item.title}</span>
              </button>
            ))}
            <aside
              ref={innovationCyclePanelRef}
              className={`knowledge-iso-56002-cycle-panel${activeInnovationCycleHotspot ? ' visible' : ''}`}
              style={{ left: `${innovationCyclePanelPosition.left}px`, top: `${innovationCyclePanelPosition.top}px` }}
              aria-live="polite"
              aria-labelledby={activeInnovationCycleHotspot ? 'iso56002-cycle-panel-title' : undefined}
              onClick={(e) => e.stopPropagation()}
            >
              {activeInnovationCycleHotspot && (
                <>
                  <div className="knowledge-iso-56002-cycle-panel-top">
                    <div className="knowledge-iso-56002-cycle-panel-controls">
                      <div className="knowledge-iso-56002-cycle-nav-pair">
                        <button
                          type="button"
                          className="knowledge-iso-56002-cycle-icon-btn knowledge-iso-56002-cycle-nav-btn"
                          onClick={() => goToRelativeInnovationCycle(-1)}
                          aria-label="Previous item"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="17" viewBox="0 0 15 17" fill="none" aria-hidden="true">
                            <path
                              d="M2.03411 9.94022C0.654803 9.14387 0.654801 7.15301 2.03411 6.35666L10.8272 1.27996C12.2065 0.483614 13.9307 1.47904 13.9307 3.07174L13.9307 13.2251C13.9307 14.8178 12.2065 15.8133 10.8272 15.0169L2.03411 9.94022Z"
                              fill="white"
                            />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="knowledge-iso-56002-cycle-icon-btn knowledge-iso-56002-cycle-nav-btn knowledge-iso-56002-cycle-nav-next"
                          onClick={() => goToRelativeInnovationCycle(1)}
                          aria-label="Next item"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="17" viewBox="0 0 15 17" fill="none" aria-hidden="true">
                            <path
                              d="M2.03411 9.94022C0.654803 9.14387 0.654801 7.15301 2.03411 6.35666L10.8272 1.27996C12.2065 0.483614 13.9307 1.47904 13.9307 3.07174L13.9307 13.2251C13.9307 14.8178 12.2065 15.8133 10.8272 15.0169L2.03411 9.94022Z"
                              fill="white"
                            />
                          </svg>
                        </button>
                      </div>
                      <button
                        type="button"
                        className="knowledge-iso-56002-cycle-icon-btn knowledge-iso-56002-cycle-close-btn"
                        onClick={() => setActiveInnovationCycleHotspotId(null)}
                        aria-label="Close panel"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 23 23" fill="none" aria-hidden="true">
                          <circle cx="11.5" cy="11.5" r="11.5" fill="white" />
                          <path
                            d="M16.679 14.6727L13.792 11.7857L16.679 8.89873C17.2294 8.34828 17.2294 7.44331 16.679 6.89287C16.1286 6.34242 15.2236 6.34242 14.6731 6.89287L11.7861 9.77987L8.89913 6.89287C8.34868 6.34242 7.44371 6.34242 6.89327 6.89287C6.34282 7.44331 6.34282 8.34828 6.89327 8.89873L9.78027 11.7857L6.89327 14.6727C6.34282 15.2232 6.34282 16.1282 6.89327 16.6786C7.44371 17.229 8.34868 17.229 8.89913 16.6786L11.7861 13.7916L14.6731 16.6786C15.2236 17.229 16.1286 17.229 16.679 16.6786C17.2294 16.1282 17.2294 15.2232 16.679 14.6727Z"
                            fill="black"
                          />
                        </svg>
                      </button>
                    </div>
                    <h2 className="knowledge-iso-56002-cycle-panel-title" id="iso56002-cycle-panel-title">
                      {activeInnovationCycleHotspot.title}
                    </h2>
                  </div>
                  <div
                    className="knowledge-iso-56002-cycle-panel-copy"
                    dangerouslySetInnerHTML={{ __html: activeInnovationCycleHotspot.htmlContent }}
                  />
                </>
              )}
            </aside>
          </div>
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2-after-clause8-cycle"
          />
          <h2 className="knowledge-iso-56002-hierarchy-heading knowledge-home-heading-accent">
            The Innovation Management Hierarchy
          </h2>
          <p className="knowledge-home-intro knowledge-iso-56002-hierarchy-subline">
            How innovation moves from strategy to execution.
          </p>
          <div
            className="knowledge-iso-56002-sto-wrap"
            ref={floorsWrapRef}
            onClick={(e) => {
              if (!activeFloorsHotspotId) return
              if (floorsPanelRef.current?.contains(e.target)) return
              if (e.target instanceof Element && e.target.closest('.knowledge-iso-56002-sto-hotspot')) return
              setActiveFloorsHotspotId(null)
            }}
          >
            <div className="knowledge-iso-56002-sto-img-clip" aria-hidden="true">
              <img
                src={assetUrl('assets/img/floors.svg')}
                alt=""
                className="knowledge-iso-56002-sto-stage-img"
              />
            </div>
            {FLOORS_LEVEL_HOTSPOTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="knowledge-iso-56002-sto-hotspot"
                data-sto-id={item.id}
                data-open={activeFloorsHotspotId === item.id ? 'true' : 'false'}
                style={{
                  left: `${item.x}%`,
                  top: `${item.y}%`,
                  '--accent': item.accent,
                  '--accent-rgb': item.accentRgb,
                }}
                onClick={(e) => {
                  e.stopPropagation()
                  setActiveFloorsHotspotId((prev) => (prev === item.id ? null : item.id))
                }}
                aria-label={
                  item.id === 'strategic'
                    ? 'Open strategic level details'
                    : item.id === 'tactical'
                      ? 'Open tactical level details'
                      : 'Open operational level details'
                }
                aria-pressed={activeFloorsHotspotId === item.id}
              >
                <span className="knowledge-iso-56002-sto-pulse knowledge-iso-56002-sto-pulse-p1" aria-hidden="true" />
                <span className="knowledge-iso-56002-sto-pulse knowledge-iso-56002-sto-pulse-p2" aria-hidden="true" />
                <span className="knowledge-iso-56002-sto-pulse knowledge-iso-56002-sto-pulse-p3" aria-hidden="true" />
                <span className="knowledge-iso-56002-sto-plus-core" aria-hidden="true" />
              </button>
            ))}
            <aside
              ref={floorsPanelRef}
              className={`knowledge-iso-56002-sto-panel${activeFloorsHotspot ? ' is-visible' : ''}`}
              style={{ left: `${floorsPanelPosition.left}px`, top: `${floorsPanelPosition.top}px` }}
              aria-live="polite"
              aria-labelledby={activeFloorsHotspot ? 'iso56002-sto-panel-title' : undefined}
              onClick={(e) => e.stopPropagation()}
            >
              {activeFloorsHotspot && (
                <div className="knowledge-iso-56002-sto-panel-inner">
                  <div className="knowledge-iso-56002-sto-panel-controls">
                    <button
                      type="button"
                      className="knowledge-iso-56002-sto-icon-btn"
                      onClick={() => goToRelativeFloors(-1)}
                      aria-label="Previous item"
                    >
                      <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M13.5 3.5L5.5 10L13.5 16.5V3.5Z" fill="white" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="knowledge-iso-56002-sto-icon-btn"
                      onClick={() => goToRelativeFloors(1)}
                      aria-label="Next item"
                    >
                      <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M6.5 3.5L14.5 10L6.5 16.5V3.5Z" fill="white" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="knowledge-iso-56002-sto-icon-btn"
                      onClick={() => setActiveFloorsHotspotId(null)}
                      aria-label="Close panel"
                    >
                      <svg viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <circle cx="11.5" cy="11.5" r="11.5" fill="white" />
                        <path
                          d="M16.679 14.6727L13.792 11.7857L16.679 8.89873C17.2294 8.34828 17.2294 7.44331 16.679 6.89287C16.1286 6.34242 15.2236 6.34242 14.6731 6.89287L11.7861 9.77987L8.89913 6.89287C8.34868 6.34242 7.44371 6.34242 6.89327 6.89287C6.34282 7.44331 6.34282 8.34828 6.89327 8.89873L9.78027 11.7857L6.89327 14.6727C6.34282 15.2232 6.34282 16.1282 6.89327 16.6786C7.44371 17.229 8.34868 17.229 8.89913 16.6786L11.7861 13.7916L14.6731 16.6786C15.2236 17.229 16.1286 17.229 16.679 16.6786C17.2294 16.1282 17.2294 15.2232 16.679 14.6727Z"
                          fill="black"
                        />
                      </svg>
                    </button>
                  </div>
                  <div className="knowledge-iso-56002-sto-panel-body">
                    <h3 className="knowledge-iso-56002-sto-panel-title" id="iso56002-sto-panel-title">
                      {activeFloorsHotspot.title}
                    </h3>
                    <div
                      className="knowledge-iso-56002-sto-panel-copy"
                      dangerouslySetInnerHTML={{ __html: activeFloorsHotspot.htmlContent }}
                    />
                  </div>
                </div>
              )}
            </aside>
          </div>
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2-after-sto-floors"
          />
          <p className="knowledge-iso-56002-clause-label knowledge-iso-56002-clause9-label">CLAUSE 9</p>
          <h2 className="knowledge-home-section-title knowledge-iso-56002-clause-heading">
            Performance Evaluation
          </h2>
          <p className="knowledge-home-intro knowledge-iso-56002-clause-text knowledge-iso-56002-clause9-text">
            Is the innovation management system actually working? How the organization monitors performance, audits
            conformity, and reviews the innovation management system for improvement.
          </p>
          <img
            src={assetUrl('assets/img/tringle.svg')}
            alt=""
            className="knowledge-iso-56002-clause9-tringle"
          />
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2-after-clause9-tringle"
          />
          <p className="knowledge-iso-56002-clause-label knowledge-iso-56002-clause10-label">CLAUSE 10</p>
          <h2 className="knowledge-home-section-title knowledge-iso-56002-clause-heading">Improvement</h2>
          <p className="knowledge-home-intro knowledge-iso-56002-clause-text knowledge-iso-56002-clause10-body">
            Clause 10 focuses on strengthening the innovation management system over time. It covers how the organization
            responds to deviations and nonconformities, takes corrective action, and continually improves the suitability,
            adequacy, effectiveness, and efficiency of the system.
          </p>
          <div className="knowledge-iso-56002-clause10-box-row">
            <img
              src={assetUrl('assets/img/box-1.svg')}
              alt=""
              className="knowledge-iso-56002-clause10-box-img"
            />
            <img
              src={assetUrl('assets/img/box-2.svg')}
              alt=""
              className="knowledge-iso-56002-clause10-box-img"
            />
            <img
              src={assetUrl('assets/img/box-3.svg')}
              alt=""
              className="knowledge-iso-56002-clause10-box-img"
            />
          </div>
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2 knowledge-iso-56002-line-2-after-clause10-boxes"
          />
          <h2 className="knowledge-iso-56002-pdca-heading knowledge-home-heading-accent">
            Plan-Do-Check-Act Cycle
          </h2>
          <p className="knowledge-home-intro knowledge-iso-56002-pdca-body">
            The Plan-Do-Check-Act (PDCA) cycle enables continual improvement of the innovation management system.
          </p>
          <div className="knowledge-iso-56002-design-grid">
            <img
              src={assetUrl('assets/img/design1.svg')}
              alt=""
              className="knowledge-iso-56002-design-img"
            />
            <img
              src={assetUrl('assets/img/design2.svg')}
              alt=""
              className="knowledge-iso-56002-design-img"
            />
            <img
              src={assetUrl('assets/img/design3.svg')}
              alt=""
              className="knowledge-iso-56002-design-img"
            />
            <img
              src={assetUrl('assets/img/design4.svg')}
              alt=""
              className="knowledge-iso-56002-design-img"
            />
          </div>
          <h2 className="knowledge-iso-56002-final-ims-heading knowledge-home-heading-accent">
            The Final IMS Architecture
          </h2>
          <p className="knowledge-home-intro knowledge-iso-56002-final-ims-subtext">
            Let&apos;s combine the IMS Architecture with PDCA cycle
          </p>
          <img
            src={assetUrl('assets/img/ellipse.svg')}
            alt=""
            className="knowledge-iso-56002-ellipse-img"
          />
          <img
            src={assetUrl('assets/img/line-2.svg')}
            alt=""
            className="knowledge-iso-line-2 knowledge-iso-56002-line-2 knowledge-iso-56002-line-2-after-ellipse"
          />
          <h2 className="knowledge-iso-56002-guidance-heading knowledge-home-heading-accent">
            From Guidance to Requirements
          </h2>
          <p className="knowledge-home-intro knowledge-iso-56002-guidance-body">
            ISO 56002 explains how the system works. ISO 56001 defines what the system requires. Explore the next
            standard to see how innovation becomes formally structured.
          </p>
          <div className="knowledge-iso-56002-guidance-btn-wrap">
            <Link
              to="/knowledge/iso-56001-explorer"
              className="knowledge-iso-56002-btn knowledge-iso-56002-guidance-btn"
            >
              Enter ISO 56001
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
