import type { ContentDictionary } from '../types'

export const es = {
  about: {
    highlights: [
      {
        id: 'results',
        title: 'Resultados que ya he entregado',
        items: [
          'Modelo de forecasting (LSTM + Prophet) que redujo en un 45% el desperdicio de A&B en una cadena hotelera.',
          'Sistema de recomendación que aumentó en un 25% la venta de productos clave (validado por test A/B).',
          'Agentes de IA en producción que generaron ahorro de tiempo medible en las operaciones comerciales.',
          'R$ 44 millones en deudas mapeadas y modelo de segmentación para elevar la conversión de cobranza del 50% al 65%.',
        ],
      },
      {
        id: 'engineering',
        title: 'Ingeniería de Datos & ML',
        items: [
          'Pipelines Python/SQL/PySpark/Databricks.',
          'Modelos de forecasting híbrido, clasificación, clustering y sistemas de recomendación (Apriori).',
          'MLOps con MLflow, monitoreo de drift y guardrails en producción.',
        ],
      },
      {
        id: 'appliedAi',
        title: 'IA Aplicada & Automatización',
        items: [
          'Agentes de IA con LangChain y n8n en producción, integrados a ERPs (eSolution, Benner, SIENGE).',
          'Dashboards de BI de punta a punta en Power BI/Fabric.',
          'Automatización de rutinas operativas y de extracción de datos.',
        ],
      },
    ],
    timeline: [
      {
        id: 'academicFormation',
        period: '2014-2024',
        milestone:
          'Formación académica (Biología, Maestría y Doctorado, UFG, con un período en la Università degli Studi di Napoli Federico II) e inicio en modelado predictivo y Machine Learning',
      },
      {
        id: 'mba',
        period: 'Oct/2023-Jul/2025',
        milestone: 'MBA en Data Science & Analytics, USP/Esalq',
      },
      {
        id: 'systemaNaturae',
        period: 'Abr-Dic/2024',
        milestone: 'Analista de Datos, Systema Naturae (automatización de informes técnicos)',
      },
      {
        id: 'wamStart',
        period: 'Dic/2024-presente',
        milestone: 'Científico de Datos, WAM Group',
      },
      {
        id: 'consulting',
        period: 'Mar-Ago/2025',
        milestone: 'Consultoría independiente en Datos e IA (en paralelo con WAM Group)',
      },
      {
        id: 'wamPromotion',
        period: 'Mar/2026',
        milestone: 'Ascendido a Analista de Desempeño y Eficiencia, WAM Group',
      },
      {
        id: 'wamInnovation',
        period: 'Jun/2026',
        milestone: 'Transición al área de Innovación (agentes de IA y BI), WAM Group',
      },
    ],
    timelineFootnote:
      'Formación en curso: Análisis y Desarrollo de Sistemas, Faculdade GRAN, finalización prevista en 2027.',
    skillsGroups: [
      {
        id: 'languages',
        category: 'Lenguajes & consultas',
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
          'Sistemas de Recomendación (Apriori)',
        ],
      },
      {
        id: 'aiAutomation',
        category: 'IA & Automatización',
        items: ['LangChain', 'n8n', 'RAG', 'MLOps (MLflow)'],
      },
      {
        id: 'dataEngBi',
        category: 'Ingeniería de Datos & BI',
        items: ['Databricks', 'Delta Lake', 'Power BI', 'Microsoft Fabric', 'Git/Azure DevOps'],
      },
      {
        id: 'spokenLanguages',
        category: 'Idiomas',
        items: ['Portugués (nativo)', 'Inglés (fluido)', 'Italiano (básico)'],
      },
    ],
    certifications: {
      databricksArchitect: { issuedDate: 'Emitido en diciembre de 2025' },
      databricksFundamentals: { issuedDate: 'Emitido en octubre de 2025' },
      googleDataAnalytics: { issuedDate: 'Emitido en septiembre de 2023' },
    },
  },
  projects: {
    whatsappMarketAgent: {
      title: 'Agente de Mercado Financiero (WhatsApp)',
      description:
        'Agente de IA construido de punta a punta en n8n, desde la recolección de datos de mercado hasta la entrega automática diaria vía WhatsApp a la cartera de clientes de un asesor financiero. Repositorio público como demostración técnica del flujo.',
      tags: ['n8n', 'LangChain', 'LLMs', 'RAG', 'Automatización'],
    },
    logisticaTt: {
      title: 'Proyecto Logística TT',
      description:
        'Análisis de viabilidad de negocio para un cliente del sector de transporte (proyecto freelance). Análisis exploratorio completo y recomendaciones basadas en datos.',
      tags: ['Python', 'Analytics', 'Freelance'],
    },
    librasVisaoComputacional: {
      title: 'Libras: Visión Computacional',
      description: 'Modelo de visión computacional para el reconocimiento de Libras (lengua de señas brasileña).',
      tags: ['Python', 'Computer Vision', 'Deep Learning'],
    },
    automacaoRelatorioImile: {
      title: 'Automatización de Informes iMile',
      description:
        'Pipeline de automatización de descarga de informes para una empresa de transporte, eliminando el trabajo manual y estandarizando la entrega de datos.',
      tags: ['Python', 'Automation', 'RPA'],
    },
  },
  courses: {
    cursoInverno2019: {
      title: 'Curso de Invierno 2019',
      description: 'Material didáctico de un curso de programación en R.',
    },
    minicursoEnm: {
      title: 'Minicurso ENM: Machine Learning Aplicado a la Ecología',
      description: 'Curso de ML aplicado a la ecología.',
    },
  },
} as const satisfies ContentDictionary
