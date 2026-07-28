import { Badge } from '../common/Badge'
import type { SkillsGroupContent } from '../../content/types'

interface SkillsTagsProps {
  groups: SkillsGroupContent[]
}

export function SkillsTags({ groups }: SkillsTagsProps) {
  return (
    <div className="space-y-6">
      {groups.map((group) => (
        <div key={group.id}>
          <p className="font-mono text-xs uppercase tracking-widest text-ink/50">
            {group.category}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
