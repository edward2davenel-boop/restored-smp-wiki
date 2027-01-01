import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

type Variant = 'up' | 'left' | 'right' | 'pop' | 'far'

// The content is always visible. When a block enters the viewport, a short
// stepped snap plays (slide-up, slide-in or pop); if the animation never runs
// (reduced motion, old browser, scripts blocked), the block simply stays
// where it is.
export function Reveal({
  children,
  className,
  delay = 0,
  variant = 'up',
}: {
  children: ReactNode
  className?: string
  delay?: number
  variant?: Variant
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true)
            observer.disconnect()
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-motion={variant}
      className={cx('reveal', shown && 'is-in', className)}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  )
}
