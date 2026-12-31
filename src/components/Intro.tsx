import { useEffect, useState } from 'react'

import { brand } from '../content'

// Opening sequence (under 2 seconds, click or key to skip):
// voxel blocks fall into a frame, the official logo locks in the middle,
// then an orange wave washes over the screen and the overlay clears.
const BLOCKS = [
  { x: 0, y: 0, c: '#ff7a1a' },
  { x: 1, y: 0, c: '#e4472a' },
  { x: 2, y: 0, c: '#ffc62e' },
  { x: 3, y: 0, c: '#ff7a1a' },
  { x: 4, y: 0, c: '#e4472a' },
  { x: 0, y: 1, c: '#ffa040' },
  { x: 4, y: 1, c: '#ffc62e' },
  { x: 0, y: 2, c: '#6b66e8' },
  { x: 4, y: 2, c: '#ff7a1a' },
  { x: 0, y: 3, c: '#62b03e' },
  { x: 4, y: 3, c: '#ffa040' },
  { x: 0, y: 4, c: '#8a5a3a' },
  { x: 1, y: 4, c: '#62b03e' },
  { x: 2, y: 4, c: '#ffc62e' },
  { x: 3, y: 4, c: '#ff7a1a' },
  { x: 4, y: 4, c: '#8a5a3a' },
]

const CELL = 44

export function Intro({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    // Keyboard skip: stop the default so Space/Enter cannot click the
    // focused element of the page underneath or scroll the page.
    const skipKey = (e: KeyboardEvent) => {
      if (e.repeat) return
      e.preventDefault()
      onDone()
    }
    const t1 = window.setTimeout(() => setLeaving(true), 1520)
    const t2 = window.setTimeout(onDone, 1880)
    window.addEventListener('keydown', skipKey)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.removeEventListener('keydown', skipKey)
    }
  }, [onDone])

  // Skip on click. The overlay stays on top while it fades, so the click
  // stays on the overlay and never reaches a button of the page underneath.
  return (
    <div aria-hidden className={`intro ${leaving ? 'intro-leaving' : ''}`} onClick={onDone}>
      <div className="relative" style={{ width: CELL * 5, height: CELL * 5 }}>
        {BLOCKS.map((b, i) => (
          <span
            key={i}
            className="intro-block"
            style={{
              left: b.x * CELL,
              top: b.y * CELL,
              width: CELL - 4,
              height: CELL - 4,
              background: b.c,
              animationDelay: `${i * 0.022}s`,
              ['--rot' as string]: `${(i % 2 === 0 ? -1 : 1) * (8 + (i % 3) * 6)}deg`,
            }}
          />
        ))}
        <img
          src={`${import.meta.env.BASE_URL}img/logo.png`}
          alt=""
          width={512}
          height={522}
          className="intro-logo absolute left-1/2 top-1/2 w-auto -translate-x-1/2 -translate-y-1/2"
          style={{ height: CELL * 3 - 12 }}
        />
      </div>
      <span className="intro-wave" />
      <p className="intro-skip absolute bottom-10 left-1/2 -translate-x-1/2 font-pixel text-[12px] font-bold uppercase tracking-[0.18em] text-faint">
        {brand.name} · cliquez pour passer
      </p>
    </div>
  )
}
