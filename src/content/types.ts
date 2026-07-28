export type ProjectCategory = 'generativeAi' | 'dataScience' | 'automation'
export type CertificationStatus = 'active' | 'permanent'

export interface HighlightContent {
  id: string
  title: string
  items: string[]
}

export interface TimelineEntryContent {
  id: string
  period: string
  milestone: string
}

export interface SkillsGroupContent {
  id: string
  category: string
  items: string[]
}

export interface ProjectTranslated {
  title: string
  description: string
  tags: string[]
}

export interface CourseTranslated {
  title: string
  description: string
}

export interface ContentDictionary {
  about: {
    highlights: HighlightContent[]
    timeline: TimelineEntryContent[]
    timelineFootnote: string
    skillsGroups: SkillsGroupContent[]
    certifications: Record<string, { issuedDate: string }>
  }
  projects: Record<string, ProjectTranslated>
  courses: Record<string, CourseTranslated>
}
