import { ArrowUpRight } from 'lucide-react'

import { Container } from '../components/Container'
import { LogoMark } from '../components/Logo'
import { footer, server } from '../content'

export function Footer() {
  return (
    <footer className="relative border-t-2 border-line bg-[#0d0f12]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[repeating-linear-gradient(to_right,#ff7a1a_0_24px,transparent_24px_32px)] opacity-70" />
      <Container className="max-w-[1200px] pb-10 pt-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href="#/" aria-label="Restored SMP · accueil" className="inline-flex items-center gap-3">
              <LogoMark className="h-16" />
              <span className="font-pixel text-[20px] font-bold text-fg">Restored SMP</span>
            </a>
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-muted">{footer.blurb}</p>
            <div className="mt-5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 border-2 border-line bg-surface px-3 py-2 font-mono text-[13px] text-fg shadow-[inset_0_-3px_0_#0d0f12]">
              <span className="font-pixel text-[12px] font-bold uppercase tracking-[0.14em] text-lava">IP</span>
              {server.ip}
            </div>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title}>
              <p className="font-pixel text-[13px] font-bold uppercase tracking-[0.16em] text-lava">{col.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-[14.5px] text-muted transition-colors hover:text-accent-2">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t-2 border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-faint">{footer.legal}</p>
          <a
            href={server.discord || '#/discord'}
            {...(server.discord ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-accent transition-colors hover:text-lava"
          >
            Rejoindre la communauté
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
