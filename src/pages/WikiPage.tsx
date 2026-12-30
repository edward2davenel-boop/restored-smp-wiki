import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, BookOpen, Compass, Gamepad2, HelpCircle, MessageCircle, ScrollText, ShoppingBag, Terminal, ThumbsUp, Users } from 'lucide-react'

import { Blocks } from '../components/Blocks'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { pages, type Page } from '../content'
import { cx } from '../lib/cx'

const pageIcons: Record<string, typeof Compass> = {
  accueil: BookOpen,
  rejoindre: Compass,
  regles: ScrollText,
  commandes: Terminal,
  gameplay: Gamepad2,
  faq: HelpCircle,
  staff: Users,
  vote: ThumbsUp,
  boutique: ShoppingBag,
  discord: MessageCircle,
}

export function SidebarLinks({ current }: { current: string }) {
  return (
    <nav aria-label="Pages du wiki">
      <p className="px-3 pb-2 pt-1 text-[12px] font-semibold uppercase tracking-wider text-faint">Wiki</p>
      <ul className="flex flex-col gap-1">
        {pages.map((page) => {
          const Icon = pageIcons[page.slug] ?? BookOpen
          const active = page.slug === current
          return (
            <li key={page.slug}>
              <a
                href={page.slug === 'accueil' ? '#/' : `#/${page.slug}`}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'flex h-10 items-center gap-2.5 rounded-xl px-3 text-[14px] font-medium transition-colors',
                  active ? 'bg-accent text-[#1c0e05]' : 'text-muted hover:bg-bg hover:text-fg',
                )}
              >
                <Icon className={cx('size-4 shrink-0', active ? 'text-[#1c0e05]' : 'text-accent')} />
                {page.title}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function WikiPage({ page }: { page: Page }) {
  const index = pages.findIndex((p) => p.slug === page.slug)
  const prev = pages[index - 1]
  const next = pages[index + 1]

  return (
    <div className="relative">
      <div className="relative overflow-hidden border-b border-line pt-28 pb-12 sm:pt-32 sm:pb-16">
        <img
          src={`${import.meta.env.BASE_URL}img/sunrise.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,8,5,0.62)_0%,rgba(16,11,8,0.9)_100%)]"
        />
        <Container className="relative">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3.5 py-1.5 text-[13px] font-medium text-fg backdrop-blur"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            Wiki · Restored SMP
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-balance text-[36px] font-bold leading-[1.08] tracking-tight sm:text-[48px]"
          >
            {page.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-2xl text-pretty text-[17px] leading-relaxed text-muted"
          >
            {page.description}
          </motion.p>
        </Container>
      </div>

      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[240px_1fr] md:gap-12">
          <aside className="hidden md:block">
            <div className="sticky top-24">
              <div className="rounded-2xl border border-line bg-surface p-3">
                <SidebarLinks current={page.slug} />
              </div>
            </div>
          </aside>

          <article className="min-w-0 max-w-[760px]">
            <Blocks blocks={page.blocks} />

            <Reveal>
              <nav aria-label="Pages précédente et suivante" className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
                {prev ? (
                  <a
                    href={prev.slug === 'accueil' ? '#/' : `#/${prev.slug}`}
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-accent/50"
                  >
                    <ArrowLeft className="size-4 shrink-0 text-accent transition-transform group-hover:-translate-x-0.5" />
                    <span className="text-[15px] font-medium text-fg">
                      <span className="block text-[12px] font-medium uppercase tracking-wider text-faint">Précédent</span>
                      {prev.title}
                    </span>
                  </a>
                ) : (
                  <span />
                )}
                {next && (
                  <a
                    href={`#/${next.slug}`}
                    className="group flex items-center justify-end gap-3 rounded-2xl border border-line bg-surface p-4 text-right transition-colors hover:border-accent/50"
                  >
                    <span className="text-[15px] font-medium text-fg">
                      <span className="block text-[12px] font-medium uppercase tracking-wider text-faint">Suivant</span>
                      {next.title}
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5" />
                  </a>
                )}
              </nav>
            </Reveal>
          </article>
        </div>
      </Container>
    </div>
  )
}
