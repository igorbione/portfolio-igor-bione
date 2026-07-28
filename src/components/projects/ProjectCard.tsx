import { Card } from '../common/Card'
import { Badge } from '../common/Badge'
import { ExternalLinkButton } from '../common/ExternalLinkButton'
import { useTranslation } from '../../i18n/LocaleContext'

interface ProjectCardProps {
  title: string
  description: string
  tags: string[]
  repoUrl: string
}

export function ProjectCard({ title, description, tags, repoUrl }: ProjectCardProps) {
  const { t } = useTranslation()

  return (
    <Card className="flex h-full flex-col gap-4 hover:border-teal/40">
      <h4 className="font-display text-lg font-semibold text-ink">{title}</h4>
      <p className="text-sm text-ink/70">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
      <ExternalLinkButton href={repoUrl} className="mt-auto">
        {t.projects.viewOnGithub}
      </ExternalLinkButton>
    </Card>
  )
}
