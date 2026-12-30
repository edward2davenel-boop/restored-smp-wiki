import { cx } from '../lib/cx'
import { brand } from '../content'

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}img/logo.png`}
      alt=""
      aria-hidden
      width={512}
      height={522}
      className={cx('h-10 w-auto shrink-0 transition-transform duration-200 group-hover:-rotate-3', className)}
    />
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#/" className={cx('group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[19px] font-semibold tracking-tight text-fg', className)}>
      <LogoMark />
      {brand.name}
    </a>
  )
}
