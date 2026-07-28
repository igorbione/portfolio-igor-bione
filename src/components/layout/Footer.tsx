import { useTranslation } from '../../i18n/LocaleContext'
import { siteConfig } from '../../content/siteConfig'
import { GithubIcon, LinkedinIcon, MailIcon } from '../common/icons'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer id="contato" className="px-6 py-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
        <h2 className="font-display text-2xl font-bold text-ink">{t.footer.heading}</h2>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-2 text-ink/80 transition-colors hover:text-teal"
          >
            <MailIcon className="h-5 w-5" />
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-ink/80 transition-colors hover:text-teal"
          >
            <LinkedinIcon className="h-5 w-5" />
            LinkedIn
          </a>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-ink/80 transition-colors hover:text-teal"
          >
            <GithubIcon className="h-5 w-5" />
            GitHub
          </a>
        </div>

        <p className="text-sm text-ink/40">{t.footer.copyright}</p>
      </div>
    </footer>
  )
}
