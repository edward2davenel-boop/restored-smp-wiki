import { Container } from '../components/Container'
import { footer } from '../content'

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#0d0906]">
      <Container className="pb-10 pt-14">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <p className="text-[19px] font-semibold tracking-tight text-fg">Restored SMP</p>
            <p className="mt-3 max-w-sm text-[14.5px] leading-relaxed text-muted">{footer.blurb}</p>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title}>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-faint">{col.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-[14.5px] text-muted transition-colors hover:text-fg">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-6">
          <p className="text-[13px] text-faint">{footer.legal}</p>
        </div>
      </Container>
    </footer>
  )
}
