import type { ComponentPropsWithoutRef, PointerEvent, ReactNode } from 'react'

import { spawnBurst } from '../lib/burst'
import { cx } from '../lib/cx'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

// Pixel-block buttons: notched voxel silhouette, hard bevel, dark bottom edge.
// Hover adds a soft orange glow and a light sheen; click sinks the button down
// and throws block shards from the click point.
// Dark text on vivid orange gives a contrast above 7:1.
const base =
  'voxel btn-sheen inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap font-pixel font-bold tracking-[0.02em] transition-[background-color,color,transform,filter] duration-100 active:translate-y-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0'

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-[#1c0d02] shadow-[inset_0_3px_0_#ffb266,inset_0_-4px_0_#a84300,inset_3px_0_0_#ff9848,inset_-3px_0_0_#d45c10] hover:bg-accent-2 hover:drop-shadow-[0_0_12px_rgba(255,122,26,0.65)] active:shadow-[inset_0_2px_0_#a84300,inset_0_0_0_#a84300]',
  secondary:
    'bg-surface-2 text-fg shadow-[inset_0_3px_0_#4a5366,inset_0_-4px_0_#0d0f12,inset_3px_0_0_#39414f,inset_-3px_0_0_#1a1e27] hover:text-lava hover:drop-shadow-[0_0_10px_rgba(255,122,26,0.4)] active:shadow-[inset_0_2px_0_#0d0f12,inset_0_0_0_#0d0f12]',
  ghost: 'text-muted hover:text-fg',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-13 px-6 text-[17px]',
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode }
type ButtonProps = Common & (({ href: string } & ComponentPropsWithoutRef<'a'>) | ({ href?: undefined } & ComponentPropsWithoutRef<'button'>))

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children, ...rest } = props
  const classes = cx(base, variants[variant], sizes[size], className)
  const extra = rest as ComponentPropsWithoutRef<'button'>

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    spawnBurst(e.clientX, e.clientY)
    extra.onPointerDown?.(e as never)
  }

  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as ComponentPropsWithoutRef<'a'>)} onPointerDown={onPointerDown}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...extra} onPointerDown={onPointerDown}>
      {children}
    </button>
  )
}
