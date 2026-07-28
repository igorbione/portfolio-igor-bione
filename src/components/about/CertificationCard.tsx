import { Card } from '../common/Card'
import { StatusPill } from '../common/Badge'
import { useTranslation } from '../../i18n/LocaleContext'
import type { CertificationStatus } from '../../content/types'

interface CertificationCardProps {
  badgeColor: string
  monogram: string
  title: string
  issuer: string
  issuedDate: string
  status: CertificationStatus
}

export function CertificationCard({
  badgeColor,
  monogram,
  title,
  issuer,
  issuedDate,
  status,
}: CertificationCardProps) {
  const { t } = useTranslation()
  const statusLabel = status === 'active' ? t.common.statusActive : t.common.statusPermanent

  return (
    <Card accentColor={badgeColor} className="flex h-full flex-col gap-4">
      <div className="flex items-start justify-between">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-lg font-display text-sm font-bold"
          style={{ backgroundColor: badgeColor, color: '#0F1117' }}
        >
          {monogram}
        </span>
        <StatusPill variant={status} label={statusLabel} />
      </div>
      <div>
        <h3 className="font-display text-base font-semibold text-ink">{title}</h3>
        <p className="mt-1 text-sm text-ink/60">{issuer}</p>
      </div>
      <p className="mt-auto font-mono text-xs text-ink/50">{issuedDate}</p>
    </Card>
  )
}
