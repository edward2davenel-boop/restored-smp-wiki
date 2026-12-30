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
        <p className="inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.16em] text-accent">
          <span aria-hidden className="h-px w-6 bg-accent/70" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-balance text-[30px] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[40px]">{title}</h2>
      {description && <p className="mt-4 text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">{description}</p>}
    </Reveal>
  )
}
