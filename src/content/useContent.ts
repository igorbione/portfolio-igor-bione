import { useMemo } from 'react'
import { useTranslation } from '../i18n/LocaleContext'
import { pt } from './locales/pt'
import { en } from './locales/en'
import { es } from './locales/es'
import * as structural from './structuralData'
import type { ContentDictionary } from './types'
import type { Locale } from '../i18n/types'

const dictionaries: Record<Locale, ContentDictionary> = { pt, en, es }

export function useContent() {
  const { locale } = useTranslation()

  return useMemo(() => {
    const content = dictionaries[locale]

    return {
      about: {
        highlights: content.about.highlights,
        timeline: content.about.timeline,
        timelineFootnote: content.about.timelineFootnote,
        skillsGroups: content.about.skillsGroups,
        certifications: structural.certifications.map((cert) => ({
          ...cert,
          issuedDate: content.about.certifications[cert.id].issuedDate,
        })),
      },
      projects: structural.projects.map((project) => ({
        ...project,
        ...content.projects[project.id],
      })),
      courses: structural.courses.map((course) => ({
        ...course,
        ...content.courses[course.id],
      })),
      writingArticles: structural.writingArticles,
      papers: structural.papers,
    }
  }, [locale])
}
