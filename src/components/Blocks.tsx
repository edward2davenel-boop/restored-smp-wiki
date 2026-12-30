import { Info, Terminal, TriangleAlert } from 'lucide-react'

import type { Block } from '../content'
import { cx } from '../lib/cx'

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
            <code key={i} className="rounded-[6px] bg-white/[0.07] px-1.5 py-0.5 font-mono text-[0.88em] text-accent-2">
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
        'depth relative flex gap-3.5 rounded-card-sm bg-surface p-5',
        tone === 'warn' && '[--depth-edge:rgb(255_77_109/0.35)]',
      )}
    >
      <span
        className={cx(
          'round mt-0.5 grid size-7 shrink-0 place-items-center',
          tone === 'warn' ? 'bg-accent-3/15 text-accent-3' : 'bg-accent/15 text-accent',
        )}
      >
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        {title && <p className="text-[15px] font-semibold text-fg">{title}</p>}
        <p className={cx('text-[15px] leading-relaxed text-muted', title && 'mt-1')}>
          <Inline text={text} />
        </p>
      </div>
    </aside>
  )
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-5">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h':
            return (
              <h2 key={i} className="mt-5 scroll-mt-28 text-[22px] font-semibold tracking-[-0.02em] first:mt-0 sm:text-[26px]">
                <Inline text={block.text} />
              </h2>
            )
          case 'p':
            return (
              <p key={i} className="text-[16px] leading-[1.75] text-muted">
                <Inline text={block.text} />
              </p>
            )
          case 'list': {
            const Tag = block.ordered ? 'ol' : 'ul'
            return (
              <Tag key={i} className={cx('flex flex-col gap-2.5 pl-5 text-[16px] leading-relaxed text-muted', block.ordered ? 'list-decimal' : 'list-disc')}>
                {block.items.map((item, j) => (
                  <li key={j} className="pl-1 marker:text-accent">
                    <Inline text={item} />
                  </li>
                ))}
              </Tag>
            )
          }
          case 'callout':
            return <Callout key={i} tone={block.tone} title={block.title} text={block.text} />
          case 'table':
            return (
              <div key={i} className="depth relative overflow-x-auto rounded-card-sm bg-surface">
                <table className="w-full min-w-[460px] border-collapse text-left text-[15px]">
                  <thead>
                    <tr className="border-b border-line">
                      {block.head.map((cell) => (
                        <th key={cell} className="px-5 py-3.5 text-[13px] font-medium uppercase tracking-[0.06em] text-faint">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {block.rows.map((row, r) => (
                      <tr key={r}>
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
              <ul key={i} className="depth relative divide-y divide-line overflow-hidden rounded-card-sm bg-surface">
                {block.items.map((item) => (
                  <li key={item.cmd} className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:gap-5">
                    <code className="inline-flex w-fit shrink-0 items-center gap-2 rounded-[8px] bg-white/[0.06] px-2.5 py-1 font-mono text-[13.5px] text-accent-2 sm:w-[260px]">
                      <Terminal className="size-3.5 shrink-0 text-faint" />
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
      })}
    </div>
  )
}

export { Blocks }
