import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { assetUrl } from '../lib/assetPath.js'

const TYPING_TEXTS = [
  "<span style='font-weight:700 !important'>Chaos into <span style='color:#0092FD;text-shadow:0 0 15px rgba(0,136,255,0.4);font-weight:700'>Clarity</span>.</span>",
  "<span style='font-weight:700 !important'>Problems into <span style='color:#0092FD;text-shadow:0 0 15px rgba(0,136,255,0.4);font-weight:700'>Profits</span>.</span>",
  "<span style='font-weight:700 !important'>Data into <span style='color:#0092FD;text-shadow:0 0 15px rgba(0,136,255,0.4);font-weight:700'>Decisions</span>.</span>",
  "<span style='font-weight:700 !important'>\u201CWhat if?\u201D into <span style='color:#0092FD;text-shadow:0 0 15px rgba(0,136,255,0.4);font-weight:700'>\u201CWhat is.\u201D</span></span>",
]

/* Bump this when replacing public/assets/img/nowlive.svg so browsers load the new file (SVGs are cached aggressively). */
const NOWLIVE_SVG_VERSION = '3'

const STAR_COUNT = 150
const CONNECTION_DIST = 120
const MOUSE_RADIUS = 150

class Star {
  constructor(canvas) {
    this.canvas = canvas
    this.init()
  }

  init() {
    this.x = Math.random() * this.canvas.width
    this.y = Math.random() * this.canvas.height
    this.size = Math.random() * 1.5 + 0.5
    this.vx = (Math.random() - 0.5) * 0.5
    this.vy = (Math.random() - 0.5) * 0.5
    const colors = [
      'rgba(255, 255, 255, 0.4)',
      'rgba(170, 221, 255, 0.4)',
      'rgba(255, 244, 204, 0.4)',
    ]
    this.color = colors[Math.floor(Math.random() * colors.length)]
  }

  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fillStyle = this.color
    ctx.fill()
  }

  update(ctx, mouse) {
    this.x += this.vx
    this.y += this.vy
    if (this.x < 0) this.x = this.canvas.width
    if (this.x > this.canvas.width) this.x = 0
    if (this.y < 0) this.y = this.canvas.height
    if (this.y > this.canvas.height) this.y = 0

    if (mouse.x != null) {
      const dx = mouse.x - this.x
      const dy = mouse.y - this.y
      const distance = Math.sqrt(dx * dx + dy * dy)
      if (distance < MOUSE_RADIUS) {
        const force = (MOUSE_RADIUS - distance) / MOUSE_RADIUS
        const directionX = dx / distance
        const directionY = dy / distance
        this.x -= directionX * force * 5
        this.y -= directionY * force * 5
      }
    }
  }
}

