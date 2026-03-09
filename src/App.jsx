import { useState, useMemo } from 'react'
import './App.css'

// Cute cat GIF
const CAT_GIF = 'https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif'
// Celebration GIF - two excited otters
const CELEBRATION_GIF = 'https://media.giphy.com/media/l0MYt5jPR6QX5APm0/giphy.gif'

const STITCH_EMOJIS = ['💙', '🌺', '👽', '🏄', '🌴', '💜', '✨', '🪻', '💗', '🫧']

const NO_MESSAGES = [
  '¿Seguro? 🥺',
  'Piénsalo otra vez...',
  '¿De verdad? 😿',
  'El gatito está triste...',
  'Última oportunidad... 💔',
  'No me hagas esto... 🥹',
  '¿¿¿En serio??? 😭',
  'Mira qué botón más bonito →',
  'DALE AL OTRO 😤',
  '...',
]

function StitchBackground() {
  const items = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      emoji: STITCH_EMOJIS[i % STITCH_EMOJIS.length],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 15}s`,
      duration: `${12 + Math.random() * 10}s`,
      size: `${1.2 + Math.random() * 1.5}rem`,
    }))
  }, [])

  return (
    <div className="stitch-bg">
      {items.map((item) => (
        <span
          key={item.id}
          className="stitch-float"
          style={{
            left: item.left,
            animationDelay: item.delay,
            animationDuration: item.duration,
            fontSize: item.size,
          }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  )
}

function ConfettiHearts() {
  const hearts = useMemo(() => {
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      emoji: ['💖', '💕', '💗', '💘', '💝', '✨', '🎉', '💍'][i % 8],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 4}s`,
      duration: `${3 + Math.random() * 4}s`,
      size: `${1 + Math.random() * 2}rem`,
    }))
  }, [])

  return (
    <div className="confetti-container">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="confetti-heart"
          style={{
            left: h.left,
            animationDelay: h.delay,
            animationDuration: h.duration,
            fontSize: h.size,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  )
}

function App() {
  const [noCount, setNoCount] = useState(0)
  const [accepted, setAccepted] = useState(false)

  const yesScale = 1 + noCount * 0.4
  const isFullscreen = yesScale > 6

  const handleNo = () => {
    setNoCount((prev) => prev + 1)
  }

  const handleYes = () => {
    setAccepted(true)
  }

  if (accepted) {
    return (
      <>
        <ConfettiHearts />
        <div className="yes-screen">
          <h1>¡¡¡SÍÍÍÍ!!! 💍💖</h1>
          <img
            src="/image.png"
            alt="Celebración"
            className="celebration-gif"
          />
          <h1>¡Lo sabía! 🥹</h1>
          <p>Te quiero muchísimo ❤️</p>
        </div>
      </>
    )
  }

  return (
    <div className="app">
      <StitchBackground />
      <div className="content">
        <img src={CAT_GIF} alt="Gatito mono" className="cat-gif" />
        <div className="hearts">💖💕💖</div>
        <h2 className="question">¿Quieres casarte conmigo?</h2>

        {noCount > 0 && noCount < NO_MESSAGES.length && (
          <p style={{ color: '#ffb6d9', fontSize: '1.1rem', minHeight: '1.5em' }}>
            {NO_MESSAGES[noCount]}
          </p>
        )}

        <div className="buttons">
          <button
            className={`btn-si${isFullscreen ? ' btn-si-fullscreen' : ''}`}
            onClick={handleYes}
            style={
              !isFullscreen
                ? { transform: `scale(${yesScale})`, transformOrigin: 'center' }
                : {}
            }
          >
            Sí 💍
          </button>

          {!isFullscreen && (
            <button
              className="btn-no"
              onClick={handleNo}
              style={{
                fontSize: `${Math.max(1.3 - noCount * 0.08, 0.5)}rem`,
                opacity: Math.max(1 - noCount * 0.06, 0.3),
                padding: `${Math.max(15 - noCount * 1, 5)}px ${Math.max(40 - noCount * 3, 10)}px`,
              }}
            >
              No
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
