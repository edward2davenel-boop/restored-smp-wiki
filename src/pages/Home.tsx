import { motion } from 'motion/react'
import { ArrowRight, BookOpen, Check, Compass, Copy, Gamepad2, HelpCircle, ScrollText, Server, Terminal } from 'lucide-react'
import { useState } from 'react'

import { Aurora } from '../components/Aurora'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Inline } from '../components/Blocks'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { home, pages, server } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

const pageIcons: Record<string, typeof Compass> = {
  rejoindre: Compass,
  regles: ScrollText,
  commandes: Terminal,
  gameplay: Gamepad2,
  faq: HelpCircle,
}

const quickstartIcons = [BookOpen, Server, ScrollText, Compass]

function CopyIp() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(server.ip)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      title="Copier l’adresse du serveur"
      className="depth relative inline-flex h-9 items-center gap-2 rounded-[12px] bg-white/[0.05] pl-3 pr-2.5 font-mono text-[13.5px] text-accent-2 transition-colors hover:bg-white/[0.09] hover:text-fg"
    >
      <span className="max-w-[220px] truncate">{server.ip}</span>
      {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5 text-muted" />}
      <span className="sr-only">{copied ? 'Adresse copiée' : 'Copier'}</span>
    </button>
  )
}

export function Home() {
  const docs = pages.filter((page) => page.slug !== 'accueil')
  return (
    <>
      <section className="relative overflow-hidden pt-36 pb-14 sm:pt-44 sm:pb-20">
        <Aurora />
        <div aria-hidden className="grid-lines absolute inset-x-0 top-0 h-[620px]" />
        <div aria-hidden className="noise pointer-events-none absolute inset-0" />

        <Container className="relative">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="depth relative inline-flex h-8 items-center gap-2 rounded-[12px] bg-white/[0.04] px-3 text-[13px] text-muted backdrop-blur"
            >
              <span className="round size-1.5 bg-accent shadow-[0_0_10px_var(--color-accent)]" />
              {home.badge}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="mt-6 text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[58px] sm:leading-[1.02] md:text-[68px]"
            >
              {home.title} <span className="text-gradient">{home.highlight}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="mt-6 max-w-xl text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]"
            >
              {home.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease }}
              className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
            >
              <Button size="lg" href={home.primary.href} className="w-full sm:w-auto">
                {home.primary.label}
                <ArrowRight />
              </Button>
              <Button size="lg" variant="secondary" href={home.secondary.href} className="w-full sm:w-auto">
                {home.secondary.label}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13.5px] text-muted"
            >
              <span className="text-faint">Adresse du serveur</span>
              <CopyIp />
            </motion.div>
          </div>

          <Reveal delay={0.2} className="mt-14 sm:mt-16">
            <dl className="depth relative grid grid-cols-2 overflow-hidden rounded-card bg-surface shadow-glow lg:grid-cols-4">
              {[
                { label: 'Édition', value: server.edition, icon: Gamepad2 },
                { label: 'Version', value: server.version, icon: Server },
                { label: 'Mode de jeu', value: server.mode, icon: Compass },
                { label: 'Wiki', value: `${docs.length} pages`, icon: BookOpen },
              ].map((item, i) => (
                <div key={item.label} className={i > 0 ? 'border-line p-5 not-first:border-l max-lg:nth-3:border-l-0 max-lg:nth-3:border-t max-lg:nth-4:border-t' : 'p-5'}>
                  <dt className="flex items-center gap-2 text-[12.5px] font-medium uppercase tracking-[0.08em] text-faint">
                    <item.icon className="size-3.5 text-accent" />
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-[18px] font-semibold tracking-[-0.01em] text-fg">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Démarrage rapide" title="Prêt à jouer en quatre étapes" />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {home.quickstart.map((step, i) => {
              const Icon = quickstartIcons[i] ?? Compass
              return (
                <Reveal key={step.title} delay={i * 0.07}>
                  <li className="depth relative flex h-full flex-col rounded-card-sm bg-surface p-5">
                    <div className="flex items-center justify-between">
                      <span className="round grid size-9 place-items-center bg-accent/12 text-accent">
                        <Icon className="size-4" />
                      </span>
                      <span className="font-mono text-[13px] text-faint">0{i + 1}</span>
                    </div>
                    <h3 className="mt-4 text-[16px] font-semibold tracking-tight">{step.title}</h3>
                    <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-muted">
                      {step.command === 'ip' ? (
                        <>Dans Minecraft, ouvre Multijoueur, clique sur Ajouter un serveur et colle l’adresse.</>
                      ) : (
                        <>
                          {step.text.split(step.command)[0]}
                          <code className="rounded-[6px] bg-white/[0.07] px-1.5 py-0.5 font-mono text-[0.86em] text-accent-2">{step.command}</code>
                          {step.text.split(step.command)[1]}
                        </>
                      )}
                    </p>
                  </li>
                </Reveal>
              )
            })}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Explorer le wiki" title="Trouve la réponse en un clic" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {docs.map((page, i) => {
              const Icon = pageIcons[page.slug] ?? BookOpen
              return (
                <Reveal key={page.slug} delay={(i % 3) * 0.07}>
                  <a
                    href={`#/${page.slug}`}
                    className="depth group relative flex h-full flex-col rounded-card-sm bg-surface p-5 transition-colors hover:[--depth-edge:rgb(255_236_224/0.24)]"
                  >
                    <span className="round grid size-9 place-items-center bg-white/[0.05] text-accent">
                      <Icon className="size-4" />
                    </span>
                    <h3 className="mt-4 text-[17px] font-semibold tracking-tight">{page.title}</h3>
                    <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-muted">
                      <Inline text={page.description} />
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-accent">
                      Lire la page
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>
    </>
  )
}