export default function HeroSection() {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: null, y: null })
  const starsRef = useRef([])
  const animationRef = useRef(null)

  const [typingHtml, setTypingHtml] = useState('')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const stars = []
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push(new Star(canvas))
    }
    starsRef.current = stars

    function connect() {
      const arr = starsRef.current
      for (let a = 0; a < arr.length; a++) {
        for (let b = a; b < arr.length; b++) {
          const dx = arr[a].x - arr[b].x
          const dy = arr[a].y - arr[b].y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < CONNECTION_DIST) {
            const opacity = 1 - distance / CONNECTION_DIST
            ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.1})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(arr[a].x, arr[a].y)
            ctx.lineTo(arr[b].x, arr[b].y)
            ctx.stroke()
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      starsRef.current.forEach((star) => {
        star.update(canvas, mouseRef.current)
        star.draw(ctx)
      })
      connect()
      animationRef.current = requestAnimationFrame(animate)
    }
    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      starsRef.current = []
      for (let i = 0; i < STAR_COUNT; i++) {
        starsRef.current.push(new Star(canvas))
      }
    }

    window.addEventListener('resize', handleResize)
    return () => {
      cancelAnimationFrame(animationRef.current)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.x, y: e.y }
    }
    const handleMouseLeave = () => {
      mouseRef.current = { x: null, y: null }
    }
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  useEffect(() => {
    let textIndex = 0
    let charIndex = 0
    let isDeleting = false

    function typeEffect() {
      const currentFullText = TYPING_TEXTS[textIndex]

      if (!isDeleting) {
        if (currentFullText.charAt(charIndex) === '<') {
          charIndex = currentFullText.indexOf('>', charIndex) + 1
        } else {
          charIndex++
        }
      } else {
        if (currentFullText.charAt(charIndex - 1) === '>') {
          charIndex = currentFullText.lastIndexOf('<', charIndex - 1)
        } else {
          charIndex--
        }
      }

      setTypingHtml(currentFullText.substring(0, charIndex))

      let currentSpeed = isDeleting ? 50 : 80
      if (!isDeleting && charIndex === currentFullText.length) {
        currentSpeed = 1200
        isDeleting = true
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false
        textIndex = (textIndex + 1) % TYPING_TEXTS.length
        currentSpeed = 500
      }

      setTimeout(typeEffect, currentSpeed)
    }
    typeEffect()
  }, [])

  return (
    <main className="relative h-screen w-full flex items-center justify-center overflow-hidden mt-10">
      <canvas ref={canvasRef} id="galaxy" className="absolute top-0 left-0 w-full h-screen -z-10" />
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none pr-52 min-h-screen overflow-visible">
        <img
          src={assetUrl('assets/img/hero-bg.png')}
          className="hero-bg-icon h-full min-h-screen w-auto max-w-full object-contain object-center -translate-y-16 md:-translate-y-28 scale-95 origin-center -translate-x-40 md:-translate-x-32 min-[1920px]:scale-90 min-[1920px]:-translate-x-[20rem] min-[1920px]:min-h-[110vh] min-[2560px]:min-h-[120vh]"
          alt=""
        />
        <div className="hero-bg-top-fade" aria-hidden />
      </div>
      <div className="absolute z-20 flex justify-center items-end pointer-events-none mr-20 hero-faisal-img">
        <div className="relative">
          <img src={assetUrl('assets/img/faisal-hero.png')} className="h-[65vh] min-[900px]:h-[70vh] min-[1080px]:h-[78vh] object-contain" alt="Faisal" />
          <div
            className="absolute inset-0 hero-faisal-black-overlay"
            aria-hidden
          />
        </div>
      </div>
      <div className="z-30 w-full flex flex-col hero-text-main">
        <div className="flex flex-col items-start justify-center mt-56 hero-text">
          <div className="relative inline-block">
            <h3 className="font-light text-white hero-text-fluid">
              Hi, I'm <span className="font-bold">Faisal</span>. I specialize in turning
            </h3>
            <Link
              to="/knowledge/iso-56001-explorer"
              className="hero-nowlive-link absolute -top-10 right-0 w-[14rem] md:w-[18rem] lg:w-[22rem] -translate-x-[2%] -translate-y-[20%] block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0092FD] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-lg"
              aria-label="Now live: open The ISO 56001 Explorer"
            >
              <img
                src={`${assetUrl('assets/img/nowlive.svg')}?v=${NOWLIVE_SVG_VERSION}`}
                alt=""
                className="w-full h-auto object-contain pointer-events-none"
              />
            </Link>
          </div>
          <h2 className="mt-2 leading-tight hero-text-fluid font-bold">
            <span dangerouslySetInnerHTML={{ __html: typingHtml }} />
            <span className="cursor1">|</span>
          </h2>
          <div className="flex items-center gap-5 mt-3 2xl:mt-8">
            <button
              onClick={() => {
                const el = document.getElementById('featured-projects')
                if (el) {
                  const offset = 120
                  const top = el.getBoundingClientRect().top + window.pageYOffset - offset
                  window.scrollTo({ top, behavior: 'smooth' })
                }
              }}
              className="primary-cta-btn hero-text-fluid bg-white text-[#0092FD] px-5 py-3 font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:shadow-[0_0_18px_4px_rgba(0,146,253,0.55)] active:scale-95"
            >
              See My Work
            </button>

            <Link
              to="/knowledge"
              className="primary-cta-btn hero-text-fluid bg-[#1a1a1a] text-white px-5 py-3.5 font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:shadow-[0_0_18px_4px_rgba(0,146,253,0.55)] active:scale-95 inline-block"
              aria-label="KNOWLEDGE SPACE"
            >
              KNOWLEDGE SPACE
            </Link>
          </div>
        </div>
        <div className="flex flex-col qoute-text -translate-y-3">
          <div className="flex items-start gap-3">
            <img src={assetUrl('assets/img/quote-icon.png')} alt="" className="w-14 h-14 2xl:w-16 2xl:h-16 shrink-0 -mt-7 2xl:-mt-8 object-contain self-start" />
            <div className="min-w-[280px] max-w-[90%]">
              <p className="text-white leading-snug pb-2 border-b-2 border-gray-800 quote-text-fluid">
                <span className="block"><span className="font-bold text-white tracking-tight">Innovation</span> is something</span>
                <span className="block whitespace-nowrap">different that has impact.</span>
              </p>
              <p className="font-light italic text-white pt-2 quote-text-author quote-author-fluid">
                — Scott D. Anthony
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
