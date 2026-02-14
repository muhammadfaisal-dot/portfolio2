import { useEffect, useRef } from 'react'
import { ORBIT_SKILLS } from '../data/resumeData'
import { assetUrl } from '../lib/assetPath.js'

const cx = 400
const cy = 400
const iconBoxSize = 60
const iconImgSize = 34

export default function ToolsOrbit() {
  const sectionRef = useRef(null)
  const linesRef = useRef(null)
  const iconsRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const linesContent = linesRef.current
    const iconsContent = iconsRef.current
    if (!section || !linesContent || !iconsContent) return

    function update() {
      const rect = section.getBoundingClientRect()
      const sectionHeight = section.offsetHeight - window.innerHeight
      const progress = Math.max(0, Math.min(1, -rect.top / sectionHeight))
      const rotation = Math.pow(progress, 1.2) * 150

      linesContent.innerHTML = ''
      iconsContent.innerHTML = ''

      ORBIT_SKILLS.forEach((skill, i) => {
        const angleBase = i * (360 / ORBIT_SKILLS.length)
        const angleRad = ((angleBase + rotation) * Math.PI) / 180

        const x = cx + skill.r * Math.cos(angleRad)
        const y = cy + skill.r * Math.sin(angleRad)

        const cp1Dist = skill.r * 0.4
        const cp1Angle = angleRad + skill.b
        const cp1x = cx + cp1Dist * Math.cos(cp1Angle)
        const cp1y = cy + cp1Dist * Math.sin(cp1Angle)

        const cp2Dist = skill.r * 0.7
        const cp2Angle = angleRad - skill.b * 0.5
        const cp2x = cx + cp2Dist * Math.cos(cp2Angle)
        const cp2y = cy + cp2Dist * Math.sin(cp2Angle)

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        path.setAttribute('d', `M ${cx} ${cy} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x} ${y}`)
        path.setAttribute('stroke', 'url(#lineGrad)')
        path.setAttribute('class', 'glow-line')
        linesContent.appendChild(path)

        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g')
        const rectNode = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
        rectNode.setAttribute('x', x - iconBoxSize / 2)
        rectNode.setAttribute('y', y - iconBoxSize / 2)
        rectNode.setAttribute('width', iconBoxSize)
        rectNode.setAttribute('height', iconBoxSize)
        rectNode.setAttribute('class', 'node-rect')
        rectNode.setAttribute('rx', '15')
        const img = document.createElementNS('http://www.w3.org/2000/svg', 'image')
        img.setAttribute('href', skill.src)
        img.setAttribute('x', x - iconImgSize / 2)
        img.setAttribute('y', y - iconImgSize / 2)
        img.setAttribute('width', iconImgSize)
        img.setAttribute('height', iconImgSize)
        g.appendChild(rectNode)
        g.appendChild(img)
        iconsContent.appendChild(g)
      })
    }

    let rafId
    function loop() {
      update()
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <section ref={sectionRef} className="orbit-section h-[80vh] relative" id="trigger-section">
      <div className="tools-orbit-header mt-20 flex flex-col items-center justify-end">
        <h1 className="text-5xl font-bold tracking-widest mb-10">
          Tools & <span className="text-[#0092FD]">Softwares</span>
        </h1>
      </div>
      <div className="orbit-sticky-wrapper sticky top-0 h-[70vh] flex items-center justify-center">
        <svg id="orbit-svg" viewBox="0 0 800 800" className="w-[750px] h-[750px] overflow-visible max-w-[90vw]">
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0092FD" stopOpacity="0" />
              <stop offset="100%" stopColor="#0092FD" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <g ref={linesRef} id="lines-content" />
          <g ref={iconsRef} id="icons-content" />
          <g id="center-group">
            <rect x="360" y="360" width="80" height="80" className="center-box" rx="15" />
            <image href={assetUrl('assets/img/faisal-logo.png')} x="375" y="375" width="50" height="50" />
          </g>
        </svg>
      </div>
    </section>
  )
}
