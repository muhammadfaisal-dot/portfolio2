import { useRef, useEffect, useCallback, useState } from 'react'
import { ideas } from '../data/ideas'
import { assetUrl } from '../lib/assetPath.js'

let audioCtx = null

function playSound(freq, duration, vol) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)()
    
    // If suspended, resume and then play
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().then(() => {
        // Now play the sound after resume completes
        try {
          const osc = audioCtx.createOscillator()
          const gain = audioCtx.createGain()
          osc.type = 'sine'
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime)
          gain.gain.setValueAtTime(vol, audioCtx.currentTime)
          osc.connect(gain)
          gain.connect(audioCtx.destination)
          osc.start()
          osc.stop(audioCtx.currentTime + duration)
        } catch (e) {}
      })
    } else {
      // Already running, play immediately
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime)
      gain.gain.setValueAtTime(vol, audioCtx.currentTime)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + duration)
    }
  } catch (e) {
    // Silently fail
  }
}

const MAX_MOVE = 26

function clampToCircle(x, y, radius) {
  const d = Math.hypot(x, y)
  if (d <= radius) return { x, y }
  const s = radius / d
  return { x: x * s, y: y * s }
}

// Shuffle array using Fisher-Yates algorithm
function shuffleArray(arr) {
  const shuffled = [...arr]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export default function InnovatorBot() {
  const botRef = useRef(null)
  const eyesRef = useRef(null)
  const eyeLRef = useRef(null)
  const eyeRRef = useRef(null)
  const ideaTextRef = useRef(null)
  const typingTimerRef = useRef(null)
  const initialDelayRef = useRef(null)
  const typingRunRef = useRef(0)
  const currentPosRef = useRef({ x: 0, y: 0 })
  const targetPosRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)
  const shuffledIdeasRef = useRef(shuffleArray(ideas))
  const ideaIndexRef = useRef(0)
  const [showHoverMe, setShowHoverMe] = useState(true)
  
  // Initialize audio on first click anywhere on the page
  useEffect(() => {
    const initAudio = () => {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)()
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume()
      }
      document.removeEventListener('click', initAudio)
    }
    document.addEventListener('click', initAudio)
    return () => document.removeEventListener('click', initAudio)
  }, [])

  const getNextIdea = useCallback(() => {
    const idea = shuffledIdeasRef.current[ideaIndexRef.current]
    ideaIndexRef.current++
    if (ideaIndexRef.current >= shuffledIdeasRef.current.length) {
      shuffledIdeasRef.current = shuffleArray(ideas)
      ideaIndexRef.current = 0
    }
    return idea
  }, [])

  const startTyping = useCallback(() => {
    if (!ideaTextRef.current) return
    setShowHoverMe(false)
    clearTimeout(typingTimerRef.current)
    clearTimeout(initialDelayRef.current)
    typingRunRef.current += 1
    const thisRun = typingRunRef.current
    ideaTextRef.current.innerText = ''
    
    playSound(600, 0.1, 0.1)
    setTimeout(() => playSound(900, 0.2, 0.1), 100)

    const fullText = getNextIdea()
    let index = 0

    initialDelayRef.current = setTimeout(() => {
      if (thisRun !== typingRunRef.current) return
      function typeNextChar() {
        if (thisRun !== typingRunRef.current) return
        if (index < fullText.length && ideaTextRef.current) {
          ideaTextRef.current.innerText += fullText.charAt(index)
          playSound(150, 0.02, 0.05)
          index++
          typingTimerRef.current = setTimeout(typeNextChar, 50)
        }
      }
      typeNextChar()
    }, 800)
  }, [getNextIdea])

  useEffect(() => {
    const bot = botRef.current
    const eyes = eyesRef.current
    const eyeL = eyeLRef.current
    const eyeR = eyeRRef.current
    if (!bot || !eyes) return

    const updateTarget = (clientX, clientY) => {
      const r = bot.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const nx = (clientX - cx) / (r.width / 2)
      const ny = (clientY - cy) / (r.height / 2)
      let x = nx * MAX_MOVE
      let y = ny * (MAX_MOVE * 0.95)
      const clamped = clampToCircle(x, y, MAX_MOVE)
      targetPosRef.current = { x: clamped.x, y: clamped.y }
    }

    const FOLLOW_SPEED = 0.48

    const tick = () => {
      const current = currentPosRef.current
      const target = targetPosRef.current
      current.x += (target.x - current.x) * FOLLOW_SPEED
      current.y += (target.y - current.y) * FOLLOW_SPEED
      if (eyes) {
        eyes.style.transform = `translate(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px)`
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    const handleMouseMove = (e) => updateTarget(e.clientX, e.clientY)
    const handleMouseLeave = () => {
      targetPosRef.current = { x: 0, y: 0 }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)

    const blinkOnce = () => {
      if (!eyeL || !eyeR) return
      eyeL.classList.remove('chotu-blink')
      eyeR.classList.remove('chotu-blink')
      void eyeL.offsetWidth
      void eyeR.offsetWidth
      eyeL.classList.add('chotu-blink')
      eyeR.classList.add('chotu-blink')
    }

    const blinkLoop = () => {
      const next = Math.random() * 3300 + 2200
      setTimeout(() => {
        const doubleBlink = Math.random() < 0.18
        blinkOnce()
        if (doubleBlink) setTimeout(blinkOnce, 180)
        blinkLoop()
      }, next)
    }
    blinkLoop()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      clearTimeout(typingTimerRef.current)
      clearTimeout(initialDelayRef.current)
    }
  }, [])

  return (
    <div
      id="innovator-bot"
      className="chotu-bot-wrap floating"
      onMouseEnter={startTyping}
    >
      {showHoverMe && (
        <div className="hover-me-text">Hover Me!</div>
      )}
      <div id="chat-bubble" className="innovator-chat-bubble">
        <span ref={ideaTextRef} id="idea-text" />
        <span className="cursor" />
      </div>
      <div ref={botRef} className="chotu-bot" id="chotuBot">
        <img
          className="chotu-orb-img"
          src={assetUrl('assets/img/orb_no_eyes_transparent_4096_v2.png')}
          alt="Chotu"
        />
        <div className="chotu-inner-vignette" />
        <div className="chotu-face">
          <div ref={eyesRef} className="chotu-eyes" id="chotuEyes">
            <div ref={eyeLRef} className="chotu-eye" id="eyeL" />
            <div ref={eyeRRef} className="chotu-eye" id="eyeR" />
          </div>
        </div>
      </div>
    </div>
  )
}
