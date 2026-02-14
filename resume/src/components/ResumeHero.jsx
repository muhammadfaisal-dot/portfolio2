import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { assetUrl } from '../lib/assetPath.js'

gsap.registerPlugin(ScrollTrigger)

export default function ResumeHero() {
  const bgRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const icons = [
      '<circle cx="12" cy="12" r="8" fill="currentColor"/>',
      '<path d="M12 2L15 9H22L16 14L18 21L12 17L6 21L8 14L2 9H9L12 2Z" fill="currentColor"/>',
      '<path d="M9 21H15M12 2C8 2 5 5 5 9C5 11 6 13 8 14V17H16V14C18 13 19 11 19 9C19 5 16 2 12 2Z" fill="none" stroke="currentColor" stroke-width="2"/>',
    ]
    const bg = bgRef.current
    if (!bg) return
    for (let i = 0; i < 30; i++) {
      const div = document.createElement('div')
      div.className = 'obj'
      div.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24">${icons[Math.floor(Math.random() * icons.length)]}</svg>`
      div.style.left = Math.random() * 100 + 'vw'
      div.style.top = Math.random() * 100 + 'vh'
      div.style.animationDuration = (Math.random() * 15 + 12) + 's'
      div.style.animationDelay = -(Math.random() * 20) + 's'
      bg.appendChild(div)
    }
    return () => { while (bg.firstChild) bg.removeChild(bg.firstChild) }
  }, [])

  useEffect(() => {
    const el = textRef.current
    if (!el) return
    const raw = el.innerText
    const lines = raw.split(/\n/)
    const html = lines
      .map((line) =>
        line
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .map((w) => `<span class="resume-word inline-block">${w}</span>`)
          .join(' ')
      )
      .join('<br />')
    el.innerHTML = html
    gsap.from('.resume-word', {
      scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' },
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.05,
      ease: 'power2.out',
    })
  }, [])

  return (
    <>
      <div className="bg-container fixed inset-0 -z-10 pointer-events-none" id="bg-assets" ref={bgRef} />
      <main id="resume-hero" className="container mx-auto max-w-5xl 2xl:max-w-7xl 2xl:pl-40 flex flex-col md:flex-row items-center gap-10 relative z-10 mt-20 py-12">
        <div className="w-full md:w-1/3 flex justify-center -translate-x-8 md:-translate-x-16">
          <div className="pop-out-card">
            <div className="card-inner1">
              <img
                src={assetUrl('assets/img/faisal-about.png')}
                alt="M Faisal"
                className="faisal-image"
              />
              <div className="content-overlay">
                <h1 className="text-4xl text-left font-bold tracking-tight">M Faisal</h1>
                <p className="resume-hero-subtitle-text text-base text-left tracking-tight">
                  Innovation & CX Consultant
                </p>
                <div className="flex gap-3 mb-2 mt-4">
                  <Link to="/contact">
                    <button className="primary-cta-btn bg-white text-[#0092FD] px-4 py-3 text-[12px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:shadow-[0_0_18px_4px_rgba(0,146,253,0.55)] active:scale-95">
                      CONTACT ME
                    </button>
                  </Link>
                  <a href={assetUrl('assets/pdf/Faisal Profile.pdf')} download="Faisal Profile.pdf">
                    <button className="primary-cta-btn bg-white text-[#0092FD] px-4 py-3 text-[12px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:shadow-[0_0_18px_4px_rgba(0,146,253,0.55)] active:scale-95">
                      ↓ DOWNLOAD CV
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full md:w-2/3 text-center md:text-left mt-20 resume-hero-intro -translate-x-4 md:-translate-x-8">
          <p
            ref={textRef}
            className="resume-hero-title text-2xl md:text-3xl lg:text-4xl font-bold leading-relaxed text-white whitespace-pre-line"
            style={{ lineHeight: '45px' }}
          >
            {`Innovation consultant &\ncustomer experience expert`}
          </p>
          <p className="resume-hero-subtitle text-[26px] font-light text-[#0092FD] mt-2 whitespace-pre-line">
            {`blending design, strategy & technology\nto deliver impact at scale`}
          </p>
          <div className="resume-hero-logos flex flex-wrap justify-center md:justify-start items-center gap-8 pt-8">
            <div className="resume-logo-item w-24 h-24 md:w-32 md:h-32 rounded-full bg-slate-800/20 backdrop-blur-sm flex items-center justify-center p-2">
              <img src={assetUrl('assets/img/cspo-logo.png')} alt="CSPO" className="w-full h-full object-contain" />
            </div>
            <div className="resume-logo-item w-24 h-24 md:w-32 md:h-32 rounded-full bg-slate-800/20 backdrop-blur-sm flex items-center justify-center p-2">
              <img src={assetUrl('assets/img/ibm-logo.png')} alt="IBM" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
