import { useCallback, useState } from 'react'
import { assetUrl } from '../lib/assetPath.js'

/**
 * Front/back SVG pair with 3D flip. Toggle via top-right control (arrow area on the artwork).
 */
export default function PrincipleFlipCard({ frontPath, backPath, flipLabel, flipBackLabel }) {
  const [flipped, setFlipped] = useState(false)

  const toggle = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setFlipped((v) => !v)
  }, [])

  return (
    <div className={`knowledge-iso-56002-flip-root${flipped ? ' is-flipped' : ''}`}>
      <div className="knowledge-iso-56002-flip-inner">
        <div className="knowledge-iso-56002-flip-face knowledge-iso-56002-flip-face--front">
          <img src={assetUrl(frontPath)} alt="" className="knowledge-iso-56002-principle-card-img" />
          <button
            type="button"
            className="knowledge-iso-56002-flip-trigger"
            onClick={toggle}
            aria-label={flipLabel || 'Show details'}
            aria-pressed={flipped}
          />
        </div>
        <div className="knowledge-iso-56002-flip-face knowledge-iso-56002-flip-face--back">
          <img src={assetUrl(backPath)} alt="" className="knowledge-iso-56002-principle-card-img" />
          <button
            type="button"
            className="knowledge-iso-56002-flip-trigger"
            onClick={toggle}
            aria-label={flipBackLabel || 'Show front'}
            aria-pressed={flipped}
          />
        </div>
      </div>
    </div>
  )
}
