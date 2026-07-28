import { Card } from '../common/Card'
import { Badge } from '../common/Badge'
import { ExternalLinkButton } from '../common/ExternalLinkButton'
import { useTranslation } from '../../i18n/LocaleContext'

interface CourseCardProps {
  title: string
  description: string
  year: number
  repoUrl: string
}

export function CourseCard({ title, description, year, repoUrl }: CourseCardProps) {
  const { t } = useTranslation()

  return (
    <Card className="flex h-full flex-col gap-4">
      <div className="flex items-start justify-between gap-4">
        <h4 className="font-display text-lg font-semibold text-ink">{title}</h4>
        <Badge>{String(year)}</Badge>
      </div>
      <p className="text-sm text-ink/70">{description}</p>
      <ExternalLinkButton href={repoUrl} className="mt-auto">
        {t.teaching.viewMaterial}
      </ExternalLinkButton>
    </Card>
  )
}
