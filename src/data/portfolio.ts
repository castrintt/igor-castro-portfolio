import { withBasePath } from '@/lib/assetPath';
import type {
  JourneyMilestone,
  ProfileIdentity,
  ProjectQuest,
  TechnicalWeightGroup,
} from '@/types/portfolio';

export const PROFILE_IDENTITY: ProfileIdentity = {
  name: 'Igor de Castro Abrahão',
  role: {
    pt: 'Desenvolvedor Full-Stack Sênior',
    en: 'Senior Full-Stack Engineer',
  },
  location: {
    pt: 'Brasil · Remoto',
    en: 'Brazil · Remote',
  },
  education: {
    pt: 'Análise e Desenvolvimento de Sistemas — UNINTER (Nov 2022 – Mai 2025)',
    en: 'Systems Analysis and Development — UNINTER (Nov 2022 – May 2025)',
  },
  email: 'igordc38@gmail.com',
  githubUrl: 'https://github.com/castrintt',
  linkedinUrl: 'https://www.linkedin.com/in/igor-castro-abr/',
  cvPaths: {
    pt: withBasePath('/cv/Igor-de-Castro-Abrahao-Curriculo-PT.pdf'),
    en: withBasePath('/cv/Igor-de-Castro-Abrahao-Resume-EN.pdf'),
  },
};

