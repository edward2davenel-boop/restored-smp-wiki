import { MotionConfig } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'

import { Intro } from './components/Intro'
import { PageWall } from './components/PageWall'
import { pages } from './content'
import { useHashRoute } from './lib/router'
import { Home } from './pages/Home'
import { WikiPage } from './pages/WikiPage'
import { Footer } from './sections/Footer'
import { Nav } from './sections/Nav'

// The page is chosen by the URL hash (#/regles). Unknown slugs fall back to
// the home page. Copy for every page lives in src/content.ts.
// MotionConfig reducedMotion="user" turns off transform animations when the
// visitor has enabled "reduce motion" in their system settings.
export function App() {
  const slug = useHashRoute()
  const page = pages.find((p) => p.slug === slug) ?? pages[0]
  const isHome = page.slug === 'accueil'

  const [intro, setIntro] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const doneIntro = useCallback(() => setIntro(false), [])

  // Page wall: starts on the first frame of every page change (never on the
  // first load), so the new page is covered before it can be seen or clicked.
  const [prevSlug, setPrevSlug] = useState(page.slug)
  const [wall, setWall] = useState(0)
  if (prevSlug !== page.slug) {
    setPrevSlug(page.slug)
    const calm = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!calm) setWall((n) => n + 1)
  }
  const doneWall = useCallback(() => setWall(0), [])

  useEffect(() => {
    document.title = isHome ? 'Restored SMP · Wiki du serveur' : `${page.title} · Restored SMP`
  }, [isHome, page.title])

  return (
    <MotionConfig reducedMotion="user">
      {intro && <Intro onDone={doneIntro} />}
      {wall > 0 && <PageWall key={wall} onDone={doneWall} />}
      <Nav current={page.slug} />
      <main
        key={page.slug}
        className="page-snap"
        style={wall > 0 ? { animationDelay: '0.4s' } : undefined}
        inert={wall > 0 ? true : undefined}
      >
        {isHome ? <Home /> : <WikiPage page={page} />}
      </main>
      <Footer />
    </MotionConfig>
  )
}
