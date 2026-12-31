import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check, Copy, Gamepad2, HelpCircle, MessageCircle, ScrollText, ShoppingBag, Terminal, ThumbsUp, Users } from 'lucide-react'
import { useState } from 'react'

import { Inline } from '../components/Blocks'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { LogoMark } from '../components/Logo'
import { PixelIcon } from '../components/PixelIcons'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ServerStatus } from '../components/ServerStatus'
import { home, pages, server } from '../content'

const pageIcons: Record<string, typeof ScrollText> = {
  regles: ScrollText,
  commandes: Terminal,
  gameplay: Gamepad2,
  faq: HelpCircle,
  staff: Users,
  vote: ThumbsUp,
  boutique: ShoppingBag,
  discord: MessageCircle,
}

const quickstartIcons = ['chat', 'server', 'scroll', 'compass']

// Tiny pixel squares that burst and rain when the IP is copied.
function PixelRain({ burst }: { burst: number }) {
  if (!burst) return null
  const pixels = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2
    return {
      i,
      px: `${Math.round(Math.cos(angle) * (18 + (i % 4) * 8))}px`,
      py: `${Math.round(22 + Math.sin(angle) * 14 + (i % 3) * 10)}px`,
      color: i % 3 === 0 ? '#ffc62e' : i % 3 === 1 ? '#ff7a1a' : '#ff9a45',
      delay: `${(i % 4) * 18}ms`,
    }
  })
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-10">
      {pixels.map((p) => (
        <span
          key={`${burst}-${p.i}`}
          className="absolute size-[5px]"
          style={{
            background: p.color,
            animation: `pixel-rain 620ms steps(7, end) ${p.delay} forwards`,
            ['--px' as string]: p.px,
            ['--py' as string]: p.py,
          }}
        />
      ))}
    </span>
  )
}

function useCopy(value: string) {
  const [copied, setCopied] = useState(false)
  const [burst, setBurst] = useState(0)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setBurst((b) => b + 1)
      window.setTimeout(() => setCopied(false), 1900)
    } catch {
      setCopied(false)
    }
  }
  return { copied, burst, copy }
}

function IpBox({ label, value }: { label: string; value: string }) {
  const { copied, burst, copy } = useCopy(value)
  return (
    <motion.button
      type="button"
      onClick={copy}
      title="Copier l’adresse du serveur"
      whileTap={{ y: 2 }}
      className="voxel group relative flex min-h-[68px] min-w-0 items-center gap-3 bg-surface px-4 py-3 text-left shadow-[inset_0_0_0_2px_#3b4354,inset_0_-4px_0_#090b0e] transition-colors hover:shadow-[inset_0_0_0_2px_#ff7a1a,inset_0_-4px_0_#a84300]"
    >
      <PixelRain burst={burst} />
      <span className="min-w-0 flex-1">
        <span className="block font-pixel text-[12.5px] font-bold uppercase tracking-[0.14em] text-lava">{label}</span>
        <span className="mt-0.5 block break-all font-mono text-[13.5px] font-medium leading-snug text-fg sm:text-[14px]">{value}</span>
      </span>
      <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 border-2 border-line bg-bg px-2.5 py-1.5 text-[12.5px] font-bold text-accent-2 transition-colors group-hover:border-accent group-hover:text-lava">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? 'check' : 'copy'}
            className="inline-flex"
            initial={{ scale: 0.4 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.4 }}
            transition={{ duration: 0.12 }}
          >
            {copied ? <Check className="size-4 text-lava" /> : <Copy className="size-4" />}
          </motion.span>
        </AnimatePresence>
        {copied ? 'IP copiée' : 'Copier'}
      </span>
    </motion.button>
  )
}

