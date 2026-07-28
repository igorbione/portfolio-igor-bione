import { useTranslation } from '../../i18n/LocaleContext'
import { RESUME_URL } from '../../content/siteConfig'
import { Button } from '../common/Button'
import { DownloadIcon } from '../common/icons'
import { ParticleBackground } from './ParticleBackground'

export function Hero() {
  const { t } = useTranslation()

  return (
    <section
      id="hero"
      aria-label={t.hero.name}
      className="relative flex min-h-screen items-center overflow-hidden border-b border-white/5"
    >
      <ParticleBackground />
      <div className="relative mx-auto grid w-full max-w-5xl gap-12 px-6 py-32 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-8">
        <div className="order-2 lg:order-1">
          <p className="font-mono text-sm uppercase tracking-widest text-amber">{t.hero.kicker}</p>
          <h1 className="mt-4 font-display text-5xl font-bold text-ink sm:text-6xl md:text-7xl">
            {t.hero.name}
          </h1>
          <p className="mt-2 font-display text-2xl text-teal sm:text-3xl">{t.hero.role}</p>
          <p className="mt-8 max-w-2xl text-xl text-ink sm:text-2xl">{t.hero.tagline}</p>
          <p className="mt-4 max-w-xl text-ink/70">{t.hero.subTagline}</p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#projetos" variant="primary">
              {t.hero.ctaProjects}
            </Button>
            <Button href="#contato" variant="secondary">
              {t.hero.ctaContact}
            </Button>
            {RESUME_URL && (
              <Button href={RESUME_URL} variant="secondary" download>
                <DownloadIcon className="h-4 w-4" />
                {t.hero.ctaResume}
              </Button>
            )}
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative aspect-square w-48 overflow-hidden rounded-2xl border border-teal/25 shadow-[0_0_60px_-15px_rgba(74,158,142,0.35)] sm:w-64 lg:w-full lg:max-w-sm">
            <img
              src={`${import.meta.env.BASE_URL}foto.jpeg`}
              alt={t.hero.photoAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
