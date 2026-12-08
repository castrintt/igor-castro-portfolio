import type { Locale, WeightCategory } from '@/types/portfolio';

export interface UIMessages {
  meta: {
    title: string;
    description: string;
  };
  skipLink: string;
  nav: {
    ariaLabel: string;
    quests: string;
    arsenal: string;
    journey: string;
    riddle: string;
    languageToggleLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  audio: {
    label: string;
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    volumeLabel: string;
    statusPlaying: string;
    statusPaused: string;
    unavailable: string;
  };
  hero: {
    statusBadge: string;
    eyebrow: string;
    headline: string;
    subheadline: string;
    ctaQuests: string;
    ctaRiddle: string;
    educationLabel: string;
    locationLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    downloadCvPt: string;
    downloadCvEn: string;
  };
  quests: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterLabel: string;
    filterAll: string;
    featuredBadge: string;
    impactLabel: string;
    emptyState: string;
    visitSite: string;
    previewUnavailable: string;
    scrollPrevLabel: string;
    scrollNextLabel: string;
    overviewHeading: string;
    roleHeading: string;
    stackHeading: string;
    categories: Record<WeightCategory, string>;
  };
  arsenal: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabListLabel: string;
    levelCore: string;
    levelSpecialized: string;
  };
  journey: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentBadge: string;
    stackLabel: string;
  };
  riddle: {
    eyebrow: string;
    title: string;
    subtitle: string;
    promptLabel: string;
    inputPlaceholder: string;
    submitLabel: string;
    successMessage: string;
    errorMessage: string;
    copyEmailLabel: string;
    copiedEmailMessage: string;
    copyFallbackMessage: string;
    downloadCvLabel: string;
    cvPtLabel: string;
    cvEnLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    copyright: string;
    portalTitle: string;
    portalSubtitle: string;
    portalCloseLabel: string;
    contactNameLabel: string;
    contactNamePlaceholder: string;
    contactEmailLabel: string;
    contactEmailPlaceholder: string;
    contactMessageLabel: string;
    contactMessagePlaceholder: string;
    contactSubmitLabel: string;
    contactSuccessMessage: string;
    contactErrorMessage: string;
  };
  locale: {
    switchedToPt: string;
    switchedToEn: string;
  };
}

