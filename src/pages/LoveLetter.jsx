import { useRef, useState } from 'react'
import { Link } from 'react-router'
import heartArtwork from '../assets/heart.png'
import { TreasureHeart } from '../components/TreasureHunt'
import { loveNotes, person, sender } from '../data/siteData'

// Fixed visual values — not personal data.
const FALLING_HEART_COUNT = 12
const FALLING_HEART_OFFSETS = [
  '1%', '10%', '20%', '30%', '40%', '50%',
  '60%', '70%', '80%', '90%', '15%', '75%',
]
const NOTE_SCATTER = [
  [0, 0], [-10, -13], [12, -6], [-14, 7], [10, 14],
]

const LoveLetter = () => {
  const [openEnvelope, setOpenEnvelope] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [letters, setLetters] = useState(() => loveNotes.map((msg, index) => ({
    id: index + 1,
    name: sender.name,
    msg,
  })))
  const zIndexCounter = useRef(40)

  const handleDragStart = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    if (event.target.closest('button, a, input, textarea')) return

    const letterEl = event.currentTarget
    const rect = letterEl.getBoundingClientRect()
    const offsetX = event.clientX - rect.left
    const offsetY = event.clientY - rect.top
    const startLeft = rect.left
    const startTop = rect.top

    letterEl.style.transform = 'none'
    letterEl.style.position = 'fixed'
    letterEl.style.left = `${startLeft}px`
    letterEl.style.top = `${startTop}px`
    letterEl.style.margin = '0'
    letterEl.style.zIndex = String(zIndexCounter.current)
    zIndexCounter.current += 1

    const onPointerMove = (moveEvent) => {
      const maxX = Math.max(8, window.innerWidth - rect.width - 8)
      const maxY = Math.max(64, window.innerHeight - rect.height - 84)
      const nextX = Math.min(maxX, Math.max(8, moveEvent.clientX - offsetX))
      const nextY = Math.min(maxY, Math.max(64, moveEvent.clientY - offsetY))
      letterEl.style.left = `${nextX}px`
      letterEl.style.top = `${nextY}px`
    }

    const onPointerUp = () => {
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('pointercancel', onPointerUp)
    }

    document.addEventListener('pointermove', onPointerMove)
    document.addEventListener('pointerup', onPointerUp)
    document.addEventListener('pointercancel', onPointerUp)
  }

  const handleCloseLetter = (id) => {
    setLetters((previous) => {
      const next = previous.filter((letter) => letter.id !== id)
      setActiveIndex((idx) => (next.length === 0 ? 0 : Math.min(idx, next.length - 1)))
      return next
    })
  }

  const showPrev = () => {
    if (letters.length === 0) return
    setActiveIndex((idx) => (idx - 1 + letters.length) % letters.length)
  }

  const showNext = () => {
    if (letters.length === 0) return
    setActiveIndex((idx) => (idx + 1) % letters.length)
  }

  const resetNotes = () => {
    setLetters(loveNotes.map((msg, index) => ({
      id: index + 1,
      name: sender.name,
      msg,
    })))
    setActiveIndex(0)
  }

  return (
    <main className="munna bg-[#8b0000] h-screen w-full overflow-hidden">
      <nav className="munna love-top-bar" aria-label="Notes navigation">
        <Link to="/" className="munna love-nav-pill">
          <span aria-hidden="true">←</span> Back home
        </Link>
        <Link to="/scrapbook" className="munna love-nav-pill">
          Scrapbook <span aria-hidden="true">→</span>
        </Link>
      </nav>

      <section className="munna cssletter z-10">
        <div className={`envelope ${openEnvelope ? 'active' : ''}`}>
          <button
            type="button"
            className="munna heart"
            id="openEnvelope"
            aria-label={`Open ${sender.name}'s notes for ${person.name}`}
            onClick={() => setOpenEnvelope(true)}
          >
            <span className="munna heart-text">Open</span>
          </button>
          <div className="munna envelope-flap text-black relative">
            <div className="munna envelope-flap-label absolute left-1/2 top-[20%] -translate-x-1/2 flex items-center justify-center flex-col md:gap-y-2">
              <span className="munna font-sriracha md:text-2xl text-lg whitespace-nowrap">Birthday Notes</span>
              <span className="munna font-dancingScript md:text-3xl text-xl whitespace-nowrap">Dear {person.name}</span>
            </div>
          </div>
          <div className="munna envelope-folds">
            <div className="munna envelope-left"></div>
            <div className="munna envelope-right"></div>
            <div className="munna envelope-bottom"></div>
          </div>
        </div>

        <div className="munna letters">
          {letters.map((letter, idx) => {
            const isActive = idx === activeIndex
            return (
              <blockquote
                key={letter.id}
                className={`munna letter center ${isActive ? 'is-active-note' : 'is-stacked-note'}`}
                tabIndex={isActive ? 0 : -1}
                aria-label={`Note ${idx + 1} of ${letters.length} from ${letter.name}`}
                style={{
                  '--scatter-x': `${NOTE_SCATTER[idx % NOTE_SCATTER.length][0]}px`,
                  '--scatter-y': `${NOTE_SCATTER[idx % NOTE_SCATTER.length][1]}vh`,
                  '--scatter-rotate': `${(idx % 5) - 2}deg`,
                  zIndex: isActive ? 40 : 20 + idx,
                }}
                onPointerDown={(event) => {
                  setActiveIndex(idx)
                  handleDragStart(event)
                }}
              >
                <button
                  type="button"
                  className="munna closeLetter"
                  title={`Dismiss note ${idx + 1}`}
                  aria-label={`Dismiss note ${idx + 1}`}
                  onClick={() => handleCloseLetter(letter.id)}
                >
                  ×
                </button>
                <p>{letter.msg}</p>
                <cite>— {letter.name}</cite>
              </blockquote>
            )
          })}
        </div>

        {openEnvelope && (
          <div className="munna love-controls" role="group" aria-label="Browse birthday notes">
            {letters.length > 0 ? (
              <>
                <button type="button" className="munna love-ctrl-btn" onClick={showPrev}>
                  ← Prev
                </button>
                <span className="munna love-ctrl-count">
                  {activeIndex + 1} / {letters.length}
                </span>
                <button type="button" className="munna love-ctrl-btn" onClick={showNext}>
                  Next →
                </button>
              </>
            ) : (
              <button type="button" className="munna love-ctrl-btn" onClick={resetNotes}>
                Read notes again
              </button>
            )}
          </div>
        )}
      </section>

      <TreasureHeart id="notes" className="treasure-heart--notes" />
      <div className="munna heart-container absolute bottom-[12%] md:right-20 right-4 -rotate-12" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="munna heartBeating md:w-[140px] w-[72px] h-auto">
          <path
            d="M471.7 73.6c-54.5-46.4-136-38.3-186.4 15.8L256 120.6l-29.3-31.2C176.3 35.3 94.8 27.2 40.3 73.6-18 125.4-13.3 221 43 273.7l187.3 177.6a24 24 0 0032.4 0L469 273.7c56.3-52.8 61-148.3 2.7-200.1z"
            fill="#b10505"
          />
        </svg>
      </div>

      <div className="munna snowflakes z-0" aria-hidden="true">
        {Array.from({ length: FALLING_HEART_COUNT }, (_, index) => (
          <div
            className="munna snowflake"
            key={index}
            style={{ left: FALLING_HEART_OFFSETS[index % FALLING_HEART_OFFSETS.length] }}
          >
            <img src={heartArtwork} width="25" alt="" />
          </div>
        ))}
      </div>
    </main>
  )
}

export default LoveLetter
