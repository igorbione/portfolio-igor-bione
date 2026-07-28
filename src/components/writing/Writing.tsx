import { useTranslation } from '../../i18n/LocaleContext'
import { useContent } from '../../content/useContent'
import { SectionHeading } from '../common/SectionHeading'
import { FadeInSection } from '../common/FadeInSection'
import { ArticleCard } from './ArticleCard'

export function Writing() {
  const { t } = useTranslation()
  const content = useContent()

  return (
    <section id="textos" className="border-b border-white/5 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          kicker={t.writing.kicker}
          heading={t.writing.heading}
          intro={t.writing.intro}
        />
        <FadeInSection>
          <div className="grid gap-6 sm:grid-cols-2">
            {content.writingArticles.map((article) => (
              <ArticleCard key={article.id} title={article.title} url={article.url} />
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}
