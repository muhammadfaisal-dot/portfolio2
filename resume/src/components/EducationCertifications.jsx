import { useEffect, useRef } from 'react'
import { CERTIFICATIONS } from '../data/resumeData'

export default function EducationCertifications() {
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
    <div id="resume-education" className="max-w-5xl mx-auto 2xl:max-w-7xl">
      <div className="h-[30vh] flex flex-col items-center justify-end pb-10">
        <h1 className="text-5xl font-bold tracking-widest">
          <span className="text-[#0092FD]">Education</span> & Certifications
        </h1>
      </div>

      <div className="mb-20">
        <div className="flex items-center gap-6 mb-2">
          <h2 className="text-2xl font-bold tracking-tight whitespace-nowrap">Education</h2>
        </div>

        <div
          ref={(el) => (revealRefs.current[0] = el)}
          className="glass-card reveal relative overflow-hidden rounded-xl p-8 md:p-12"
          onMouseEnter={(e) => e.currentTarget.classList.add('js-hover')}
          onMouseLeave={(e) => e.currentTarget.classList.remove('js-hover')}
        >
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#0092FD] opacity-10 rounded-full blur-[100px]" />
          <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
            <div className="w-20 h-20 bg-[#0092FD]/10 rounded-lg flex items-center justify-center border border-[#0092FD]/20">
              <i className="fa-solid fa-graduation-cap text-4xl text-[#0092FD]" />
            </div>
            <div className="text-center md:text-left">
              <span className="text-[#0092FD] font-bold tracking-[0.3em] text-[10px] uppercase">
                Academic Excellence
              </span>
              <h3 className="text-2xl font-black mt-2">Bachelor of Business Administration</h3>
              <p className="text-white text-sm mt-2 font-medium">
                Shaheed Zulfiqar Ali Bhutto Institute of Science and Technology
              </p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-6 mb-2">
          <h2 className="text-2xl font-bold tracking-tight whitespace-nowrap">Certifications</h2>
          <div className="w-full glow-line h-px bg-gradient-to-r from-transparent via-[#0092FD]/70 to-transparent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert, i) => (
            <div
              key={i}
              ref={(el) => (revealRefs.current[i + 1] = el)}
              className={`glass-card reveal p-8 rounded-xl flex items-center gap-6 ${cert.wide ? 'md:col-span-2 md:p-10 md:flex-row md:justify-start' : ''}`}
              onMouseEnter={(e) => e.currentTarget.classList.add('js-hover')}
              onMouseLeave={(e) => e.currentTarget.classList.remove('js-hover')}
            >
              <i className={`fa-solid ${cert.icon} text-3xl text-[#0092FD] opacity-80 shrink-0`} />
              <div className="overflow-hidden">
                <h4 className={`font-bold whitespace-nowrap ${cert.wide ? 'text-2xl' : 'text-xl'}`}>
                  {cert.title}
                </h4>
                <p className="text-white text-xs font-bold capitalize tracking-widest mt-1">
                  {cert.org}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
