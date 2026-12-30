import { useEffect, useState } from 'react'

// Hash routing (#/regles) keeps deep links working on any static host,
// including GitHub Pages, with no server-side rewrite rules.

function readSlug() {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return hash.split(/[/?#]/)[0] || 'accueil'
}

export function useHashRoute() {
  const [slug, setSlug] = useState(readSlug)

  useEffect(() => {
    const onChange = () => {
      setSlug(readSlug())
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return slug
}
