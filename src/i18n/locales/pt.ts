import type { UiDictionary } from '../types'

export const pt = {
  meta: {
    htmlLang: 'pt-BR',
    title: 'Igor Bione — Cientista de Dados',
    description:
      'Igor Bione, cientista de dados full-stack: forecasting, IA generativa e automação aplicados a problemas reais de negócio.',
  },
  nav: {
    about: 'Sobre',
    projects: 'Projetos',
    teaching: 'Ensino',
    writing: 'Textos',
    articles: 'Artigos',
    contact: 'Contato',
    openMenu: 'Abrir menu de navegação',
    closeMenu: 'Fechar menu de navegação',
    languageLabel: 'Selecionar idioma',
  },
  hero: {
    kicker: 'Dados → ML → IA Generativa',
    name: 'Igor Bione',
    role: 'Cientista de Dados',
    tagline: 'Dados que viram decisão — e resultado mensurável.',
    subTagline:
      'Forecasting, IA generativa e automação aplicados a problemas reais de negócio.',
    ctaProjects: 'Ver Projetos',
    ctaContact: 'Entrar em Contato',
    ctaResume: 'Baixar Currículo',
    photoAlt: 'Foto de Igor Bione',
  },
  about: {
    kicker: 'Quem sou eu',
    heading: 'Sobre',
    intro:
      'Igor Bione é cientista de dados com atuação de ponta a ponta: da engenharia de pipelines ao deploy de modelos de machine learning em produção, passando por automação com IA generativa e comunicação de resultados direto para a diretoria. Já entregou modelos de forecasting que reduziram desperdício em 45%, sistemas de recomendação que aumentaram vendas em 25% e agentes de IA generativa em produção que já geraram R$ 3 milhões em vendas. MBA em Data Science & Analytics pela USP/Esalq e doutorado em modelagem estatística aplicada (UFG).',
    quote:
      'Todo projeto começa com a mesma pergunta: qual é o problema de negócio por trás desse número? Antes de abrir um notebook, Igor mapeia o processo, entende a dor da área e só então desenha a solução — modelo, automação ou dashboard, o que resolver mais direto. Foi assim que uma observação de estoque virou um modelo de forecasting em produção com 45% menos desperdício, e uma tabela de transações virou um sistema de recomendação testado em A/B com 25% mais vendas. O resultado que importa não é o modelo em si — é a decisão que ele destrava.',
    cardsHeading: 'Onde eu entrego valor',
    timelineHeading: 'Trajetória',
    skillsHeading: 'Skills',
    certificationsHeading: 'Certificações',
    closingLine:
      'Se você tem dados e uma pergunta difícil, provavelmente temos algo para conversar.',
    ctaProjects: 'Ver Projetos',
  },
  projects: {
    kicker: 'O que eu construí',
    heading: 'Projetos',
    intro:
      'Uma seleção de projetos públicos que demonstram o fluxo completo: da coleta de dados à automação em produção.',
    viewOnGithub: 'Ver no GitHub',
    categories: {
      generativeAi: 'IA Generativa',
      dataScience: 'Data Science',
      automation: 'Automação',
    },
  },
  teaching: {
    kicker: 'Compartilhando conhecimento',
    heading: 'Ensino',
    intro: 'Material didático e minicursos que já ministrei.',
    viewMaterial: 'Ver material',
  },
  writing: {
    kicker: 'Reflexões',
    heading: 'Textos',
    intro: 'Artigos e reflexões publicados no LinkedIn.',
    readOnLinkedIn: 'Ler no LinkedIn',
    originalLanguageNote: '',
  },
  articles: {
    kicker: 'Antes dos dados',
    heading: 'Artigos Científicos',
    intro: 'Publicações da minha trajetória acadêmica em biologia e ecologia.',
    accessArticle: 'Acessar Artigo',
  },
  footer: {
    heading: 'Contato',
    copyright: '© 2026 Igor Bione',
    externalLinkNote: '(abre em nova aba)',
  },
  common: {
    newTab: 'abre em nova aba',
    statusActive: 'Ativo',
    statusPermanent: 'Permanente',
  },
} as const satisfies UiDictionary
