import { AnimatePresence, motion, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { pages, server } from '../content'
import { cx } from '../lib/cx'

const links = pages.map((page) => ({
  label: page.nav ?? page.title,
  href: page.slug === 'accueil' ? '#/' : `#/${page.slug}`,
  slug: page.slug,
}))

// Fast start, soft landing, no bounce (shared with the CSS entrances).
const tickEase: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function Nav({ current }: { current: string }) {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const cta = server.discord
    ? { label: 'Rejoindre le Discord', href: server.discord, external: true }
    : { label: 'Rejoindre le serveur', href: '#/rejoindre', external: false }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-line bg-bg/95 backdrop-blur-sm">
      <Container className="flex h-16 max-w-[1200px] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => {
            const active = current === link.slug
            return (
              <a
                key={link.slug}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'relative inline-flex h-9 items-center whitespace-nowrap rounded-lg px-2.5 text-[13.5px] font-semibold transition-colors xl:px-3',
                  active ? 'text-[#160a02]' : 'text-muted hover:bg-surface hover:text-fg',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-none bg-accent shadow-[inset_0_2px_0_#ffa64f,inset_0_-3px_0_#b3490a]"
                    transition={{ type: 'tween', duration: 0.32, ease: tickEase }}
                  />
                )}
                {link.label}
              </a>
            )
          })}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Button
            href={cta.href}
            {...(cta.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="h-9 px-4 text-[13.5px]"
          >
            {cta.label}
          </Button>
        </div>
        <button
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 place-items-center rounded-lg border border-line bg-surface text-fg transition-colors hover:border-white/25 lg:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? 'close' : 'menu'}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.18, ease: tickEase }}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: tickEase }}
            className="overflow-hidden border-t border-line bg-bg lg:hidden"
          >
            <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto px-5 pb-6 pt-3">
              <ul className="grid grid-cols-2 gap-1.5">
                {links.map((link, i) => (
                  <li
                    key={link.slug}
                    className="sheet-item"
                    style={{ animationDelay: `${0.06 + i * 0.04}s` }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={current === link.slug ? 'page' : undefined}
                      className={cx(
                        'flex h-12 items-center rounded-xl border px-3.5 text-[15px] font-medium transition-colors',
                        current === link.slug
                          ? 'border-accent bg-accent text-[#160a02]'
                          : 'border-line bg-surface text-muted hover:border-white/25 hover:text-fg',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div
                className="sheet-item mt-4"
                style={{ animationDelay: `${0.08 + links.length * 0.04}s` }}
              >
                <Button
                  href={cta.href}
                  {...(cta.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  onClick={() => setOpen(false)}
                  className="h-12 w-full"
                >
                  {cta.label}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reading progress, tied to the page scroll: pixel stripes that march. */}
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="progress-blocks absolute inset-x-0 -bottom-px h-0.5 origin-left"
      />
    </header>
  )
}
