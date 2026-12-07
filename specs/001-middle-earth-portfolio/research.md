# Research & Technical Decisions: Middle-Earth Senior Full-Stack Portfolio

**Feature**: `001-middle-earth-portfolio` | **Date**: 2026-12-07

## 1. Repositório Único Next.js (`output: 'export'`) + Bun

- **Decision**: Consolidar para repositório único na raiz com Next.js 16 (App Router), `output: 'export'`, `images: { unoptimized: true }` e Bun como package manager/runner, removendo o starter `create-turbo` pré-existente (`apps/`, `packages/`, `turbo.json`).
- **Rationale**: Atende diretamente à Constituição v1.0.0 (Princípio III — Simplicity & Static-First / YAGNI), elimina overhead de monorepo para uma única aplicação estática e mantém os scripts padronizados (`lint`, `typecheck`, `test`, `build`) compatíveis com `.agents/scripts/quality-gates.sh`.
- **Alternatives considered**: Reaproveitar `apps/web` com Turborepo; rejeitado por violar a Constituição sem necessidade multi-pacote real.

## 2. Estratégia Bilíngue (PT-BR / EN) em Exportação Estática

- **Decision**: Dicionários tipados em TypeScript (`src/data/i18n/pt.ts` e `en.ts`) com `LocaleProvider` client-side, persistência em `localStorage`, atualização de `document.documentElement.lang` e anúncio acessível via `aria-live` ao trocar idioma.
- **Rationale**: `output: 'export'` não suporta middleware server-side; um provider client-side leve com fallback determinístico (`pt-BR`) mantém bundle mínimo, zero latência na troca de idioma e 100% de compatibilidade com hospedagem estática (Vercel / Cloudflare Pages / GitHub Pages).
- **Alternatives considered**: Rotas duplicadas `/pt` e `/en`; rejeitado na v1 para evitar duplicação de estrutura de rotas e manter troca instantânea sem perder posição de scroll.

## 3. Design System Middle Earth Cartography & Tailwind v4

- **Decision**: Mapear os tokens exatos de `middle_earth_cartography_design_system.md` (`#0B0C10` obsidian, `#EAE0C8` parchment, `#D4AF37` pale gold, `#E9C349` gold glow, `#3C2F00` bronze border) em `src/app/globals.css` (`@theme`), carregando `Cinzel`, `Imprima` e `Source_Code_Pro` via `next/font/google`.
- **Rationale**: Elimina dependência de CDN externa do Tailwind usada no protótipo HTML do Stitch, garante *font optimization* em build estático e mantém contraste WCAG 2.1 AA.

## 4. Animações Vinculadas ao Scroll & `prefers-reduced-motion`

- **Decision**: Utilizar `IntersectionObserver` + listener passivo de scroll (`requestAnimationFrame`) para progresso de leitura/roadmap e paralaxe sutil das camadas topográficas, encapsulados em hook `useReducedMotion` que desativa completamente movimento contínuo, partículas (`#ember-canvas`) e paralaxe quando `prefers-reduced-motion: reduce` está ativo.
- **Rationale**: Compatibilidade universal entre navegadores (mais previsível que apenas CSS `scroll-timeline`), zero *scroll-jacking* (nunca intercepta `wheel` ou altera velocidade de rolagem nativa) e conformidade estrita com WCAG 2.3.3.

## 5. Ambientação Sonora do Condado (WCAG 1.4.2)

- **Decision**: Player acessível fixo/discreto no cabeçalho ou canto inferior com `aria-pressed`, controle de play/pause, controle de mudo e volume inicial baixo (`0.18`). Utiliza trilha acústica/folk *royalty-free* em `public/audio/shire-ambient.mp3` (ou síntese ambiente suave via Web Audio API como fallback caso o arquivo não esteja presente), iniciando apenas mediante interação explícita do usuário.
- **Rationale**: Respeita *Autoplay Policy* dos navegadores modernos e WCAG 1.4.2 (*Audio Control*), evitando falha silenciosa ou som intrusivo inesperado.

## 6. Qualidade, Testes e Acessibilidade

- **Decision**: Stack de validação local composta por ESLint (`--max-warnings 0`), TypeScript (`tsc --noEmit`), Vitest + React Testing Library + `vitest-axe` (testes unitários de dados/hooks e testes de acessibilidade/interação dos componentes) e `next build` (`output: 'export'`).
- **Rationale**: Garante gates mecânicos rápidos (< 15s) compatíveis com `.agents/scripts/quality-gates.sh` e `.githooks/pre-push`.
