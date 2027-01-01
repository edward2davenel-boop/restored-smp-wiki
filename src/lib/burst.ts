// Block shards that fly out from a click point (buttons, links).
// Purely decorative: a fixed layer is added to <body>, then removed.

const COLORS = ['#ff7a1a', '#ffc62e', '#e4472a', '#ffa040', '#ffd98a']

export function spawnBurst(x: number, y: number) {
  if (typeof document === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const layer = document.createElement('div')
  layer.className = 'shard-layer'
  layer.setAttribute('aria-hidden', 'true')
  layer.style.left = `${x}px`
  layer.style.top = `${y}px`

  const count = 12
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4
    const dist = 34 + Math.random() * 46
    const size = 5 + Math.round(Math.random() * 5)
    const shard = document.createElement('span')
    shard.className = 'shard'
    shard.style.width = `${size}px`
    shard.style.height = `${size}px`
    shard.style.background = COLORS[i % COLORS.length]
    shard.style.setProperty('--dx', `${Math.round(Math.cos(angle) * dist)}px`)
    shard.style.setProperty('--dy', `${Math.round(Math.sin(angle) * dist + 28)}px`)
    shard.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 180)}deg`)
    shard.style.animationDelay = `${(i % 3) * 14}ms`
    layer.appendChild(shard)
  }

  document.body.appendChild(layer)
  window.setTimeout(() => layer.remove(), 780)
}
