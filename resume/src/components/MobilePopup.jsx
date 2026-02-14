import { useState, useEffect } from 'react'

export default function MobilePopup() {
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    // Check if device is mobile (screen width < 768px)
    const checkMobile = () => {
      const isMobile = window.innerWidth < 768
      if (isMobile) {
        setShowPopup(true)
      }
    }

    checkMobile()
    
    // Listen for route changes to show popup again on navigation
    const handleRouteChange = () => {
      const isMobile = window.innerWidth < 768
      if (isMobile) {
        setShowPopup(true)
      }
    }
    
    window.addEventListener('popstate', handleRouteChange)
    
    return () => {
      window.removeEventListener('popstate', handleRouteChange)
    }
  }, [])

  const handleClose = () => {
    setShowPopup(false)
  }

  if (!showPopup) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl">
        <div className="text-5xl mb-4">💻</div>
        <h2 className="text-white text-xl font-bold mb-3">
          Better on Desktop
        </h2>
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          For the best experience, please view this portfolio on a laptop or desktop device.
        </p>
        <button
          onClick={handleClose}
          className="bg-white text-[#0092FD] px-6 py-3 text-sm font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:shadow-[0_0_18px_4px_rgba(0,146,253,0.55)] active:scale-95"
        >
          Continue Anyway
        </button>
      </div>
    </div>
  )
}
