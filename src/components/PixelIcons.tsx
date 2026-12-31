import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

// Small original pixel-art icons drawn on an 8 x 8 grid of blocks.
type Grid = string[]

const ICONS: Record<string, Grid> = {
  chat: ['........', '.######.', '.#....#.', '.#.##.#.', '.#....#.', '.#####..', '..#.....', '........'],
  server: ['........', '.######.', '.#.##.#.', '.######.', '...#....', '.######.', '.#.##.#.', '........'],
  scroll: ['..####..', '.#....#.', '.#.##.#.', '.#....#.', '.#.##.#.', '.#....#.', '..####..', '........'],
  compass: ['..####..', '.##..#..', '.#.#..#.', '.#..##..', '.#..#.#.', '.#..#.#.', '.##.#.#.', '..####..'],
  cube: ['..####..', '.#.##.#.', '#......#', '.#.##.#.', '..####..', '.#.##.#.', '#......#', '........'],
}

const PALETTE: Record<string, string> = {
  '.': 'transparent',
  '#': '#ff7a1a',
  '+': '#ffc42e',
}

export function PixelIcon({ name, className }: { name: keyof typeof ICONS | string; className?: string }) {
  const grid = ICONS[name] ?? ICONS.cube
  const rects: ReactNode[] = []
  grid.forEach((row, y) => {
    for (let x = 0; x < row.length; x += 1) {
      const cell = row[x]
      if (cell === '.') continue
      const fill = (x + y) % 5 === 0 ? PALETTE['+'] : (PALETTE[cell] ?? PALETTE['#'])
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />)
    }
  })
  return (
    <svg viewBox="0 0 8 8" aria-hidden className={cx('size-5', className)} shapeRendering="crispEdges">
      {rects}
    </svg>
  )
}
