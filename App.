import { useState, useCallback } from 'react'
import { GIF_ASK, GIF_YES, NO_BUTTON_LABELS } from './constants'
import './App.css'

const YES_SIZE_STEP = 0.25
const NO_SHRINK_PER_CLICK = 0.15
const NO_MIN_SCALE = 0.2 // No keeps shrinking but never disappears

function App() {
  const [accepted, setAccepted] = useState(false)
  const [noClickCount, setNoClickCount] = useState(0)
  const [yesInlineCount, setYesInlineCount] = useState(1)

  const handleYes = useCallback(() => {
    setAccepted(true)
  }, [])

  const handleNo = useCallback(() => {
    setNoClickCount((c) => c + 1)
    setYesInlineCount((c) => c + 1)
  }, [])

  const noLabel = NO_BUTTON_LABELS[Math.min(noClickCount, NO_BUTTON_LABELS.length - 1)]
  const noScale = Math.max(NO_MIN_SCALE, 1 - noClickCount * NO_SHRINK_PER_CLICK)

  return (
    <main className="app">
      <div className="content">
        <img
          src={accepted ? GIF_YES : GIF_ASK}
          alt=""
          className="gif"
        />
        <h1 className="text">
          {accepted ? 'LETS GOOOO' : 'Will you be my valentine?'}
        </h1>
        {!accepted && (
          <div className="buttons-inline">
            {Array.from({ length: yesInlineCount }, (_, i) => (
              <button
                key={i}
                type="button"
                className="btn btn-yes btn-yes-inline"
                style={{
                  ['--yes-scale']: 1 + i * YES_SIZE_STEP,
                  transformOrigin: 'center',
                }}
                onClick={handleYes}
              >
                Yes
              </button>
            ))}
            <button
              type="button"
              className="btn btn-no"
              style={{ transform: `scale(${noScale})`, transformOrigin: 'center' }}
              onClick={handleNo}
            >
              {noLabel}
            </button>
          </div>
        )}
      </div>
    </main>
  )
}

export default App
