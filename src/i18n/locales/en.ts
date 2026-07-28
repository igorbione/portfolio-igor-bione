import type { UiDictionary } from '../types'

export const en = {
  meta: {
    htmlLang: 'en',
    title: 'Igor Bione — Data Scientist',
    description:
      'Igor Bione, full-stack data scientist: forecasting, generative AI and automation applied to real business problems.',
  },
  nav: {
    about: 'About',
    projects: 'Projects',
    teaching: 'Teaching',
    writing: 'Writing',
    articles: 'Papers',
    contact: 'Contact',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    languageLabel: 'Select language',
  },
  hero: {
    kicker: 'Data → ML → Generative AI',
    name: 'Igor Bione',
    role: 'Data Scientist',
    tagline: 'Data that becomes decisions — and measurable results.',
    subTagline:
      'Forecasting, generative AI and automation applied to real business problems.',
    ctaProjects: 'View Projects',
    ctaContact: 'Get in Touch',
    ctaResume: 'Download Résumé',
    photoAlt: 'Photo of Igor Bione',
  },
  about: {
    kicker: 'Who I am',
    heading: 'About',
    intro:
      'Igor Bione is a full-stack data scientist working end to end: from pipeline engineering to deploying machine learning models in production, through generative-AI automation and communicating results straight to leadership. He has delivered forecasting models that cut waste by 45%, recommendation systems that increased sales by 25%, and production generative-AI agents that have already generated R$3 million in sales. MBA in Data Science & Analytics from USP/Esalq and a PhD in applied statistical modeling (UFG).',
    quote:
      "Every project starts with the same question: what's the business problem behind this number? Before opening a notebook, Igor maps the process, understands the pain point, and only then designs the solution — model, automation or dashboard, whatever solves it most directly. That's how an inventory observation became a production forecasting model with 45% less waste, and a transactions table became a recommendation system A/B-tested to a 25% sales lift. What matters isn't the model itself — it's the decision it unlocks.",
    cardsHeading: 'Where I deliver value',
    timelineHeading: 'Timeline',
    skillsHeading: 'Skills',
    certificationsHeading: 'Certifications',
    closingLine:
      "If you have data and a hard question, we probably have something to talk about.",
    ctaProjects: 'View Projects',
  },
  projects: {
    kicker: 'What I built',
    heading: 'Projects',
    intro:
      'A selection of public projects showing the full pipeline: from data collection to automation in production.',
    viewOnGithub: 'View on GitHub',
    categories: {
      generativeAi: 'Generative AI',
      dataScience: 'Data Science',
      automation: 'Automation',
    },
  },
  teaching: {
    kicker: 'Sharing knowledge',
    heading: 'Teaching',
    intro: 'Course material and workshops I have taught.',
    viewMaterial: 'View material',
  },
  writing: {
    kicker: 'Reflections',
    heading: 'Writing',
    intro: 'Articles and reflections published on LinkedIn.',
    readOnLinkedIn: 'Read on LinkedIn',
    originalLanguageNote: 'Article in Portuguese',
  },
  articles: {
    kicker: 'Before data',
    heading: 'Scientific Papers',
    intro: 'Publications from my academic background in biology and ecology.',
    accessArticle: 'Access Paper',
  },
  footer: {
    heading: 'Contact',
    copyright: '© 2026 Igor Bione',
    externalLinkNote: '(opens in a new tab)',
  },
  common: {
    newTab: 'opens in a new tab',
    statusActive: 'Active',
    statusPermanent: 'Permanent',
  },
} as const satisfies UiDictionary
