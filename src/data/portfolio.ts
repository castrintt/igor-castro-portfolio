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
  },
  {
    id: 'whitecoat',
    title: {
      pt: 'Whitecoat — Planning & Student Loan Apps',
      en: 'Whitecoat — Planning & Student Loan Apps',
    },
    company: 'LOW/CODE Agency',
    period: {
      pt: 'Set 2026 – o momento',
      en: 'Sep 2026 – Present',
    },
    domain: 'FinTech',
    summary: {
      pt: 'Construção do Planning App e do Student Loan App em monorepo Turborepo, compartilhando domínio e lógica de backend em TypeScript entre fluxos de planejamento financeiro, onboarding, billing, agendamentos e relatórios.',
      en: 'Engineered the Planning App and Student Loan App in a Turborepo monorepo, sharing TypeScript domain and backend logic across financial planning, onboarding, billing, scheduling, and reporting workflows.',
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
  },
  {
    id: 'boticario-ux',
    title: {
      pt: 'Grupo Boticário — Renovação de Interfaces & Fluxos',
      en: 'Grupo Boticário — UI/UX & Product-Testing Workflows',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Retail',
    summary: {
      pt: 'Renovação de interfaces e fluxos de usabilidade para otimizar processos de teste de produtos entre usuários administrativos e finais, com cobertura de testes automatizados.',
      en: 'Redesigned UI/UX and usability flows to streamline product-testing workflows for administrative and end users, backed by automated test suites.',
    },
    impactMetric: null,
    stack: ['React', 'TypeScript', 'Jest', 'Jasmine', 'Cypress'],
    weightCategory: 'testing-qa',
    featured: false,
  },
  {
    id: 'extractify-cvale',
    title: {
      pt: 'Extractify & C.Vale — Gestão Documental e Validação',
      en: 'Extractify & C.Vale — Document Management & Validation Flows',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Enterprise',
    summary: {
      pt: 'Soluções de gestão documental para a Extractify (operações de cooperativas odontológicas em larga escala) e fluxos de cadastro/solicitação com validação interna e externa para a C.Vale, com pirâmide completa de testes.',
      en: 'Delivered enterprise document management for Extractify (large-scale dental cooperative operations) and registration/validation workflows for C.Vale, enforced by full-pyramid automated testing.',
    },
    impactMetric: null,
    stack: ['TypeScript', 'React', 'Node.js', 'Jest', 'Cypress'],
    weightCategory: 'testing-qa',
    featured: false,
  },
  {
    id: 'portugal-restaurant',
    title: {
      pt: 'Portugal — Plataforma de Restaurantes & Partilha de Bens',
      en: 'Portugal — Full Restaurant Platform & Asset-Division System',
    },
    company: 'X-Bits Software and Services',
    period: {
      pt: 'Fev 2024 – Set 2026',
      en: 'Feb 2024 – Sep 2026',
    },
    domain: 'Retail',
    summary: {
      pt: 'Atuação em sistema de partilha de bens e na arquitetura de plataforma completa para restaurantes em Portugal: jornada do cliente, pagamentos, divisão de conta, fila de pedidos e controle de tempo de entrega.',
      en: 'Engineered an asset-division system and a full restaurant platform in Portugal covering customer journey, payments, bill splitting, order queues, and delivery-time tracking.',
    },
    impactMetric: null,
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST API'],
    weightCategory: 'fullstack',
    featured: false,
  },
  {
    id: 'freelance-rest-api',
    title: {
      pt: 'Camada de Integração REST de Alta Escala',
      en: 'High-Scale REST API Integration Layer',
    },
    company: 'Autônomo / Freelance',
    period: {
      pt: 'Ago 2020 – Jun 2022',
      en: 'Aug 2020 – Jun 2022',
    },
    domain: 'Enterprise',
    summary: {
      pt: 'Arquitetura de camada de integração com APIs REST utilizando autenticação OAuth2 e tratamento resiliente de erros para mais de 5 integrações de terceiros, além de aplicações Web modulares com testes E2E.',
      en: 'Architected a REST API integration layer with OAuth2 authentication and resilient error handling across 5+ third-party integrations, alongside modular Web apps covered by E2E tests.',
    },
    impactMetric: {
      pt: '1M+ req/mês · <200ms p95',
      en: '1M+ req/mo · <200ms p95',
    },
    stack: ['TypeScript', 'Node.js', 'OAuth2', 'REST API', 'Cypress'],
    weightCategory: 'architecture-security',
    featured: false,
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
