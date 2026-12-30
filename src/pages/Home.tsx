import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, BookOpen, Check, Compass, Copy, Gamepad2, HelpCircle, MessageCircle, ScrollText, Server, ShoppingBag, Terminal, ThumbsUp, Users } from 'lucide-react'
import { useState } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Inline } from '../components/Blocks'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ServerStatus } from '../components/ServerStatus'
import { home, pages, server } from '../content'

const pageIcons: Record<string, typeof Compass> = {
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

const quickstartIcons = [BookOpen, Server, ScrollText, Compass]

const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
}

function CopyIp({ value = server.ip }: { value?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }
  return (
    <motion.button
      type="button"
      onClick={copy}
      title="Copier l’adresse du serveur"
      whileTap={{ scale: 0.97 }}
      className="group inline-flex h-11 items-center gap-2.5 rounded-xl border border-line bg-surface/80 px-3.5 font-mono text-[13.5px] font-medium text-fg transition-colors hover:border-accent/50 hover:bg-surface"
    >
      <span className="max-w-[240px] truncate">{value}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? 'check' : 'copy'}
          className="inline-flex"
          initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.4, opacity: 0, rotate: 30 }}
          transition={{ duration: 0.14 }}
        >
          {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4 text-faint group-hover:text-fg" />}
        </motion.span>
      </AnimatePresence>
      <span className="font-sans text-[13px] font-medium text-accent">{copied ? 'Copié !' : 'Copier'}</span>
    </motion.button>
  )
}

export function Home() {
  const docs = pages.filter((page) => page.slug !== 'accueil')
  return (
    <>
      <section className="relative overflow-hidden pt-28 sm:pt-32">
        <img
          src={`${import.meta.env.BASE_URL}img/sunset.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,8,5,0.72)_0%,rgba(16,11,8,0.86)_55%,#120d09_100%)]"
        />

        <Container className="relative">
          <div className="grid items-center gap-12 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pb-24">
            <motion.div variants={heroContainer} initial="hidden" animate="show">
              <motion.p
                variants={heroItem}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3.5 py-1.5 text-[13px] font-medium text-fg backdrop-blur"
              >
                <span className="size-1.5 animate-pulse rounded-full bg-accent" />
                {home.badge}
              </motion.p>

              <motion.h1
                variants={heroItem}
                className="mt-5 text-balance text-[40px] font-bold leading-[1.05] tracking-tight sm:text-[54px] lg:text-[60px]"
              >
                {home.title} <span className="text-accent">{home.highlight}</span>
              </motion.h1>

              <motion.p variants={heroItem} className="mt-5 max-w-xl text-pretty text-[17px] leading-relaxed text-muted sm:text-[18px]">
                {home.description}
              </motion.p>

              <motion.div variants={heroItem} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" href={home.primary.href}>
                  {home.primary.label}
                  <ArrowRight />
                </Button>
                <Button size="lg" variant="secondary" href={home.secondary.href}>
                  {home.secondary.label}
                </Button>
              </motion.div>

              <motion.div variants={heroItem} className="mt-8 flex flex-wrap items-center gap-3">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-faint">Adresse Java</span>
                <CopyIp />
              </motion.div>
              <motion.div variants={heroItem} className="mt-3 flex flex-wrap items-center gap-3">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-faint">Adresse Bedrock</span>
                <CopyIp value={`${server.bedrock.ip}:${server.bedrock.port}`} />
              </motion.div>
            </motion.div>

            {/* Server card. */}
            <Reveal delay={0.25} y={24}>
              <div className="overflow-hidden rounded-2xl border border-line bg-surface/90 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur">
                <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
                  <span className="text-[16px] font-semibold tracking-tight text-fg">Restored SMP</span>
                  <ServerStatus />
                </div>
                <div className="p-5">
                  <div className="rounded-xl border border-line bg-bg/60 p-4">
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-faint">Adresse Java</p>
                    <p className="mt-1 break-all font-mono text-[15.5px] font-medium text-fg">{server.ip}</p>
                  </div>
                  <div className="mt-3 rounded-xl border border-line bg-bg/60 p-4">
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-faint">Adresse Bedrock</p>
                    <p className="mt-1 break-all font-mono text-[15.5px] font-medium text-fg">
                      {server.bedrock.ip}:{server.bedrock.port}
                    </p>
                  </div>
                  <dl className="mt-4 grid grid-cols-2 gap-3">
                    {[
                      { label: 'Édition', value: server.edition, icon: Gamepad2 },
                      { label: 'Version', value: server.version, icon: Server },
                      { label: 'Mode de jeu', value: server.mode, icon: Compass },
                      { label: 'Wiki', value: `${docs.length} pages`, icon: BookOpen },
                    ].map((item) => (
                      <div key={item.label} className="rounded-xl border border-line bg-bg/60 p-3.5">
                        <dt className="flex items-center gap-1.5 text-[12px] font-medium text-faint">
                          <item.icon className="size-3.5 text-accent" />
                          {item.label}
                        </dt>
                        <dd className="mt-1.5 text-[14.5px] font-medium text-fg">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading align="left" eyebrow="Démarrage rapide" title="Bien démarrer sur le serveur" />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.quickstart.map((step, i) => {
              const Icon = quickstartIcons[i] ?? Compass
              return (
                <Reveal key={step.title} delay={i * 0.08}>
                  <li className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/40">
                    <span className="grid size-10 place-items-center rounded-xl bg-accent/12 text-accent">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 text-[18px] font-semibold leading-snug tracking-tight text-fg">{step.title}</h3>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">
                      {step.command === 'ip' ? (
                        <>Dans Minecraft, ouvre Multijoueur, clique sur Ajouter un serveur et colle l’adresse.</>
                      ) : (
                        <>
                          {step.text.split(step.command)[0]}
                          <code className="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[0.86em] font-medium text-accent-2">{step.command}</code>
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

      <section className="border-y border-line bg-surface/40 py-16 sm:py-24">
        <Container>
          <SectionHeading align="left" eyebrow="Explorer le wiki" title="Les pages du wiki" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {docs.map((page, i) => {
              const Icon = pageIcons[page.slug] ?? BookOpen
              return (
                <Reveal key={page.slug} delay={(i % 3) * 0.08}>
                  <a
                    href={`#/${page.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,transform] hover:-translate-y-1 hover:border-accent/50"
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-accent/12 text-accent">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 text-[19px] font-semibold leading-snug tracking-tight text-fg">{page.title}</h3>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">
                      <Inline text={page.description} />
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-accent">
                      Lire la page
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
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
