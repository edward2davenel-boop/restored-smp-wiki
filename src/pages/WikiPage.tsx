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
import { useRef } from 'react'

import { Blocks } from '../components/Blocks'
import { Container } from '../components/Container'
import { LogoMark } from '../components/Logo'
import { Reveal } from '../components/Reveal'
import { pages, type Page } from '../content'
import { spawnBurst } from '../lib/burst'
import { cx } from '../lib/cx'
import { useParallax } from '../lib/useParallax'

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
      <p className="px-2 pb-2 pt-1 font-pixel text-[13px] font-bold uppercase tracking-[0.16em] text-lava">Pages du wiki</p>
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
                  'flex h-10 items-center gap-2.5 px-3 text-[14px] font-medium transition-[background-color,color,transform] duration-100',
                  active
                    ? 'bg-accent text-[#1c0d02] shadow-[inset_0_2px_0_#ffb266,inset_0_-3px_0_#a84300]'
                    : 'text-muted hover:bg-surface-2 hover:text-fg active:translate-y-[1px]',
                )}
              >
                <Icon className={cx('size-4 shrink-0', active ? 'text-[#1c0d02]' : 'text-accent-2')} />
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
  const headerRef = useRef<HTMLDivElement>(null)
  useParallax(headerRef)

  const index = pages.findIndex((p) => p.slug === page.slug)
  const prev = pages[index - 1]
  const next = pages[index + 1]
  const Icon = pageIcons[page.slug] ?? BookOpen

  return (
    <div className="relative pt-16">
      {/* Page header: real server screenshot behind the title, light parallax */}
      <div ref={headerRef} className="relative overflow-hidden border-b-2 border-line pb-12 pt-12 sm:pb-16 sm:pt-16">
        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: 'translate3d(0, calc(var(--sy, 0px) * 0.22), 0)' }}
        >
          <img
            src={`${import.meta.env.BASE_URL}img/sunrise.jpg`}
            alt=""
            className="hero-zoom absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="grid-drift absolute inset-0 opacity-60" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,16,20,0.45)_0%,rgba(14,16,20,0.78)_55%,rgba(14,16,20,0.96)_100%)]" />
        <div aria-hidden className="bg-pixel absolute inset-0 opacity-35" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden will-change-transform md:block"
          style={{ transform: 'translate3d(0, calc(var(--sy, 0px) * 0.4), 0)' }}
        >
          {[
            { right: '10%', top: '22%', size: 16, delay: '0s', duration: '2.6s', color: 'bg-accent' },
            { right: '20%', top: '58%', size: 10, delay: '.5s', duration: '3s', color: 'bg-lava' },
            { right: '6%', top: '70%', size: 12, delay: '.9s', duration: '2.8s', color: 'bg-[#4c4f57]' },
          ].map((cube, i) => (
            <span
              key={i}
              className={`animate-block-float absolute ${cube.color}`}
              style={{ right: cube.right, top: cube.top, width: cube.size, height: cube.size, animationDelay: cube.delay, animationDuration: cube.duration }}
            />
          ))}
        </div>

        <Container className="relative max-w-[1200px]">
          <nav
            aria-label="Fil d’Ariane"
            className="hero-snap flex items-center gap-2 font-pixel text-[13px] font-bold uppercase tracking-[0.14em] text-faint"
          >
            <a href="#/" className="transition-colors hover:text-lava">
              Accueil
            </a>
            <span aria-hidden>›</span>
            <span className="text-lava">{page.title}</span>
          </nav>

          <h1
            style={{ animationDelay: '0.06s' }}
            className="hero-snap mt-5 flex items-center gap-4 text-balance font-pixel text-[36px] font-bold uppercase leading-[1.04] text-pixel-shadow sm:text-[52px]"
          >
            <span className="hidden size-12 shrink-0 place-items-center border-2 border-accent bg-accent/20 text-accent-2 shadow-[inset_0_-3px_0_#a84300] sm:grid">
              <Icon className="size-6" />
            </span>
            {page.title}
          </h1>

          <p
            style={{ animationDelay: '0.12s' }}
            className="hero-snap mt-4 max-w-2xl text-pretty text-[17px] leading-relaxed text-fg [text-shadow:0_2px_8px_rgba(0,0,0,0.85)]"
          >
            {page.description}
          </p>
        </Container>
      </div>

      <div className="relative">
        <div aria-hidden className="bg-pixel pointer-events-none absolute inset-0 opacity-30" />
        <Container className="relative max-w-[1200px] py-12 sm:py-16">
          <div className="grid gap-10 md:grid-cols-[248px_1fr] md:gap-12">
            <aside className="hidden md:block">
              <div className="sticky top-24">
                <div className="card-3d voxel bg-surface p-3 shadow-[inset_0_0_0_2px_#3b4354,inset_0_-4px_0_#090b0e]">
                  <a href="#/" aria-label="Restored SMP · accueil" className="mb-3 flex items-center justify-center gap-2.5 border-b-2 border-line px-2 pb-3 pt-2">
                    <LogoMark className="h-12 w-auto" />
                    <span className="font-pixel text-[17px] font-bold leading-tight text-fg">Restored SMP</span>
                  </a>
                  <SidebarLinks current={page.slug} />
                </div>
              </div>
            </aside>

            <article className="min-w-0 max-w-[780px]">
              <Blocks blocks={page.blocks} />

              <Reveal variant="far">
                <nav aria-label="Pages précédente et suivante" className="mt-14 grid gap-4 border-t-2 border-line pt-8 sm:grid-cols-2">
                  {prev ? (
                    <a
                      href={prev.slug === 'accueil' ? '#/' : `#/${prev.slug}`}
                      onPointerDown={(e) => spawnBurst(e.clientX, e.clientY)}
                      className="card-3d voxel group flex items-center gap-3 bg-surface p-4 shadow-[inset_0_0_0_2px_#3b4354,inset_0_-4px_0_#090b0e] transition-shadow duration-100 hover:shadow-[inset_0_0_0_2px_#ff7a1a,inset_0_-4px_0_#a84300]"
                    >
                      <span className="grid size-9 shrink-0 place-items-center border-2 border-line bg-surface-2 text-accent-2 transition-transform group-hover:-translate-x-0.5">
                        <ArrowLeft className="size-4" />
                      </span>
                      <span className="text-[15px] font-semibold text-fg">
                        <span className="block font-pixel text-[12.5px] font-bold uppercase tracking-[0.14em] text-lava">Précédent</span>
                        {prev.title}
                      </span>
                    </a>
                  ) : (
                    <span className="hidden sm:block" />
                  )}
                  {next && (
                    <a
                      href={`#/${next.slug}`}
                      onPointerDown={(e) => spawnBurst(e.clientX, e.clientY)}
                      className="card-3d voxel group flex items-center justify-end gap-3 bg-surface p-4 text-right shadow-[inset_0_0_0_2px_#3b4354,inset_0_-4px_0_#090b0e] transition-shadow duration-100 hover:shadow-[inset_0_0_0_2px_#ff7a1a,inset_0_-4px_0_#a84300]"
                    >
                      <span className="text-[15px] font-semibold text-fg">
                        <span className="block font-pixel text-[12.5px] font-bold uppercase tracking-[0.14em] text-lava">Suivant</span>
                        {next.title}
                      </span>
                      <span className="grid size-9 shrink-0 place-items-center border-2 border-line bg-surface-2 text-accent-2 transition-transform group-hover:translate-x-0.5">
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
    </div>
  )
}
