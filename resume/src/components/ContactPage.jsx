import { useEffect, useRef } from 'react'
import Footer from './Footer'
import { assetUrl } from '../lib/assetPath.js'

const ROLES = [
  'Innovation Consultant / Innovation Strategy',
  'Innovation Manager / Innovation Program Lead',
  'Digital Transformation (Strategy / PMO / Delivery)',
  'Customer Experience (CX Strategy / Journey Design)',
  'Service Designer / Service Design Lead',
]

export default function ContactPage() {
  const revealRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active')
        })
      },
      { threshold: 0.1 }
    )
    revealRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
    <main id="contact-page" className="max-w-5xl 2xl:max-w-7xl mx-auto px-8 pt-20 pb-0">
      <section
        ref={(el) => (revealRefs.current[0] = el)}
        className="reveal text-center mt-32 mb-10"
      >
        <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-4">Send a signal.</h1>
        <p className="text-white text-2xl text-center max-w-4xl mx-auto">
          This page is the bridge between an idea and a plan. Drop your message — I'll help turn it
          into a direction.
        </p>
      </section>

      <header ref={(el) => (revealRefs.current[1] = el)} className="reveal mt-12">
        <p className="text-[#0092FD] font-bold text-2xl mb-1">No form. No friction.</p>
        <p className="text-white text-2xl">Let's avoid forms on a portfolio page. You can directly</p>
        <h1 className="text-[#0092FD] text-6xl md:text-7xl font-bold mt-2 mb-32">Pitch me the role</h1>
      </header>

      <section ref={(el) => (revealRefs.current[2] = el)} className="reveal relative max-w-fit mb-24">
        <div className="absolute -top-12 left-[145px] flex items-center pointer-events-none">
          <svg
            width="70"
            height="50"
            viewBox="0 0 50 35"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 30Q10 5 40 5"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M32 0L42 5L32 10"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-white text-sm font-medium whitespace-nowrap pb-7" style={{ fontFamily: 'sans-serif' }}>
            it's zero, not Awwh
          </span>
        </div>

        <div className="flex items-center gap-4 border-b border-gray-800 pb-3 mb-6 min-w-[350px]">
          <img src={assetUrl('assets/img/outlook.svg?v=2')} className="w-6 h-6 opacity-80" alt="Outlook" />
          <a
            href="mailto:mfaisal0@hotmail.com"
            className="text-3xl font-light tracking-tight hover:text-[#0092FD] transition-colors pl-2"
          >
            mfaisal<span className="font-bold">0</span>@hotmail.com
          </a>
        </div>

        <div className="flex items-center gap-4 border-b border-gray-800 pb-3 mb-6">
          <img src={assetUrl('assets/img/call-icon.svg')} className="w-6 h-6 opacity-80" alt="Phone" />
          <a href="tel:+966552512749" className="text-3xl font-light pl-2 hover:text-[#0092FD] transition-colors">
            +966 55 251 2749
          </a>
        </div>

        <div className="flex items-center gap-4 border-b border-gray-800 pb-3 min-w-[350px]">
          <img src={assetUrl('assets/img/linkedin.svg')} className="w-6 h-6 opacity-80" alt="LinkedIn" />
          <a
            href="https://www.linkedin.com/in/muh-faisal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl font-light tracking-tight hover:text-[#0092FD] transition-colors pl-2"
          >
            linkedin.com/in/muh-faisal
          </a>
        </div>
      </section>

      <div ref={(el) => (revealRefs.current[3] = el)} className="reveal mb-24">
        <h2 className="contact-glass-text contact-momentum-text text-5xl md:text-6xl font-bold text-center leading-none">
          If it's a role built for momentum — I'm listening.
        </h2>
      </div>

      <section ref={(el) => (revealRefs.current[4] = el)} className="reveal">
        <h3 className="text-[#0092FD] font-bold text-3xl mb-8">What I'm looking for?</h3>
        <ul className="space-y-5">
          {ROLES.map((role, i) => (
            <li
              key={i}
              className="flex items-center gap-4 text-2xl font-light text-white"
            >
              <span className="bullet-dot mt-1.5 shrink-0" />
              {role}
            </li>
          ))}
        </ul>
      </section>

      <div ref={(el) => (revealRefs.current[5] = el)} className="reveal mt-20 mb-0">
        <h2 className="contact-glass-text contact-momentum-text text-5xl md:text-6xl font-bold text-center leading-none">
          Less fluff.
          <br />
          More forward motion.
        </h2>
      </div>

    </main>
    <Footer />
  </>
  )
}
