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
                    transition={{ type: 'spring', stiffness: 500, damping: 36 }}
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
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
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
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-bg lg:hidden"
          >
            <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto px-5 pb-6 pt-3">
              <ul className="grid grid-cols-2 gap-1.5">
                {links.map((link, i) => (
                  <motion.li
                    key={link.slug}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: 0.03 + i * 0.025 }}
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
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className="mt-4"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.04 + links.length * 0.025 }}
              >
                <Button
                  href={cta.href}
                  {...(cta.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  onClick={() => setOpen(false)}
                  className="h-12 w-full"
                >
                  {cta.label}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reading progress, tied to the page scroll. */}
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent"
      />
    </header>
  )
}
