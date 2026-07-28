import { useTranslation } from '../../i18n/LocaleContext'
import { useContent } from '../../content/useContent'
import { SectionHeading } from '../common/SectionHeading'
import { ProjectCategory } from './ProjectCategory'
import type { ProjectCategory as ProjectCategoryId } from '../../content/types'

const categoryOrder: ProjectCategoryId[] = ['generativeAi', 'dataScience', 'automation']

export function Projects() {
  const { t } = useTranslation()
  const content = useContent()

  const categoryLabels: Record<ProjectCategoryId, string> = {
    generativeAi: t.projects.categories.generativeAi,
    dataScience: t.projects.categories.dataScience,
    automation: t.projects.categories.automation,
  }

  return (
    <section id="projetos" className="border-b border-white/5 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          kicker={t.projects.kicker}
          heading={t.projects.heading}
          intro={t.projects.intro}
        />
        <div className="space-y-16">
          {categoryOrder.map((category) => (
            <ProjectCategory
              key={category}
              title={categoryLabels[category]}
              projects={content.projects.filter((project) => project.category === category)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
