import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { JOURNEY_STEPS } from '../data/resumeData'
import { assetUrl } from '../lib/assetPath.js'

gsap.registerPlugin(ScrollTrigger)

export default function WorkJourney() {
  const wrapperRef = useRef(null)
  const carRef = useRef(null)
  const carImgRef = useRef(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const car = carRef.current
    const carImg = carImgRef.current
    if (!wrapper || !car || !carImg) return

    gsap.to(car, {
      scrollTrigger: {
        trigger: wrapper,
        start: 'top 40%',
        end: 'bottom 80%',
        scrub: 1,
        onUpdate: (self) => {
          carImg.style.transform = self.direction === 1 ? 'rotate(0deg)' : 'rotate(180deg)'
        },
      },
      top: '90%',
      ease: 'none',
    })

    const steps = wrapper.querySelectorAll('.journey-step')
    steps.forEach((step) => {
      const pin = step.querySelector('.dashed-pin')
      const circle = step.querySelector('.pin-circle')
      const card = step.querySelector('.content-card')
      const tree = step.querySelector('.step-tree')
      const date = step.querySelector('.date-text')
      if (!pin || !circle || !card || !tree || !date) return

      gsap
        .timeline({
          scrollTrigger: {
            trigger: step,
            start: 'top 300px',
            end: 'bottom 50%',
            toggleActions: 'play reverse play reverse',
          },
        })
        .to(pin, { width: '50px', duration: 0.3 })
        .to(circle, { scale: 1, left: 'calc(70% + 50px)', duration: 0.2 }, '-=0.1')
        .to(card, { className: 'content-card active-card', duration: 0.4 }, '-=0.2')
        .to(date, { color: '#fff', duration: 0.3 }, '-=0.4')
        .to(tree, { className: 'step-tree active-tree', duration: 0.4 }, '-=0.4')
    })

    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  return (
    <section id="resume-journey" className="text-white 2xl:pl-40 overflow-hidden flex items-center justify-center mt-20">
      <div ref={wrapperRef} className="relative w-full max-w-5xl 2xl:max-w-7xl" id="journey-wrapper">
        <div className="journey-title-wrap absolute left-10 top-0 z-10">
          <h1 className="text-4xl font-bold tracking-tight mb-40">
            Where i have Built <span className="text-[#0092FD]">Impact</span>
          </h1>
        </div>

        <div className="road-container-left" />

        <div ref={carRef} id="car" className="absolute left-[130px] top-[100px] -translate-x-1/2 -translate-y-1/2 z-[100]">
          <img ref={carImgRef} id="car-img" src={assetUrl('assets/img/journey_car.png')} alt="car" className="w-[45px] transition-transform duration-400" />
        </div>

        <div className="space-y-40 pt-52">
          {JOURNEY_STEPS.map((step, i) => (
            <div
              key={i}
              className={`journey-step relative grid grid-cols-[100px_60px_150px_1fr] 2xl:grid-cols-[100px_60px_150px_1fr] items-start ${i > 0 ? 'pt-14' : ''}`}
            >
              <div className="flex justify-center mt-10">
                <img src={assetUrl('assets/img/trees.png')} alt="" className="step-tree w-16 h-16 object-contain" />
              </div>

              <div className="relative h-full flex justify-center mt-14">
                <div className="dashed-pin" />
                <div className="pin-circle" />
              </div>

              <div className="pl-12 mt-10">
                <span className="text-white font-bold text-sm date-text whitespace-pre-line">{step.date}</span>
              </div>

              <div>
                <div
                  className="content-card"
                  onMouseEnter={(e) => e.currentTarget.classList.add('js-hover')}
                  onMouseLeave={(e) => e.currentTarget.classList.remove('js-hover')}
                >
                  <h2 className="text-3xl font-bold mb-1">{step.title}</h2>
                  <p className="text-[#0092FD] font-semibold text-lg mb-4">{step.company}</p>
                  <div className="space-y-3">
                    {step.bullets.map((bullet, j) => (
                      <div key={j} className="bullet-item flex items-start gap-3">
                        <div className="bullet-dot mt-2 shrink-0" />
                        <p className="text-white text-sm">{bullet}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
