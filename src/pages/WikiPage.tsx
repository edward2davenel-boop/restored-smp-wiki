import { ArrowLeft, ArrowRight, Compass, HelpCircle, ScrollText, Terminal, Gamepad2, BookOpen } from 'lucide-react'

import { Aurora } from '../components/Aurora'
import { Blocks } from '../components/Blocks'
import { Container } from '../components/Container'
import { pages, type Page } from '../content'
import { cx } from '../lib/cx'

const pageIcons: Record<string, typeof Compass> = {
  accueil: BookOpen,
  rejoindre: Compass,
  regles: ScrollText,
  commandes: Terminal,
  gameplay: Gamepad2,
  faq: HelpCircle,
}

export function SidebarLinks({ current }: { current: string }) {
  return (
    <nav aria-label="Pages du wiki">
      <p className="px-3 text-[12px] font-medium uppercase tracking-[0.1em] text-faint">Wiki</p>
      <ul className="mt-3 flex flex-col gap-0.5">
        {pages.map((page) => {
          const Icon = pageIcons[page.slug] ?? BookOpen
          const active = page.slug === current
          return (
            <li key={page.slug}>
              <a
                href={page.slug === 'accueil' ? '#/' : `#/${page.slug}`}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'flex h-9 items-center gap-2.5 rounded-[11px] px-3 text-[14px] transition-colors',
                  active ? 'bg-white/[0.07] text-fg' : 'text-muted hover:bg-white/[0.04] hover:text-fg',
                )}
              >
                <Icon className={cx('size-4 shrink-0', active ? 'text-accent' : 'text-faint')} />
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
    <div className="relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20">
      <Aurora intensity={0.35} className="h-[520px] flex-none" />
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />
      <Container className="relative">
        <div className="grid gap-10 md:grid-cols-[220px_1fr] md:gap-12">
          <aside className="hidden md:block">
            <div className="sticky top-28">
              <SidebarLinks current={page.slug} />
            </div>
          </aside>

          <article className="min-w-0 max-w-[760px]">
            <header>
              <p className="text-[13px] font-medium text-accent">Wiki · Restored SMP</p>
              <h1 className="mt-3 text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">{page.title}</h1>
              <p className="mt-4 text-pretty text-[17px] leading-relaxed text-muted">{page.description}</p>
            </header>
            <div className="mt-10">
              <Blocks blocks={page.blocks} />
            </div>

            <nav aria-label="Pages précédente et suivante" className="mt-14 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:justify-between">
              {prev ? (
                <a href={prev.slug === 'accueil' ? '#/' : `#/${prev.slug}`} className="group inline-flex items-center gap-2 text-[14px] text-muted transition-colors hover:text-fg">
                  <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
                  <span>
                    <span className="block text-[12px] text-faint">Précédent</span>
                    {prev.title}
                  </span>
                </a>
              ) : (
                <span />
              )}
              {next && (
                <a href={`#/${next.slug}`} className="group inline-flex items-center gap-2 text-right text-[14px] text-muted transition-colors hover:text-fg">
                  <span>
                    <span className="block text-[12px] text-faint">Suivant</span>
                    {next.title}
                  </span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              )}
            </nav>
          </article>
        </div>
      </Container>
    </div>
  )
}
