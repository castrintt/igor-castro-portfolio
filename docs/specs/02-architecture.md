# 02 — Arquitetura

> **Status:** Parcial — estrutura base de monorepo inicializada; fluxos, integrações, segurança e deploy aguardam definição.

---

## 1. Visão Geral da Arquitetura

O projeto está estruturado como um **monorepo** gerenciado por **Turborepo** e **Bun Workspaces** (`apps/*` e `packages/*`), com foco em separação entre aplicações executáveis e pacotes internos compartilhados.

```text
portifolio/
├── apps/
│   ├── web/        # Aplicação web principal (Next.js App Router, porta 3000)
│   └── docs/       # Aplicação de documentação (Next.js App Router, porta 3001)
├── packages/
│   ├── ui/                 # Biblioteca compartilhada de componentes React (@repo/ui)
│   ├── eslint-config/      # Configurações compartilhadas de ESLint (@repo/eslint-config)
│   └── typescript-config/  # Configurações compartilhadas de TypeScript (@repo/typescript-config)
└── docs/
    └── specs/      # Documentação Spec-Driven Development (SDD)
```

- **Papel de `apps/web`:** `[PENDENTE: definir responsabilidades de negócio e rotas principais]`
- **Papel de `apps/docs`:** `[PENDENTE: definir se será mantido como portal de documentação ou removido caso não necessário]`

---

## 2. Módulos e Workspaces

### Aplicações (`apps/`)

| Workspace | Pacote | Responsabilidade | Porta Dev | Status |
| --- | --- | --- | --- | --- |
| `apps/web` | `web` | Aplicação web principal em Next.js (App Router) + Tailwind CSS v4 | `3000` | Base criada |
| `apps/docs` | `docs` | Aplicação auxiliar de documentação em Next.js (App Router) | `3001` | Base criada |

### Pacotes Internos (`packages/`)

| Workspace | Pacote | Responsabilidade | Consumidores |
| --- | --- | --- | --- |
| `packages/ui` | `@repo/ui` | Componentes React compartilhados (exports `./* -> ./src/*.tsx`) | `web`, `docs` |
| `packages/eslint-config` | `@repo/eslint-config` | Presets ESLint (`base`, `next-js`, `react-internal`) | `web`, `docs`, `@repo/ui` |
| `packages/typescript-config` | `@repo/typescript-config` | Presets `tsconfig` base e específicos por runtime | `web`, `docs`, `@repo/ui` |

### Limites de Dependência

- Aplicações em `apps/*` podem depender de pacotes em `packages/*`.
- Pacotes em `packages/*` não devem importar de `apps/*`.
- `[PENDENTE: definir pacotes adicionais de domínio/dados, ex: packages/db, packages/core, caso o projeto venha a exigir]`

---

## 3. Fluxo de Dados

`[PENDENTE: definir origem dos dados (conteúdo estático/MDX, CMS, banco de dados, APIs externas), estratégia de rendering (SSG, SSR, ISR, RSC) e camada de cache]`

---

## 4. Integrações Externas

`[PENDENTE: listar serviços externos, APIs de terceiros, analytics, envio de e-mail, CMS ou webhooks, quando aplicável]`

| Integração | Finalidade | Protocolo / SDK | Status |
| --- | --- | --- | --- |
| `[PENDENTE]` | `[PENDENTE]` | `[PENDENTE]` | `[PENDENTE]` |

---

## 5. Requisitos de Segurança e Autenticação

- **Autenticação / Autorização:** `[PENDENTE: definir se haverá área autenticada ou se o projeto é estritamente público]`
- **Gestão de Segredos:** Variáveis de ambiente não versionadas (`.env*` listados nos `inputs` do `turbo.json`), com validação explícita na inicialização quando introduzidas.
- **Headers de Segurança e CSP:** `[PENDENTE: definir política de headers HTTP (CSP, HSTS, X-Frame-Options) conforme plataforma de deploy]`
- **Rate Limiting e Proteção de Endpoints:** `[PENDENTE: definir caso existam API Routes, Server Actions ou formulários públicos]`

---

## 6. Estratégia de Deploy

- **Pipeline de Build:** Orquestrado via `turbo run build` (respeitando grafo de dependências `^build` e outputs `.next/**`).
- **Verificações Pré-Deploy:** `bun run lint` (`--max-warnings 0`), `bun run check-types` (`next typegen && tsc --noEmit`) e `bun run build`.
- **Provedor / Ambiente de Hospedagem:** `[PENDENTE: definir provedor, estratégia de preview/produção e domínio]`
- **CI/CD:** `[PENDENTE: definir workflow de integração contínua]`
