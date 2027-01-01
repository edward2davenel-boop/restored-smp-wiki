import { useEffect, useMemo, useState } from 'react'

// Page transition: a wall of voxel blocks covers the whole screen, then the
// blocks scatter outwards and reveal the new page. A solid dark backdrop
// sits under the blocks so the incoming page never shows through during the
// cover phase. Clicking is blocked while the wall is on screen.
const COLS = 8
const ROWS = 6

const STONE = ['#1b1f27', '#222733', '#2a303c', '#242a35']

type Cell = {
  i: number
  col: number
  row: number
  color: string
  inDelay: number
  outDelay: number
  dx: string
  dy: string
  rot: string
}

function buildCells(): Cell[] {
  const cells: Cell[] = []
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const i = row * COLS + col
      const accent = i % 13 === 0 ? '#ff7a1a' : i % 11 === 0 ? '#8a5a3a' : i % 17 === 0 ? '#ffc62e' : null
      const dirX = (col - (COLS - 1) / 2) / ((COLS - 1) / 2)
      const dirY = (row - (ROWS - 1) / 2) / ((ROWS - 1) / 2)
      cells.push({
        i,
        col,
        row,
        color: accent ?? STONE[i % STONE.length],
        inDelay: Math.round((col + row) * 12) / 1000,
        outDelay: Math.round(((col * 7 + row * 13) % 9) * 18) / 1000,
        dx: `${Math.round(dirX * 62)}vw`,
        dy: `${Math.round(dirY * 62 + 6)}vh`,
        rot: (col + row) % 2 === 0 ? '16deg' : '-14deg',
      })
    }
  }
  return cells
}

export function PageWall({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false)
  const cells = useMemo(buildCells, [])

  useEffect(() => {
    const t1 = window.setTimeout(() => setLeaving(true), 430)
    const t2 = window.setTimeout(onDone, 1000)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [onDone])

  return (
    <div aria-hidden className={`page-wall ${leaving ? 'wall-leaving' : ''}`}>
      <div className="wall-bg" />
      <div className="grid h-full w-full grid-cols-8 grid-rows-6">
        {cells.map((c) => (
          <span
            key={c.i}
            className="wall-block"
            style={{
              background: c.color,
              animationDelay: `${c.inDelay}s`,
              ['--out-delay' as string]: `${c.outDelay}s`,
              ['--dx' as string]: c.dx,
              ['--dy' as string]: c.dy,
              ['--rot' as string]: c.rot,
            }}
          />
        ))}
      </div>
    </div>
  )
}
