import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { projectData } from '../data/projectData'
import { assetUrl } from '../lib/assetPath.js'

const PROJECT_IMAGES = [
  assetUrl('assets/img/housing-project.png'),
  assetUrl('assets/img/bank-project.png'),
  assetUrl('assets/img/go-green-project.png'),
]

export default function FeaturedProjects() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const switchProject = (index) => {
    if (index === currentIndex) return

    setCurrentIndex(index)

    const images = document.querySelectorAll('.project-image-wrapper')
    const textContainer = document.getElementById('text-content')

    gsap.to(images?.[currentIndex], {
      opacity: 0,
      filter: 'blur(10px)',
      duration: 0.5,
      ease: 'power2.inOut',
      onComplete: () => {
        images?.[currentIndex]?.style.removeProperty('transform')
      },
    })

    gsap.fromTo(
      images?.[index],
      { opacity: 0, filter: 'blur(10px)', visibility: 'visible' },
      {
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.7,
        ease: 'power2.out',
        delay: 0.1,
        onComplete: () => {
          images?.[index]?.style.removeProperty('transform')
        },
      }
    )

    if (textContainer) {
      gsap.to(textContainer, {
        opacity: 0,
        y: 10,
        duration: 0.2,
        onComplete: () => {
          gsap.fromTo(
            textContainer,
            { opacity: 0, y: -10 },
            { opacity: 1, y: 0, duration: 0.4 }
          )
        },
      })
    }
  }

  const proj = projectData[currentIndex]

  return (
    <section id="featured-projects" className="relative w-full px-16 lg:px-24 2xl:px-32 max-w-7xl 2xl:max-w-[1600px] mx-auto overflow-x-visible py-12 lg:py-16 2xl:py-20 flex flex-col">
      <div className="flex flex-col border-b border-white/10 pb-4 mb-6 lg:mb-8 featured-projects-header">
        <h2 className="text-2xl 2xl:text-4xl font-bold mb-4 2xl:mb-6">Featured Projects</h2>
        <div className="flex justify-start items-end gap-14 sm:gap-20 lg:gap-24 2xl:gap-28" id="tab-container">
          {projectData.map((p, i) => (
            <button
              key={i}
              onClick={() => switchProject(i)}
              className={`tab-btn relative pb-3 text-[10px] 2xl:text-[14px] font-semibold text-white hover:text-white transition-all whitespace-nowrap ${
                i === currentIndex ? 'active' : ''
              }`}
            >
              {p.title.replace(/<br\s*\/?>/gi, ' ')}
              <div className="tab-underline" />
            </button>
          ))}
          <Link
            to="/projects"
            className="group pb-3 flex-shrink-0 ml-auto text-[#0092FD] text-xs 2xl:text-[15px] font-medium hover:text-[#0092FD] transition-colors inline-flex items-center gap-1.5"
          >
            View All Projects
            <svg
              className="view-all-arrow w-4 h-4 2xl:w-5 2xl:h-5 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ease-out flex-shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(760px,1fr)_1fr] gap-8 lg:gap-12 2xl:gap-16 items-end overflow-visible featured-projects-content">
        <div className="relative h-full flex items-center overflow-visible">
          <div id="text-content" className="w-full overflow-visible">
            <div className="project-text w-full">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl 2xl:text-5xl font-light leading-tight mb-6 text-white whitespace-nowrap">
                {proj.title.replace(/<br\s*\/?>/gi, ' ')}
              </h3>
              <p className="text-white text-sm 2xl:text-base max-w-lg mb-8 leading-relaxed font-light">
                {proj.desc.split('\n').map((line, i, arr) => (
                  <span key={i}>
                    {line}
                    {i < arr.length - 1 && <br />}
                  </span>
                ))}
              </p>
              <a href={proj.link}>
                <button className="primary-cta-btn bg-white text-[#0092FD] px-8 py-3.5 text-[10px] 2xl:text-[14px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:shadow-[0_0_18px_4px_rgba(0,146,253,0.55)] active:scale-95">
                  Full Case Study
                </button>
              </a>
            </div>
          </div>
        </div>

        <div className="relative h-full flex items-center justify-center perspective-1000">
          <div className="relative w-full h-[300px] lg:h-[380px] featured-projects-image-container">
            {PROJECT_IMAGES.map((src, i) => (
              <div
                key={i}
                className={`project-image-wrapper shadow-2xl ${i === currentIndex ? 'active' : ''}`}
              >
                <img src={src} alt={`Project ${i + 1}`} />
              </div>
            ))}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#0092FD]/10 blur-[80px] rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
