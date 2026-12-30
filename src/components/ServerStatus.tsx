import { useEffect, useState } from 'react'

import { cx } from '../lib/cx'

type Status = {
  online: boolean | null
  players: number | null
  max: number | null
}

const REFRESH_MS = 60_000

// Reads /api/status (served by the Worker, cached 60 s). On a static host
// without the Worker, or when the status service is down, it shows
// "Statut indisponible" instead of blocking the page.
export function ServerStatus({ className }: { className?: string }) {
  const [status, setStatus] = useState<Status | null>(null)

  useEffect(() => {
    let alive = true
    const load = async () => {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}api/status`, { headers: { Accept: 'application/json' } })
        if (!response.ok) throw new Error('Bad status response')
        const data = (await response.json()) as Partial<Status>
        if (!alive) return
        setStatus({
          online: typeof data.online === 'boolean' ? data.online : null,
          players: typeof data.players === 'number' ? data.players : null,
          max: typeof data.max === 'number' ? data.max : null,
        })
      } catch {
        if (alive) setStatus({ online: null, players: null, max: null })
      }
    }
    load()
    const timer = window.setInterval(load, REFRESH_MS)
    return () => {
      alive = false
      window.clearInterval(timer)
    }
  }, [])

  let dot = 'bg-faint'
  let label = 'Vérification…'
  if (status) {
    if (status.online === true) {
      dot = 'bg-[#4ade80]'
      label = status.players === null ? 'Serveur en ligne' : `${status.players} joueur${status.players > 1 ? 's' : ''} en ligne`
    } else if (status.online === false) {
      dot = 'bg-accent-3'
      label = 'Serveur hors ligne'
    } else {
      dot = 'bg-faint'
      label = 'Statut indisponible'
    }
  }

  return (
    <span
      aria-live="polite"
      className={cx('inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-2.5 py-1 text-[12px] font-medium text-muted', className)}
    >
      <span aria-hidden className={cx('size-1.5 rounded-full', dot, status?.online && 'animate-pulse')} />
      {label}
    </span>
  )
}
