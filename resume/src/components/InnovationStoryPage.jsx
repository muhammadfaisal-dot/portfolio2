import { Link, useNavigate } from 'react-router-dom'
import Footer from './Footer'
import CasefileReveal from './CasefileReveal'

export default function InnovationStoryPage() {
  const navigate = useNavigate()
  const goToContact = () => {
    navigate('/about', { state: { redirectToContact: true }, replace: true })
  }
  return (
    <section id="innovation-story-page" className="innovation-story-page">
      {/* Casefile: left = matchstick/fuel/striker, right = casefile image */}
      <CasefileReveal idPrefix="story" className="innovation-story-casefile-wrap" />

      <article className="innovation-story-content">
        <h1 className="innovation-story-title">How I found Innovation?</h1>

        <div className="innovation-story-body">
          <p>I studied Business Administration.</p>
          <p>But I was never just a business student.</p>
          <p>
            While others were optimizing models, I was drawing characters,
            sketching faces, and visualizing ideas. Not as art for art's
            sake—but as a way to think.
          </p>
          <p className="innovation-story-highlight innovation-story-highlight-center">
            For me, creativity was never decoration.
          </p>
          <p>
            It was the instinct to see connections early, to imagine what
            doesn&apos;t exist yet, and to make sense of chaos before it becomes
            obvious to everyone else.
          </p>
          <p className="innovation-story-tight">Then came a hackathon at the State Bank of Pakistan.</p>
          <p>
            I didn&apos;t just build what was required.
            <br />
            I designed what could be. Something extra.
            <br />
            Something clearer. Something human.
          </p>
          <p className="innovation-story-highlight innovation-story-highlight-center">It won.</p>
          <p>
            More importantly, a leader noticed—not the output, but the thinking
            behind it. He asked a simple question:
          </p>
          <p className="innovation-story-highlight innovation-story-highlight-center">
            &ldquo;Do you want to learn design thinking?&rdquo;
          </p>
          <p>That question changed everything.</p>
          <p className="innovation-story-break innovation-story-no-space-above">
            I learned design thinking, not as a framework—but as a discipline.
            <br />
            Soon after, I helped build an innovation lab in the financial sector.
          </p>
          <p className="innovation-story-break">
            I worked on service design.
            <br />
            I observed systems.
            <br />
            I saw how decisions are made—and where they break.
          </p>
          <p>
            Over time, something clicked.
            <br />
            Innovation isn&apos;t creativity. And it isn&apos;t business.
          </p>
        </div>

        <div className="innovation-story-cta">
          <p>
            Innovation is what happens when creativity meets constraints, when ideas
            <br />
            survive execution, and when design, business, and human behavior align.
          </p>
        </div>

        <p className="innovation-story-career innovation-story-break">
          I didn&apos;t switch careers.
          <br />
          I merged them.
        </p>

        <div className="innovation-story-vision">
          <p>
            Creativity gave me vision.
            <br />
            Business gave me structure.
            <br />
            Design gave me method.
          </p>
        </div>

        <p className="innovation-story-career">
          Innovation became the space where all three could finally work together.
        </p>

        <div className="innovation-story-fair">
          <p>
            Don&apos;t feel like reading all that?
            <br />
            Fair. I tell this story better in person.
          </p>
        </div>

        <div className="innovation-story-btn-wrap">
          <button type="button" onClick={goToContact} className="innovation-story-btn">
            PROCEED TO CONTACT
          </button>
        </div>

        <p className="innovation-story-philosophy">
          Anyone can design ideas.
          <br />
          Few design outcomes.
        </p>
      </article>

      <Footer />
    </section>
  )
}
