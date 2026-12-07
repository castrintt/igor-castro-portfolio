# Frontend & Component Contracts: `001-middle-earth-portfolio`

Como a aplicação é 100% estática (`output: 'export'`, sem backend), os contratos definem as interfaces TypeScript e garantias de acessibilidade entre camadas de dados (`src/data/`) e componentes de UI (`src/components/`).

## 1. Navigation & Section Landmarks
- `<header>` sticky com `<nav aria-label="...">` contendo links para `#quests`, `#arsenal`, `#journey`, `#riddle`, seletor de idioma (`PT` / `EN`) e controle de áudio ambiente.
- `<main>` contendo `#hero`, `#quests`, `#arsenal`, `#journey`.
- `<footer id="riddle">` contendo o enigma `"Mellon"` (`<form>` com `aria-live="polite"`) e ação de copiar e-mail + downloads de CV (PT/EN).
- Skip link (`"Pular para o conteúdo principal"` / `"Skip to main content"`) como primeiro elemento focável.

## 2. Interactive Tabs & Filters (ARIA)
- **Peso Técnico (`#arsenal`):** implementa padrão WAI-ARIA Tabs (`role="tablist"`, `role="tab"` com `aria-selected` e navegação por setas `ArrowLeft`/`ArrowRight`, `role="tabpanel"`).
- **Projetos (`#quests`):** botões de filtro por domínio/peso técnico com `aria-pressed` e atualização acessível sem perda de foco.

## 3. Scroll-Linked Motion Contract
- Hook `useScrollProgress()` retorna `{ progress: number; reducedMotion: boolean }` via `requestAnimationFrame` passivo.
- Quando `reducedMotion === true`, `progress` permanece estático e camadas decorativas (`#topo-layer-*`, `#ember-canvas`) não animam.

## 4. Ambient Audio Contract (WCAG 1.4.2)
- Componente `AmbientAudioControl`:
  - Estado inicial: `isPlaying = false`, `volume = 0.18`.
  - Nunca inicia reprodução automática com som sem clique/tecla explícita.
  - Expõe botão toggle (`aria-pressed={isPlaying}`), controle de volume/mudo acessível por teclado e fallback seguro caso áudio falhe ou seja bloqueado.
