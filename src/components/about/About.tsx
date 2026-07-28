import { useTranslation } from '../../i18n/LocaleContext'
import { useContent } from '../../content/useContent'
import { siteConfig } from '../../content/siteConfig'
import { SectionHeading } from '../common/SectionHeading'
import { FadeInSection } from '../common/FadeInSection'
import { Button } from '../common/Button'
import { HighlightCard } from './HighlightCard'
import { TimelineTable } from './TimelineTable'
import { SkillsTags } from './SkillsTags'
import { CertificationCard } from './CertificationCard'

export function About() {
  const { t } = useTranslation()
  const content = useContent()

  return (
    <section id="sobre" className="border-b border-white/5 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading kicker={t.about.kicker} heading={t.about.heading} />

        <FadeInSection>
          <p className="max-w-3xl text-lg leading-relaxed text-ink/80">{t.about.intro}</p>
        </FadeInSection>

        <FadeInSection delayMs={100}>
          <blockquote className="mt-10 max-w-3xl border-l-2 border-amber pl-6 font-display text-lg italic text-ink/90">
            “{t.about.quote}”
          </blockquote>
        </FadeInSection>

        <FadeInSection delayMs={150}>
          <h3 className="mt-16 font-display text-xl font-semibold text-ink">
            {t.about.cardsHeading}
          </h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {content.about.highlights.map((highlight) => (
              <HighlightCard key={highlight.id} {...highlight} />
            ))}
          </div>
        </FadeInSection>

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <FadeInSection>
            <h3 className="font-display text-xl font-semibold text-ink">
              {t.about.timelineHeading}
            </h3>
            <div className="mt-6">
              <TimelineTable
                entries={content.about.timeline}
                footnote={content.about.timelineFootnote}
              />
            </div>
          </FadeInSection>

          <FadeInSection delayMs={100}>
            <h3 className="font-display text-xl font-semibold text-ink">
              {t.about.skillsHeading}
            </h3>
            <div className="mt-6">
              <SkillsTags groups={content.about.skillsGroups} />
            </div>
          </FadeInSection>
        </div>

        <FadeInSection>
          <h3 className="mt-16 font-display text-xl font-semibold text-ink">
            {t.about.certificationsHeading}
          </h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {content.about.certifications.map((cert) => (
              <CertificationCard key={cert.id} {...cert} />
            ))}
          </div>
        </FadeInSection>

        <FadeInSection>
          <div className="mt-20 border-t border-white/5 pt-10 text-center">
            <p className="mx-auto max-w-xl font-display text-xl text-ink">
              {t.about.closingLine}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Button href="#projetos" variant="primary">
                {t.about.ctaProjects}
              </Button>
              <Button href={`mailto:${siteConfig.email}`} variant="secondary">
                {siteConfig.email}
              </Button>
              <Button
                href={siteConfig.linkedinUrl}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </Button>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}