export const I18N: Record<Locale, UIMessages> = {
  pt: {
    meta: {
      title: 'Igor de Castro Abrahão — Desenvolvedor Full-Stack Sênior',
      description:
        'Portfólio de Igor de Castro Abrahão: plataformas SaaS multi-tenant, arquitetura limpa, segurança OWASP/MASVS, AgTech, HealthTech e FinTech.',
    },
    skipLink: 'Pular para o conteúdo principal',
    nav: {
      ariaLabel: 'Navegação principal',
      quests: 'Projetos',
      arsenal: 'Peso Técnico',
      journey: 'Roadmap',
      riddle: 'Contato',
      languageToggleLabel: 'Alternar idioma para inglês',
      menuOpen: 'Abrir menu de navegação',
      menuClose: 'Fechar menu de navegação',
    },
    audio: {
      label: 'Trilha ambiente do Condado',
      play: 'Tocar trilha ambiente do Condado',
      pause: 'Pausar trilha ambiente do Condado',
      mute: 'Silenciar trilha ambiente',
      unmute: 'Ativar som da trilha ambiente',
      volumeLabel: 'Volume da trilha ambiente',
      statusPlaying: 'Trilha ambiente do Condado ativa em volume baixo.',
      statusPaused: 'Trilha ambiente pausada.',
      unavailable: 'Áudio ambiente indisponível neste navegador.',
    },
    hero: {
      statusBadge: 'Disponível para desafios sênior & consultoria',
      eyebrow: 'Cartografia de Engenharia · Terra Média',
      headline: 'Engenharia Full-Stack Sênior para Sistemas Críticos',
      subheadline:
        'Especialista em plataformas SaaS Web e Mobile com TypeScript, React, Next.js, Node.js e React Native — da modelagem PostgreSQL com Row-Level Security (RLS) até pipelines CI/CD em produção.',
      ctaQuests: 'Explorar Projetos',
      ctaRiddle: 'Abrir Portas de Durin',
      educationLabel: 'Formação',
      locationLabel: 'Base',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      downloadCvPt: 'Currículo (PT)',
      downloadCvEn: 'Resume (EN)',
    },
    quests: {
      eyebrow: 'Crônicas de Entrega',
      title: 'Projetos & Missões Selecionadas',
      subtitle:
        'Entregas reais em HealthTech, FinTech, AgTech e indústria, filtráveis por frente de atuação técnica.',
      filterLabel: 'Filtrar projetos por peso técnico',
      filterAll: 'Todos',
      featuredBadge: 'Destaque',
      impactLabel: 'Impacto',
      emptyState: 'Nenhum projeto encontrado para esta categoria.',
      visitSite: 'Visitar site',
      previewUnavailable: 'Prévia visual indisponível — exibindo resumo técnico',
      scrollPrevLabel: 'Rolar estante para a esquerda',
      scrollNextLabel: 'Rolar estante para a direita',
      overviewHeading: 'Sobre o projeto',
      roleHeading: 'Minha atuação',
      stackHeading: 'Stack utilizada',
      categories: {
        fullstack: 'Full-Stack & SaaS',
        'architecture-security': 'Arquitetura & Segurança',
        'mobile-agtech': 'Mobile & AgTech',
        'testing-qa': 'QA & Testes',
      },
    },
    arsenal: {
      eyebrow: 'Forja & Ofício',
      title: 'Peso Técnico',
      subtitle:
        'Competências consolidadas em produção, segurança aplicada e engenharia assistida por IA com gates mecânicos.',
      tabListLabel: 'Pilares de peso técnico',
      levelCore: 'Core',
      levelSpecialized: 'Especializado',
    },
    journey: {
      eyebrow: 'Mapa da Jornada',
      title: 'Roadmap Profissional',
      subtitle:
        'Trajetória cronológica de entregas, evolução arquitetural e liderança técnica.',
      currentBadge: 'Atual',
      stackLabel: 'Stack principal',
    },
    riddle: {
      eyebrow: 'Portas de Durin',
      title: 'Fale Amigo e Entre',
      subtitle:
        'Resolva o enigma élfico ou utilize os canais diretos para iniciar uma conversa técnica.',
      promptLabel: 'Enigma das Portas de Durin (dica: amigo em Sindarin)',
      inputPlaceholder: 'Digite a palavra-chave...',
      submitLabel: 'Proferir',
      successMessage:
        'As Portas de Durin se abrem! Canal direto liberado abaixo.',
      errorMessage:
        'As runas permanecem silenciosas. Tente "Mellon" ou use o contato direto.',
      copyEmailLabel: 'Copiar e-mail',
      copiedEmailMessage: 'E-mail igordc38@gmail.com copiado para a área de transferência.',
      copyFallbackMessage:
        'Cópia automática indisponível. E-mail selecionado: igordc38@gmail.com',
      downloadCvLabel: 'Documentos',
      cvPtLabel: 'Baixar CV (PT-BR)',
      cvEnLabel: 'Download Resume (EN)',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      copyright: 'Igor de Castro Abrahão · Engenharia de Software Full-Stack',
      portalTitle: 'Portas de Durin — Canal Direto',
      portalSubtitle:
        'As runas de Moria se iluminam. Envie sua mensagem diretamente para iniciar uma conversa técnica.',
      portalCloseLabel: 'Fechar Portas de Durin',
      contactNameLabel: 'Nome',
      contactNamePlaceholder: 'Seu nome completo',
      contactEmailLabel: 'E-mail',
      contactEmailPlaceholder: 'voce@exemplo.com',
      contactMessageLabel: 'Mensagem',
      contactMessagePlaceholder:
        'Descreva o projeto, desafio técnico ou oportunidade...',
      contactSubmitLabel: 'Enviar mensagem',
      contactSuccessMessage:
        'Mensagem preparada para envio no seu cliente de e-mail.',
      contactErrorMessage:
        'Preencha nome, e-mail válido e mensagem antes de enviar.',
    },
    locale: {
      switchedToPt: 'Idioma alterado para Português (Brasil).',
      switchedToEn: 'Language switched to English.',
    },
  },
  en: {
    meta: {
      title: 'Igor de Castro Abrahão — Senior Full-Stack Engineer',
      description:
        'Portfolio of Igor de Castro Abrahão: multi-tenant SaaS platforms, Clean Architecture, OWASP/MASVS security, AgTech, HealthTech, and FinTech.',
    },
    skipLink: 'Skip to main content',
    nav: {
      ariaLabel: 'Primary navigation',
      quests: 'Projects',
      arsenal: 'Tech Weight',
      journey: 'Roadmap',
      riddle: 'Contact',
      languageToggleLabel: 'Switch language to Portuguese',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    audio: {
      label: 'Shire ambient soundtrack',
      play: 'Play Shire ambient soundtrack',
      pause: 'Pause Shire ambient soundtrack',
      mute: 'Mute ambient soundtrack',
      unmute: 'Unmute ambient soundtrack',
      volumeLabel: 'Ambient soundtrack volume',
      statusPlaying: 'Shire ambient soundtrack playing at low volume.',
      statusPaused: 'Ambient soundtrack paused.',
      unavailable: 'Ambient audio is unavailable in this browser.',
    },
    hero: {
      statusBadge: 'Open to senior roles & technical consulting',
      eyebrow: 'Engineering Cartography · Middle-Earth',
      headline: 'Senior Full-Stack Engineering for Mission-Critical Systems',
      subheadline:
        'Specializing in secure, high-scale Web and Mobile SaaS platforms with TypeScript, React, Next.js, Node.js, and React Native — from PostgreSQL Row-Level Security (RLS) to production CI/CD.',
      ctaQuests: 'Explore Projects',
      ctaRiddle: 'Open Doors of Durin',
      educationLabel: 'Education',
      locationLabel: 'Location',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      downloadCvPt: 'Currículo (PT)',
      downloadCvEn: 'Resume (EN)',
    },
    quests: {
      eyebrow: 'Delivery Chronicles',
      title: 'Selected Quests & Projects',
      subtitle:
        'Verified production deliveries across HealthTech, FinTech, AgTech, and enterprise systems.',
      filterLabel: 'Filter projects by technical weight',
      filterAll: 'All',
      featuredBadge: 'Featured',
      impactLabel: 'Impact',
      emptyState: 'No projects found for this category.',
      visitSite: 'Visit site',
      previewUnavailable: 'Visual preview unavailable — showing technical summary',
      scrollPrevLabel: 'Scroll bookshelf left',
      scrollNextLabel: 'Scroll bookshelf right',
      overviewHeading: 'Project overview',
      roleHeading: 'My role',
      stackHeading: 'Tech stack',
      categories: {
        fullstack: 'Full-Stack & SaaS',
        'architecture-security': 'Architecture & Security',
        'mobile-agtech': 'Mobile & AgTech',
        'testing-qa': 'QA & Testing',
      },
    },
    arsenal: {
      eyebrow: 'Forge & Craft',
      title: 'Technical Weight',
      subtitle:
        'Production-proven capabilities, application hardening, and AI-assisted engineering backed by mechanical gates.',
      tabListLabel: 'Technical weight pillars',
      levelCore: 'Core',
      levelSpecialized: 'Specialized',
    },
    journey: {
      eyebrow: 'Wayfinder Map',
      title: 'Career Roadmap',
      subtitle:
        'Chronological track record of deliveries, architectural ownership, and engineering growth.',
      currentBadge: 'Current',
      stackLabel: 'Core stack',
    },
    riddle: {
      eyebrow: 'Doors of Durin',
      title: 'Speak Friend and Enter',
      subtitle:
        'Solve the Elvish riddle or use the direct channels below to start a technical conversation.',
      promptLabel: 'Riddle of the Doors of Durin (hint: friend in Sindarin)',
      inputPlaceholder: 'Enter the secret word...',
      submitLabel: 'Speak',
      successMessage:
        'The Doors of Durin swing open! Direct contact channels unlocked below.',
      errorMessage:
        'The runes remain silent. Try "Mellon" or use the direct contact links.',
      copyEmailLabel: 'Copy email',
      copiedEmailMessage: 'Email igordc38@gmail.com copied to clipboard.',
      copyFallbackMessage:
        'Automatic copy unavailable. Selected email: igordc38@gmail.com',
      downloadCvLabel: 'Resumes',
      cvPtLabel: 'Download CV (PT-BR)',
      cvEnLabel: 'Download Resume (EN)',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      copyright: 'Igor de Castro Abrahão · Senior Full-Stack Engineering',
      portalTitle: 'Doors of Durin — Direct Channel',
      portalSubtitle:
        'The runes of Moria awaken. Send your message directly to start a technical conversation.',
      portalCloseLabel: 'Close Doors of Durin',
      contactNameLabel: 'Name',
      contactNamePlaceholder: 'Your full name',
      contactEmailLabel: 'Email',
      contactEmailPlaceholder: 'you@example.com',
      contactMessageLabel: 'Message',
      contactMessagePlaceholder:
        'Describe the project, technical challenge, or opportunity...',
      contactSubmitLabel: 'Send message',
      contactSuccessMessage:
        'Message prepared for sending in your email client.',
      contactErrorMessage:
        'Please provide your name, a valid email address, and a message before sending.',
    },
    locale: {
      switchedToPt: 'Idioma alterado para Português (Brasil).',
      switchedToEn: 'Language switched to English.',
    },
  },
};
