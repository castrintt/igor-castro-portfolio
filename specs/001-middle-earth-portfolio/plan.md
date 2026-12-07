# Implementation Plan: Middle-Earth Senior Full-Stack Portfolio

**Branch**: `feature/001-middle-earth-portfolio` | **Date**: 2026-12-07 | **Spec**: [spec.md](file:///home/castro/Documentos/Personal/portifolio/specs/001-middle-earth-portfolio/spec.md)

**Input**: Feature specification from `/specs/001-middle-earth-portfolio/spec.md`

## Summary

Construir o portfólio profissional bilíngue (PT-BR / EN) de Igor de Castro Abrahão em repositório único Next.js App Router (`output: 'export'`) com Bun, adotando o sistema visual **Middle Earth Cartography** (obsidian `#0B0C10`, parchment `#EAE0C8`, pale gold `#D4AF37`, tipografia `Cinzel`/`Imprima`/`Source Code Pro`), menus interativos para **Projetos (`#quests`)**, **Peso Técnico (`#arsenal`)**, **Roadmap (`#journey`)** e **Contato (`#riddle`)**, animações vinculadas ao scroll respeitando `prefers-reduced-motion`, trilha ambiente do Condado com controle explícito WCAG 1.4.2, download direto dos currículos PT/EN e conformidade total WCAG 2.1 AA.

## Technical Context

**Language/Version**: TypeScript 7.x / React 19.2 / Next.js 16 (App Router)  
**Primary Dependencies**: Next.js (`output: 'export'`), React, Tailwind CSS v4, `lucide-react` (ou Material Symbols), Vitest + Testing Library + `vitest-axe`  
**Storage**: N/A (dados estáticos tipados em `src/data/` e ativos em `public/cv/` e `public/audio/`)  
**Testing**: Vitest + React Testing Library + `vitest-axe` (a11y, teclado, hooks e renderização) + `eslint` + `tsc --noEmit` + `next build`  
**Target Platform**: Web estática (`output: 'export'`, responsiva desktop e mobile)  
**Project Type**: Single-repository static web application  
**Performance Goals**: Exportação estática enxuta; LCP < 2.5s; 60fps nas animações de scroll sem *scroll-jacking*  
**Constraints**: Zero backend; WCAG 2.1 AA; WCAG 1.4.2 para áudio; `prefers-reduced-motion: reduce`; zero exposição de telefone pessoal ou secrets; remoção do starter `create-turbo` pré-existente  
**Scale/Scope**: Aplicação single-page rica com 4 seções principais (`#hero`, `#quests`, `#arsenal`, `#journey`), footer interativo (`#riddle`), suporte bilíngue PT-BR/EN e 8+ projetos reais do CV

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Status | Verificação |
| :--- | :--- | :--- |
| **I. Accessibility First (NON-NEGOTIABLE)** | PASS | Skip link, landmarks semânticos, WAI-ARIA Tabs em `#arsenal`, `aria-pressed` em filtros e player de áudio, `aria-live="polite"` no enigma `"Mellon"` e cópia de e-mail, `prefers-reduced-motion` respeitado sem *scroll-jacking*, áudio apenas por interação explícita (WCAG 1.4.2). |
| **II. Evidence-Based Authenticity** | PASS | Todos os projetos, empresas, datas, formação e métricas vêm diretamente dos PDFs PT/EN reais; telefone pessoal omitido intencionalmente; CVs reais servidos em `public/cv/`. |
| **III. Simplicity & Static-First (YAGNI)** | PASS | Remoção do starter `create-turbo`; repositório único Next.js (`output: 'export'`) + Bun; sem back-end. |
| **IV. Clean Code & Security by Design** | PASS | Separação clara `data/` vs `hooks/` vs `components/`; zero secrets, zero `dangerouslySetInnerHTML`, validação de links externos (`rel="noopener noreferrer"`). |
| **V. Craft & Performance Discipline** | PASS | Tokens do Stitch (`Middle Earth Cartography`), `next/font/google`, SVG topográfico leve e `canvas` suspenso quando `reducedMotion` estiver ativo. |

## Project Structure

### Documentation (this feature)

```text
specs/001-middle-earth-portfolio/
├── plan.md              # Este arquivo
├── research.md          # Decisões técnicas e alternativas avaliadas
├── data-model.md        # Entidades tipadas do domínio do portfólio
├── quickstart.md        # Comandos locais e saída estática
├── contracts/
│   └── portfolio-contracts.md
└── tasks.md             # Saída do /speckit-tasks
```

### Source Code (repository root)

```text
public/
├── audio/
│   └── shire-ambient.mp3       # Trilha ambiente royalty-free (ou fallback Web Audio)
└── cv/
    ├── Igor-de-Castro-Abrahao-Curriculo-PT.pdf
    └── Igor-de-Castro-Abrahao-Resume-EN.pdf

src/
├── app/
│   ├── globals.css             # Tokens Middle Earth Cartography (@theme) + reduced-motion
│   ├── layout.tsx              # Fontes (Cinzel, Imprima, Source Code Pro), metadata, LocaleProvider
│   └── page.tsx                # Composição da página principal
├── components/
│   ├── layout/
│   │   ├── HeaderNav.tsx       # Navegação sticky, skip link, seletor PT/EN e player de áudio
│   │   ├── TopographicalBackdrop.tsx # Camadas SVG topográficas + ember canvas (reduced-motion safe)
│   │   └── AmbientAudioControl.tsx   # Player acessível WCAG 1.4.2
│   ├── sections/
│   │   ├── HeroSection.tsx     # #hero: identidade, status, CTAs e links GitHub/LinkedIn
│   │   ├── QuestsSection.tsx   # #quests: Bento Grid 12 col + filtros interativos de projetos reais
│   │   ├── ArsenalSection.tsx  # #arsenal: Peso Técnico em WAI-ARIA Tabs (stack, segurança, QA, IA)
│   │   ├── JourneySection.tsx  # #journey: Roadmap cronológico com animações no scroll
│   │   └── RiddleFooter.tsx    # #riddle: enigma "Mellon", cópia de e-mail e download de CVs
│   └── ui/
│       └── ScrollReveal.tsx    # Wrapper declarativo de animação vinculada ao scroll
├── context/
│   └── LocaleContext.tsx       # Estado PT-BR / EN client-side + persistência localStorage
├── data/
│   ├── i18n.ts                 # Textos de UI PT-BR / EN
│   └── portfolio.ts            # Projetos, roadmap, peso técnico e perfil baseados nos CVs
├── hooks/
│   ├── useReducedMotion.ts     # Observa prefers-reduced-motion
│   └── useScrollProgress.ts    # Progresso de scroll passivo via rAF
└── types/
    └── portfolio.ts            # Contratos TypeScript das entidades

tests/
├── setup.ts                    # Setup Vitest + jest-dom + vitest-axe + matchMedia mock
├── portfolio-data.test.ts      # Integridade dos dados reais e cobertura PT/EN
├── accessibility.test.tsx      # Auditoria vitest-axe + navegação por teclado/tabs/filtros
└── interactions.test.tsx       # Enigma Mellon, cópia de e-mail, player de áudio e troca de idioma

next.config.ts                  # output: 'export', images: { unoptimized: true }
package.json                    # Scripts: dev, build, lint, typecheck, test
tsconfig.json
vitest.config.ts
```

**Structure Decision**: Repositório único na raiz (`src/`, `public/`, `tests/`), substituindo o starter `create-turbo` pré-existente (`apps/`, `packages/`, `turbo.json`) para alinhar 100% à Constituição v1.0.0 e aos hooks de quality gates.

## Complexity Tracking

Nenhuma violação da Constituição. Todas as decisões seguem YAGNI e static-first.
