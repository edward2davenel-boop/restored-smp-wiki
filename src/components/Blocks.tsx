import { Info, Terminal, TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'

import type { Block } from '../content'
import { cx } from '../lib/cx'
import { Reveal } from './Reveal'

// Turns **bold** and `code` markers in the copy into styled inline spans.
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-fg">
              {part.slice(2, -2)}
            </strong>
          )
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code key={i} className="border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[0.86em] font-medium text-lava">
              {part.slice(1, -1)}
            </code>
          )
        }
        return part
      })}
    </>
  )
}

function Callout({ tone = 'info', title, text }: { tone?: 'info' | 'warn'; title?: string; text: string }) {
  const Icon = tone === 'warn' ? TriangleAlert : Info
  return (
    <aside
      className={cx(
        'card-3d voxel relative flex gap-4 bg-surface p-5 pl-6 shadow-[inset_0_0_0_2px_#343942,inset_0_-4px_0_#0d0f12]',
        tone === 'warn' && 'bg-[#1a1207] shadow-[inset_0_0_0_2px_#ff7a1a,inset_0_-4px_0_#8a3300]',
      )}
    >
      <span aria-hidden className={cx('absolute inset-y-0 left-0 w-1.5', tone === 'warn' ? 'bg-lava' : 'bg-accent/70')} />
      <span
        className={cx(
          'mt-0.5 grid size-9 shrink-0 place-items-center border-2',
          tone === 'warn' ? 'border-lava/60 bg-lava/15 text-lava' : 'border-accent/50 bg-accent/10 text-accent',
        )}
      >
        <Icon className="size-4.5" />
      </span>
      <div className="min-w-0">
        {title && <p className="font-pixel text-[18px] font-bold leading-tight text-fg">{title}</p>}
        <p className={cx('text-[15.5px] leading-relaxed text-muted', title && 'mt-1.5')}>
          <Inline text={text} />
        </p>
      </div>
    </aside>
  )
}

function renderBlock(block: Block): ReactNode {
  switch (block.type) {
    case 'h':
      return (
        <h2 className="mt-10 flex scroll-mt-28 items-center gap-3 font-pixel text-[22px] font-bold leading-tight text-fg first:mt-0 sm:text-[26px]">
          <span aria-hidden className="h-6 w-2 shrink-0 bg-accent shadow-[inset_0_-2px_0_#b3490a]" />
          <span>
            <Inline text={block.text} />
          </span>
        </h2>
      )
    case 'p':
      return (
        <p className="text-[16px] leading-[1.8] text-muted">
          <Inline text={block.text} />
        </p>
      )
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul'
      return (
        <Tag
          className={cx(
            'flex flex-col gap-3 pl-5 text-[16px] leading-relaxed text-muted',
            block.ordered ? 'list-decimal' : 'list-[square]',
          )}
        >
          {block.items.map((item, j) => (
            <li key={j} className="pl-1.5 marker:font-semibold marker:text-accent">
              <Inline text={item} />
            </li>
          ))}
        </Tag>
      )
    }
    case 'callout':
      return <Callout tone={block.tone} title={block.title} text={block.text} />
    case 'table':
      return (
        <div className="overflow-x-auto bg-surface shadow-[inset_0_0_0_2px_#343942,inset_0_-4px_0_#0d0f12]">
          <table className="w-full min-w-[460px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="bg-surface-2">
                {block.head.map((cell) => (
                  <th key={cell} className="border-b-2 border-line px-5 py-3.5 font-pixel text-[13px] font-bold uppercase tracking-[0.12em] text-lava">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-line">
              {block.rows.map((row, r) => (
                <tr key={r} className="transition-colors hover:bg-surface-2/60">
                  {row.map((cell, c) => (
                    <td key={c} className={cx('px-5 py-4 align-top leading-relaxed', c === 0 ? 'font-medium text-fg' : 'text-muted')}>
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'commands':
      return (
        <ul className="divide-y-2 divide-line bg-surface shadow-[inset_0_0_0_2px_#343942,inset_0_-4px_0_#0d0f12]">
          {block.items.map((item) => (
            <li key={item.cmd} className="flex flex-col gap-1.5 px-4 py-3.5 transition-colors hover:bg-surface-2/60 sm:flex-row sm:items-center sm:gap-5">
              <code className="inline-flex w-fit shrink-0 items-center gap-2 border-2 border-accent/40 bg-accent/10 px-2.5 py-1.5 font-mono text-[13.5px] font-medium text-lava sm:w-[280px]">
                <Terminal className="size-3.5 shrink-0 text-accent" />
                {item.cmd}
              </code>
              <span className="text-[15px] leading-snug text-muted">
                <Inline text={item.desc} />
              </span>
            </li>
          ))}
        </ul>
      )
  }
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-6">
      {blocks.map((block, i) => (
        <Reveal
          key={i}
          delay={Math.min(i, 6) * 0.07}
          variant={
            block.type === 'h'
              ? 'left'
              : block.type === 'callout' || block.type === 'table' || block.type === 'commands'
                ? 'far'
                : 'up'
          }
        >
          {renderBlock(block)}
        </Reveal>
      ))}
    </div>
  )
}

export { Blocks }
