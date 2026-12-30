import { MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'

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

  useEffect(() => {
    document.title = isHome ? 'Restored SMP · Wiki du serveur' : `${page.title} · Restored SMP`
  }, [isHome, page.title])

  return (
    <MotionConfig reducedMotion="user">
      <Nav current={page.slug} />
      <motion.main
        key={page.slug}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {isHome ? <Home /> : <WikiPage page={page} />}
      </motion.main>
      <Footer />
    </MotionConfig>
  )
}
