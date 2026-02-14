import { useEffect, useState } from 'react'
import { assetUrl } from '../lib/assetPath.js'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 15
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setVisible(false)
            document.body.classList.remove('loading')
            onComplete?.()
          }, 500)
          return 100
        }
        return next
      })
    }, 100)
    return () => clearInterval(interval)
  }, [onComplete])

  useEffect(() => {
    document.body.classList.add('loading')
  }, [])

  if (!visible) return null

  return (
    <div
      id="loader"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black transition-opacity duration-700"
    >
      <div className="relative flex items-center justify-center">
        <div className="absolute w-24 h-24 border-t-2 border-r-2 border-[#0092FD] rounded-full animate-spin shadow-[0_0_15px_rgba(0,146,253,0.5)]" />
        <div className="relative z-10 animate-pulse">
          <img src={assetUrl('assets/img/faisal-logo.svg')} alt="Logo" className="w-12 h-12 object-contain" />
        </div>
      </div>
      <div className="mt-8 text-center">
        <p className="text-[10px] uppercase tracking-[0.4em] text-white font-bold">
          Innovating <span className="text-white">Chaos</span>
        </p>
        <div className="mt-2 w-38 h-[1px] bg-gray-800 relative overflow-hidden">
          <div
            id="progress-bar"
            className="absolute top-0 left-0 h-full bg-[#0092FD] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
