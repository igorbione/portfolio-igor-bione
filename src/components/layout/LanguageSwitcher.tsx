import { useTranslation } from '../../i18n/LocaleContext'
import type { Locale } from '../../i18n/types'

const locales: { code: Locale; label: string }[] = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
]

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useTranslation()

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className="flex items-center gap-1 font-mono text-sm"
    >
      {locales.map(({ code, label }, index) => (
        <span key={code} className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={locale === code}
            className={`rounded px-1.5 py-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
              locale === code ? 'text-amber' : 'text-ink/50 hover:text-ink'
            }`}
          >
            {label}
          </button>
          {index < locales.length - 1 && <span className="text-ink/20">|</span>}
        </span>
      ))}
    </div>
  )
}
