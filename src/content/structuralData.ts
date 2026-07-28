import type { CertificationStatus, ProjectCategory } from './types'

export interface CertificationStructural {
  id: string
  badgeColor: string
  monogram: string
  title: string
  issuer: string
  status: CertificationStatus
}

export const certifications: CertificationStructural[] = [
  {
    id: 'databricksArchitect',
    badgeColor: '#FF3621',
    monogram: 'DB',
    title: 'Azure Databricks Platform Architect',
    issuer: 'Databricks Academy',
    status: 'active',
  },
  {
    id: 'databricksFundamentals',
    badgeColor: '#FF3621',
    monogram: 'DB',
    title: 'Databricks Fundamentals',
    issuer: 'Databricks Academy',
    status: 'active',
  },
  {
    id: 'googleDataAnalytics',
    badgeColor: '#4285F4',
    monogram: 'G',
    title: 'Certificado Profissional Google Data Analytics',
    issuer: 'Google Career Certificates',
    status: 'permanent',
  },
]

export interface ProjectStructural {
  id: string
  category: ProjectCategory
  repoUrl: string
}

export const projects: ProjectStructural[] = [
  {
    id: 'whatsappMarketAgent',
    category: 'generativeAi',
    repoUrl: 'https://github.com/igorbione/whatsapp-market-agent',
  },
  {
    id: 'logisticaTt',
    category: 'dataScience',
    repoUrl: 'https://github.com/igorbione/Projeto_Logistica_TT',
  },
  {
    id: 'librasVisaoComputacional',
    category: 'dataScience',
    repoUrl: 'https://github.com/igorbione/Projeto_Libras_Visao_Computacional',
  },
  {
    id: 'automacaoRelatorioImile',
    category: 'automation',
    repoUrl: 'https://github.com/igorbione/Automacao_Relatorio_iMile',
  },
]

export interface CourseStructural {
  id: string
  year: number
  repoUrl: string
}

export const courses: CourseStructural[] = [
  {
    id: 'cursoInverno2019',
    year: 2019,
    repoUrl: 'https://github.com/igorbione/Curso_de_inveRno_2019',
  },
  {
    id: 'minicursoEnm',
    year: 2019,
    repoUrl: 'https://github.com/igorbione/Minicurso_ENM',
  },
]

export interface WritingArticleStructural {
  id: string
  url: string
  title: string
}

export const writingArticles: WritingArticleStructural[] = [
  {
    id: 'ghibliTransparencia',
    url: 'https://www.linkedin.com/pulse/studio-ghibli-ia-e-urg%C3%AAncia-por-transpar%C3%AAncia-igor-bione-ashkf/',
    title: 'Studio Ghibli, IA e a urgência por transparência',
  },
  {
    id: 'biologoCientistaDados',
    url: 'https://www.linkedin.com/pulse/como-um-bi%C3%B3logo-foi-virar-cientista-de-dados-igor-bione-zgz2f/',
    title: 'Como um biólogo foi virar cientista de dados',
  },
  {
    id: 'viesCognitivosMl',
    url: 'https://www.linkedin.com/pulse/modelos-de-machine-learning-também-são-enviesados-lições-igor-bione-hvnjf/',
    title: 'Modelos de Machine Learning Também São Enviesados: Lições de UX Cognitiva para Cientistas de Dados',
  },
]

export interface PaperStructural {
  id: string
  url: string
  title: string
  publisher: string
  badgeColor: string
}

export const papers: PaperStructural[] = [
  {
    id: 'stryphnodendronGeographic',
    url: 'https://link.springer.com/article/10.1007/s40415-019-00520-7',
    title:
      'Geographical distribution of Stryphnodendron adstringens Mart. Coville (Fabaceae): modeling effects of climate change on past, present and future',
    publisher: 'Brazilian Journal of Botany (Springer)',
    badgeColor: '#A6CE39',
  },
  {
    id: 'stryphnodendronGenetic',
    url: 'https://link.springer.com/article/10.1007/s40415-023-00943-3',
    title:
      'Genetic diversity in Stryphnodendron adstringens (Mart.) Coville (Leguminosae, Caesalpinioideae, Clade Mimosoid) and its correlation with species richness of Stryphnodendron Mart. and related genera',
    publisher: 'Brazilian Journal of Botany (Springer)',
    badgeColor: '#A6CE39',
  },
  {
    id: 'macroecologicalRescue',
    url: 'https://nsojournals.onlinelibrary.wiley.com/doi/epdf/10.1111/ecog.04264',
    title: 'A macroecological approach to evolutionary rescue and adaptation to climate change',
    publisher: 'Ecography (Wiley)',
    badgeColor: '#1D4F91',
  },
  {
    id: 'firstCitationCorrelates',
    url: 'https://www.biorxiv.org/content/10.1101/2023.03.16.532892v1',
    title: 'Correlates of time to first citation in ecology and taxonomy',
    publisher: 'bioRxiv (Preprint)',
    badgeColor: '#BD2736',
  },
]
