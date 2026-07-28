import { useTranslation } from '../../i18n/LocaleContext'
import { useContent } from '../../content/useContent'
import { SectionHeading } from '../common/SectionHeading'
import { FadeInSection } from '../common/FadeInSection'
import { PaperCard } from './PaperCard'

export function ScientificArticles() {
  const { t } = useTranslation()
  const content = useContent()

  return (
    <section id="artigos" className="border-b border-white/5 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          kicker={t.articles.kicker}
          heading={t.articles.heading}
          intro={t.articles.intro}
        />
        <FadeInSection>
          <div className="grid gap-6 sm:grid-cols-2">
            {content.papers.map((paper) => (
              <PaperCard key={paper.id} {...paper} />
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}
