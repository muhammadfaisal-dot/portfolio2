import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Footer from './Footer'
import { assetUrl } from '../lib/assetPath.js'

const clamp = (v, a, b) => Math.min(Math.max(v, a), b)

export default function AboutPage() {
  const [storyExpanded, setStoryExpanded] = useState(false)
  const aboutInnerRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (location.state?.redirectToContact) {
      navigate('/contact', { state: {} })
    }
  }, [location.state?.redirectToContact, navigate])

  useEffect(() => {
    const handlePopState = () => setStoryExpanded(false)
    if (storyExpanded) {
      window.addEventListener('popstate', handlePopState)
      return () => window.removeEventListener('popstate', handlePopState)
    }
    return undefined
  }, [storyExpanded])

  const handleStoryToggle = () => {
    if (storyExpanded) {
      setStoryExpanded(false)
      window.history.back()
    } else {
      setStoryExpanded(true)
      window.history.pushState({ storyExpanded: true }, '', window.location.href)
    }
  }
  const casefileWrapperRef = useRef(null)
  const matchstickRef = useRef(null)
  const strikerRef = useRef(null)
  const fuelFillRef = useRef(null)
  const fuelPctRef = useRef(null)
  const fxRef = useRef(null)
  const maskRef = useRef(null)
  const shimmerRef = useRef(null)
  const caseWrapRef = useRef(null)
  const darkOverlayRef = useRef(null)
  useEffect(() => {
    const matchstick = matchstickRef.current
    const striker = strikerRef.current
    const fuelFill = fuelFillRef.current
    const fuelPct = fuelPctRef.current
    const fx = fxRef.current
    const mask = maskRef.current
    const shimmer = shimmerRef.current
    const caseWrap = caseWrapRef.current

    const casefileWrapper = casefileWrapperRef.current
    if (!matchstick || !striker || !fuelFill || !fuelPct || !fx || !mask || !shimmer || !caseWrap || !casefileWrapper) return

    const turb = document.getElementById('turb')
    const disp = document.getElementById('disp')
    if (!turb || !disp) return

    const matchHead = matchstick.querySelector('.head')

    let isDragging = false
    let isLit = false
    let offsetX = 0
    let offsetY = 0

    const fuelSeconds = 10.5
    let fuel = 0
    let igniteTime = 0
    const flame = { x: 0, y: 0, intensity: 0, flicker: 0 }
    const particles = []

    function makeParticle(x, y, spark = false) {
      const angle = spark ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.5) * 0.7
      const speed = spark ? 1.8 + Math.random() * 2.4 : 0.9 + Math.random() * 1.6
      return {
        x,
        y,
        vx: Math.cos(angle) * speed * (spark ? 1 : 0.35),
        vy: Math.sin(angle) * speed,
        life: spark ? 16 + Math.random() * 18 : 38 + Math.random() * 30,
        age: 0,
        size: spark ? 2 + Math.random() * 2 : 9 + Math.random() * 15,
        spark,
      }
    }

    function setFuelUI() {
      const pct = Math.round(fuel * 100)
      fuelFill.style.width = pct + '%'
      fuelPct.textContent = pct + '%'
      if (pct <= 15 && isLit) {
        fuelFill.style.boxShadow = '0 0 26px rgba(255,90,30,0.45)'
      } else {
        fuelFill.style.boxShadow = '0 0 18px rgba(255,150,60,0.30)'
      }
    }

    function ignite() {
      isLit = true
      fuel = 1
      setFuelUI()
      matchstick.classList.add('burnt')
      for (let i = 0; i < 18; i++) particles.push(makeParticle(flame.x, flame.y, true))
    }

    function checkIgnition() {
      if (!matchHead) return
      const headRect = matchHead.getBoundingClientRect()
      const strikerRect = striker.getBoundingClientRect()
      const overlap = !(
        headRect.right < strikerRect.left ||
        headRect.left > strikerRect.right ||
        headRect.bottom < strikerRect.top ||
        headRect.top > strikerRect.bottom
      )
      if (overlap) ignite()
    }

    function spawnFlame() {
      if (!isLit) return
      if (flame.intensity <= 0.01) return
      const c = 5 + Math.floor(12 * flame.intensity)
      for (let i = 0; i < c; i++) {
        particles.push(makeParticle(flame.x + (Math.random() - 0.5) * 10, flame.y + (Math.random() - 0.5) * 8, false))
      }
      if (Math.random() < 0.16) particles.push(makeParticle(flame.x, flame.y, true))
    }

    const fxCtx = fx.getContext('2d', { alpha: true })
    const maskCtx = mask.getContext('2d', { alpha: true })

    function resizeCanvases() {
      const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
      const w = Math.floor(innerWidth * dpr)
      const h = Math.floor(innerHeight * dpr)
      fx.width = w
      fx.height = h
      fx.style.width = innerWidth + 'px'
      fx.style.height = innerHeight + 'px'
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
      mask.width = w
      mask.height = h
      mask.style.width = innerWidth + 'px'
      mask.style.height = innerHeight + 'px'
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function drawFlameBody() {
      if (flame.intensity <= 0.05) return
      const f = flame.flicker
      const h = 58 + flame.intensity * 50 + f * 5
      const w = 24 + flame.intensity * 22 + f * 3
      const x = flame.x
      const y = flame.y - 8
      const g = fxCtx.createRadialGradient(x, y - h * 0.25, 0, x, y - h * 0.25, h)
      g.addColorStop(0, `rgba(255,255,238,${0.6 * flame.intensity})`)
      g.addColorStop(0.28, `rgba(255,225,140,${0.52 * flame.intensity})`)
      g.addColorStop(0.74, `rgba(255,130,60,${0.28 * flame.intensity})`)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      fxCtx.save()
      fxCtx.globalCompositeOperation = 'lighter'
      fxCtx.fillStyle = g
      fxCtx.beginPath()
      fxCtx.moveTo(x, y)
      fxCtx.bezierCurveTo(x + w, y - h * 0.15, x + w * 0.8, y - h * 0.85, x, y - h)
      fxCtx.bezierCurveTo(x - w * 0.8, y - h * 0.85, x - w, y - h * 0.15, x, y)
      fxCtx.closePath()
      fxCtx.fill()
      fxCtx.restore()
    }

    function drawRevealMask() {
      maskCtx.clearRect(0, 0, innerWidth, innerHeight)
      maskCtx.fillStyle = 'rgba(0,0,0,0.86)'
      maskCtx.fillRect(0, 0, innerWidth, innerHeight)
      if (flame.intensity > 0.05) {
        const flick = flame.flicker || 0
        const r = 140 + flame.intensity * 55 + flick * 10
        maskCtx.save()
        maskCtx.globalCompositeOperation = 'destination-out'
        const hole = maskCtx.createRadialGradient(flame.x, flame.y, 18, flame.x, flame.y, r)
        hole.addColorStop(0, 'rgba(0,0,0,1)')
        hole.addColorStop(0.45, 'rgba(0,0,0,0.85)')
        hole.addColorStop(1, 'rgba(0,0,0,0)')
        maskCtx.fillStyle = hole
        maskCtx.beginPath()
        maskCtx.arc(flame.x, flame.y, r, 0, Math.PI * 2)
        maskCtx.fill()
        maskCtx.restore()
      }
    }

    function updateHeatShimmer(t) {
      const r = caseWrap.getBoundingClientRect()
      const lx = flame.x - r.left
      const ly = flame.y - r.top
      document.documentElement.style.setProperty('--hx', lx + 'px')
      document.documentElement.style.setProperty('--hy', ly + 'px')
      document.documentElement.style.setProperty('--hr', 110 + flame.intensity * 35 + 'px')
      const bfX = 0.01 + Math.sin(t * 2.2) * 0.0018
      const bfY = 0.02 + Math.cos(t * 2) * 0.0022
      turb.setAttribute('baseFrequency', `${bfX.toFixed(4)} ${bfY.toFixed(4)}`)
      const sc = 10 + flame.intensity * 10
      disp.setAttribute('scale', sc.toFixed(1))
      shimmer.style.opacity = (0.85 * flame.intensity).toFixed(3)
    }

    let last = performance.now()
    let rafId

    function loop() {
      const now = performance.now()
      const dt = Math.min(0.033, (now - last) / 1000)
      last = now
      const t = now / 1000

      if (matchHead) {
        const headRect = matchHead.getBoundingClientRect()
        flame.x = headRect.left + headRect.width / 2
        flame.y = headRect.top + 4
      }

      fxCtx.clearRect(0, 0, innerWidth, innerHeight)

      if (isLit) {
        fuel = clamp(fuel - dt / fuelSeconds, 0, 1)
        if (fuel <= 0) isLit = false
      }
      setFuelUI()

      if (isLit) {
        flame.intensity = clamp(flame.intensity + 0.06, 0, 1)
      } else {
        flame.intensity = clamp(flame.intensity - dt * 1.6, 0, 1)
      }

      flame.flicker = (Math.sin(now * 0.018) + Math.sin(now * 0.031)) * 0.5 + (Math.random() - 0.5) * 0.4

      if (flame.intensity > 0.03) {
        spawnFlame()
        const innerGlowR = 80 + flame.intensity * 45 + flame.flicker * 10
        const outerGlowR = 260 + flame.intensity * 70 + flame.flicker * 18
        const innerHalo = fxCtx.createRadialGradient(flame.x, flame.y, 0, flame.x, flame.y, innerGlowR)
        innerHalo.addColorStop(0, `rgba(255,210,120,${0.36 * flame.intensity})`)
        innerHalo.addColorStop(1, 'rgba(0,0,0,0)')
        const outerHalo = fxCtx.createRadialGradient(flame.x, flame.y, 0, flame.x, flame.y, outerGlowR)
        outerHalo.addColorStop(0, `rgba(255,140,50,${0.16 * flame.intensity})`)
        outerHalo.addColorStop(0.45, `rgba(255,120,40,${0.08 * flame.intensity})`)
        outerHalo.addColorStop(1, 'rgba(0,0,0,0)')
        fxCtx.save()
        fxCtx.globalCompositeOperation = 'screen'
        fxCtx.fillStyle = outerHalo
        fxCtx.beginPath()
        fxCtx.arc(flame.x, flame.y, outerGlowR, 0, Math.PI * 2)
        fxCtx.fill()
        fxCtx.fillStyle = innerHalo
        fxCtx.beginPath()
        fxCtx.arc(flame.x, flame.y, innerGlowR, 0, Math.PI * 2)
        fxCtx.fill()
        fxCtx.restore()
        drawFlameBody()
      }

      fxCtx.save()
      fxCtx.globalCompositeOperation = 'lighter'
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.age++
        p.x += p.vx
        p.y += p.vy
        if (!p.spark) {
          p.vy *= 0.985
          p.x += Math.sin((p.age + i) * 0.12) * 0.1
        } else {
          p.vx *= 0.92
          p.vy *= 0.92
        }
        const tt = p.age / p.life
        const alpha = (1 - tt) * (p.spark ? 0.85 : 0.9) * flame.intensity
        const size = p.size * (1 - tt * 0.75)
        const gg = Math.floor(210 - tt * 110)
        const bb = Math.floor(130 - tt * 150)
        const grad = fxCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size)
        grad.addColorStop(0, `rgba(255,255,230,${alpha * 0.75})`)
        grad.addColorStop(0.25, `rgba(255,${gg},${Math.max(0, bb)},${alpha * 0.7})`)
        grad.addColorStop(1, 'rgba(0,0,0,0)')
        fxCtx.fillStyle = grad
        fxCtx.beginPath()
        fxCtx.arc(p.x, p.y, size, 0, Math.PI * 2)
        fxCtx.fill()
        if (p.age >= p.life) particles.splice(i, 1)
      }
      fxCtx.restore()

      drawRevealMask()
      updateHeatShimmer(t)

      // Update dark overlay mask to reveal content where flame is
      const darkOverlay = darkOverlayRef.current
      if (darkOverlay && caseWrap) {
        const cwr = caseWrap.getBoundingClientRect()
        const flameLx = flame.x - cwr.left
        const flameLy = flame.y - cwr.top
        const flameR = 140 + flame.intensity * 55
        
        if (isLit && flame.intensity > 0.05) {
          const maskValue = `radial-gradient(circle ${flameR}px at ${flameLx}px ${flameLy}px, transparent 0%, transparent 60%, black 100%)`
          darkOverlay.style.webkitMaskImage = maskValue
          darkOverlay.style.maskImage = maskValue
        } else {
          darkOverlay.style.webkitMaskImage = 'none'
          darkOverlay.style.maskImage = 'none'
        }
      }

      rafId = requestAnimationFrame(loop)
    }

    const onPointerDown = (e) => {
      isDragging = true
      const rect = matchstick.getBoundingClientRect()
      offsetX = e.clientX - rect.left
      offsetY = e.clientY - rect.top
      matchstick.style.cursor = 'grabbing'
      matchstick.style.transform = 'rotate(-3deg) scale(1.02)'
      matchstick.setPointerCapture(e.pointerId)
    }

    const onPointerUp = (e) => {
      isDragging = false
      matchstick.style.cursor = 'grab'
      matchstick.style.transform = 'rotate(0deg) scale(1)'
      try {
        matchstick.releasePointerCapture(e.pointerId)
      } catch {}
    }

    const onPointerMove = (e) => {
      if (!isDragging) return
      const container = aboutInnerRef.current
      const baseX = container ? container.getBoundingClientRect().left : 0
      const baseY = container ? container.getBoundingClientRect().top : 0
      const x = e.clientX - offsetX - baseX
      const y = e.clientY - offsetY - baseY
      matchstick.style.left = `${x}px`
      matchstick.style.top = `${y}px`
      if (!isLit) checkIgnition()
    }

    matchstick.addEventListener('pointerdown', onPointerDown)
    matchstick.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointermove', onPointerMove)

    resizeCanvases()
    window.addEventListener('resize', resizeCanvases)
    setFuelUI()
    loop()

    return () => {
      cancelAnimationFrame(rafId)
      matchstick.removeEventListener('pointerdown', onPointerDown)
      matchstick.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', resizeCanvases)
    }
  }, [])

  return (
    <section id="about-page" className="pt-20">
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="heatDistort" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            id="turb"
            type="fractalNoise"
            baseFrequency="0.010 0.020"
            numOctaves="2"
            seed="2"
          />
          <feDisplacementMap id="disp" in="SourceGraphic" scale="14" />
        </filter>
      </svg>

      <div ref={casefileWrapperRef} className="about-casefile-wrapper">
        <div ref={aboutInnerRef} className="about-inner">
          <div id="scene" className="about-scene">
            <div ref={caseWrapRef} id="caseWrap" className="about-case-wrap">
              <img id="casefile" src={assetUrl('assets/img/casefile.png')} alt="casefile" className="about-casefile-img" />
              <div 
                ref={darkOverlayRef}
                id="darkOverlay"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: '#000',
                  opacity: 0.65,
                  zIndex: 10,
                  pointerEvents: 'none'
                }}
              />
              <img
                ref={shimmerRef}
                id="casefileShimmer"
                src={assetUrl('assets/img/casefile.png')}
                alt="casefile shimmer"
                className="about-casefile-shimmer"
              />
            </div>
          </div>

          <div className="about-instructions">
            Drag match and strike the box to reveal
            <br />
            the case file before the fuel runs out
          </div>

          <div id="fuelUI" className="about-fuel-ui">
            <div id="fuelRow" className="about-fuel-row">
              <div>fuel:</div>
              <div ref={fuelPctRef} id="fuelPct">
                0%
              </div>
            </div>
            <div id="fuelBar" className="about-fuel-bar">
              <div ref={fuelFillRef} id="fuelFill" className="about-fuel-fill" />
            </div>
          </div>

          <div ref={strikerRef} id="striker" className="about-striker" />
          <div id="strikeLabel" className="about-strike-label">
            strike here
          </div>

          <div ref={matchstickRef} id="matchstick" className="about-matchstick">
            <div className="head" />
          </div>
        </div>

        <canvas ref={maskRef} id="mask" className="about-mask" />
        <canvas ref={fxRef} id="fx" className="about-fx" />
      </div>

      <div className="about-innovation-section">
        <h2 className="about-innovation-heading">How I found Innovation?</h2>
        <div className="about-innovation-narrative">
          <p>I studied Business Administration.</p>
          <p className="about-innovation-intro-spacer">But I was never just a business student.</p>
          <p>While others were optimizing models, I was drawing characters, sketching faces, and visualizing ideas.</p>
          <p className="about-innovation-intro-spacer">
            Not as art for art's sake—but as a way to think.
            {!storyExpanded && (
              <>
                {' '}
                <button
                  type="button"
                  onClick={handleStoryToggle}
                  className="about-innovation-link bg-transparent border-0 p-0 cursor-pointer font-inherit text-left"
                >
                  Read the full story →
                </button>
              </>
            )}
          </p>
          {storyExpanded && (
            <div className="innovation-story-body mt-4">
              <p className="innovation-story-highlight innovation-story-highlight-center about-innovation-intro-spacer">
                For me, creativity was never decoration.
              </p>
              <p>
                It was the instinct to see connections early, to imagine what
                doesn&apos;t exist yet, and to make sense of chaos before it becomes
                obvious to everyone else.
              </p>
              <p className="innovation-story-tight about-innovation-intro-spacer">Then came a hackathon at the State Bank of Pakistan.</p>
              <p>
                I didn&apos;t just build what was required.
                <br />
                I designed what could be. Something extra.
                <br />
                Something clearer. Something human.
              </p>
              <p className="innovation-story-highlight innovation-story-highlight-center about-innovation-spacer-both">It won.</p>
              <p className="about-innovation-intro-spacer">
                More importantly, a leader noticed—not the output, but the thinking
                behind it. He asked a simple question:
              </p>
              <p className="innovation-story-highlight innovation-story-highlight-center about-innovation-intro-spacer">
                &ldquo;Do you want to learn design thinking?&rdquo;
              </p>
              <p>That question changed everything.</p>
              <p className="innovation-story-break innovation-story-no-space-above">
                I learned design thinking, not as a framework—but as a discipline.
                <br />
                Soon after, I helped build an innovation lab in the financial sector.
              </p>
              <p className="innovation-story-break">
                I worked on service design.
                <br />
                I observed systems.
                <br />
                I saw how decisions are made—and where they break.
              </p>
              <p>
                Over time, something clicked.
                <br />
                Innovation isn&apos;t creativity. And it isn&apos;t business.
              </p>
              <div className="innovation-story-cta">
                <p>
                  Innovation is what happens when creativity meets constraints, when ideas
                  <br />
                  survive execution, and when design, business, and human behavior align.
                </p>
              </div>
              <p className="innovation-story-career innovation-story-break">
                I didn&apos;t switch careers.
                <br />
                I merged them.
              </p>
              <div className="innovation-story-vision">
                <p>
                  Creativity gave me vision.
                  <br />
                  Business gave me structure.
                  <br />
                  Design gave me method.
                </p>
              </div>
              <p className="innovation-story-career">
                Innovation became the space where all three could finally work together.
              </p>
            </div>
          )}
        </div>
        <div className="about-innovation-cta">
          <p>Don't feel like reading all that?</p>
          <p>Fair. I tell this story better in person.</p>
        </div>
        <Link to="/contact" className="about-innovation-btn">PROCEED TO CONTACT</Link>
        <p className="about-innovation-philosophy">
          Anyone can design ideas.<br />
          Few design outcomes.
        </p>
      </div>
      <Footer />
    </section>
  )
}
