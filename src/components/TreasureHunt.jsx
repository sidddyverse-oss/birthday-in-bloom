import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import confetti from 'canvas-confetti'
import { person, sender } from '../data/siteData'
import './TreasureHunt.css'

const STORAGE_KEY = 'happy-birthday-treasure-hunt-v1'
const HEARTS = {
  home: 'You make even an ordinary day feel like a celebration.',
  notes: 'Having a friend like you is one of life’s sweetest surprises.',
  scrapbook: 'Here’s to more laughs, little adventures, and memories together.',
}
const TOTAL_HEARTS = Object.keys(HEARTS).length
const TreasureHuntContext = createContext(null)

const readFoundHearts = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')
    return new Set(Array.isArray(saved) ? saved.filter((id) => Object.hasOwn(HEARTS, id)) : [])
  } catch {
    return new Set()
  }
}

const HeartIcon = ({ filled = true }) => (
  <svg className={filled ? 'is-filled' : ''} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      d="M20.8 4.9a5.5 5.5 0 0 0-7.8 0L12 6l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.2 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
)

export const TreasureHuntProvider = ({ children }) => {
  const [found, setFound] = useState(readFoundHearts)
  const [toast, setToast] = useState(null)
  const [showReward, setShowReward] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const findHeart = (id) => {
    if (!(id in HEARTS) || found.has(id)) return

    const next = new Set(found)
    next.add(id)
    setFound(next)

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]))
    } catch {
      // The hunt still works for the current visit if storage is unavailable.
    }

    window.clearTimeout(toastTimer.current)
    if (next.size === TOTAL_HEARTS) {
      setToast(null)
      setShowReward(true)
      confetti({
        particleCount: 100,
        spread: 82,
        startVelocity: 36,
        origin: { y: 0.68 },
        zIndex: 130,
        colors: ['#e98a94', '#d9b36c', '#8b0000', '#fff4df'],
      })
    } else {
      setToast({ note: HEARTS[id], count: next.size })
      toastTimer.current = window.setTimeout(() => setToast(null), 3600)
    }
  }

  return (
    <TreasureHuntContext.Provider value={{ found, findHeart, toast, showReward, setShowReward }}>
      {children}
    </TreasureHuntContext.Provider>
  )
}

const useTreasureHunt = () => {
  const context = useContext(TreasureHuntContext)
  if (!context) throw new Error('Treasure hunt components must be inside TreasureHuntProvider')
  return context
}

export const TreasureHeart = ({ id, className = '' }) => {
  const { found, findHeart } = useTreasureHunt()
  const isFound = found.has(id)

  return (
    <button
      className={`treasure-heart ${className}${isFound ? ' is-found' : ''}`}
      type="button"
      onClick={() => findHeart(id)}
      aria-label={isFound ? 'Heart found' : 'Find a hidden birthday heart'}
      aria-pressed={isFound}
      title={isFound ? 'Heart found' : 'A little heart is hiding here'}
    >
      <HeartIcon />
      {isFound && <span className="treasure-heart__check" aria-hidden="true">✓</span>}
    </button>
  )
}

export const TreasureHuntHUD = () => {
  const { found, toast, showReward, setShowReward } = useTreasureHunt()
  const complete = found.size === TOTAL_HEARTS

  useEffect(() => {
    if (!showReward) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setShowReward(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [showReward, setShowReward])

  return (
    <>
      <div
        className={`treasure-progress${complete ? ' is-complete' : ''}`}
        role="status"
        aria-live="polite"
        aria-label={`${found.size} of ${TOTAL_HEARTS} hidden hearts found`}
      >
        <span className="treasure-progress__hearts" aria-hidden="true">
          {Array.from({ length: TOTAL_HEARTS }, (_, index) => (
            <HeartIcon key={index} filled={index < found.size} />
          ))}
        </span>
        <span>{found.size}/{TOTAL_HEARTS}</span>
        {complete && (
          <button
            className="treasure-progress__reopen"
            type="button"
            onClick={() => setShowReward(true)}
            aria-label="Open your birthday surprise again"
          >
            Surprise
          </button>
        )}
      </div>

      {toast && (
        <div key={toast.count} className="treasure-toast" role="status" aria-live="polite">
          <span className="treasure-toast__heart" aria-hidden="true">♥</span>
          <span>{toast.note}</span>
          <small>{toast.count} of {TOTAL_HEARTS} hearts found</small>
        </div>
      )}

      {showReward && (
        <div className="treasure-overlay" onClick={() => setShowReward(false)}>
          <section
            className="treasure-reward"
            role="dialog"
            aria-modal="true"
            aria-labelledby="treasure-reward-title"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="treasure-reward__sparkle" aria-hidden="true">✦ ♥ ✦</span>
            <p className="treasure-reward__eyebrow">A little birthday surprise</p>
            <h2 id="treasure-reward-title">You found every heart!</h2>
            <p className="treasure-reward__message">
              Happy Birthday, {person.name}! You make life brighter just by being you.
              Here’s to many more laughs, memories, and adventures together.
            </p>
            <p className="treasure-reward__signature">With love, {sender.name}</p>
            <div className="treasure-reward__actions">
              <Link to="/love-letter" onClick={() => setShowReward(false)}>
                Read your letter
              </Link>
              <button type="button" onClick={() => setShowReward(false)}>Keep exploring</button>
            </div>
          </section>
        </div>
      )}
    </>
  )
}
