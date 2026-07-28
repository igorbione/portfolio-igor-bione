import type { TimelineEntryContent } from '../../content/types'

interface TimelineTableProps {
  entries: TimelineEntryContent[]
  footnote: string
}

export function TimelineTable({ entries, footnote }: TimelineTableProps) {
  return (
    <div>
      <ol className="space-y-6 border-l border-white/10 pl-6">
        {entries.map((entry) => (
          <li key={entry.id} className="relative">
            <span className="absolute -left-[1.65rem] top-1.5 h-2.5 w-2.5 rounded-full bg-teal" />
            <p className="font-mono text-sm text-amber">{entry.period}</p>
            <p className="mt-1 text-ink/80">{entry.milestone}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-ink/50">{footnote}</p>
    </div>
  )
}
