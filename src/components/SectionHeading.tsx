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
    <Reveal className={cx('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className="inline-flex items-center gap-2 font-pixel text-[15px] font-semibold uppercase tracking-wide text-lava">
          <span aria-hidden className="h-1 w-1 bg-lava" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-balance font-pixel text-[32px] font-bold leading-[1.08] tracking-wide text-pixel-shadow sm:text-[42px]">{title}</h2>
      <span aria-hidden className="mt-4 flex gap-1">
        <span className="h-2 w-2 bg-accent" />
        <span className="h-2 w-2 bg-accent-3" />
        <span className="h-2 w-2 bg-lava" />
        <span className="h-2 w-2 bg-grass" />
      </span>
      {description && <p className="mt-4 text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">{description}</p>}
    </Reveal>
  )
}
