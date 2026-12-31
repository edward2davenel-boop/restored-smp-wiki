import { cx } from '../lib/cx'
import { brand } from '../content'

/**
 * Official Restored SMP logo (public/img/logo.png).
 * The file is used as-is: never redrawn, recropped or stretched.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}img/logo.png`}
      alt="Logo Restored SMP"
      width={512}
      height={522}
      className={cx('w-auto shrink-0 select-none object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)]', className ?? 'h-12')}
    />
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#/" aria-label={`${brand.name} · accueil`} className={cx('group inline-flex shrink-0 items-center gap-3', className)}>
      <LogoMark className="h-12 w-auto transition-transform duration-100 group-hover:-translate-y-0.5 sm:h-[52px]" />
      <span className="hidden font-pixel text-[21px] font-bold tracking-wide text-fg sm:inline">{brand.name}</span>
    </a>
  )
}
