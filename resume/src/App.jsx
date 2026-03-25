import { useState, useEffect, Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Loader from './components/Loader'
import Header from './components/Header'
import InnovatorBot from './components/InnovatorBot'
import HeroSection from './components/HeroSection'
import SkillsPills from './components/SkillsPills'
import FeaturedProjects from './components/FeaturedProjects'
import InnovationSection from './components/InnovationSection'
import CardDeck from './components/CardDeck'
import Footer from './components/Footer'
import MobilePopup from './components/MobilePopup'

const ResumePage = lazy(() => import('./components/ResumePage'))
const ProjectsPage = lazy(() => import('./components/ProjectsPage'))
const AboutPage = lazy(() => import('./components/AboutPage'))
const ContactPage = lazy(() => import('./components/ContactPage'))
const InnovationStoryPage = lazy(() => import('./components/InnovationStoryPage'))
const KnowledgeHomePage = lazy(() => import('./components/KnowledgeHomePage'))
const Iso56002Page = lazy(() => import('./components/Iso56002Page'))
const Iso56001ExplorerPage = lazy(() => import('./components/Iso56001ExplorerPage'))

function HomePage() {
  return (
    <>
      <HeroSection />
      <SkillsPills />
      <FeaturedProjects />
      <InnovationSection />
      <CardDeck />
      <Footer />
    </>
  )
}

function AppContent() {
  const [loaderDone, setLoaderDone] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const isKnowledgePage =
    location.pathname.startsWith('/knowledge') || location.pathname === '/story'

  const handleLogoClick = (e) => {
    e.preventDefault()
    setLoaderDone(false)
    navigate('/')
  }

  return (
    <>
      <ScrollToTop />
      {!loaderDone && <Loader onComplete={() => setLoaderDone(true)} />}
      <Header onLogoClick={handleLogoClick} />
      {!isKnowledgePage && <InnovatorBot />}
      <main>
        <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/knowledge/iso-56001" element={<InnovationStoryPage />} />
            <Route path="/knowledge/iso-56001-explorer" element={<Iso56001ExplorerPage />} />
            <Route path="/knowledge/iso-56002" element={<Iso56002Page />} />
            <Route path="/knowledge/iso-56000" element={<InnovationStoryPage />} />
            <Route path="/knowledge" element={<KnowledgeHomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/story" element={<InnovationStoryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>
    </>
  )
}

function App() {
  useEffect(() => {
    // Handle legacy hash URLs (e.g., #/about -> /about)
    const hash = window.location.hash
    if (hash && hash.startsWith('#/')) {
      const path = hash.slice(1) // Remove the '#' to get '/about'
      window.history.replaceState(null, '', path)
      window.location.reload()
    }
  }, [])

  useEffect(() => {
    const preventContextMenu = (e) => e.preventDefault()
    const preventKeys = (e) => {
      if (e.ctrlKey && [67, 85, 83, 73].includes(e.keyCode)) {
        e.preventDefault()
      }
    }
    document.addEventListener('contextmenu', preventContextMenu)
    document.onkeydown = preventKeys
    return () => {
      document.removeEventListener('contextmenu', preventContextMenu)
      document.onkeydown = null
    }
  }, [])

  const basename = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, '')
  return (
    <BrowserRouter basename={basename}>
      <MobilePopup />
      <AppContent />
    </BrowserRouter>
  )
}

export default App
