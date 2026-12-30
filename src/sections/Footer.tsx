import { ArrowUpRight } from 'lucide-react'

import { Container } from '../components/Container'
import { LogoMark } from '../components/Logo'
import { footer, server } from '../content'

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-[#060607]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <Container className="max-w-[1200px] pb-10 pt-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href="#/" className="inline-flex items-center gap-2.5 text-[19px] font-bold tracking-tight text-fg">
              <LogoMark />
              Restored SMP
            </a>
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-muted">{footer.blurb}</p>
            <div className="mt-5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-line bg-white/[0.03] px-3 py-2 font-mono text-[13px] text-fg">
              <span className="text-faint">IP</span>
              {server.ip}
            </div>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title}>
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-faint">{col.title}</p>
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

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-faint">{footer.legal}</p>
          <a
            href={server.discord || '#/discord'}
            {...(server.discord ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-accent transition-colors hover:text-accent-2"
          >
            Rejoindre la communauté
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
