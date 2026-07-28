import { Card } from '../common/Card'
import { Badge } from '../common/Badge'
import { ExternalLinkButton } from '../common/ExternalLinkButton'
import { useTranslation } from '../../i18n/LocaleContext'

interface ArticleCardProps {
  title: string
  url: string
}

export function ArticleCard({ title, url }: ArticleCardProps) {
  const { t } = useTranslation()

  return (
    <Card className="flex h-full flex-col gap-4">
      <Badge>LinkedIn</Badge>
      <h4 className="font-display text-lg font-semibold text-ink">{title}</h4>
      {t.writing.originalLanguageNote && (
        <p className="text-xs text-ink/50">{t.writing.originalLanguageNote}</p>
      )}
      <ExternalLinkButton href={url} className="mt-auto">
        {t.writing.readOnLinkedIn}
      </ExternalLinkButton>
    </Card>
  )
}
