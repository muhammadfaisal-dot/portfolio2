import { useState, useRef, useCallback, useEffect } from 'react'
import { CARDS } from '../data/cardsData'
import { assetUrl } from '../lib/assetPath.js'

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function CardDeck() {
  const [deck, setDeck] = useState(() => shuffleArray(CARDS))
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const cardContainerRef = useRef(null)
  const deckImgRef = useRef(null)

  const currentCard = deck[currentIndex]

  // Preload all card images on mount
  useEffect(() => {
    CARDS.forEach((card) => {
      const frontImg = new Image()
      frontImg.src = card.front
      const backImg = new Image()
      backImg.src = card.back
    })
  }, [])

  const vibrateDeck = useCallback(() => {
    const el = deckImgRef.current
    if (!el) return
    el.classList.remove('animate-vibrate')
    void el.offsetWidth
    el.classList.add('animate-vibrate')
    setTimeout(() => el.classList.remove('animate-vibrate'), 450)
  }, [])

  const drawCard = useCallback(() => {
    vibrateDeck()
    // Force animation restart by removing and re-adding class
    const container = cardContainerRef.current
    if (container) {
      container.classList.remove('animate-fly')
      void container.offsetWidth // Force reflow
      container.classList.add('animate-fly')
    }
    setCurrentIndex((prev) => {
      const next = prev + 1
      if (next >= deck.length) {
        setDeck(shuffleArray(CARDS))
        return 0
      }
      return next
    })
    setIsFlipped(false)
  }, [deck.length, vibrateDeck])

  const shuffleDeck = useCallback(() => {
    vibrateDeck()
    const currentCardId = deck[currentIndex]?.id
    const newDeck = shuffleArray(CARDS)
    const newIndex = newDeck.findIndex((c) => c.id === currentCardId)
    setDeck(newDeck)
    setCurrentIndex(newIndex >= 0 ? newIndex : 0)
  }, [vibrateDeck, deck, currentIndex])

  return (
    <section id="card-deck-section" className="bg-black text-white font-sans 2xl:h-[70vh] h-[100vh] flex items-center justify-center p-4">
      <div className="max-w-6xl 2xl:max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="flex flex-col items-center gap-6">
          <div
            ref={deckImgRef}
            id="deckWrapper"
            className="relative cursor-pointer transition-transform active:scale-95"
            onClick={drawCard}
          >
            <div id="deckImg">
              <img
                src={assetUrl('assets/cards/deck-mockup.png')}
                alt="Deck"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <button
              id="drawBtn"
              onClick={drawCard}
              className="primary-cta-btn bg-white text-[#0092FD] px-8 py-3.5 text-[10px] 2xl:text-[14px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:shadow-[0_0_18px_4px_rgba(0,146,253,0.55)] active:scale-95"
            >
              draw another
            </button>
            <button
              id="shuffleBtn"
              onClick={shuffleDeck}
              className="primary-cta-btn bg-white text-[#0092FD] px-8 py-3.5 text-[10px] 2xl:text-[14px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:shadow-[0_0_18px_4px_rgba(0,146,253,0.55)] active:scale-95"
            >
              reshuffle
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div
            ref={cardContainerRef}
            id="cardContainer"
            className={`relative w-60 md:w-80 aspect-[2/3] perspective-1000 cursor-pointer animate-fly ${isFlipped ? 'is-flipped' : ''}`}
            onClick={() => setIsFlipped((f) => !f)}
          >
            <div className="card-inner relative w-full h-full">
              <div className="absolute inset-0 backface-hidden rounded-[22px] overflow-hidden shadow-2xl">
                <img
                  id="frontImg"
                  src={currentCard?.front}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="absolute inset-0 backface-hidden rounded-[22px] overflow-hidden shadow-2xl"
                style={{ transform: 'rotateY(180deg)' }}
              >
                <img
                  id="backImg"
                  src={currentCard?.back}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full max-w-xs opacity-50">
            <div className="h-px flex-1 bg-white/20" />
            <span className="text-[12px] lowercase tracking-[0.2em] whitespace-nowrap">
              Click to flip the card
            </span>
            <div className="h-px flex-1 bg-white/20" />
          </div>
        </div>
      </div>
    </section>
  )
}