export const PROJECT_QUESTS: ProjectQuest[] = [
  {
    id: 'mbmw-hub',
    title: {
      pt: 'MBMW Hub — Plataforma HealthTech Multi-Tenant',
      en: 'MBMW Hub — Multi-Tenant HealthTech Platform',
    },
    company: 'LOW/CODE Agency',
    period: {
      pt: 'Set 2026 – o momento',
      en: 'Sep 2026 – Present',
    },
    domain: 'HealthTech',
    summary: {
      pt: 'Plataforma SaaS multi-tenant com Next.js (static export) e Supabase (Auth, PostgreSQL/RLS/RPCs, Storage, Edge Functions), cobrindo onboarding de CHW, membros, encounters, claims/payouts e comunicações sob gates de conformidade ePHI/HIPAA.',
      en: 'Multi-tenant SaaS platform built with Next.js (static export) and Supabase (Auth, PostgreSQL/RLS/RPCs, Storage, Edge Functions), covering CHW onboarding, members, encounters, claims/payouts, and communications under ePHI/HIPAA compliance gates.',
    },
    impactMetric: {
      pt: 'Isolamento RLS & conformidade ePHI/HIPAA',
      en: 'RLS tenant isolation & ePHI/HIPAA gates',
    },
    stack: [
      'TypeScript',
      'Next.js',
      'Supabase',
      'PostgreSQL (RLS/RPCs)',
      'Zod',
      'Playwright',
    ],
    weightCategory: 'architecture-security',
    featured: true,
    externalUrl: 'https://famenetworkhub.com',
    previewImage: withBasePath('/images/quests/mbmw-hub.webp'),
    projectOverview: {
      pt: 'Plataforma de saúde que centraliza a operação de organizações de cuidado e agentes comunitários, reunindo em um só lugar o credenciamento de profissionais, acompanhamento de pacientes, registro de atendimentos, faturamento e comunicações em conformidade com normas de privacidade médica (HIPAA).',
      en: 'Healthcare platform that centralizes operations for care organizations and community health workers, bringing together professional onboarding, member care tracking, session records, billing and payouts, and communications under healthcare privacy compliance (HIPAA).',
    },
    igorRole: {
      pt: 'Lead Full-Stack Engineer — Arquitetou a camada de dados multi-tenant com Row-Level Security (RLS) e RPCs seguras para garantir o isolamento de ePHI em conformidade com a HIPAA. Entregou fluxos ponta a ponta para onboarding de profissionais, acompanhamento de cuidados, faturamento/repasses e comunicações, respaldados por testes automatizados em vertical slices e gates de conformidade em CI.',
      en: 'Lead Full-Stack Engineer — Architected the multi-tenant data layer with Row-Level Security (RLS) and secure RPCs to enforce ePHI isolation under HIPAA compliance. Delivered end-to-end workflows for worker onboarding, member care tracking, billing/payouts, and communications, backed by vertical-slice automated testing and CI compliance gates.',
    },
  },
  {
    id: 'whitecoat',
    title: {
      pt: 'Whitecoat Planning — Planejamento Financeiro',
      en: 'Whitecoat Planning — Financial Planning Platform',
    },
    company: 'LOW/CODE Agency',
    period: {
      pt: 'Set 2026 – o momento',
      en: 'Sep 2026 – Present',
    },
    domain: 'FinTech',
    summary: {
      pt: 'Plataforma de planejamento financeiro para médicos e profissionais de alta renda acompanharem patrimônio líquido, projeções de aposentadoria, fluxo de caixa, cobranças e agendamentos com consultores.',
      en: 'Financial planning platform enabling physicians and high-income professionals to track net worth, retirement projections, cash flow, billing, and advisor scheduling.',
    },
    impactMetric: {
      pt: 'Vertical slices com Vitest, Playwright & CI',
      en: 'Vertical-slice delivery with Vitest & Playwright',
    },
    stack: [
      'TypeScript',
      'Turborepo',
      'Next.js',
      'React',
      'Tailwind CSS',
      'Vitest',
      'Playwright',
    ],
    weightCategory: 'fullstack',
    featured: true,
    externalUrl: 'https://app.whitecoatplanning.com/',
    previewImage: withBasePath('/images/quests/whitecoat.webp'),
    projectOverview: {
      pt: 'Plataforma de planejamento financeiro desenvolvida para médicos e profissionais de alta renda organizarem patrimônio líquido, projeções de aposentadoria, fluxo de caixa, metas financeiras, cobranças e agendamentos com planejadores certificados.',
      en: 'Financial planning platform built for physicians and high-income professionals to organize net worth, retirement projections, cash flow, financial goals, billing, and consultations with certified planners.',
    },
    igorRole: {
      pt: 'Lead Full-Stack Engineer — Unificou dois produtos financeiros integrados (planejamento financeiro e gestão de empréstimos estudantis) em um único monorepo com lógica de domínio e regras de negócio de backend compartilhadas. Construiu fluxos centrais de onboarding, cobrança, agendamento e relatórios, liderando revisões de segurança RLS e padronizando a cobertura de testes E2E.',
      en: 'Lead Full-Stack Engineer — Unified two integrated financial products (financial planning and student loan management) into a single monorepo with shared domain and backend business logic. Built core flows for onboarding, billing, scheduling, and reporting while leading RLS security reviews and standardizing E2E test coverage.',
    },
  },
  {
    id: 'whitecoat-student-loan',
    title: {
      pt: 'Whitecoat Student Loan — Estratégias de Empréstimos Estudantis',
      en: 'Whitecoat Student Loan — Student Loan Advice & Repayment',
    },
    company: 'LOW/CODE Agency',
    period: {
      pt: 'Set 2026 – o momento',
      en: 'Sep 2026 – Present',
    },
    domain: 'FinTech',
    summary: {
      pt: 'Plataforma de consultoria e gestão de empréstimos estudantis com análise de dívidas federais e privadas, estratégias de pagamento PSLF/IDR, simulação de perdão e agendamentos com especialistas.',
      en: 'Student loan advice and repayment platform featuring federal and private loan analysis, PSLF/IDR repayment strategies, forgiveness modeling, and specialist consultations.',
    },
    impactMetric: {
      pt: 'Vertical slices com Vitest, Playwright & CI',
      en: 'Vertical-slice delivery with Vitest & Playwright',
    },
    stack: [
      'TypeScript',
      'Turborepo',
      'Next.js',
      'React',
      'Tailwind CSS',
      'Vitest',
      'Playwright',
    ],
    weightCategory: 'fullstack',
    featured: true,
    externalUrl: 'https://app.studentloanadvice.com/',
    previewImage: withBasePath('/images/quests/whitecoat-student-loan.webp'),
    projectOverview: {
      pt: 'Aplicação especializada em consultoria e gestão de empréstimos estudantis que apoia médicos e profissionais na análise de dívidas federais e privadas, definição de estratégias de pagamento PSLF e IDR, simulação de cenários de perdão e acompanhamento com consultores financeiros.',
      en: 'Specialized student loan advice and repayment management application helping physicians and professionals analyze federal and private loans, evaluate PSLF and IDR repayment strategies, model forgiveness scenarios, and schedule consultations with financial advisors.',
    },
    igorRole: {
      pt: 'Lead Full-Stack Engineer — Unificou dois produtos financeiros integrados (planejamento financeiro e gestão de empréstimos estudantis) em um único monorepo com lógica de domínio e regras de negócio de backend compartilhadas. Construiu fluxos centrais de onboarding, cobrança, agendamento e relatórios, liderando revisões de segurança RLS e padronizando a cobertura de testes E2E.',
      en: 'Lead Full-Stack Engineer — Unified two integrated financial products (financial planning and student loan management) into a single monorepo with shared domain and backend business logic. Built core flows for onboarding, billing, scheduling, and reporting while leading RLS security reviews and standardizing E2E test coverage.',
    },
  },
  {
    id: 'skadi-agtech',
    title: {
      pt: 'Skadi Tech — Plataformas Web & Mobile AgTech',
      en: 'Skadi Tech — Scalable Web & Mobile AgTech Platforms',
    },
    company: 'Skadi Tech',
    period: {
      pt: 'Jun 2023 – Jan 2026',
      en: 'Jun 2023 – Jan 2026',
    },
    domain: 'AgTech',
    summary: {
      pt: 'Plataformas Web e Mobile escaláveis com arquiteturas limpas e desacopladas para gestão de cooperativas agrícolas e propriedades rurais, priorizando alta disponibilidade, performance e UX em campo.',
      en: 'Scalable Web and Mobile platforms with clean, decoupled architectures for agricultural cooperatives and rural producers, prioritizing high availability, performance, and field-ready UX.',
    },
    impactMetric: {
      pt: '+45% eficiência operacional',
      en: '+45% operational efficiency',
    },
    stack: ['React', 'React Native', 'Node.js', 'Kotlin', 'TypeScript'],
    weightCategory: 'mobile-agtech',
    featured: true,
    previewImage: {
      pt: withBasePath('/images/quests/gandalf-internal-pt.webp'),
      en: withBasePath('/images/quests/gandalf-internal-en.webp'),
    },
    projectOverview: {
      pt: 'Soluções digitais web e para celular voltadas ao agronegócio, criadas para apoiar cooperativas agrícolas e produtores rurais na gestão diária de suas operações em campo, gerando um ganho de 45% em eficiência operacional.',
      en: 'Web and mobile digital solutions for agribusiness, built to help agricultural cooperatives and rural producers manage daily field operations reliably, delivering a 45% gain in operational efficiency.',
    },
    igorRole: {
      pt: 'Arquiteto Full-Stack & Mobile — Projetou e desenvolveu a arquitetura desacoplada entre backend, web e aplicativos móveis para cooperativas agrícolas e produtores rurais, viabilizando operações confiáveis em campo e contribuindo para um ganho de 45% em eficiência operacional.',
      en: 'Full-Stack & Mobile Architect — Designed and engineered the decoupled architecture across backend, web, and mobile applications for agricultural cooperatives and rural producers, enabling reliable field operations and contributing to a 45% gain in operational efficiency.',
    },
  },
  {
    id: 'enaex-traceability',
    title: {
      pt: 'Enaex (Britanite) — Rastreabilidade Crítica de Explosivos',
      en: 'Enaex (formerly Britanite) — Mission-Critical Explosives Traceability',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Industry',
    summary: {
      pt: 'Arquitetura, desenvolvimento e manutenção de software crítico de rastreabilidade de explosivos atendendo operações industriais em larga escala no mercado brasileiro.',
      en: 'Architected, developed, and maintained mission-critical explosives traceability software supporting large-scale industrial operations across Brazil.',
    },
    impactMetric: null,
    stack: ['TypeScript', 'C#', '.NET', 'PostgreSQL', 'Clean Architecture'],
    weightCategory: 'architecture-security',
    featured: false,
    externalUrl: 'https://brightt.enaex.com/login',
    previewImage: withBasePath('/images/quests/enaex-traceability.webp'),
    projectOverview: {
      pt: 'Sistema industrial de alta criticidade (Bright Trace) utilizado para rastrear explosivos da Enaex (antiga Britanite), garantindo controle rigoroso, segurança e conformidade em operações de grande escala em todo o Brasil.',
      en: 'Mission-critical industrial system (Bright Trace) used to trace explosives for Enaex (formerly Britanite), ensuring strict control, safety, and compliance across large-scale operations throughout Brazil.',
    },
    igorRole: {
      pt: 'Engenheiro de Software & Mobile — Reconstruiu e modernizou uma biblioteca nativa em Kotlin de integração com hardware para desbloquear e controlar coletores industriais Honeywell EDA60k e EDA61k. Resolveu desafios de sincronização offline em alto volume, sincronizando até 500.000 códigos de barras entre dispositivos Android legados e modernos (Android 4, 9 e 11) com consulta e validação em banco local abaixo de 1 segundo.',
      en: 'Software & Mobile Engineer — Rebuilt and modernized a native Kotlin hardware-integration library to unlock and control Honeywell EDA60k and EDA61k industrial scanners. Solved high-volume offline synchronization challenges by syncing up to 500,000 barcodes across legacy and modern Android devices (Android 4, 9, and 11) while guaranteeing local database lookup and validation in under 1 second.',
    },
  },
  {
    id: 'enaex-app',
    title: {
      pt: 'Enaex App — Operações Móveis em Campo',
      en: 'Enaex App — Mobile Field Operations',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Industry',
    summary: {
      pt: 'Aplicativo móvel industrial offline-first para leitura manual de códigos de barras, controle de estoque de explosivos e gestão de fogos em campo.',
      en: 'Offline-first industrial mobile app for manual barcode scanning, explosive inventory control, and multi-day blasting schedule management in the field.',
    },
    impactMetric: null,
    stack: ['TypeScript', 'React Native', 'Kotlin', 'SQLite'],
    weightCategory: 'mobile-agtech',
    featured: false,
    previewImage: {
      pt: withBasePath('/images/quests/gandalf-internal-pt.webp'),
      en: withBasePath('/images/quests/gandalf-internal-en.webp'),
    },
    projectOverview: {
      pt: 'Aplicativo móvel industrial interno desenvolvido para leitura manual de códigos de barras e operações em campo na Enaex. Projetado para operar 90% offline, gerencia estoque de explosivos, movimentações e programações de detonação de múltiplos dias ("fogos"), utilizando conectividade web exclusivamente para sincronização de dados em lote.',
      en: 'Internal industrial mobile application built for manual barcode scanning and field operations at Enaex. Designed to operate 90% offline, it manages explosive inventory, stock movements, and multi-day blasting schedules ("fogos"), relying on web connectivity exclusively for batch data synchronization.',
    },
    igorRole: {
      pt: 'Engenheiro Mobile & de Software — Construiu e manteve os fluxos móveis offline-first para leitura de códigos de barras, rastreamento de estoque e gestão de fogos de múltiplos dias. Projetou a camada de persistência local e sincronização em lote para garantir execução ininterrupta em campo em ambientes sem conectividade.',
      en: 'Mobile & Software Engineer — Built and maintained the offline-first mobile workflows for barcode scanning, inventory tracking, and multi-day blast management. Engineered the local data persistence and batch synchronization layer to ensure uninterrupted field execution in zero-connectivity environments.',
    },
  },
  {
    id: 'schattdecor-legacy',
    title: {
      pt: 'Schattdecor — Modernização de Sistemas Legados',
      en: 'Schattdecor — Legacy System Modernization',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Industry',
    summary: {
      pt: 'Modernização de componentes legados utilizando Vue.js e C#, elevando a responsividade e a estabilidade operacional dos sistemas corporativos.',
      en: 'Modernized legacy enterprise components using Vue.js and C#, increasing responsiveness and operational stability.',
    },
    impactMetric: {
      pt: '+30% performance dos sistemas',
      en: '+30% system performance',
    },
    stack: ['Vue.js', 'C#', '.NET', 'TypeScript', 'SQL Server'],
    weightCategory: 'fullstack',
    featured: false,
    externalUrl: 'https://www.schattdecor.com/pt/',
    previewImage: withBasePath('/images/quests/schattdecor-legacy.webp'),
    projectOverview: {
      pt: 'Programa de modernização dos sistemas internos da Schattdecor para substituir ferramentas antigas, tornando a operação diária mais rápida, estável e fácil de manter, com um ganho de 30% em desempenho.',
      en: 'Modernization program for Schattdecor’s internal corporate systems to replace aging tools, making daily operations faster, more reliable, and easier to maintain, with a 30% boost in system performance.',
    },
    igorRole: {
      pt: 'Desenvolvedor Full-Stack — Liderou a refatoração e modernização de módulos corporativos internos antigos, eliminando gargalos legados, elevando a performance geral dos sistemas em 30% e simplificando a manutenção a longo prazo.',
      en: 'Full-Stack Developer — Led the refactoring and modernization of aging internal corporate modules, eliminating legacy bottlenecks and improving overall system performance by 30% while simplifying long-term maintenance.',
    },
  },
  {
    id: 'boticario-ux',
    title: {
      pt: 'Voluncheers Web — Portal Administrativo (Grupo Boticário)',
      en: 'Voluncheers Web — Grupo Boticário Admin Portal',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Retail',
    summary: {
      pt: 'Portal web administrativo do Grupo Boticário para equipes internas gerenciarem chamados de suporte, acompanharem campanhas de testes de produtos e distribuírem pontos de fidelidade.',
      en: 'Administrative web portal for Grupo Boticário internal teams to manage support tickets, oversee product-testing campaigns, and distribute loyalty points.',
    },
    impactMetric: null,
    stack: ['React', 'TypeScript', 'Jest', 'Jasmine', 'Cypress'],
    weightCategory: 'testing-qa',
    featured: false,
    externalUrl: 'https://voluncheers.grupoboticario.com.br/Login',
    previewImage: withBasePath('/images/quests/boticario-ux.webp'),
    projectOverview: {
      pt: 'Plataforma web administrativa do Grupo Boticário (voluncheers.grupoboticario.com.br) utilizada por equipes internas para gerenciar chamados de suporte, criar e acompanhar campanhas de testes de produtos e distribuir pontos de fidelidade resgatados pelos consumidores no aplicativo móvel.',
      en: 'Administrative web platform for Grupo Boticário (voluncheers.grupoboticario.com.br) used by internal teams to manage support tickets, create and oversee product-testing campaigns, and distribute loyalty points redeemed by consumers in the companion mobile app.',
    },
    igorRole: {
      pt: 'Desenvolvedor Frontend / Full-Stack — Redesenhou fluxos administrativos, jornadas de usabilidade e interfaces de gestão de campanhas para agilizar a criação de testes, resolução de chamados e distribuição de pontos de fidelidade, com suporte de suítes automatizadas de UI e regressão E2E.',
      en: 'Frontend / Full-Stack Developer — Redesigned administrative workflows, usability flows, and campaign management interfaces to streamline test creation, ticket resolution, and loyalty-point distribution, backed by automated UI and E2E regression suites.',
    },
  },
  {
    id: 'extractify',
    title: {
      pt: 'Extractify — Gestão Documental Corporativa',
      en: 'Extractify — Enterprise Document Management',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Enterprise',
    summary: {
      pt: 'Soluções de gestão documental para operações de cooperativas odontológicas em larga escala, garantindo organização, rastreabilidade e confiabilidade com pirâmide completa de testes.',
      en: 'Enterprise document management solutions for large-scale dental cooperative operations, ensuring organization, traceability, and reliability backed by full-pyramid automated testing.',
    },
    impactMetric: null,
    stack: ['TypeScript', 'React', 'Node.js', 'Jest', 'Cypress'],
    weightCategory: 'testing-qa',
    featured: false,
    previewImage: {
      pt: withBasePath('/images/quests/gandalf-internal-pt.webp'),
      en: withBasePath('/images/quests/gandalf-internal-en.webp'),
    },
    projectOverview: {
      pt: 'Plataforma corporativa criada para organizar, armazenar e processar grandes volumes de documentos na Extractify, atendendo às rotinas diárias de cooperativas odontológicas em larga escala com agilidade e segurança.',
      en: 'Enterprise platform built to organize, store, and process high-volume documents at Extractify, supporting the daily operations of large-scale dental cooperatives with speed and reliability.',
    },
    igorRole: {
      pt: 'Desenvolvedor Full-Stack — Desenvolveu os fluxos de ingestão, análise documental com IA e armazenamento para uma plataforma corporativa de alto volume que atende grandes cooperativas odontológicas, transformando arquivos não estruturados em registros operacionais pesquisáveis e auditáveis.',
      en: 'Full-Stack Developer — Engineered the document ingestion, AI-powered document analysis, and storage workflows for a high-volume enterprise platform serving major dental cooperatives, turning unstructured files into searchable, auditable operational records.',
    },
  },
  {
    id: 'cvale-validation',
    title: {
      pt: 'C.Vale — Fluxos de Cadastro e Validação',
      en: 'C.Vale — Registration & Validation Workflows',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Enterprise',
    summary: {
      pt: 'Fluxos de cadastro e solicitação com validação interna e externa para a C.Vale, assegurando consistência das regras de negócio e confiabilidade com suítes de testes automatizados.',
      en: 'Registration and request workflows with internal and external validation for C.Vale, ensuring business-rule consistency and reliability through automated test suites.',
    },
    impactMetric: null,
    stack: ['TypeScript', 'React', 'Node.js', 'Jest', 'Cypress'],
    weightCategory: 'testing-qa',
    featured: false,
    previewImage: {
      pt: withBasePath('/images/quests/gandalf-internal-pt.webp'),
      en: withBasePath('/images/quests/gandalf-internal-en.webp'),
    },
    projectOverview: {
      pt: 'Sistema corporativo desenvolvido para estruturar e simplificar os fluxos de cadastro e abertura de solicitações na C.Vale, garantindo que cada etapa passe por validações internas e externas antes da aprovação final.',
      en: 'Enterprise system designed to structure and streamline registration and request workflows at C.Vale, ensuring every submission goes through internal and external checks before final approval.',
    },
    igorRole: {
      pt: 'Desenvolvedor Full-Stack — Construiu uma plataforma digital de onboarding e gestão documental de propriedades e cooperados com integrações SOAP a bases SAP legadas e sistemas externos. Projetou filas de aprovação em múltiplos níveis para validar envios brutos de clientes antes da autorização final.',
      en: 'Full-Stack Developer — Built a digital onboarding and property/cooperative document management platform featuring SOAP integrations with legacy SAP databases and external systems. Engineered multi-level approval queues to validate raw customer submissions before final authorization.',
    },
  },
  {
    id: 'portugal-restaurant',
    title: {
      pt: 'Plataforma Completa de Restaurantes em Portugal',
      en: 'Portugal — Full Restaurant Platform',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Retail',
    summary: {
      pt: 'Arquitetura de plataforma completa para restaurantes em Portugal cobrindo jornada do cliente, pagamentos, divisão de conta, fila de pedidos e controle de tempo de entrega.',
      en: 'Engineered a full restaurant platform in Portugal covering customer journey, payments, bill splitting, order queues, and delivery-time tracking.',
    },
    impactMetric: null,
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST API'],
    weightCategory: 'fullstack',
    featured: false,
    previewImage: {
      pt: withBasePath('/images/quests/gandalf-internal-pt.webp'),
      en: withBasePath('/images/quests/gandalf-internal-en.webp'),
    },
    projectOverview: {
      pt: 'Plataforma completa para restaurantes em Portugal que acompanha toda a jornada do cliente: pedidos, fila da cozinha, controle do tempo de entrega, pagamentos e divisão de conta.',
      en: 'End-to-end restaurant platform in Portugal that supports the entire customer journey, including ordering, kitchen queues, delivery-time tracking, payments, and bill splitting.',
    },
    igorRole: {
      pt: 'Web / Mobile Software Developer Pleno na X-Bits — desenvolvimento da arquitetura full-stack da plataforma de restaurantes em TypeScript, React, Node.js e PostgreSQL.',
      en: 'Mid-Level Web / Mobile Software Developer at X-Bits — engineered the full-stack restaurant platform architecture in TypeScript, React, Node.js, and PostgreSQL.',
    },
  },
  {
    id: 'partilha-online',
    title: {
      pt: 'Partilha Online App — Plataforma SaaS Jurídica',
      en: 'Partilha Online App — Legal Asset-Division SaaS',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Enterprise',
    summary: {
      pt: 'Plataforma SaaS jurídica por assinatura que automatiza inventários, cálculos de partilha de bens em divórcios e geração padronizada de pareceres e documentos.',
      en: 'Subscription-based legal SaaS platform automating probate inventories, divorce asset-division calculations, and standardized legal document generation.',
    },
    impactMetric: null,
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST API'],
    weightCategory: 'fullstack',
    featured: false,
    externalUrl: 'https://app.partilhaonline.com/',
    previewImage: withBasePath('/images/quests/partilha-online-app.webp'),
    projectOverview: {
      pt: 'Aplicação web jurídica por assinatura (app.partilhaonline.com) que simplifica inventários, divórcios e partilhas de bens. Substitui planilhas manuais sujeitas a erros ao organizar herdeiros, patrimônios e dívidas, automatizar cálculos de divisão e gerar pareceres e documentos jurídicos padronizados.',
      en: 'Subscription-based legal web application (app.partilhaonline.com) that simplifies probate inventories, divorces, and asset division. It replaces error-prone manual spreadsheets by organizing heirs, assets, and debts, automating division calculations, and generating standardized legal opinions and documents.',
    },
    igorRole: {
      pt: 'Arquiteto Full-Stack — Arquitetou os módulos centrais de frontend e backend para cálculos de partilha de bens em inventários e divórcios, modelando as regras de domínio com foco rigoroso em segurança de dados, conformidade com a LGPD e geração automatizada de documentos jurídicos.',
      en: 'Full-Stack Architect — Architected the core frontend and backend modules for probate and divorce asset-division calculations, designing the domain rules with a strict focus on data security, LGPD compliance, and automated legal document generation.',
    },
  },
  {
    id: 'partilha-online-website',
    title: {
      pt: 'Partilha Online Website — Site Institucional & Conversão',
      en: 'Partilha Online Website — Institutional & Conversion Web',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Enterprise',
    summary: {
      pt: 'Site institucional e de conversão da plataforma Partilha Online, apresentando fluxos automatizados de divisão patrimonial para profissionais do Direito.',
      en: 'Institutional and conversion website for the Partilha Online platform, showcasing automated asset-division workflows to legal professionals.',
    },
    impactMetric: null,
    stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
    weightCategory: 'fullstack',
    featured: false,
    externalUrl: 'https://www.partilhaonline.com/',
    previewImage: withBasePath('/images/quests/partilha-online.webp'),
    projectOverview: {
      pt: 'Site institucional e de marketing de produto (partilhaonline.com) construído para apresentar a plataforma jurídica Partilha Online, educar profissionais do Direito sobre fluxos automatizados de divisão patrimonial e impulsionar conversões de assinatura SaaS.',
      en: 'Institutional and product marketing website (partilhaonline.com) built to showcase the Partilha Online legal platform, educate legal professionals on automated asset-division workflows, and drive SaaS subscription conversions.',
    },
    igorRole: {
      pt: 'Desenvolvedor Frontend / Web — Construiu e manteve a experiência web institucional responsiva, com foco em carregamento rápido, posicionamento claro do produto e onboarding fluido de usuários para a plataforma SaaS principal.',
      en: 'Frontend / Web Developer — Built and maintained the responsive institutional web experience, focusing on fast load times, clear product positioning, and seamless user onboarding into the main SaaS platform.',
    },
  },
  {
    id: 'meuponto-xbits',
    title: {
      pt: 'MeuPonto — Controle de Ponto',
      en: 'MeuPonto — Time & Attendance Tracking',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Enterprise',
    summary: {
      pt: 'Aplicação web corporativa (Meu Ponto Online) para registro de ponto, acompanhamento de jornada e gestão de atividades diárias de colaboradores com foco em usabilidade e confiabilidade.',
      en: 'Corporate web application (Meu Ponto Online) for time tracking, work-schedule monitoring, and daily employee activity management focused on usability and reliability.',
    },
    impactMetric: null,
    stack: ['TypeScript', 'React', 'Node.js', 'REST API'],
    weightCategory: 'fullstack',
    featured: false,
    externalUrl: 'https://meupontonewapp.xbits.com.br/',
    previewImage: withBasePath('/images/quests/meuponto-xbits.webp'),
    projectOverview: {
      pt: 'Sistema corporativo de controle de ponto e jornada de trabalho que permite aos colaboradores registrar entradas e saídas, acompanhar horários e monitorar suas atividades diárias de forma simples e centralizada.',
      en: 'Corporate time-tracking and work-schedule system that enables employees to clock in and out, track working hours, and monitor daily activities in a simple, centralized interface.',
    },
    igorRole: {
      pt: 'Desenvolvedor Frontend / Full-Stack — Desenvolveu interfaces web responsivas e integrou APIs de ponto para controle de marcações em tempo real, gestão de escalas de trabalho e monitoramento de atividades diárias com alta consistência visual.',
      en: 'Frontend / Full-Stack Developer — Built responsive web interfaces and integrated attendance APIs to handle real-time clock-in/out tracking, work-schedule management, and daily activity monitoring with high visual consistency.',
    },
  },
  {
    id: 'voluncheers-app',
    title: {
      pt: 'Voluncheers App — Aplicativo Móvel (Grupo Boticário)',
      en: 'Voluncheers App — Grupo Boticário Consumer Mobile App',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Retail',
    summary: {
      pt: 'Aplicativo móvel para testadores e voluntários do Grupo Boticário participarem de ciclos de testes, enviarem feedbacks, organizarem agendas e acompanharem pontos de fidelidade.',
      en: 'Consumer mobile app for Grupo Boticário product testers and volunteers to join testing cycles, submit feedback, manage schedules, and track loyalty points.',
    },
    impactMetric: null,
    stack: ['TypeScript', 'React Native', 'REST API', 'Jest'],
    weightCategory: 'testing-qa',
    featured: false,
    previewImage: withBasePath('/images/quests/voluncheers-app.webp'),
    projectOverview: {
      pt: 'Aplicativo móvel voltado aos consumidores testadores e voluntários do Grupo Boticário, permitindo ingressar em ciclos de testes, enviar avaliações de produtos, organizar a agenda pessoal de testes e gerenciar pontos de fidelidade acumulados.',
      en: 'Consumer-facing mobile application for Grupo Boticário product testers and volunteers, enabling users to join testing cycles, submit product feedback, organize personal testing schedules, and manage earned loyalty points.',
    },
    igorRole: {
      pt: 'Desenvolvedor Mobile — Construiu e aprimorou fluxos móveis ponta a ponta para testadores de produtos, cobrindo onboarding em ciclos de testes, organização de agenda, envio de feedbacks e acompanhamento de pontos de fidelidade com foco em usabilidade e confiabilidade.',
      en: 'Mobile Developer — Built and refined end-to-end mobile workflows for product testers, covering test-cycle onboarding, schedule organization, feedback submission, and loyalty-point tracking with a focus on usability and reliability.',
    },
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'lowcode-senior',
    realm: {
      id: 'gondor',
      name: {
        pt: 'Minas Tirith · Gondor',
        en: 'Minas Tirith · Gondor',
      },
      epithet: {
        pt: 'A Cidadela Branca',
        en: 'The White Citadel',
      },
      coordinates: "34°15'N · 14°08'E",
      mapPosition: { xPercent: 62, yPercent: 69 },
    },
    role: {
      pt: 'Senior Full-Stack Developer',
      en: 'Senior Full-Stack Developer',
    },
    company: 'LOW/CODE Agency',
    location: {
      pt: 'Remoto',
      en: 'Remote',
    },
    period: {
      pt: 'Set 2026 – o momento',
      en: 'Sep 2026 – Present',
    },
    highlights: {
      pt: [
        'Arquitetura e entrega ponta a ponta de plataformas SaaS multi-tenant em HealthTech (MBMW Hub) e FinTech (Whitecoat).',
        'Modelagem PostgreSQL com Row-Level Security (RLS), RPCs seguras, Storage e Edge Functions no Supabase sob gates ePHI/HIPAA.',
        'Padronização por vertical slices com Vitest, Playwright, CI/CD e fluxos assistidos por IA sob gates mecânicos rigorosos.',
      ],
      en: [
        'Architected and delivered end-to-end multi-tenant SaaS platforms across HealthTech (MBMW Hub) and FinTech (Whitecoat).',
        'Designed PostgreSQL schemas with Row-Level Security (RLS), secure RPCs, Storage, and Supabase Edge Functions under ePHI/HIPAA gates.',
        'Standardized vertical-slice delivery backed by Vitest, Playwright, CI checks, and AI-assisted engineering with strict mechanical gates.',
      ],
    },
    stack: [
      'TypeScript',
      'Next.js',
      'Turborepo',
      'Supabase',
      'PostgreSQL',
      'Vitest',
      'Playwright',
    ],
    isCurrent: true,
  },
  {
    id: 'xbits-pleno',
    realm: {
      id: 'erebor',
      name: {
        pt: 'Erebor · Montanha Solitária',
        en: 'Erebor · Lonely Mountain',
      },
      epithet: {
        pt: 'A Forja Sob a Montanha',
        en: 'Forge Under the Mountain',
      },
      coordinates: "60°12'N · 28°40'E",
      mapPosition: { xPercent: 68, yPercent: 17 },
    },
    role: {
      pt: 'Web / Mobile Software Developer — Pleno',
      en: 'Web / Mobile Software Developer — Mid-Level',
    },
    company: 'X-Bits Software and Services Ltda.',
    location: {
      pt: 'Curitiba, PR, Brasil',
      en: 'Curitiba, PR, Brazil',
    },
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    highlights: {
      pt: [
        'Modernização de componentes legados com Vue.js e C# para a Schattdecor (+30% de performance).',
        'Arquitetura e manutenção de software crítico de rastreabilidade de explosivos para a Enaex (antiga Britanite).',
        'Entregas corporativas para Grupo Boticário, Extractify, C.Vale e plataforma de restaurantes e partilha de bens em Portugal, com pirâmide completa de testes.',
      ],
      en: [
        'Modernized legacy components using Vue.js and C# for Schattdecor (+30% system performance).',
        'Architected and maintained mission-critical explosives traceability software for Enaex (formerly Britanite).',
        'Delivered enterprise solutions for Grupo Boticário, Extractify, C.Vale, and a restaurant & asset-division platform in Portugal with full-pyramid testing.',
      ],
    },
    stack: ['TypeScript', 'React', 'Vue.js', 'C#', '.NET', 'Jest', 'Cypress'],
    isCurrent: false,
  },
  {
    id: 'skadi-engineer',
    realm: {
      id: 'rohan',
      name: {
        pt: 'Edoras · Rohan',
        en: 'Edoras · Rohan',
      },
      epithet: {
        pt: 'Os Campos do Riddermark',
        en: 'Plains of the Riddermark',
      },
      coordinates: "48°30'N · 11°22'E",
      mapPosition: { xPercent: 51, yPercent: 56 },
    },
    role: {
      pt: 'Engenheiro de Software',
      en: 'Software Engineer',
    },
    company: 'Skadi Tech',
    location: {
      pt: 'Curitiba, PR, Brasil',
      en: 'Curitiba, PR, Brazil',
    },
    period: {
      pt: 'Jun 2023 – Jan 2026',
      en: 'Jun 2023 – Jan 2026',
    },
    highlights: {
      pt: [
        'Construção de plataformas Web e Mobile escaláveis para o agronegócio com React, React Native, Node.js e Kotlin (+45% em eficiência operacional).',
        'Projeto de arquiteturas limpas e desacopladas para gestão de cooperativas agrícolas e propriedades rurais.',
      ],
      en: [
        'Built scalable Web and Mobile AgTech platforms with React, React Native, Node.js, and Kotlin (+45% operational efficiency).',
        'Designed clean, decoupled architectures for agricultural cooperative and farm-property management systems.',
      ],
    },
    stack: ['React', 'React Native', 'Node.js', 'Kotlin', 'Clean Architecture'],
    isCurrent: false,
  },
  {
    id: 'xbits-junior',
    realm: {
      id: 'rivendell',
      name: {
        pt: 'Valfenda · Rivendell',
        en: 'Rivendell · Imladris',
      },
      epithet: {
        pt: 'O Último Refúgio Amigo',
        en: 'The Last Homely House',
      },
      coordinates: "54°05'N · 09°18'W",
      mapPosition: { xPercent: 47, yPercent: 23 },
    },
    role: {
      pt: 'Web / Mobile Software Developer — Júnior',
      en: 'Web / Mobile Software Developer — Junior',
    },
    company: 'X-Bits Software and Services Ltda.',
    location: {
      pt: 'Curitiba, PR, Brasil',
      en: 'Curitiba, PR, Brazil',
    },
    period: {
      pt: 'Jun 2022 – Mar 2024',
      en: 'Jun 2022 – Mar 2024',
    },
    highlights: {
      pt: [
        'Desenvolvimento e evolução de interfaces Web de alta performance com consistência visual e aderência às regras de negócio.',
        'Implementação de suítes automatizadas de integração e E2E com Cypress, reduzindo regressões em produção.',
      ],
      en: [
        'Developed and evolved high-performance Web interfaces with strong visual consistency and business-rule fidelity.',
        'Implemented automated integration and E2E test suites with Cypress, reducing production regressions.',
      ],
    },
    stack: ['TypeScript', 'React', 'Angular', 'Cypress'],
    isCurrent: false,
  },
  {
    id: 'freelance-dev',
    realm: {
      id: 'shire',
      name: {
        pt: 'O Condado · The Shire',
        en: 'The Shire · Hobbiton',
      },
      epithet: {
        pt: 'Onde a Estrada Começa',
        en: 'Where the Road Begins',
      },
      coordinates: "52°40'N · 21°15'W",
      mapPosition: { xPercent: 24, yPercent: 23 },
    },
    role: {
      pt: 'Desenvolvedor de Software',
      en: 'Software Developer',
    },
    company: 'Autônomo / Freelance',
    location: {
      pt: 'Minas Gerais, Brasil',
      en: 'Minas Gerais, Brazil',
    },
    period: {
      pt: 'Ago 2020 – Jun 2022',
      en: 'Aug 2020 – Jun 2022',
    },
    highlights: {
      pt: [
        'Camada de integração REST processando 1M+ requisições/mês com latência <200ms p95, OAuth2 e tratamento resiliente para 5+ integrações externas.',
        'Aplicações Web modulares seguindo Clean Code com React, Angular, Vue e TypeScript, validadas com Cypress E2E.',
      ],
      en: [
        'Architected a REST integration layer processing 1M+ requests/month at <200ms p95 latency with OAuth2 across 5+ third-party integrations.',
        'Delivered modular Clean Code Web applications using React, Angular, Vue, and TypeScript with Cypress E2E coverage.',
      ],
    },
    stack: ['TypeScript', 'React', 'Angular', 'Vue.js', 'OAuth2', 'Cypress'],
    isCurrent: false,
  },
];

export const TECHNICAL_WEIGHT_GROUPS: TechnicalWeightGroup[] = [
  {
    id: 'languages-frontend',
    title: {
      pt: 'Linguagens, Web & Mobile',
      en: 'Languages, Web & Mobile',
    },
    subtitle: {
      pt: 'Interfaces responsivas, acessíveis e aplicativos móveis em produção.',
      en: 'Accessible, high-scale web interfaces and production mobile apps.',
    },
    items: [
      {
        name: 'TypeScript & JavaScript',
        proof: {
          pt: 'Domínio compartilhado em monorepos Turborepo, SaaS HealthTech/FinTech e APIs de alta escala.',
          en: 'Shared domain logic in Turborepo monorepos, HealthTech/FinTech SaaS, and high-scale APIs.',
        },
        level: 'core',
      },
      {
        name: 'React, Next.js & Tailwind CSS',
        proof: {
          pt: 'Exportação estática (MBMW Hub), shadcn/ui, Storybook e sistemas corporativos.',
          en: 'Static export platforms (MBMW Hub), shadcn/ui, Storybook, and enterprise portals.',
        },
        level: 'core',
      },
      {
        name: 'React Native, Expo & Kotlin',
        proof: {
          pt: 'Aplicações AgTech na Skadi Tech com +45% de eficiência operacional em campo.',
          en: 'AgTech mobile platforms at Skadi Tech driving +45% operational efficiency.',
        },
        level: 'core',
      },
      {
        name: 'Vue.js, Angular & C#',
        proof: {
          pt: 'Modernização de legados na Schattdecor (+30% performance) e sistemas corporativos X-Bits.',
          en: 'Legacy modernization at Schattdecor (+30% performance) and X-Bits enterprise apps.',
        },
        level: 'specialized',
      },
    ],
  },
  {
    id: 'backend-data',
    title: {
      pt: 'Backend, Dados & Arquitetura',
      en: 'Backend, Data & Architecture',
    },
    subtitle: {
      pt: 'Modelagem relacional multi-tenant, APIs resilientes e arquitetura limpa.',
      en: 'Multi-tenant relational modeling, resilient APIs, and Clean Architecture.',
    },
    items: [
      {
        name: 'PostgreSQL (RLS, RPCs) & Supabase',
        proof: {
          pt: 'Isolamento multi-tenant, Auth, Storage e Edge Functions em produção na LOW/CODE Agency.',
          en: 'Multi-tenant isolation, Auth, Storage, and Edge Functions in production at LOW/CODE Agency.',
        },
        level: 'core',
      },
      {
        name: 'Node.js, NestJS & .NET',
        proof: {
          pt: 'APIs REST, GraphQL e gRPC com Prisma ORM, TypeORM e validação estrita via Zod.',
          en: 'REST, GraphQL, and gRPC services with Prisma ORM, TypeORM, and strict Zod validation.',
        },
        level: 'core',
      },
      {
        name: 'Clean Architecture, DDD & SOLID',
        proof: {
          pt: 'Monorepos Turborepo, microsserviços e integrações de 1M+ req/mês abaixo de 200ms p95.',
          en: 'Turborepo monorepos, microservices, and 1M+ req/mo integrations under 200ms p95.',
        },
        level: 'core',
      },
      {
        name: 'MySQL, SQL Server & SQLite',
        proof: {
          pt: 'Persistência corporativa em sistemas industriais (Enaex) e operações de varejo.',
          en: 'Enterprise persistence across industrial traceability (Enaex) and retail systems.',
        },
        level: 'specialized',
      },
    ],
  },
  {
    id: 'security-compliance',
    title: {
      pt: 'Segurança & Compliance',
      en: 'Security & Compliance',
    },
    subtitle: {
      pt: 'Hardening em camadas para domínios regulados e dados sensíveis.',
      en: 'Defense-in-depth hardening for regulated domains and sensitive data.',
    },
    items: [
      {
        name: 'Multi-Tenancy & ePHI/HIPAA',
        proof: {
          pt: 'Row-Level Security (RLS), RPCs seguras e gates de conformidade ePHI/HIPAA em HealthTech.',
          en: 'Row-Level Security (RLS), secure RPCs, and ePHI/HIPAA compliance gates in HealthTech.',
        },
        level: 'core',
      },
      {
        name: 'OWASP Top 10 (Web & API)',
        proof: {
          pt: 'Mitigação de Broken Access Control, Injection (SQL/XSS/Command) e falhas criptográficas.',
          en: 'Mitigation of Broken Access Control, Injection (SQL/XSS/Command), and cryptographic flaws.',
        },
        level: 'core',
      },
      {
        name: 'OWASP MASVS (Mobile)',
        proof: {
          pt: 'Keychain/EncryptedSharedPreferences, SSL Pinning e detecção de root/jailbreak.',
          en: 'Keychain/EncryptedSharedPreferences, SSL Pinning, and root/jailbreak detection.',
        },
        level: 'specialized',
      },
      {
        name: 'OAuth2, JWT & RBAC/ABAC',
        proof: {
          pt: 'Rotação e revogação de tokens, controle de acesso granular e rate limiting.',
          en: 'Token rotation/blacklisting, granular access control, and rate limiting.',
        },
        level: 'core',
      },
    ],
  },
  {
    id: 'qa-ai-gates',
    title: {
      pt: 'QA, CI/CD & IA com Gates',
      en: 'QA, CI/CD & AI Gates',
    },
    subtitle: {
      pt: 'Pirâmide completa de testes e engenharia assistida por IA verificável.',
      en: 'Full testing pyramid and AI-assisted engineering with mechanical gates.',
    },
    items: [
      {
        name: 'Vitest, Jest, Jasmine & Playwright',
        proof: {
          pt: 'Pirâmide completa (unitário, integração, UI e E2E) com Cypress e Appium em entregas corporativas.',
          en: 'Full testing pyramid (unit, integration, UI, E2E) with Cypress and Appium across releases.',
        },
        level: 'core',
      },
      {
        name: 'GitHub Actions, Vercel & pnpm',
        proof: {
          pt: 'PRs validados por CI com lint, typecheck, testes e evidências de aceite por vertical slice.',
          en: 'CI-enforced PRs running lint, typecheck, test suites, and vertical-slice acceptance evidence.',
        },
        level: 'core',
      },
      {
        name: 'Cursor, Claude & Copilot + MCP',
        proof: {
          pt: 'Autoria de .cursorrules, skills e servidores MCP (Notion, Sentry, Figma, GitHub) com validação humana.',
          en: 'Authored .cursorrules, multi-file skills, and MCP servers (Notion, Sentry, Figma, GitHub) with human review.',
        },
        level: 'specialized',
      },
      {
        name: 'Gates Mecânicos & ADRs',
        proof: {
          pt: 'Verificação automática de secrets/HIPAA, ADRs e documentação viva em monorepos.',
          en: 'Automated secrets/HIPAA scanning, ADRs, and living documentation across monorepos.',
        },
        level: 'specialized',
      },
    ],
  },
];
