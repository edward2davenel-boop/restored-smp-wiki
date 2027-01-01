import { useEffect } from 'react'
import type { RefObject } from 'react'

// Parallax: writes the scroll position into a CSS variable (--sy) on the
// given element. Layers inside it use `calc(var(--sy, 0px) * factor)`.
// Off when the visitor asked for reduced motion and on small screens.
export function useParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(max-width: 640px)').matches) return

    let raf = 0
    const update = () => {
      raf = 0
      const y = Math.min(window.scrollY, el.offsetHeight)
      el.style.setProperty('--sy', `${Math.round(y)}px`)
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
      el.style.removeProperty('--sy')
    }
  }, [ref])
}
