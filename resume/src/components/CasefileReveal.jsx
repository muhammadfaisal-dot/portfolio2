import { useEffect, useRef } from 'react'
import { assetUrl } from '../lib/assetPath.js'

const clamp = (v, a, b) => Math.min(Math.max(v, a), b)

export default function CasefileReveal({ idPrefix = '', className = '' }) {
  const innerRef = useRef(null)
  const wrapperRef = useRef(null)
  const matchstickRef = useRef(null)
  const strikerRef = useRef(null)
  const fuelFillRef = useRef(null)
  const fuelPctRef = useRef(null)
  const fxRef = useRef(null)
  const maskRef = useRef(null)
  const shimmerRef = useRef(null)
  const caseWrapRef = useRef(null)
  const sharpRevealRef = useRef(null)
  const darkOverlayRef = useRef(null)
  const heatDistortId = idPrefix ? `heatDistort-${idPrefix}` : 'heatDistort'
  const turbId = idPrefix ? `turb-${idPrefix}` : 'turb'
  const dispId = idPrefix ? `disp-${idPrefix}` : 'disp'

  useEffect(() => {
    const matchstick = matchstickRef.current
    const striker = strikerRef.current
    const fuelFill = fuelFillRef.current
    const fuelPct = fuelPctRef.current
    const fx = fxRef.current
    const mask = maskRef.current
    const shimmer = shimmerRef.current
    const caseWrap = caseWrapRef.current
    const inner = innerRef.current
    const wrapper = wrapperRef.current
    if (!matchstick || !striker || !fuelFill || !fuelPct || !fx || !mask || !shimmer || !caseWrap || !wrapper) return

    const turb = document.getElementById(turbId)
    const disp = document.getElementById(dispId)
    if (!turb || !disp) return

    const matchHead = matchstick.querySelector('.match-head')

    let isDragging = false
    let isLit = false
    let offsetX = 0
    let offsetY = 0
    let hoverX = -9999
    let hoverY = -9999

    const fuelSeconds = 10.5
    let fuel = 0
    const flame = { x: 0, y: 0, intensity: 0, flicker: 0 }
    const particles = []

    function makeParticle(x, y, spark = false) {
      const angle = spark ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.5) * 0.7
      const speed = spark ? 1.8 + Math.random() * 2.4 : 0.9 + Math.random() * 1.6
      return {
        x, y,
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
      const rect = wrapper.getBoundingClientRect()
      const baseDpr = window.devicePixelRatio || 1
      const dprCap = rect.width >= 2560 ? 3 : 2
      const dpr = Math.max(1, Math.min(dprCap, baseDpr))
      const w = Math.floor(rect.width * dpr)
      const h = Math.floor(rect.height * dpr)
      fx.width = w
      fx.height = h
      fx.style.width = rect.width + 'px'
      fx.style.height = rect.height + 'px'
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
      mask.width = w
      mask.height = h
      mask.style.width = rect.width + 'px'
      mask.style.height = rect.height + 'px'
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function drawFlameBody(ox, oy) {
      if (flame.intensity <= 0.05) return
      const f = flame.flicker
      const h = 58 + flame.intensity * 50 + f * 5
      const w = 24 + flame.intensity * 22 + f * 3
      const x = flame.x - ox
      const y = flame.y - 8 - oy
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

    function drawRevealMask(cw, ch, ox, oy) {
      maskCtx.clearRect(0, 0, cw, ch)
      maskCtx.fillStyle = 'rgba(0,0,0,0.93)'
      maskCtx.fillRect(0, 0, cw, ch)
      maskCtx.save()
      maskCtx.globalCompositeOperation = 'destination-out'
      if (flame.intensity > 0.05) {
        const flick = flame.flicker || 0
        const r = 140 + flame.intensity * 55 + flick * 10
        const lx = flame.x - ox
        const ly = flame.y - oy
        const hole = maskCtx.createRadialGradient(lx, ly, 18, lx, ly, r)
        hole.addColorStop(0, 'rgba(0,0,0,1)')
        hole.addColorStop(0.45, 'rgba(0,0,0,0.85)')
        hole.addColorStop(1, 'rgba(0,0,0,0)')
        maskCtx.fillStyle = hole
        maskCtx.beginPath()
        maskCtx.arc(lx, ly, r, 0, Math.PI * 2)
        maskCtx.fill()
      }
      if (isLit && hoverX > 0 && hoverY > 0 && caseWrap) {
        const cwr = caseWrap.getBoundingClientRect()
        const hx = hoverX + cwr.left - ox
        const hy = hoverY + cwr.top - oy
        const holeR = 120
        const cursorHole = maskCtx.createRadialGradient(hx, hy, 0, hx, hy, holeR)
        cursorHole.addColorStop(0, 'rgba(0,0,0,1)')
        cursorHole.addColorStop(0.5, 'rgba(0,0,0,0.9)')
        cursorHole.addColorStop(1, 'rgba(0,0,0,0)')
        maskCtx.fillStyle = cursorHole
        maskCtx.beginPath()
        maskCtx.arc(hx, hy, holeR, 0, Math.PI * 2)
        maskCtx.fill()
      }
      maskCtx.restore()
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
      const wrect = wrapper.getBoundingClientRect()
      const ox = wrect.left
      const oy = wrect.top
      const cw = wrect.width
      const ch = wrect.height

      if (matchHead) {
        const headRect = matchHead.getBoundingClientRect()
        flame.x = headRect.left + headRect.width / 2
        flame.y = headRect.top + 4
      }

      fxCtx.clearRect(0, 0, cw, ch)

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

      const lx = flame.x - ox
      const ly = flame.y - oy
      if (flame.intensity > 0.03) {
        spawnFlame()
        const innerGlowR = 80 + flame.intensity * 45 + flame.flicker * 10
        const outerGlowR = 260 + flame.intensity * 70 + flame.flicker * 18
        const innerHalo = fxCtx.createRadialGradient(lx, ly, 0, lx, ly, innerGlowR)
        innerHalo.addColorStop(0, `rgba(255,210,120,${0.36 * flame.intensity})`)
        innerHalo.addColorStop(1, 'rgba(0,0,0,0)')
        const outerHalo = fxCtx.createRadialGradient(lx, ly, 0, lx, ly, outerGlowR)
        outerHalo.addColorStop(0, `rgba(255,140,50,${0.16 * flame.intensity})`)
        outerHalo.addColorStop(0.45, `rgba(255,120,40,${0.08 * flame.intensity})`)
        outerHalo.addColorStop(1, 'rgba(0,0,0,0)')
        fxCtx.save()
        fxCtx.globalCompositeOperation = 'screen'
        fxCtx.fillStyle = outerHalo
        fxCtx.beginPath()
        fxCtx.arc(lx, ly, outerGlowR, 0, Math.PI * 2)
        fxCtx.fill()
        fxCtx.fillStyle = innerHalo
        fxCtx.beginPath()
        fxCtx.arc(lx, ly, innerGlowR, 0, Math.PI * 2)
        fxCtx.fill()
        fxCtx.restore()
        drawFlameBody(ox, oy)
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
        const px = p.x - ox
        const py = p.y - oy
        const grad = fxCtx.createRadialGradient(px, py, 0, px, py, size)
        grad.addColorStop(0, `rgba(255,255,230,${alpha * 0.75})`)
        grad.addColorStop(0.25, `rgba(255,${gg},${Math.max(0, bb)},${alpha * 0.7})`)
        grad.addColorStop(1, 'rgba(0,0,0,0)')
        fxCtx.fillStyle = grad
        fxCtx.beginPath()
        fxCtx.arc(px, py, size, 0, Math.PI * 2)
        fxCtx.fill()
        if (p.age >= p.life) particles.splice(i, 1)
      }
      fxCtx.restore()

      drawRevealMask(cw, ch, ox, oy)
      updateHeatShimmer(t)

      if (sharpRevealRef.current && caseWrap) {
        sharpRevealRef.current.style.setProperty('--cursor-x', hoverX + 'px')
        sharpRevealRef.current.style.setProperty('--cursor-y', hoverY + 'px')
        const cwr = caseWrap.getBoundingClientRect()
        const flameOverCasefile = flame.x >= cwr.left && flame.x <= cwr.right && flame.y >= cwr.top && flame.y <= cwr.bottom
        const cursorOverCasefile = hoverX > 0 && hoverY > 0
        sharpRevealRef.current.style.opacity = isLit && (flameOverCasefile || cursorOverCasefile) ? '1' : '0'
      }

      // Update dark overlay mask to reveal content where flame/cursor is
      if (darkOverlayRef.current && caseWrap) {
        const cwr = caseWrap.getBoundingClientRect()
        const flameLx = flame.x - cwr.left
        const flameLy = flame.y - cwr.top
        const flameR = 140 + flame.intensity * 55
        const cursorR = 120
        
        if (isLit && flame.intensity > 0.05) {
          // Create mask with holes for flame and cursor
          let maskValue = `radial-gradient(circle ${flameR}px at ${flameLx}px ${flameLy}px, transparent 0%, transparent 60%, black 100%)`
          if (hoverX > 0 && hoverY > 0) {
            maskValue = `radial-gradient(circle ${flameR}px at ${flameLx}px ${flameLy}px, transparent 0%, transparent 60%, black 100%), radial-gradient(circle ${cursorR}px at ${hoverX}px ${hoverY}px, transparent 0%, transparent 50%, black 100%)`
          }
          darkOverlayRef.current.style.webkitMaskImage = maskValue
          darkOverlayRef.current.style.maskImage = maskValue
          darkOverlayRef.current.style.webkitMaskComposite = 'intersect'
          darkOverlayRef.current.style.maskComposite = 'intersect'
        } else {
          // No reveal - solid overlay
          darkOverlayRef.current.style.webkitMaskImage = 'none'
          darkOverlayRef.current.style.maskImage = 'none'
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
      try { matchstick.releasePointerCapture(e.pointerId) } catch {}
    }

    const onPointerMove = (e) => {
      if (!isDragging) return
      const container = inner
      const baseX = container ? container.getBoundingClientRect().left : 0
      const baseY = container ? container.getBoundingClientRect().top : 0
      const x = e.clientX - offsetX - baseX
      const y = e.clientY - offsetY - baseY
      matchstick.style.left = `${x}px`
      matchstick.style.top = `${y}px`
      if (!isLit) checkIgnition()
    }

    const onCaseWrapMouseMove = (e) => {
      if (!caseWrap) return
      const r = caseWrap.getBoundingClientRect()
      hoverX = e.clientX - r.left
      hoverY = e.clientY - r.top
    }
    const onCaseWrapMouseLeave = () => {
      hoverX = -9999
      hoverY = -9999
    }

    matchstick.addEventListener('pointerdown', onPointerDown)
    matchstick.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointermove', onPointerMove)
    caseWrap.addEventListener('mousemove', onCaseWrapMouseMove)
    caseWrap.addEventListener('mouseleave', onCaseWrapMouseLeave)

    resizeCanvases()
    window.addEventListener('resize', resizeCanvases)
    setFuelUI()
    loop()

    return () => {
      cancelAnimationFrame(rafId)
      matchstick.removeEventListener('pointerdown', onPointerDown)
      matchstick.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointermove', onPointerMove)
      caseWrap.removeEventListener('mousemove', onCaseWrapMouseMove)
      caseWrap.removeEventListener('mouseleave', onCaseWrapMouseLeave)
      window.removeEventListener('resize', resizeCanvases)
    }
  }, [turbId, dispId])

  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id={heatDistortId} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence id={turbId} type="fractalNoise" baseFrequency="0.010 0.020" numOctaves="2" seed="2" />
          <feDisplacementMap id={dispId} in="SourceGraphic" scale="14" />
        </filter>
      </svg>

      <div ref={wrapperRef} className={`about-casefile-wrapper ${className}`}>
        <div ref={innerRef} className="about-inner">
          <div className="about-scene">
            <div ref={caseWrapRef} className="about-case-wrap">
              <img src={assetUrl('assets/img/casefile.png')} alt="casefile" className="about-casefile-img casefile-blur-img" />
              <div 
                ref={darkOverlayRef} 
                className="about-casefile-dark-overlay" 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: '#000',
                  opacity: 0.93,
                  zIndex: 10,
                  pointerEvents: 'none'
                }}
              />
              <img
                ref={shimmerRef}
                src={assetUrl('assets/img/casefile.png')}
                alt="casefile shimmer"
                className="about-casefile-shimmer"
                style={{ filter: `url(#${heatDistortId})` }}
              />
              <div
                ref={sharpRevealRef}
                className="about-casefile-sharp-reveal"
                aria-hidden="true"
              >
                <img src={assetUrl('assets/img/casefile.png')} alt="" />
              </div>
            </div>
          </div>

          <div className="about-instructions">
            Drag match and strike the box to reveal
            <br />
            the case file before the fuel runs out
          </div>

          <div className="about-fuel-ui">
            <div className="about-fuel-row">
              <div>fuel:</div>
              <div ref={fuelPctRef}>0%</div>
            </div>
            <div className="about-fuel-bar">
              <div ref={fuelFillRef} className="about-fuel-fill" />
            </div>
          </div>

          <div ref={strikerRef} className="about-striker" />
          <div className="about-strike-label">strike here</div>

          <div ref={matchstickRef} className="about-matchstick">
            <div className="match-head" />
          </div>
        </div>

        <canvas ref={maskRef} className="about-mask" />
        <canvas ref={fxRef} className="about-fx" />
      </div>
    </>
  )
}
