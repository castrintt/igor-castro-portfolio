# Feature Specification: Middle-Earth Senior Full-Stack Portfolio

**Feature Branch**: `feature/001-middle-earth-portfolio`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "Portfólio profissional de Igor de Castro Abrahão (Desenvolvedor Full-Stack Sênior) com estética Middle Earth Cartography (O Senhor dos Anéis), menus interativos (roadmap, projetos e peso técnico), animações vinculadas ao scroll, trilha ambiente inspirada no Condado em volume baixo e acessibilidade total (WCAG 2.1 AA), baseado nos currículos PT/EN e protótipo Stitch."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Avaliação Rápida de Senioridade, Projetos e Roadmap (Priority: P1)

Um recrutador ou cliente freelancer acessa o portfólio e, logo na primeira dobra (`#hero`) e nas seções principais, compreende a senioridade de Igor de Castro Abrahão (Full-Stack Sênior — TypeScript, React, Next.js, Node.js, React Native, PostgreSQL/RLS, OWASP/MASVS), navega pelos menus interativos até **Projetos (`#quests`)**, **Roadmap (`#journey`)** e **Peso Técnico** (habilidades, arquitetura, segurança, QA e fluxo assistido por IA), e consegue copiar o e-mail ou acessar GitHub/LinkedIn/CV com clareza.

**Why this priority**: É o objetivo central de negócio do portfólio (conversão de recrutadores e clientes freelancers) e entrega um MVP completo e navegável mesmo sem animações avançadas ou áudio.

**Independent Test**: Pode ser testado de forma independente carregando a página estática, navegando apenas por teclado (`Tab` / `Enter`) pelos menus principais até cada seção, verificando todos os dados reais do currículo (LOW/CODE Agency, X-Bits, Skadi Tech, Freelance; MBMW Hub, Whitecoat, Enaex, Schattdecor, Grupo Boticário, Extractify) e acionando o botão de cópia de contato (`igordc38@gmail.com`) e links externos.

**Acceptance Scenarios**:

1. **Given** um visitante acessa a página inicial, **When** visualiza a dobra principal (`#hero`), **Then** identifica nome, título (*Senior Full-Stack Engineer*), posicionamento resumido, disponibilidade/status e CTAs claros para Projetos (`#quests`), Contato (`#riddle`) e links reais (GitHub, LinkedIn).
2. **Given** um visitante interage com o menu de navegação ou filtros interativos de **Projetos**, **Roadmap** e **Peso Técnico**, **When** seleciona uma categoria ou item, **Then** a visualização correspondente é exibida ou focalizada com dados reais rastreáveis aos currículos PT/EN, sem métricas ou depoimentos inventados.
3. **Given** um visitante quer entrar em contato na seção final (`#riddle`), **When** aciona o botão de copiar e-mail ou interage com o enigma `"Mellon"`, **Then** o endereço `igordc38@gmail.com` é copiado com feedback acessível (`aria-live="polite"`) e o enigma revela a resposta temática esperada.

---

### User Story 2 - Experiência Imersiva com Animações Ligadas ao Scroll e Acessibilidade Plena (Priority: P2)

Ao rolar a página, o visitante percebe a atmosfera cartográfica viva da Terra Média: camadas topográficas em movimento sutil, brasas/partículas discretas e animações de entrada/progresso vinculadas ao scroll no perfil e nos marcos do roadmap — tudo sem *scroll-jacking* e respeitando integralmente `prefers-reduced-motion: reduce`, leitores de tela e navegação por teclado.

**Why this priority**: Diferencia o portfólio visualmente e cumpre o requisito de prender a atenção pela estética da Terra Média mantendo conformidade rigorosa de acessibilidade (Princípio I da Constituição).

**Independent Test**: Pode ser testado rolando a página em desktop e mobile com `prefers-reduced-motion: no-preference` (validando transições suaves e ausência de travamento de scroll) e com `prefers-reduced-motion: reduce` (validando desativação de animações contínuas/parallax), além de auditoria por teclado e leitor de tela.

**Acceptance Scenarios**:

1. **Given** um visitante com `prefers-reduced-motion: no-preference`, **When** rola pelas seções do perfil e roadmap, **Then** os elementos e camadas cartográficas respondem suavemente ao scroll sem sequestrar ou travar a rolagem nativa do navegador.
2. **Given** um visitante com `prefers-reduced-motion: reduce` ativado no sistema, **When** acessa e rola a página, **Then** animações contínuas, parallax e partículas decorativas são suprimidos ou mantidos estáticos, preservando 100% da legibilidade e usabilidade.
3. **Given** um usuário de teclado ou leitor de tela, **When** percorre toda a página com `Tab`/`Shift+Tab`, **Then** todos os elementos interativos possuem foco visível, ordem lógica, landmarks semânticos (`header`, `nav`, `main`, `section`, `footer`) e elementos puramente decorativos marcados com `aria-hidden="true"`.

