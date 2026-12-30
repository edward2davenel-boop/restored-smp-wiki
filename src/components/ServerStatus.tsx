import { useEffect, useState } from 'react'

import { cx } from '../lib/cx'

type Status = {
  online: boolean | null
  players: number | null
  max: number | null
}

const REFRESH_MS = 60_000

function labelOf(status: Status | null): { dot: string; text: string; value: string } {
  if (!status) return { dot: 'bg-faint', text: 'Vérification…', value: '…' }
  if (status.online === true) {
    const players = status.players
    return {
      dot: 'bg-emerald-400',
      text: players === null ? 'Serveur en ligne' : `${players} joueur${players > 1 ? 's' : ''} en ligne`,
      value: players === null ? 'En ligne' : String(players),
    }
  }
  if (status.online === false) return { dot: 'bg-accent-3', text: 'Serveur hors ligne', value: 'Hors ligne' }
  return { dot: 'bg-faint', text: 'Statut indisponible', value: '—' }
}

// Reads /api/status (served by the Worker, cached 60 s). On a static host
// without the Worker, or when the status service is down, it shows
// "Statut indisponible" instead of blocking the page.
export function ServerStatus({ className, variant = 'pill' }: { className?: string; variant?: 'pill' | 'stat' }) {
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

  const { dot, text, value } = labelOf(status)

  if (variant === 'stat') {
    return (
      <div aria-live="polite" className={cx('flex flex-col gap-1', className)}>
        <span className="text-[26px] font-bold leading-none tracking-tight text-fg">{value}</span>
        <span className="flex items-center gap-1.5 text-[13px] font-medium text-muted">
          <span aria-hidden className={cx('size-1.5 rounded-full', dot, status?.online && 'animate-pulse')} />
          {status?.online === true && status.players !== null ? 'en ligne' : text}
        </span>
      </div>
    )
  }

  return (
    <span
      aria-live="polite"
      className={cx(
        'inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3 py-1.5 text-[12.5px] font-medium text-muted',
        className,
      )}
    >
      <span aria-hidden className={cx('size-1.5 rounded-full', dot, status?.online && 'animate-pulse')} />
      {text}
    </span>
  )
}
