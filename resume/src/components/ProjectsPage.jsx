import { useEffect, useRef } from 'react'
import { PROJECTS } from '../data/projectsData'
import Footer from './Footer'

export default function ProjectsPage() {
  const bgRef = useRef(null)
  const revealRefs = useRef([])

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
      <div
        className="bg-container fixed inset-0 -z-10 pointer-events-none"
        id="projects-bg-assets"
        ref={bgRef}
      />
      <div id="projects-page" className="max-w-6xl 2xl:max-w-7xl mx-auto px-6 py-20 relative">
        <section
          ref={(el) => (revealRefs.current[0] = el)}
          className="reveal text-center mt-20 mb-10"
        >
          <h1 className="text-6xl font-bold mb-4">
            Work in <span className="text-[#0092FD]">Innovation</span>
          </h1>
          <p className="text-white text-lg text-center">
            Not every project began with a clear solution.<br />
            Most began with constraints, ambiguity, and real-world consequences.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {PROJECTS.map((project, i) => (
            <div
              key={project.id}
              ref={(el) => (revealRefs.current[i + 1] = el)}
              className={`premium-card reveal ${project.featured ? 'md:col-span-2 featured-project-card' : ''} ${project.height}`}
            >
              <div className="glow-border" />
              <div className="projects-card-inner">
                <div
                  className="projects-card-image"
                  style={{ backgroundImage: `url('${project.image}')` }}
                />
                <div className="card-overlay" />
                <div className="projects-card-content">
                  {!project.empty && (
                    <>
                      {project.tag && (
                        <span className="text-[#0092FD] text-xs font-bold tracking-[4px] uppercase mb-3 block">
                          {project.tag}
                        </span>
                      )}
                      <h2 className="font-bold mb-6 whitespace-pre-line text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                        {project.title}
                      </h2>
                      {project.link && (
                        <div className="flex justify-end">
                          <a href={project.link}>
                            <button className="primary-cta-btn bg-white text-[#0092FD] mt-20 px-8 py-3.5 text-[10px] 2xl:text-[14px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:shadow-[0_0_18px_4px_rgba(0,146,253,0.55)] active:scale-95">
                              View Project
                            </button>
                          </a>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}