---

### User Story 3 - Ambientação Sonora do Condado com Controle Explícito (Priority: P3)

O visitante dispõe de um controle de áudio discreto e acessível na interface para ouvir uma trilha ambiente relaxante inspirada no Condado em volume baixo padrão, podendo pausar, retomar, silenciar ou ajustar o volume a qualquer momento — respeitando as políticas de *autoplay* dos navegadores e a WCAG 1.4.2.

**Why this priority**: Enriquece a imersão temática solicitada pelo autor, mas é funcionalmente complementar às informações principais (P1) e à experiência visual/scroll (P2).

**Independent Test**: Pode ser testado acionando o controle de áudio por clique e por teclado (`Enter`/`Space`), verificando início em volume baixo (ex.: ~15–20%), alternância de estado (`aria-pressed` / rótulo acessível), pausa/mudo imediato e comportamento seguro caso o navegador bloqueie reprodução automática.

**Acceptance Scenarios**:

1. **Given** o visitante entra na aplicação, **When** a página carrega, **Then** o controle da trilha ambiente do Condado está visível e acessível por teclado, sem reproduzir som intrusivo bloqueado ou fora do controle do usuário (em conformidade com WCAG 1.4.2).
2. **Given** o visitante ativa a trilha ambiente (por clique ou teclado), **When** o áudio inicia, **Then** toca em volume baixo confortável, em loop suave, com indicação visual e textual clara do estado ativo e opção imediata de pausar/silenciar.

---

### Edge Cases

- **Navegador com bloqueio de áudio ou falha no arquivo de mídia:** O player não quebra a página, exibe estado desligado/indisponível de forma silenciosa e continua permitindo navegação normal.
- **Dispositivos móveis e telas estreitas (320px–375px):** Bento grid de projetos, menu interativo e timeline do roadmap colapsam para coluna única sem overflow horizontal nem perda de contraste sobre o fundo topográfico.
- **Clipboard API indisponível (contexto sem HTTPS local ou permissão negada):** O botão de copiar e-mail faz fallback ou exibe o e-mail selecionável com feedback claro na região `aria-live`.
- **Preferência de idioma:** Conteúdo principal alinhado ao público-alvo (com suporte claro aos dados reais em PT/EN ou seleção explícita caso multi-idioma seja definido no plano).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema MUST apresentar a identidade profissional de Igor de Castro Abrahão (Desenvolvedor Full-Stack Sênior), incluindo resumo, formação (ADS — UNINTER), links reais (`github.com/castrintt`, `linkedin.com/in/igor-castro-abr`), e-mail (`igordc38@gmail.com`) e download direto dos currículos em PDF (PT e EN), sem expor número de telefone pessoal na página.
- **FR-002**: O sistema MUST disponibilizar navegação interativa clara entre **Projetos (`#quests`)**, **Peso Técnico (`#arsenal`)**, **Roadmap (`#journey`)** e **Contato (`#riddle`)**, além de seletor acessível de idioma (**PT-BR / EN**) no cabeçalho.
- **FR-003**: O catálogo de **Projetos (`#quests`)** MUST exibir apenas projetos e entregas reais extraídos dos currículos (como MBMW Hub, Whitecoat, Skadi Tech AgTech, Enaex, Schattdecor, Grupo Boticário, Extractify, C.Vale e plataforma em Portugal), permitindo filtragem ou inspeção interativa de stack, domínio e impacto.
- **FR-004**: O **Roadmap (`#journey`)** MUST apresentar a trajetória profissional cronológica real (Autônomo/Freelance 2020–2022 → X-Bits Júnior 2022–2024 → Skadi Tech 2023–2026 → X-Bits Pleno 2024–2026 → LOW/CODE Agency Set 2026–atual), destacando marcos e evolução técnica.
- **FR-005**: A seção dedicada de **Peso Técnico (`#arsenal`)** MUST estruturar de forma escaneável e interativa (por categorias/abas acessíveis) linguagens, front-end/mobile, back-end/PostgreSQL (RLS/RPCs), segurança (OWASP Top 10, MASVS, HIPAA), QA e engenharia assistida por IA com gates mecânicos, complementada por indicadores nos cartões de projeto.
- **FR-006**: A interface MUST adotar o sistema visual **Middle Earth Cartography** definido no protótipo Stitch (`#0B0C10` obsidian, `#EAE0C8` parchment, `#D4AF37` pale gold, tipografia Cinzel / Imprima / Source Code Pro, cartões translúcidos sobre mapa topográfico).
- **FR-007**: O sistema MUST implementar animações vinculadas ao scroll no perfil, mapa topográfico e marcos do roadmap sem *scroll-jacking*, desativando movimentos contínuos quando `prefers-reduced-motion: reduce` estiver ativo.
- **FR-008**: O sistema MUST incluir um player acessível da trilha ambiente inspirada no Condado (áudio *royalty-free*), com volume inicial baixo, botão explícito de ligar/pausar/silenciar operável por teclado e rótulos ARIA atualizados.
- **FR-009**: A seção de contato (`#riddle`) MUST incluir o formulário interativo temático `"Mellon"` (com resposta acessível via `aria-live`) e ação de copiar `igordc38@gmail.com` para a área de transferência.
- **FR-010**: Toda a aplicação MUST cumprir WCAG 2.1 AA (contraste mínimo, foco visível, navegação por teclado, landmarks semânticos, `aria-hidden="true"` em camadas decorativas) e ser gerada como exportação estática (`output: 'export'`).
- **FR-011**: Toda a interface, menus, projetos, roadmap, peso técnico, mensagens `aria-live` e metadados MUST suportar alternância acessível entre **PT-BR** e **EN** no cliente (sem depender de rotas server-side).

