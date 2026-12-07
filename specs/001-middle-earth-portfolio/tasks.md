---

description: "Actionable task list for Middle-Earth Senior Full-Stack Portfolio (001-middle-earth-portfolio)"
---

# Tasks: Middle-Earth Senior Full-Stack Portfolio

**Input**: Design documents from `/specs/001-middle-earth-portfolio/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/portfolio-contracts.md`  
**Tests**: Included (Vitest + React Testing Library + `vitest-axe` per Constitution Quality Gates & `spec.md` SC-001..SC-005).  
**Branch & Commit Strategy**: `feature/001-middle-earth-portfolio` (ou sub-branches por conjunto: `feature/setup-foundation`, `feature/us1-core-portfolio`, `feature/us2-scroll-a11y`, `feature/us3-shire-audio`), com commits atômicos em Conventional Commits.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (`US1`, `US2`, `US3`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Inicializar repositório único Next.js App Router (`output: 'export'`) + Bun, scripts de quality gates e ativos estáticos reais.

- [ ] T001 Criar `package.json` na raiz com Next.js 16, React 19, Tailwind CSS v4, TypeScript, ESLint, Vitest, Testing Library e `vitest-axe` (`dev`, `build`, `lint`, `typecheck`, `test`)
- [ ] T002 [P] Configurar `next.config.ts` (`output: 'export'`, `images: { unoptimized: true }`), `tsconfig.json` e `postcss.config.mjs` na raiz
- [ ] T003 [P] Configurar `eslint.config.mjs` (`--max-warnings 0`) e `vitest.config.ts` + `tests/setup.ts` (mock `matchMedia`, `jest-dom`, `vitest-axe`)
- [ ] T004 [P] Copiar os currículos reais PT e EN para `public/cv/Igor-de-Castro-Abrahao-Curriculo-PT.pdf` e `public/cv/Igor-de-Castro-Abrahao-Resume-EN.pdf`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Tokens visuais Middle Earth Cartography, tipos de domínio, dados reais dos currículos e sistema bilíngue client-side (PT-BR / EN).

**⚠️ CRITICAL**: Nenhuma User Story começa antes desta fase estar pronta.

- [ ] T005 Definir contratos e entidades em `src/types/portfolio.ts` (`Locale`, `LocalizedText`, `ProjectQuest`, `JourneyMilestone`, `TechnicalWeightGroup`, `ProfileIdentity` conforme `data-model.md`)
- [ ] T006 [P] Implementar dicionários bilíngues em `src/data/i18n.ts` e `src/context/LocaleContext.tsx` (persistência `localStorage`, sync de `<html lang>` e região `aria-live`)
- [ ] T007 [P] Popular `src/data/portfolio.ts` com dados reais verificados dos currículos PT/EN (`ProfileIdentity` sem telefone público, `ProjectQuest[]` para MBMW Hub, Whitecoat, Skadi Tech, Enaex, Schattdecor, Grupo Boticário, Extractify, C.Vale, Portugal; `JourneyMilestone[]`; `TechnicalWeightGroup[]`)
- [ ] T008 Configurar tokens **Middle Earth Cartography** (`#0B0C10`, `#EAE0C8`, `#D4AF37`, `#E9C349`, `#3C2F00`, `prefers-reduced-motion`) em `src/app/globals.css` e fontes (`Cinzel`, `Imprima`, `Source_Code_Pro`) + `LocaleProvider` em `src/app/layout.tsx`

**Checkpoint**: Fundação pronta — User Stories podem ser implementadas e testadas em sequência ou paralelo.

---

## Phase 3: User Story 1 - Avaliação Rápida de Senioridade, Projetos e Roadmap (Priority: P1) 🎯 MVP

**Goal**: Entregar navegação completa, dobra principal (`#hero`), Projetos (`#quests`) com Bento Grid e filtros, Peso Técnico (`#arsenal`) com WAI-ARIA Tabs, Roadmap (`#journey`) e Contato (`#riddle`) com enigma `"Mellon"`, cópia de e-mail e download dos CVs.

**Independent Test**: Carregar a aplicação estática, percorrer todos os menus e controles exclusivamente via teclado (`Tab`/`Enter`/`ArrowLeft`/`ArrowRight`), validar dados reais e alternar PT-BR/EN.

### Tests for User Story 1

- [ ] T009 [P] [US1] Criar testes de integridade de dados e cobertura PT/EN em `tests/portfolio-data.test.ts` (garantir ausência de telefone pessoal, presença de links reais e `impactMetric` sem placeholders)
- [ ] T010 [P] [US1] Criar testes de interação em `tests/interactions.test.tsx` (troca de idioma PT/EN, filtros `#quests`, tabs `#arsenal`, enigma `"Mellon"` e fallback/cópia de `igordc38@gmail.com`)

### Implementation for User Story 1

- [ ] T011 [P] [US1] Implementar `src/components/layout/HeaderNav.tsx` com skip link, navegação sticky (`#quests`, `#arsenal`, `#journey`, `#riddle`), menu mobile acessível e seletor PT-BR/EN
- [ ] T012 [P] [US1] Implementar `src/components/sections/HeroSection.tsx` (`#hero`: status badge, apresentação sênior, formação UNINTER, CTAs e links GitHub/LinkedIn)
- [ ] T013 [P] [US1] Implementar `src/components/sections/QuestsSection.tsx` (`#quests`: Bento Grid 12 colunas + filtros acessíveis com `aria-pressed` por domínio/peso técnico)
- [ ] T014 [P] [US1] Implementar `src/components/sections/ArsenalSection.tsx` (`#arsenal`: Peso Técnico com WAI-ARIA Tabs `role="tablist"`, `role="tab"`, `ArrowLeft`/`ArrowRight` e `role="tabpanel"`)
- [ ] T015 [P] [US1] Implementar `src/components/sections/JourneySection.tsx` (`#journey`: timeline cronológica real com marcadores e destaques por empresa/período)
- [ ] T016 [US1] Implementar `src/components/sections/RiddleFooter.tsx` (`#riddle`: formulário `"Mellon"` com `aria-live="polite"`, botão copiar e-mail com fallback e links de download dos CVs PT/EN) e compor `src/app/page.tsx`

**Checkpoint**: US1 funcional e testável de forma independente como MVP completo.

---

## Phase 4: User Story 2 - Experiência Imersiva com Animações Ligadas ao Scroll e Acessibilidade Plena (Priority: P2)

**Goal**: Adicionar fundo cartográfico topográfico animado, partículas discretas e animações ligadas ao scroll no perfil e roadmap sem *scroll-jacking*, com supressão total em `prefers-reduced-motion: reduce` e auditoria WCAG 2.1 AA.

**Independent Test**: Testar rolagem com `prefers-reduced-motion: no-preference` vs `reduce`, confirmar zero *scroll-jacking* e rodar `vitest-axe` sem violações críticas/sérias.

### Tests for User Story 2

- [ ] T017 [P] [US2] Criar testes de acessibilidade automatizada (`vitest-axe`), landmarks semânticos e `prefers-reduced-motion` em `tests/accessibility.test.tsx`

### Implementation for User Story 2

- [ ] T018 [P] [US2] Implementar `src/hooks/useReducedMotion.ts` e `src/hooks/useScrollProgress.ts` (listener passivo via `requestAnimationFrame`, estático quando `reducedMotion === true`)
- [ ] T019 [P] [US2] Implementar `src/components/layout/TopographicalBackdrop.tsx` (camadas SVG topográficas + `#ember-canvas` com `aria-hidden="true"` e desativação em `reducedMotion`)
- [ ] T020 [US2] Implementar `src/components/ui/ScrollReveal.tsx` e integrar ao perfil (`HeroSection.tsx`), marcos (`JourneySection.tsx`) e `src/app/page.tsx`

**Checkpoint**: US1 + US2 funcionando juntas com acessibilidade validada.

---

## Phase 5: User Story 3 - Ambientação Sonora do Condado com Controle Explícito (Priority: P3)

**Goal**: Disponibilizar player discreto e acessível para trilha ambiente relaxante inspirada no Condado em volume baixo padrão (`0.18`), respeitando políticas de autoplay e WCAG 1.4.2.

**Independent Test**: Acionar player via teclado e clique, validar `aria-pressed`, controle de volume/mudo e comportamento seguro caso áudio falhe/seja bloqueado.

### Tests for User Story 3

- [ ] T021 [P] [US3] Adicionar testes do player de áudio WCAG 1.4.2 (estado inicial desligado, `aria-pressed`, mute/volume e fallback seguro) em `tests/interactions.test.tsx`

### Implementation for User Story 3

- [ ] T022 [P] [US3] Adicionar faixa *royalty-free* (ou gerador ambiente suave Web Audio fallback) para `public/audio/shire-ambient.mp3` e documentar atribuição/licença se aplicável
- [ ] T023 [US3] Implementar `src/components/layout/AmbientAudioControl.tsx` (`volume = 0.18`, loop suave, play/pause/mute acessível) e integrar em `HeaderNav.tsx`

**Checkpoint**: Todas as User Stories (US1, US2, US3) completas e testáveis.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Auditoria final de design (Impeccable), segurança estática, build de produção (`out/`) e validação dos gates locais.

- [ ] T024 Executar gates locais completos (`bun run lint`, `bun run typecheck`, `bun run test`, `bun run build`) e validar saída estática em `out/`
- [ ] T025 Realizar revisão visual/a11y final (`/impeccable critique` / `/impeccable audit`) e atualizar `DESIGN.md` caso necessário

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** → bloqueia **Phase 2 (Foundational)**
- **Phase 2 (Foundational)** → bloqueia **US1 (Phase 3)**, **US2 (Phase 4)** e **US3 (Phase 5)**
- **US1 (Phase 3)** → entrega o MVP; **US2** e **US3** integram-se sobre os componentes base sem quebrar US1
- **Phase 6 (Polish)** → executada após US1–US3 completas

### Parallel Opportunities

- Setup: `T002`, `T003`, `T004` em paralelo após `T001`
- Foundational: `T006` e `T007` em paralelo após `T005`
- US1: `T009`, `T010`, `T011`, `T012`, `T013`, `T014`, `T015` em paralelo antes de `T016`
- US2: `T017`, `T018`, `T019` em paralelo antes de `T020`
- US3: `T021`, `T022` em paralelo antes de `T023`
