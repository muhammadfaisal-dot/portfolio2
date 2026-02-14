import { useRef, useEffect } from 'react'
import Matter from 'matter-js'
import { assetUrl } from '../lib/assetPath.js'

const toolsList = [
  'Data Analysis',
  'Creativity',
  'Agile Methodologies',
  'Design Thinking',
  'Innovation Strategy',
  'Systems Thinking',
  'Innovation Assessment',
  'CX Strategy',
  'Human-Centered Design',
  'Change Management',
]
const colorsList = [
  '#1F3D53',
  '#3B78A5',
  '#0B5488',
  '#8FA8BA',
  '#213F55',
  '#53768F',
  '#67A6D4',
  '#3B78A5',
  '#0B5488',
  '#53768F',
]

// Non-overlapping positions - organic scatter, no overlap (pill width ~130–220, height 45)
// Base layout for 1024x400; scales with w and h for 4K etc.
const getPillPositions = (w, h = 400) => {
  const cx = w / 2
  const scaleY = h / 400
  return [
    { x: cx - Math.min(360, w * 0.35), y: 95 * scaleY },
    { x: cx - 160, y: 88 * scaleY },
    { x: cx + 60, y: 92 * scaleY },
    { x: cx + Math.min(280, w * 0.27), y: 98 * scaleY },
    { x: cx - 320, y: 175 * scaleY },
    { x: cx - 80, y: 172 * scaleY },
    { x: cx + 150, y: 178 * scaleY },
    { x: cx - 260, y: 255 * scaleY },
    { x: cx + 20, y: 252 * scaleY },
    { x: cx + 260, y: 258 * scaleY },
  ]
}