// Decorative background: the real server screenshot stays clearly visible,
// with a dark gradient for legibility plus pixel blocks and square embers.
function HeroBackdrop() {
  const embers = Array.from({ length: 12 }, (_, i) => ({
    i,
    left: `${(i * 8.1 + 4) % 100}%`,
    size: i % 3 === 0 ? 5 : i % 3 === 1 ? 3 : 4,
    delay: `${(i * 1.15) % 9}s`,
    duration: `${9 + (i % 5) * 1.6}s`,
    drift: `${i % 2 === 0 ? 24 : -20}px`,
    color: i % 4 === 0 ? '#ffc62e' : i % 4 === 1 ? '#ff7a1a' : '#ff9a45',
  }))
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <img
        src={`${import.meta.env.BASE_URL}img/sunset.jpg`}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Readability gradient: light at the top so the screenshot shows, dark behind the text */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,16,20,0.25)_0%,rgba(14,16,20,0.55)_45%,rgba(14,16,20,0.94)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,16,20,0.25)_0%,rgba(14,16,20,0.55)_70%,rgba(14,16,20,0.85)_100%)]" />
      {/* Subtle warm cycle */}
      <div
        className="day-night-layer absolute inset-0 bg-[radial-gradient(ellipse_at_70%_25%,rgba(255,198,46,0.22)_0%,transparent_55%)]"
        style={{ animation: 'day-night 24s ease-in-out infinite' }}
      />
      <div className="bg-pixel absolute inset-0 opacity-30" />
      {embers.map((e) => (
        <span
          key={e.i}
          className="ember absolute bottom-[-12px] block"
          style={{
            left: e.left,
            width: e.size,
            height: e.size,
            background: e.color,
            opacity: 0,
            animation: `ember-rise ${e.duration} steps(9, end) ${e.delay} infinite`,
            ['--drift' as string]: e.drift,
          }}
        />
      ))}
    </div>
  )
}

