import { useTranslation } from '../../i18n/LocaleContext'
import { useContent } from '../../content/useContent'
import { SectionHeading } from '../common/SectionHeading'
import { FadeInSection } from '../common/FadeInSection'
import { CourseCard } from './CourseCard'

export function Teaching() {
  const { t } = useTranslation()
  const content = useContent()

  return (
    <section id="ensino" className="border-b border-white/5 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          kicker={t.teaching.kicker}
          heading={t.teaching.heading}
          intro={t.teaching.intro}
        />
        <FadeInSection>
          <div className="grid gap-6 sm:grid-cols-2">
            {content.courses.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}
