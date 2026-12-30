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
            <code key={i} className="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[0.86em] text-accent-2">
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
        'flex gap-3.5 rounded-2xl border border-line bg-surface p-5',
        tone === 'warn' && 'border-[#5a2a1e] bg-[#28160f]',
      )}
    >
      <span
        className={cx(
          'mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg',
          tone === 'warn' ? 'bg-accent-3/15 text-accent-3' : 'bg-accent/15 text-accent',
        )}
      >
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        {title && <p className="font-semibold text-fg">{title}</p>}
        <p className={cx('text-[15.5px] leading-relaxed text-muted', title && 'mt-1')}>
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
        <h2 className="mt-8 scroll-mt-28 text-[23px] font-semibold leading-tight tracking-tight text-fg first:mt-0 sm:text-[27px]">
          <Inline text={block.text} />
        </h2>
      )
    case 'p':
      return (
        <p className="text-[16px] leading-[1.75] text-muted">
          <Inline text={block.text} />
        </p>
      )
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul'
      return (
        <Tag className={cx('flex flex-col gap-2.5 pl-5 text-[16px] leading-relaxed text-muted', block.ordered ? 'list-decimal' : 'list-disc')}>
          {block.items.map((item, j) => (
            <li key={j} className="pl-1 marker:text-accent">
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
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[460px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-line bg-bg/50">
                {block.head.map((cell) => (
                  <th key={cell} className="px-5 py-3 text-[12px] font-semibold uppercase tracking-wider text-faint">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {block.rows.map((row, r) => (
                <tr key={r} className="transition-colors hover:bg-surface-2/50">
                  {row.map((cell, c) => (
                    <td key={c} className={cx('px-5 py-3.5 align-top leading-relaxed', c === 0 ? 'font-medium text-fg' : 'text-muted')}>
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
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
          {block.items.map((item) => (
            <li key={item.cmd} className="flex flex-col gap-1.5 px-4 py-3.5 transition-colors hover:bg-surface-2/50 sm:flex-row sm:items-center sm:gap-5">
              <code className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-[13.5px] font-medium text-accent-2 sm:w-[270px]">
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
        <Reveal key={i} delay={Math.min(i, 4) * 0.05} y={14}>
          {renderBlock(block)}
        </Reveal>
      ))}
    </div>
  )
}

export { Blocks }
