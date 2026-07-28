import { Card } from '../common/Card'
import type { HighlightContent } from '../../content/types'

export function HighlightCard({ title, items }: HighlightContent) {
  return (
    <Card className="h-full">
      <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm text-ink/70">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-1 text-teal">▸</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
