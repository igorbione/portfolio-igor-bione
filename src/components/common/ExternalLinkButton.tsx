import type { ReactNode } from 'react'
import { useTranslation } from '../../i18n/LocaleContext'
import { ExternalLinkIcon } from './icons'

interface ExternalLinkButtonProps {
  href: string
  children: ReactNode
  className?: string
}

export function ExternalLinkButton({ href, children, className = '' }: ExternalLinkButtonProps) {
  const { t } = useTranslation()

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 text-sm font-medium text-teal transition-colors hover:text-amber ${className}`}
    >
      {children}
      <ExternalLinkIcon className="h-3.5 w-3.5" />
      <span className="sr-only"> ({t.common.newTab})</span>
    </a>
  )
}
