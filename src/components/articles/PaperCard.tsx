import { Card } from '../common/Card'
import { Badge } from '../common/Badge'
import { ExternalLinkButton } from '../common/ExternalLinkButton'
import { useTranslation } from '../../i18n/LocaleContext'

interface PaperCardProps {
  title: string
  publisher: string
  badgeColor: string
  url: string
}

export function PaperCard({ title, publisher, badgeColor, url }: PaperCardProps) {
  const { t } = useTranslation()

  return (
    <Card className="flex h-full flex-col gap-4">
      <Badge color={badgeColor}>{publisher}</Badge>
      <h4 className="font-display text-base font-semibold leading-snug text-ink">{title}</h4>
      <ExternalLinkButton href={url} className="mt-auto">
        {t.articles.accessArticle}
      </ExternalLinkButton>
    </Card>
  )
}
