import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Copy,
  Gamepad2,
  HelpCircle,
  MessageCircle,
  ScrollText,
  Server,
  ShoppingBag,
  Terminal,
  ThumbsUp,
  Users,
} from 'lucide-react'
import { useState } from 'react'

import { Inline } from '../components/Blocks'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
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

const quickstartIcons = [MessageCircle, Server, ScrollText, Compass]

const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
}

function useCopy(value: string) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }
  return { copied, copy }
}

function CopyIcon({ copied }: { copied: boolean }) {
  return (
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
  )
}

function IpBox({ label, value, display }: { label: string; value: string; display?: string }) {
  const { copied, copy } = useCopy(value)
  return (
    <motion.button
      type="button"
      onClick={copy}
      title="Copier l’adresse du serveur"
      whileTap={{ scale: 0.98 }}
      className="group flex min-h-[62px] min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left backdrop-blur-md transition-colors hover:border-accent/50 hover:bg-white/[0.07]"
    >
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-faint">{label}</span>
        <span className="mt-0.5 block break-all font-mono text-[13px] font-medium leading-snug text-fg sm:text-[13.5px]">{display ?? value}</span>
      </span>
      <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-bg/50 px-2.5 py-1.5 text-[12.5px] font-semibold text-accent transition-colors group-hover:border-accent/40">
        <CopyIcon copied={copied} />
        {copied ? 'Copié' : 'Copier'}
      </span>
    </motion.button>
  )
}

export function Home() {
  const docs = pages.filter((page) => page.slug !== 'accueil')
  const cta = server.discord
    ? { label: 'Rejoindre le Discord', href: server.discord, external: true }
    : { label: 'Rejoindre le serveur', href: '#/rejoindre', external: false }

  const stats = [
    { label: 'Joueurs en ligne', node: <ServerStatus variant="stat" /> },
    { label: 'Édition', node: <span className="text-[26px] font-bold leading-none tracking-tight text-fg">{server.edition}</span> },
    { label: 'Version', node: <span className="text-[26px] font-bold leading-none tracking-tight text-fg">{server.version}</span> },
    { label: 'Pages du wiki', node: <span className="text-[26px] font-bold leading-none tracking-tight text-fg">{docs.length}</span> },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-16">
        <img
          src={`${import.meta.env.BASE_URL}img/sunset.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(9,9,11,0.35)_0%,rgba(9,9,11,0.82)_55%,#09090b_100%)]"
        />
        <div aria-hidden className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[-20%] h-[520px] w-[820px] max-w-none -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
        />

        <Container className="relative max-w-[1200px] pb-16 pt-20 sm:pb-20 sm:pt-28">
          <motion.div variants={heroContainer} initial="hidden" animate="show" className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <motion.p
              variants={heroItem}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-1.5 text-[13px] font-medium text-fg backdrop-blur-md"
            >
              <span className="size-1.5 animate-pulse rounded-full bg-accent" />
              {home.badge}
            </motion.p>

            <motion.h1
              variants={heroItem}
              className="mt-6 text-balance text-[42px] font-bold leading-[1.03] tracking-[-0.035em] sm:text-[62px] lg:text-[72px]"
            >
              {home.title} <span className="bg-gradient-to-r from-accent via-accent-2 to-accent bg-clip-text text-transparent">{home.highlight}</span>
            </motion.h1>

            <motion.p variants={heroItem} className="mt-6 max-w-2xl text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]">
              {home.description}
            </motion.p>

            <motion.div variants={heroItem} className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Button size="lg" href={home.primary.href}>
                {home.primary.label}
                <ArrowRight />
              </Button>
              <Button size="lg" variant="secondary" href={home.secondary.href}>
                {home.secondary.label}
              </Button>
            </motion.div>

            <motion.div variants={heroItem} className="mt-10 grid w-full gap-3 sm:grid-cols-2">
              <IpBox label="Adresse Java" value={server.ip} />
              <IpBox
                label="Adresse Bedrock"
                value={`${server.bedrock.ip}:${server.bedrock.port}`}
                display={`${server.bedrock.ip}:${server.bedrock.port}`}
              />
            </motion.div>
          </motion.div>

          {/* Stats strip */}
          <Reveal delay={0.25} y={22} className="mt-16">
            <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-bg/70 backdrop-blur-md lg:grid-cols-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`p-5 sm:p-6 ${i % 2 === 1 ? 'border-l border-white/[0.07]' : ''} ${i >= 2 ? 'border-t border-white/[0.07] lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} ${i === 3 ? 'lg:border-l' : ''}`}
                >
                  <dt className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-faint">{stat.label}</dt>
                  <dd className="mt-2.5">{stat.node}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* Quickstart */}
      <section className="py-16 sm:py-24">
        <Container className="max-w-[1200px]">
          <SectionHeading align="left" eyebrow="Démarrage rapide" title="Bien démarrer sur le serveur" />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.quickstart.map((step, i) => {
              const Icon = quickstartIcons[i] ?? Compass
              return (
                <Reveal key={step.title} delay={i * 0.08}>
                  <li className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-accent/50">
                    <span aria-hidden className="absolute right-5 top-4 text-[42px] font-bold leading-none tracking-tighter text-white/[0.06] transition-colors group-hover:text-accent/15">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-[#160a02]">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-5 text-[18px] font-bold leading-snug tracking-tight text-fg">{step.title}</h3>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">
                      {step.command === 'ip' ? (
                        <>Dans Minecraft, ouvre Multijoueur, clique sur Ajouter un serveur et colle l’adresse.</>
                      ) : (
                        <>
                          {step.text.split(step.command)[0]}
                          <code className="rounded-md border border-line bg-white/[0.05] px-1.5 py-0.5 font-mono text-[0.86em] font-medium text-accent-2">{step.command}</code>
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

      {/* Wiki pages */}
      <section className="relative border-y border-white/[0.06] bg-surface/50 py-16 sm:py-24">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <Container className="relative max-w-[1200px]">
          <SectionHeading align="left" eyebrow="Explorer le wiki" title="Tous les guides du serveur" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {docs.map((page, i) => {
              const Icon = pageIcons[page.slug] ?? BookOpen
              return (
                <Reveal key={page.slug} delay={(i % 3) * 0.08}>
                  <a
                    href={`#/${page.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg p-6 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-accent/50"
                  >
                    <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/0 to-transparent transition-colors group-hover:via-accent/70" />
                    <span className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-[#160a02]">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-5 text-[19px] font-bold leading-snug tracking-tight text-fg">{page.title}</h3>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">
                      <Inline text={page.description} />
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent">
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

      {/* Closing CTA */}
      <section className="py-16 sm:py-24">
        <Container className="max-w-[1200px]">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-accent/25 bg-gradient-to-br from-[#1c1108] via-surface to-bg px-6 py-12 text-center sm:px-12 sm:py-16">
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[100px]"
              />
              <div className="relative">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-accent">Prêt à jouer ?</p>
                <h2 className="mx-auto mt-3 max-w-2xl text-balance text-[30px] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[40px]">
                  Rejoins Restored SMP en quelques secondes
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-muted sm:text-[17px]">
                  Copie l’adresse du serveur, lance Minecraft en version {server.version} et retrouve les autres joueurs au spawn.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <IpBox label="Adresse Java" value={server.ip} />
                  <Button
                    size="lg"
                    variant="secondary"
                    href={cta.href}
                    {...(cta.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    {cta.label}
                    <ArrowRight />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