export function Home() {
  const docs = pages.filter((page) => page.slug !== 'accueil')
  const cta = server.discord
    ? { label: 'Rejoindre le Discord', href: server.discord, external: true }
    : { label: 'Rejoindre le serveur', href: '#/rejoindre', external: false }

  const stats = [
    { label: 'Joueurs en ligne', node: <ServerStatus variant="stat" /> },
    { label: 'Édition', node: <span className="font-pixel text-[23px] font-bold leading-none text-fg">{server.edition}</span> },
    { label: 'Version', node: <span className="font-pixel text-[23px] font-bold leading-none text-fg">{server.version}</span> },
    { label: 'Guides du wiki', node: <span className="font-pixel text-[25px] font-bold leading-none text-fg">{docs.length}</span> },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-16">
        <HeroBackdrop />

        <Container className="relative pb-12 pt-6 sm:pb-16 sm:pt-10">
          {/* Official logo, large and untouched */}
          <div className="logo-drop mx-auto w-fit">
            <LogoMark className="h-36 w-auto sm:h-48 lg:h-52" />
          </div>

          <div className="mx-auto mt-4 flex max-w-3xl flex-col items-center text-center">
            <p className="hero-rise inline-flex items-center gap-2 border-2 border-line bg-bg/85 px-3.5 py-1.5 text-[13px] font-semibold text-fg" style={{ animationDelay: '0.12s' }}>
              <span className="animate-mc-pulse size-2 bg-lava" />
              {home.badge}
            </p>

            <h1
              className="hero-rise mt-4 text-balance font-pixel text-[31px] font-bold uppercase leading-[1.04] text-pixel-shadow sm:text-[43px] lg:text-[50px]"
              style={{ animationDelay: '0.2s' }}
            >
              {home.title} <span className="text-accent-2">{home.highlight}</span>
            </h1>

            <p
              className="hero-rise mt-4 max-w-2xl text-pretty text-[16.5px] leading-relaxed text-fg sm:text-[17.5px] [text-shadow:0_2px_8px_rgba(0,0,0,0.85)]"
              style={{ animationDelay: '0.28s' }}
            >
              {home.description}
            </p>

            <div className="hero-rise mt-5 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row" style={{ animationDelay: '0.36s' }}>
              <Button size="lg" href={home.primary.href}>
                {home.primary.label}
                <ArrowRight />
              </Button>
              <Button size="lg" variant="secondary" href={home.secondary.href}>
                Lire les règles
              </Button>
            </div>

            <div className="hero-rise mt-6 grid w-full gap-3 sm:grid-cols-2" style={{ animationDelay: '0.44s' }}>
              <IpBox label="Adresse Java" value={server.ip} />
              <IpBox label="Adresse Bedrock" value={`${server.bedrock.ip}:${server.bedrock.port}`} />
            </div>
          </div>

          {/* Stats strip */}
          <Reveal delay={0.1} className="mt-8">
            <dl className="voxel grid grid-cols-2 bg-surface shadow-[inset_0_0_0_2px_#3b4354,inset_0_-4px_0_#090b0e] lg:grid-cols-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`p-5 sm:p-6 ${i % 2 === 1 ? 'border-l-2 border-line' : ''} ${i >= 2 ? 'border-t-2 border-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l-2' : ''} ${i === 3 ? 'lg:border-l-2' : ''}`}
                >
                  <dt className="font-pixel text-[12.5px] font-bold uppercase tracking-[0.14em] text-lava">{stat.label}</dt>
                  <dd className="mt-2.5">{stat.node}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* Quickstart, on a second real server screenshot */}
      <section className="relative border-t-2 border-line py-16 sm:py-24">
        <img
          src={`${import.meta.env.BASE_URL}img/sunrise.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,16,20,0.88)_0%,rgba(14,16,20,0.78)_50%,rgba(14,16,20,0.92)_100%)]" />
        <div aria-hidden className="bg-pixel absolute inset-0 opacity-25" />
        <Container className="relative max-w-[1200px]">
          <SectionHeading align="left" eyebrow="Démarrage rapide" title="Bien démarrer sur le serveur" />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.quickstart.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.05}>
                <li className="voxel group relative flex h-full flex-col bg-surface p-6 shadow-[inset_0_0_0_2px_#3b4354,inset_0_-4px_0_#090b0e] transition-transform duration-100 hover:-translate-y-1">
                  <span aria-hidden className="absolute right-5 top-4 font-pixel text-[34px] font-bold leading-none text-line transition-colors group-hover:text-accent/50">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="grid size-12 place-items-center border-2 border-accent/60 bg-accent/15 text-accent-2 transition-colors group-hover:bg-accent group-hover:text-[#1c0d02]">
                    <PixelIcon name={quickstartIcons[i] ?? 'cube'} />
                  </span>
                  <h3 className="mt-5 font-pixel text-[19.5px] font-bold leading-tight text-fg">{step.title}</h3>
                  <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">
                    {step.command === 'ip' ? (
                      <>Dans Minecraft, ouvre Multijoueur, clique sur Ajouter un serveur et colle l’adresse.</>
                    ) : (
                      <>
                        {step.text.split(step.command)[0]}
                        <code className="border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[0.86em] font-medium text-lava">{step.command}</code>
                        {step.text.split(step.command)[1]}
                      </>
                    )}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Wiki pages */}
      <section className="relative border-t-2 border-line bg-bg py-16 sm:py-24">
        <div aria-hidden className="bg-pixel absolute inset-0 opacity-40" />
        <Container className="relative max-w-[1200px]">
          <SectionHeading align="left" eyebrow="Explorer le wiki" title="Tous les guides du serveur" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {docs.map((page, i) => {
              const Icon = pageIcons[page.slug]
              return (
                <Reveal key={page.slug} delay={(i % 3) * 0.05}>
                  <a
                    href={`#/${page.slug}`}
                    className="voxel group relative flex h-full flex-col bg-surface p-6 shadow-[inset_0_0_0_2px_#3b4354,inset_0_-4px_0_#090b0e] transition-transform duration-100 hover:-translate-y-1"
                  >
                    <span className="grid size-12 place-items-center border-2 border-accent/60 bg-accent/15 text-accent-2 transition-colors group-hover:bg-accent group-hover:text-[#1c0d02]">
                      {Icon ? <Icon className="size-5" /> : <PixelIcon name={page.slug === 'rejoindre' ? 'compass' : 'cube'} />}
                    </span>
                    <h3 className="mt-5 font-pixel text-[20px] font-bold leading-tight text-fg">{page.title}</h3>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">
                      <Inline text={page.description} />
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-bold text-accent-2">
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
      <section className="relative overflow-hidden border-t-2 border-line py-16 sm:py-24">
        <img
          src={`${import.meta.env.BASE_URL}img/sunset.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,16,20,0.82)_0%,rgba(20,12,6,0.9)_100%)]" />
        <Container className="relative max-w-[1200px]">
          <Reveal>
            <div className="voxel relative overflow-hidden bg-[#1a1207]/95 px-6 py-12 text-center shadow-[inset_0_0_0_3px_#ff7a1a,inset_0_-5px_0_#8a3300] sm:px-12 sm:py-16">
              <div aria-hidden className="bg-pixel absolute inset-0 opacity-40" />
              <div className="relative mx-auto w-fit">
                <LogoMark className="h-32 w-auto sm:h-40" />
              </div>
              <p className="relative mt-4 font-pixel text-[13.5px] font-bold uppercase tracking-[0.16em] text-lava">Prêt à jouer ?</p>
              <h2 className="relative mx-auto mt-3 max-w-2xl text-balance font-pixel text-[28px] font-bold uppercase leading-[1.06] text-pixel-shadow sm:text-[38px]">
                Rejoins Restored SMP en quelques secondes
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-muted">
                Copie l’adresse du serveur, lance Minecraft en version {server.version} et retrouve les autres joueurs au spawn.
              </p>
              <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <IpBox label="Adresse Java" value={server.ip} />
                <Button size="lg" variant="secondary" href={cta.href} {...(cta.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                  {cta.label}
                  <ArrowRight />
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