### Key Entities *(include if feature involves data)*

- **ProjectQuest**: Representa um projeto/entrega real do portfólio (`id`, `title`, `domain`, `period`, `company`, `summary`, `impactMetric`, `stack`, `featured`, `weightCategory`).
- **JourneyMilestone**: Representa uma etapa do roadmap profissional (`id`, `role`, `company`, `location`, `period`, `highlights`, `isCurrent`).
- **TechnicalWeightGroup**: Agrupa competências e peso técnico por pilar (`id`, `category`, `items`, `proofReference`).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% dos fluxos interativos (navegação por menus, filtros de projetos/peso técnico, player de áudio, enigma `"Mellon"` e cópia de e-mail) são completáveis exclusivamente via teclado, com foco visível em todos os controles.
- **SC-002**: Auditoria automatizada de acessibilidade (ex.: axe/Lighthouse Accessibility) atinge pontuação >= 95 sem violações críticas ou sérias de contraste, landmarks ou rótulos ARIA.
- **SC-003**: Build estático (`next build` com `output: 'export'`) conclui sem erros de TypeScript ou lint e gera apenas ativos estáticos autocontidos (sem dependência de back-end em runtime).
- **SC-004**: Com `prefers-reduced-motion: reduce`, zero animações contínuas ou transições de parallax permanecem ativas, mantendo 100% do conteúdo legível e operável.
- **SC-005**: 100% dos projetos, datas, empresas e métricas exibidos na página correspondem exatamente aos currículos PT/EN e links reais fornecidos em `PRODUCT.md`.

## Clarifications

### Session 2026-12-07

- Q: Qual idioma o portfólio deve suportar na v1? → A: Bilíngue (PT-BR / EN) com seletor acessível no cabeçalho.
- Q: Como resolver o starter `create-turbo` pré-existente na raiz? → A: Simplificar para repositório único Next.js + Bun na raiz (removendo o starter `create-turbo`) conforme a Constituição v1.0.0.
- Q: Como o "Peso Técnico" deve aparecer nos menus interativos? → A: Seção dedicada (`#arsenal`) com categorias interativas + indicadores nos projetos.
- Q: Como tratar download dos currículos (PDF) e telefone? → A: Disponibilizar download dos currículos PT/EN em `public/` e exibir apenas e-mail, GitHub e LinkedIn na página (sem telefone público).

## Assumptions

- **Estrutura do repositório:** O starter `create-turbo` pré-existente não commitado (`apps/`, `packages/`, `turbo.json`) será removido/substituído por um projeto único Next.js App Router (`output: 'export'`) + Bun na raiz, em conformidade com a Constituição v1.0.0.
- **Ativo de áudio:** Será utilizado um arquivo de áudio *royalty-free* / domínio público com estética acústica/folk calma inspirada no Condado (sem uso de faixa protegida por copyright).
