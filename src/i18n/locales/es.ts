import type { UiDictionary } from '../types'

export const es = {
  meta: {
    htmlLang: 'es',
    title: 'Igor Bione — Científico de Datos',
    description:
      'Igor Bione, científico de datos full-stack: forecasting, IA generativa y automatización aplicados a problemas reales de negocio.',
  },
  nav: {
    about: 'Sobre mí',
    projects: 'Proyectos',
    teaching: 'Docencia',
    writing: 'Textos',
    articles: 'Artículos',
    contact: 'Contacto',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
    languageLabel: 'Seleccionar idioma',
  },
  hero: {
    kicker: 'Datos → ML → IA Generativa',
    name: 'Igor Bione',
    role: 'Científico de Datos',
    tagline: 'Datos que se convierten en decisiones — y resultados medibles.',
    subTagline:
      'Forecasting, IA generativa y automatización aplicados a problemas reales de negocio.',
    ctaProjects: 'Ver Proyectos',
    ctaContact: 'Contactar',
    ctaResume: 'Descargar Currículum',
    photoAlt: 'Foto de Igor Bione',
  },
  about: {
    kicker: 'Quién soy',
    heading: 'Sobre mí',
    intro:
      'Igor Bione es científico de datos con actuación de punta a punta: desde la ingeniería de pipelines hasta el despliegue de modelos de machine learning en producción, pasando por automatización con IA generativa y comunicación de resultados directamente a la dirección. Ha entregado modelos de forecasting que redujeron el desperdicio en un 45%, sistemas de recomendación que aumentaron las ventas en un 25% y agentes de IA generativa en producción que ya generaron R$ 3 millones en ventas. MBA en Data Science & Analytics por USP/Esalq y doctorado en modelado estadístico aplicado (UFG).',
    quote:
      'Todo proyecto empieza con la misma pregunta: ¿cuál es el problema de negocio detrás de ese número? Antes de abrir un notebook, Igor mapea el proceso, entiende el dolor del área y solo entonces diseña la solución — modelo, automatización o dashboard, lo que resuelva de forma más directa. Así fue como una observación de inventario se convirtió en un modelo de forecasting en producción con un 45% menos de desperdicio, y una tabla de transacciones se convirtió en un sistema de recomendación probado en A/B con un 25% más de ventas. Lo que importa no es el modelo en sí — es la decisión que desbloquea.',
    cardsHeading: 'Dónde entrego valor',
    timelineHeading: 'Trayectoria',
    skillsHeading: 'Habilidades',
    certificationsHeading: 'Certificaciones',
    closingLine:
      'Si tienes datos y una pregunta difícil, probablemente tenemos algo de qué hablar.',
    ctaProjects: 'Ver Proyectos',
  },
  projects: {
    kicker: 'Lo que construí',
    heading: 'Proyectos',
    intro:
      'Una selección de proyectos públicos que muestran el flujo completo: desde la recolección de datos hasta la automatización en producción.',
    viewOnGithub: 'Ver en GitHub',
    categories: {
      generativeAi: 'IA Generativa',
      dataScience: 'Ciencia de Datos',
      automation: 'Automatización',
    },
  },
  teaching: {
    kicker: 'Compartiendo conocimiento',
    heading: 'Docencia',
    intro: 'Material didáctico y minicursos que he impartido.',
    viewMaterial: 'Ver material',
  },
  writing: {
    kicker: 'Reflexiones',
    heading: 'Textos',
    intro: 'Artículos y reflexiones publicados en LinkedIn.',
    readOnLinkedIn: 'Leer en LinkedIn',
    originalLanguageNote: 'Artículo en portugués',
  },
  articles: {
    kicker: 'Antes de los datos',
    heading: 'Artículos Científicos',
    intro: 'Publicaciones de mi trayectoria académica en biología y ecología.',
    accessArticle: 'Acceder al Artículo',
  },
  footer: {
    heading: 'Contacto',
    copyright: '© 2026 Igor Bione',
    externalLinkNote: '(se abre en una nueva pestaña)',
  },
  common: {
    newTab: 'se abre en una nueva pestaña',
    statusActive: 'Activo',
    statusPermanent: 'Permanente',
  },
} as const satisfies UiDictionary
