import { motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Gamepad2,
  HelpCircle,
  MessageCircle,
  ScrollText,
  ShoppingBag,
  Terminal,
  ThumbsUp,
  Users,
} from 'lucide-react'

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
      <p className="px-3 pb-2 pt-1 text-[11.5px] font-bold uppercase tracking-[0.16em] text-faint">Pages du wiki</p>
      <ul className="flex flex-col gap-0.5">
        {pages.map((page) => {
          const Icon = pageIcons[page.slug] ?? BookOpen
          const active = page.slug === current
          return (
            <li key={page.slug}>
              <a
                href={page.slug === 'accueil' ? '#/' : `#/${page.slug}`}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'flex h-10 items-center gap-2.5 rounded-lg px-3 text-[14px] font-medium transition-colors',
                  active ? 'bg-accent text-[#160a02]' : 'text-muted hover:bg-white/[0.05] hover:text-fg',
                )}
              >
                <Icon className={cx('size-4 shrink-0', active ? 'text-[#160a02]' : 'text-accent')} />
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
  const Icon = pageIcons[page.slug] ?? BookOpen

  return (
    <div className="relative pt-16">
      <div className="relative overflow-hidden border-b border-white/[0.06] pb-12 pt-14 sm:pb-16 sm:pt-20">
        <img
          src={`${import.meta.env.BASE_URL}img/sunrise.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-30"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/85 to-bg" />
        <div aria-hidden className="bg-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top_left,black_10%,transparent_65%)]" />
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 h-[320px] w-[520px] max-w-none rounded-full bg-accent/15 blur-[110px]"
        />
        <Container className="relative max-w-[1200px]">
          <motion.nav
            aria-label="Fil d’Ariane"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2 text-[13px] font-medium text-faint"
          >
            <a href="#/" className="transition-colors hover:text-fg">
              Accueil
            </a>
            <span aria-hidden>/</span>
            <span className="text-muted">{page.title}</span>
          </motion.nav>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex items-center gap-4 text-balance text-[36px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[52px]"
          >
            <span className="hidden size-12 shrink-0 place-items-center rounded-2xl border border-accent/25 bg-accent/10 text-accent sm:grid">
              <Icon className="size-6" />
            </span>
            {page.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-2xl text-pretty text-[17px] leading-relaxed text-muted"
          >
            {page.description}
          </motion.p>
        </Container>
      </div>

      <Container className="max-w-[1200px] py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[248px_1fr] md:gap-12">
          <aside className="hidden md:block">
            <div className="sticky top-24">
              <div className="rounded-2xl border border-line bg-surface p-3">
                <SidebarLinks current={page.slug} />
              </div>
            </div>
          </aside>

          <article className="min-w-0 max-w-[780px]">
            <Blocks blocks={page.blocks} />

            <Reveal>
              <nav aria-label="Pages précédente et suivante" className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
                {prev ? (
                  <a
                    href={prev.slug === 'accueil' ? '#/' : `#/${prev.slug}`}
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-accent/50 hover:bg-surface-2"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.05] text-accent transition-transform group-hover:-translate-x-0.5">
                      <ArrowLeft className="size-4" />
                    </span>
                    <span className="text-[15px] font-semibold text-fg">
                      <span className="block text-[11.5px] font-bold uppercase tracking-[0.14em] text-faint">Précédent</span>
                      {prev.title}
                    </span>
                  </a>
                ) : (
                  <span className="hidden sm:block" />
                )}
                {next && (
                  <a
                    href={`#/${next.slug}`}
                    className="group flex items-center justify-end gap-3 rounded-2xl border border-line bg-surface p-4 text-right transition-colors hover:border-accent/50 hover:bg-surface-2"
                  >
                    <span className="text-[15px] font-semibold text-fg">
                      <span className="block text-[11.5px] font-bold uppercase tracking-[0.14em] text-faint">Suivant</span>
                      {next.title}
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.05] text-accent transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="size-4" />
                    </span>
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
