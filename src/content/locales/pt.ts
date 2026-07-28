import type { ContentDictionary } from '../types'

export const pt = {
  about: {
    highlights: [
      {
        id: 'results',
        title: 'Resultados que já entreguei',
        items: [
          'Modelo de forecasting (LSTM + Prophet) que reduziu em 45% o desperdício de A&B em uma rede hoteleira.',
          'Sistema de recomendação que aumentou em 25% a venda de produtos-chave (validado por teste A/B).',
          'Agentes de IA em produção que geraram economia de tempo mensurável nas operações do time comercial.',
          'R$ 44 milhões em dívidas mapeados e modelo de segmentação para elevar a conversão de cobrança de 50% para 65%.',
        ],
      },
      {
        id: 'engineering',
        title: 'Engenharia de Dados & ML',
        items: [
          'Pipelines Python/SQL/PySpark/Databricks.',
          'Modelos de forecasting híbrido, classificação, clusterização e sistemas de recomendação (Apriori).',
          'MLOps com MLflow, monitoramento de drift e guardrails em produção.',
        ],
      },
      {
        id: 'appliedAi',
        title: 'IA Aplicada & Automação',
        items: [
          'Agentes de IA com LangChain e n8n em produção, integrados a ERPs (eSolution, Benner, SIENGE).',
          'Dashboards de BI de ponta a ponta em Power BI/Fabric.',
          'Automação de rotinas operacionais e de extração de dados.',
        ],
      },
    ],
    timeline: [
      {
        id: 'academicFormation',
        period: '2014-2024',
        milestone:
          'Formação acadêmica (Biologia, Mestrado e Doutorado, UFG, com período na Università degli Studi di Napoli Federico II) e início em modelagem preditiva e Machine Learning',
      },
      {
        id: 'mba',
        period: 'Out/2023-Jul/2025',
        milestone: 'MBA em Data Science & Analytics, USP/Esalq',
      },
      {
        id: 'systemaNaturae',
        period: 'Abr-Dez/2024',
        milestone: 'Analista de Dados, Systema Naturae (automação de relatórios técnicos)',
      },
      {
        id: 'wamStart',
        period: 'Dez/2024-presente',
        milestone: 'Cientista de Dados, WAM Group',
      },
      {
        id: 'consulting',
        period: 'Mar-Ago/2025',
        milestone: 'Consultoria independente em Dados e IA (paralelo à WAM Group)',
      },
      {
        id: 'wamPromotion',
        period: 'Mar/2026',
        milestone: 'Promovido a Analista de Performance e Eficiência, WAM Group',
      },
      {
        id: 'wamInnovation',
        period: 'Jun/2026',
        milestone: 'Transição para a área de Inovação (agentes de IA e BI), WAM Group',
      },
    ],
    timelineFootnote:
      'Formação em andamento: Análise e Desenvolvimento de Sistemas, Faculdade GRAN, previsão de conclusão 2027.',
    skillsGroups: [
      {
        id: 'languages',
        category: 'Linguagens & consultas',
        items: ['Python', 'SQL', 'PySpark', 'R', 'DAX', 'Power Query/M'],
      },
      {
        id: 'mlDl',
        category: 'ML/DL',
        items: [
          'Scikit-learn',
          'TensorFlow/Keras',
          'Prophet',
          'LSTM',
          'NLP',
          'Sistemas de Recomendação (Apriori)',
        ],
      },
      {
        id: 'aiAutomation',
        category: 'IA & Automação',
        items: ['LangChain', 'n8n', 'RAG', 'MLOps (MLflow)'],
      },
      {
        id: 'dataEngBi',
        category: 'Engenharia de Dados & BI',
        items: ['Databricks', 'Delta Lake', 'Power BI', 'Microsoft Fabric', 'Git/Azure DevOps'],
      },
      {
        id: 'spokenLanguages',
        category: 'Idiomas',
        items: ['Português (nativo)', 'Inglês (fluente)', 'Italiano (básico)'],
      },
    ],
    certifications: {
      databricksArchitect: { issuedDate: 'Emitido em dezembro de 2025' },
      databricksFundamentals: { issuedDate: 'Emitido em outubro de 2025' },
      googleDataAnalytics: { issuedDate: 'Emitido em setembro de 2023' },
    },
  },
  projects: {
    whatsappMarketAgent: {
      title: 'Agente de Mercado Financeiro (WhatsApp)',
      description:
        'Agente de IA construído de ponta a ponta em n8n, da coleta de dados de mercado até a entrega automática diária via WhatsApp para a carteira de clientes de um consultor financeiro. Repositório público como demonstração técnica do fluxo.',
      tags: ['n8n', 'LangChain', 'LLMs', 'RAG', 'Automação'],
    },
    logisticaTt: {
      title: 'Projeto Logística TT',
      description:
        'Análise de viabilidade de negócio para cliente do setor de transporte (projeto freelance). Análise exploratória completa e recomendações orientadas a dados.',
      tags: ['Python', 'Analytics', 'Freelance'],
    },
    librasVisaoComputacional: {
      title: 'Libras: Visão Computacional',
      description: 'Modelo de visão computacional para reconhecimento de Libras.',
      tags: ['Python', 'Computer Vision', 'Deep Learning'],
    },
    automacaoRelatorioImile: {
      title: 'Automação de Relatórios iMile',
      description:
        'Pipeline de automação de download de relatórios para transportadora, eliminando trabalho manual e padronizando a entrega de dados.',
      tags: ['Python', 'Automation', 'RPA'],
    },
  },
  courses: {
    cursoInverno2019: {
      title: 'Curso de Inverno 2019',
      description: 'Material didático de curso de programação em R.',
    },
    minicursoEnm: {
      title: 'Minicurso ENM: Machine Learning Aplicado à Ecologia',
      description: 'Curso de ML aplicado à ecologia.',
    },
  },
} as const satisfies ContentDictionary
