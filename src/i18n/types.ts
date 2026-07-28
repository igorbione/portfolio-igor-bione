export type Locale = 'pt' | 'en' | 'es'

export interface UiDictionary {
  meta: {
    htmlLang: string
    title: string
    description: string
  }
  nav: {
    about: string
    projects: string
    teaching: string
    writing: string
    articles: string
    contact: string
    openMenu: string
    closeMenu: string
    languageLabel: string
  }
  hero: {
    kicker: string
    name: string
    role: string
    tagline: string
    subTagline: string
    ctaProjects: string
    ctaContact: string
    ctaResume: string
    photoAlt: string
  }
  about: {
    kicker: string
    heading: string
    intro: string
    quote: string
    cardsHeading: string
    timelineHeading: string
    skillsHeading: string
    certificationsHeading: string
    closingLine: string
    ctaProjects: string
  }
  projects: {
    kicker: string
    heading: string
    intro: string
    viewOnGithub: string
    categories: {
      generativeAi: string
      dataScience: string
      automation: string
    }
  }
  teaching: {
    kicker: string
    heading: string
    intro: string
    viewMaterial: string
  }
  writing: {
    kicker: string
    heading: string
    intro: string
    readOnLinkedIn: string
    originalLanguageNote: string
  }
  articles: {
    kicker: string
    heading: string
    intro: string
    accessArticle: string
  }
  footer: {
    heading: string
    copyright: string
    externalLinkNote: string
  }
  common: {
    newTab: string
    statusActive: string
    statusPermanent: string
  }
}
