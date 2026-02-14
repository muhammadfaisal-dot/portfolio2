import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function InnovationSection() {
  const textTargetRef = useRef(null)
  const magnifierRef = useRef(null)
  const lensRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const textTarget = textTargetRef.current
    const magnifier = magnifierRef.current
    const lens = lensRef.current
    if (!textTarget || !magnifier || !lens) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-10', 'blur-md')
            entry.target.classList.add('opacity-100', 'translate-y-0', 'blur-0')
          }
        })
      },
      { threshold: 0.2 }
    )
    observer.observe(textTarget)

    const radius = 90
    let mouseX = 0
    let mouseY = 0
    let currentX = 0
    let currentY = 0
    let isHovering = false

    function updatePosition() {
      if (!isHovering) return
      currentX += (mouseX - currentX) * 0.12
      currentY += (mouseY - currentY) * 0.12
      if (magnifier) magnifier.style.clipPath = `circle(${radius}px at ${currentX}px ${currentY}px)`
      if (lens) {
        lens.style.left = `${currentX - radius}px`
        lens.style.top = `${currentY - radius}px`
      }
      rafRef.current = requestAnimationFrame(updatePosition)
    }

    const handleMouseMove = (e) => {
      const rect = textTarget.getBoundingClientRect()
      mouseX = e.clientX - rect.left
      mouseY = e.clientY - rect.top
      if (!isHovering) {
        isHovering = true
        if (lens) lens.style.opacity = '1'
        currentX = mouseX
        currentY = mouseY
        updatePosition()
      }
    }

    const handleMouseLeave = () => {
      isHovering = false
      if (lens) lens.style.opacity = '0'
      if (magnifier) magnifier.style.clipPath = 'circle(0px at 0% 0%)'
    }

    textTarget.addEventListener('mousemove', handleMouseMove)
    textTarget.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(rafRef.current)
      textTarget.removeEventListener('mousemove', handleMouseMove)
      textTarget.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <section id="innovation-section" className="relative z-20">
      <div
        className="relative flex flex-col 2xl:h-[60vh] min-h-[70vh] items-center justify-center p-10 overflow-visible innovation-container"
      >
        <div
          ref={textTargetRef}
          className="relative group opacity-0 translate-y-10 blur-md transition-all duration-1000 ease-out"
          id="text-target"
        >
          <h1 className="relative z-10 text-4xl 2xl:max-w-7xl 2xl:text-6xl md:text-5xl font-bold text-white text-center leading-tight select-none max-w-5xl">
            Innovation is what happens when{' '}
            <span style={{ color: '#0092FD', textShadow: '0 0 15px rgba(0,146,253,0.2)' }}>
              design
            </span>
            ,{' '}
            <span style={{ color: '#0092FD', textShadow: '0 0 15px rgba(0,146,253,0.2)' }}>
              technology
            </span>
            , and{' '}
            <span style={{ color: '#0092FD', textShadow: '0 0 15px rgba(0,146,253,0.2)' }}>
              human curiosity
            </span>{' '}
            decide
            <br />
            <span className="block">to share a table.</span>
          </h1>

          <div
            ref={magnifierRef}
            id="magnifier"
            className="absolute inset-0 z-20 flex items-center justify-center bg-black pointer-events-none select-none overflow-hidden"
            style={{ clipPath: 'circle(0px at 0% 0%)' }}
          >
            <h1 className="text-4xl 2xl:max-w-7xl 2xl:text-6xl md:text-5xl font-bold text-white text-center leading-tight w-full max-w-5xl">
              Innovation is not just about invention; it is about practical application and creating
              a measurable impact.
            </h1>
          </div>

          <div
            ref={lensRef}
            id="lens"
            className="absolute pointer-events-none rounded-full border-2 border-[#0092FD] opacity-0 transition-opacity duration-300 z-[9999]"
            style={{
              width: '180px',
              height: '180px',
              boxShadow: '0 0 30px #0092FD, inset 0 0 20px #0092FD',
              background: 'rgba(0, 146, 253, 0.05)',
            }}
          />
        </div>
        <Link to="/about" className="innovation-about-link">
          <button className="innovation-about-btn primary-cta-btn bg-white text-[#0092FD] mt-20 px-8 py-3.5 text-[10px] 2xl:text-[14px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:shadow-[0_0_18px_4px_rgba(0,146,253,0.55)] active:scale-95">
            About Me
          </button>
        </Link>
        <div className="innovation-creativity-block w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-16 lg:px-24 2xl:px-32 mt-24 2xl:mt-32 text-left">
          <h3 className="text-white text-2xl 2xl:text-4xl font-bold mb-3 2xl:text-5xl">Draw a Creativity Card</h3>
          <p className="text-[#0092FD] text-base 2xl:text-xl font-light max-w-2xl 2xl:text-2xl">
            A small deck of ideas I keep coming back to — about creativity, clarity, and better thinking.
          </p>
        </div>
      </div>
    </section>
  )
}