export default function SkillsPills() {
  const containerRef = useRef(null)
  const boxRef = useRef(null)
  const engineRef = useRef(null)
  const renderRef = useRef(null)
  const pillsRef = useRef([])
  const starRef = useRef(null)
  const ballRef = useRef(null)
  const teardownRef = useRef(null)
  const resizeObserverRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const { Engine, Render, Runner, Bodies, Composite, MouseConstraint, Mouse, Events, Query, Body } =
      Matter

    let cancelled = false

    const initPhysics = () => {
      if (cancelled) return
      const w = container.clientWidth
      const h = container.clientHeight || 400
      // Clear any orphaned canvases from previous mount (e.g. Strict Mode remount)
      container.innerHTML = ''

    const is4K = window.matchMedia('(min-width: 2560px)').matches
    const scale = is4K ? 1.6 : 1

    const engine = Engine.create()
    engineRef.current = engine
    const ratio = Math.min(window.devicePixelRatio || 1, 2) // Cap ratio to avoid mouse offset on retina

    const render = Render.create({
      element: container,
      engine,
      options: {
        width: w,
        height: h,
        wireframes: false,
        background: 'transparent',
        pixelRatio: ratio,
      },
    })
    renderRef.current = render

    const ground = Bodies.rectangle(w / 2, h + 10, w * 2, 20, {
      isStatic: true,
      render: { visible: false },
    })
    const leftW = Bodies.rectangle(-10, h / 2, 20, h + 100, {
      isStatic: true,
      render: { visible: false },
    })
    const rightW = Bodies.rectangle(w + 10, h / 2, 20, h + 100, {
      isStatic: true,
      render: { visible: false },
    })

    const positions = getPillPositions(w, h)
    const pillW = (t) => (t.length * 10 + 40) * scale
    const pillH = 45 * scale
    const chamferR = 22 * scale

    const pills = toolsList.map((t, i) => {
      const pos = positions[i] || { x: 200 + i * 80, y: 100 + (i % 3) * 80 }
      const p = Bodies.rectangle(pos.x, pos.y, pillW(t), pillH, {
        chamfer: { radius: chamferR },
        restitution: 0.3,
        friction: 0.1,
        render: { fillStyle: colorsList[i] },
      })
      p.label = t
      p.isPill = true
      return p
    })
    pillsRef.current = pills

    const star = Bodies.circle(w * 0.3, h * 0.2, 25, {
      restitution: 0.6,
      render: { fillStyle: 'white' },
    })
    starRef.current = star
    const ball = Bodies.circle(w * 0.7, h * 0.15, 25, { restitution: 0.7 })
    ballRef.current = ball
    const bulb = Bodies.circle(w * 0.45, h * 0.15, 25, {
      restitution: 0.7,
      render: {
        sprite: { texture: assetUrl('assets/img/bulb.png'), xScale: 1, yScale: 1 },
      },
    })

    Composite.add(engine.world, [
      ground,
      leftW,
      rightW,
      ...pills,
      star,
      bulb,
      ball,
    ])

    const mConstraint = MouseConstraint.create(engine, {
      mouse: Mouse.create(render.canvas),
      constraint: { stiffness: 0.2, render: { visible: false } },
    })
    mConstraint.mouse.pixelRatio = ratio
    Composite.add(engine.world, mConstraint)

    Events.on(mConstraint, 'mousemove', () => {
      const bodies = Composite.allBodies(engine.world).filter((b) => !b.isStatic)
      const hovered = Query.point(bodies, mConstraint.mouse.position).length > 0
      container.style.cursor = hovered ? 'grab' : 'default'
    })
    Events.on(mConstraint, 'startdrag', () => {
      container.style.cursor = 'grabbing'
    })
    Events.on(mConstraint, 'enddrag', () => {
      container.style.cursor = 'default'
    })

    // Repulsion: when selected/dragged item gets close to others, push them apart
    const REPULSE_DIST = 120
    const REPULSE_STRENGTH = 0.0008
    Events.on(engine, 'afterUpdate', () => {
      const dragged = mConstraint.body
      if (!dragged) return
      const px = dragged.position.x
      const py = dragged.position.y
      pills.forEach((p) => {
        if (p === dragged) return
        const dx = p.position.x - px
        const dy = p.position.y - py
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < REPULSE_DIST && dist > 1) {
          const f = (REPULSE_DIST - dist) / dist
          const fx = (dx / dist) * f * REPULSE_STRENGTH
          const fy = (dy / dist) * f * REPULSE_STRENGTH
          Body.applyForce(p, p.position, { x: fx, y: fy })
        }
      })
    })

    Events.on(render, 'afterRender', () => {
      const c = render.context
      const fontSize = is4K ? 26 : 16
      c.font = `600 ${fontSize}px 'Space Grotesk', sans-serif`
      c.fillStyle = 'white'
      c.textAlign = 'center'
      c.textBaseline = 'middle'

      pills.forEach((p) => {
        c.save()
        c.translate(p.position.x, p.position.y)
        c.rotate(p.angle)
        c.fillText(p.label, 0, 0)
        c.restore()
      })

      c.save()
      c.translate(star.position.x, star.position.y)
      c.rotate(star.angle)
      const sGrad = c.createLinearGradient(-20, -20, 20, 20)
      sGrad.addColorStop(0, '#67A6D4')
      sGrad.addColorStop(1, '#0B5488')
      c.fillStyle = sGrad
      c.beginPath()
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 25 : 12
        const angle = (i * Math.PI) / 5
        c.lineTo(r * Math.cos(angle), r * Math.sin(angle))
      }
      c.closePath()
      c.fill()
      c.restore()

      c.save()
      c.translate(ball.position.x, ball.position.y)
      const bGrad = c.createRadialGradient(0, 0, 0, 0, 0, 25)
      bGrad.addColorStop(0, '#0092FD')
      bGrad.addColorStop(1, '#1E3A8A')
      c.fillStyle = bGrad
      c.beginPath()
      c.arc(0, 0, 25, 0, Math.PI * 2)
      c.fill()
      c.restore()
    })

    Render.run(render)
    const runner = Runner.create()
    Runner.run(runner, engine)

    const handleResize = () => {
      const nw = container.clientWidth
      const nh = container.clientHeight || 400
      if (nw < 100 || nh < 100) return
      render.canvas.width = nw * ratio
      render.canvas.height = nh * ratio
      render.options.width = nw
      render.options.height = nh
      Matter.Body.setPosition(ground, { x: nw / 2, y: nh + 10 })
      Matter.Body.setPosition(leftW, { x: -10, y: nh / 2 })
      Matter.Body.setPosition(rightW, { x: nw + 10, y: nh / 2 })
    }

    const wheelHandler = (e) => {
      e.stopPropagation()
      window.scrollBy({ top: e.deltaY, behavior: 'auto' })
    }
    container.addEventListener('wheel', wheelHandler, { passive: false })
    window.addEventListener('resize', handleResize)
    // Fix: on refresh at 4K, 4K CSS may apply after init – re-run resize after layout settles
    const resizeId = setTimeout(handleResize, 200)
    const onLoad = () => { handleResize() }
    window.addEventListener('load', onLoad)

    teardownRef.current = () => {
      clearTimeout(resizeId)
      window.removeEventListener('load', onLoad)
      Render.stop(render)
      Runner.stop(runner)
      Engine.clear(engine)
      if (render.canvas && container.contains(render.canvas)) {
        container.removeChild(render.canvas)
      }
      window.removeEventListener('resize', handleResize)
      container.removeEventListener('wheel', wheelHandler)
    }
    }

    // Init when container has valid dimensions - use rAF + ResizeObserver fallback
    const tryInit = () => {
      const w = container.clientWidth
      const h = container.clientHeight || 400
      if (w >= 100 && h >= 100) {
        initPhysics()
        return true
      }
      return false
    }
    requestAnimationFrame(() => {
      if (cancelled) return
      if (!tryInit()) {
        const ro = new ResizeObserver(() => {
          if (cancelled) return
          if (tryInit()) {
            ro.disconnect()
            resizeObserverRef.current = null
          }
        })
        resizeObserverRef.current = ro
        ro.observe(container)
      }
    })

    return () => {
      cancelled = true
      resizeObserverRef.current?.disconnect()
      resizeObserverRef.current = null
      if (teardownRef.current) {
        teardownRef.current()
        teardownRef.current = null
      }
      renderRef.current = null
      engineRef.current = null
    }
  }, [])

  return (
    <section id="pills-section" className="flex items-center justify-center min-h-[500px] p-4 bg-black">
      <div
        ref={boxRef}
        id="canvas-container"
        className="pills-canvas-container relative w-full max-w-5xl h-[400px] border shadow-2xl rounded-[20px] overflow-hidden"
        style={{
          backgroundImage: `url('${assetUrl('assets/img/pills-bg.png')}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          id="blur-bg"
          className="absolute top-0 left-0 w-full h-full backdrop-blur-[1px] z-0"
        />
        <div className="absolute top-6 left-0 w-full text-center z-10 pointer-events-none">
          <h1 className="text-white text-3xl md:text-4xl font-handwritten tracking-widest uppercase mb-1">
            Strategy is Messy.
          </h1>
          <p className="text-white text-sm font-light">These Are The Tools I Use To Fix It</p>
        </div>
        <div ref={containerRef} id="physics-world" className="w-full h-full relative z-20" />
      </div>
    </section>
  )
}
