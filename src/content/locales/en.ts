import type { ContentDictionary } from '../types'

export const en = {
  about: {
    highlights: [
      {
        id: 'results',
        title: 'Results I have delivered',
        items: [
          'Forecasting model (LSTM + Prophet) that cut F&B waste by 45% at a hotel chain.',
          'Recommendation system that increased sales of key products by 25% (validated by A/B testing).',
          'Production AI agents that saved measurable time in commercial operations.',
          'R$44 million in debt mapped, with a segmentation model that raised collection conversion from 50% to 65%.',
        ],
      },
      {
        id: 'engineering',
        title: 'Data Engineering & ML',
        items: [
          'Python/SQL/PySpark/Databricks pipelines.',
          'Hybrid forecasting, classification, clustering and recommendation-system (Apriori) models.',
          'MLOps with MLflow, drift monitoring and production guardrails.',
        ],
      },
      {
        id: 'appliedAi',
        title: 'Applied AI & Automation',
        items: [
          'Production AI agents with LangChain and n8n, integrated with ERPs (eSolution, Benner, SIENGE).',
          'End-to-end BI dashboards in Power BI/Fabric.',
          'Automation of operational routines and data extraction.',
        ],
      },
    ],
    timeline: [
      {
        id: 'academicFormation',
        period: '2014-2024',
        milestone:
          "Academic background (Biology, Master's and PhD, UFG, with a period at Università degli Studi di Napoli Federico II) and start in predictive modeling and Machine Learning",
      },
      {
        id: 'mba',
        period: 'Oct/2023-Jul/2025',
        milestone: 'MBA in Data Science & Analytics, USP/Esalq',
      },
      {
        id: 'systemaNaturae',
        period: 'Apr-Dec/2024',
        milestone: 'Data Analyst, Systema Naturae (technical report automation)',
      },
      {
        id: 'wamStart',
        period: 'Dec/2024-present',
        milestone: 'Data Scientist, WAM Group',
      },
      {
        id: 'consulting',
        period: 'Mar-Aug/2025',
        milestone: 'Independent Data & AI consulting (in parallel with WAM Group)',
      },
      {
        id: 'wamPromotion',
        period: 'Mar/2026',
        milestone: 'Promoted to Performance & Efficiency Analyst, WAM Group',
      },
      {
        id: 'wamInnovation',
        period: 'Jun/2026',
        milestone: 'Moved to the Innovation team (AI agents and BI), WAM Group',
      },
    ],
    timelineFootnote:
      'Ongoing degree: Systems Analysis and Development, Faculdade GRAN, expected completion 2027.',
    skillsGroups: [
      {
        id: 'languages',
        category: 'Languages & querying',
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
          'Recommendation Systems (Apriori)',
        ],
      },
      {
        id: 'aiAutomation',
        category: 'AI & Automation',
        items: ['LangChain', 'n8n', 'RAG', 'MLOps (MLflow)'],
      },
      {
        id: 'dataEngBi',
        category: 'Data Engineering & BI',
        items: ['Databricks', 'Delta Lake', 'Power BI', 'Microsoft Fabric', 'Git/Azure DevOps'],
      },
      {
        id: 'spokenLanguages',
        category: 'Spoken languages',
        items: ['Portuguese (native)', 'English (fluent)', 'Italian (basic)'],
      },
    ],
    certifications: {
      databricksArchitect: { issuedDate: 'Issued December 2025' },
      databricksFundamentals: { issuedDate: 'Issued October 2025' },
      googleDataAnalytics: { issuedDate: 'Issued September 2023' },
    },
  },
  projects: {
    whatsappMarketAgent: {
      title: 'Financial Market Agent (WhatsApp)',
      description:
        'End-to-end AI agent built in n8n, from market data collection to automatic daily delivery via WhatsApp to a financial advisor’s client portfolio. Public repository as a technical demo of the flow.',
      tags: ['n8n', 'LangChain', 'LLMs', 'RAG', 'Automation'],
    },
    logisticaTt: {
      title: 'TT Logistics Project',
      description:
        'Business feasibility analysis for a transportation-sector client (freelance project). Full exploratory analysis and data-driven recommendations.',
      tags: ['Python', 'Analytics', 'Freelance'],
    },
    librasVisaoComputacional: {
      title: 'Libras: Computer Vision',
      description: 'Computer vision model for recognizing Brazilian Sign Language (Libras).',
      tags: ['Python', 'Computer Vision', 'Deep Learning'],
    },
    automacaoRelatorioImile: {
      title: 'iMile Report Automation',
      description:
        'Automated report-download pipeline for a shipping carrier, eliminating manual work and standardizing data delivery.',
      tags: ['Python', 'Automation', 'RPA'],
    },
  },
  courses: {
    cursoInverno2019: {
      title: 'Winter Course 2019',
      description: 'Teaching material for an R programming course.',
    },
    minicursoEnm: {
      title: 'ENM Workshop: Machine Learning Applied to Ecology',
      description: 'ML workshop applied to ecology.',
    },
  },
} as const satisfies ContentDictionary
