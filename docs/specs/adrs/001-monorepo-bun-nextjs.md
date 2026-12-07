# ADR 001 — Estrutura Inicial em Monorepo com Turborepo, Bun, Next.js e Tailwind CSS v4

- **Status:** Aceito
- **Data:** 2026-12-07
- **Decisores:** Inicialização base do projeto (Task 1)

---

## Contexto

O projeto `portifolio` precisava de uma fundação técnica moderna para desenvolvimento web em TypeScript/React, com suporte a compartilhamento de componentes de interface, padronização centralizada de lint/tipagem e execução rápida de scripts de desenvolvimento e build.

---

## Decisão

Adotar uma arquitetura inicial em **monorepo** utilizando:

1. **Bun (`1.3.11`)** como runtime e gerenciador de pacotes/workspaces (`apps/*`, `packages/*`).
2. **Turborepo (`^2.11.14`)** para orquestração de pipelines (`build`, `dev`, `lint`, `check-types`) com cache e grafo de dependências entre workspaces.
3. **Next.js (`16.3.8`) com App Router** e **React (`19.2.8`)** para as aplicações (`apps/web` e `apps/docs`), acompanhados de **TypeScript (`7.0.2`)**.
4. **Tailwind CSS (`^4.3.5`)** via `@tailwindcss/postcss` na aplicação principal (`apps/web`).
5. **Pacotes internos compartilhados** (`@repo/ui`, `@repo/eslint-config`, `@repo/typescript-config`) para evitar duplicação de configuração e componentes.

---

## Alternativas Consideradas

1. **Repositório único simples (Single-app Next.js sem monorepo):**
   - *Prós:* Menor estrutura inicial de diretórios e zero configuração de workspaces.
   - *Contras:* Dificulta o isolamento de bibliotecas internas (ex: `@repo/ui`) e a coexistência organizada de aplicações separadas (`web` e `docs`) caso o projeto cresça.
2. **Monorepo com pnpm/npm + NX:**
   - *Prós:* Ecossistema maduro e amplamente adotado.
   - *Contras:* Maior overhead de configuração e instalação mais lenta em comparação ao Bun + Turborepo para o porte atual do projeto.

---

## Consequências

### Positivas
- Instalação de dependências e execução de tarefas significativamente mais rápidas com Bun e cache do Turborepo.
- Reutilização direta de regras de ESLint (`--max-warnings 0`), TypeScript e componentes React entre aplicações.
- Separação clara entre aplicações (`apps/*`) e blocos reutilizáveis (`packages/*`).

### Negativas / Trade-offs
- Maior número de arquivos de configuração inicial em comparação a um repositório single-app.
- Uso de versões recentes da stack (Next.js 16, React 19, TypeScript 7, Tailwind CSS v4, ESLint 10) exige atenção à compatibilidade caso bibliotecas de terceiros sejam adicionadas futuramente.

### Riscos e Mitigações
- **Risco:** Manutenção de `apps/docs` sem uso efetivo gerar custo desnecessário de build/lint.
  - **Mitigação:** Validar na etapa de definição de escopo (`01-purpose-and-scope.md`) se `apps/docs` será utilizado; caso contrário, removê-lo aplicando YAGNI.
- **Risco:** Acoplamento acidental ou criação prematura de novos pacotes em `packages/`.
  - **Mitigação:** Manter novos códigos em `apps/web` até haver necessidade real de compartilhamento entre múltiplos consumidores.
