import { cx } from '../lib/cx'
import { Reveal } from './Reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  className?: string
}) {
  return (
    <Reveal variant={align === 'left' ? 'left' : 'up'} className={cx('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className="inline-flex items-center gap-2 font-pixel text-[13.5px] font-bold uppercase tracking-[0.16em] text-lava">
          <span aria-hidden className="h-2 w-2 bg-lava" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-balance font-pixel text-[30px] font-bold uppercase leading-[1.05] text-pixel-shadow sm:text-[40px]">{title}</h2>
      <span aria-hidden className="mt-4 flex gap-1">
        <span className="heading-block h-2 w-2 bg-accent" />
        <span className="heading-block h-2 w-2 bg-accent-3" />
        <span className="heading-block h-2 w-2 bg-lava" />
        <span className="heading-block h-2 w-2 bg-grass" />
      </span>
      {description && <p className="mt-4 text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">{description}</p>}
    </Reveal>
  )
}
