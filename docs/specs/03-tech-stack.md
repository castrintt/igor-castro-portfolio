# 03 — Stack Tecnológica

Este documento registra as tecnologias e versões **efetivamente inicializadas** no repositório, bem como as camadas de infraestrutura que ainda dependem de definição.

---

## 1. Stack Inicializada (Task 1)

### Runtime e Gerenciamento de Monorepo

| Categoria | Tecnologia | Versão | Origem no Projeto |
| --- | --- | --- | --- |
| Package Manager / Runtime | **Bun** | `1.3.11` | `package.json` (`packageManager: bun@1.3.11`) |
| Monorepo Orchestrator | **Turborepo** | `^2.11.14` | `package.json` + `turbo.json` |
| Node.js Engine | **Node.js** | `>=24` | `package.json` (`engines.node`) |

### Frontend e Linguagem

| Categoria | Tecnologia | Versão | Observações |
| --- | --- | --- | --- |
| Framework Web | **Next.js** | `16.3.8` | App Router (`apps/web` e `apps/docs`) |
| Biblioteca UI | **React / React DOM** | `19.2.8` | Compartilhada entre `apps/*` e `@repo/ui` |
| Linguagem | **TypeScript** | `7.0.2` | Tipagem estrita via `@repo/typescript-config` |
| Estilização | **Tailwind CSS** | `^4.3.5` | Configurado com `@tailwindcss/postcss` em `apps/web` |

### Qualidade de Código e Padronização

| Categoria | Tecnologia | Versão | Observações |
| --- | --- | --- | --- |
| Linter | **ESLint** | `10.9.1` | Configurado via `@repo/eslint-config` (`--max-warnings 0`) |
| Formatter | **Prettier** | `3.9.6` | Script raiz `format` para `*.{ts,tsx,md}` |

---

## 2. Decisões Pendentes de Stack

> As camadas abaixo **não** foram definidas nem instaladas. Qualquer adição deve ser justificada por necessidade concreta do projeto e registrada em ADR.

### Banco de Dados e Persistência

- **Status:** `[PENDENTE: definir se o projeto utilizará banco de dados, arquivos estáticos/MDX ou CMS headless]`
- **ORM / Query Builder:** `[PENDENTE]`
- **Estratégia de Migrations / Seed:** `[PENDENTE]`

### Autenticação e Controle de Acesso

- **Status:** `[PENDENTE: definir se há necessidade de autenticação (ex: painel administrativo) ou se não se aplica]`
- **Provedor / Biblioteca:** `[PENDENTE]`

### Hospedagem, Infraestrutura e Observabilidade

- **Hospedagem / Compute:** `[PENDENTE: definir provedor de deploy (ex: Vercel, Cloudflare, VPS/Docker)]`
- **Monitoramento / Logs / Analytics:** `[PENDENTE: definir ferramentas de observabilidade e métricas]`
- **Testes Automatizados (Unit / E2E):** `[PENDENTE: definir framework de testes quando aplicável]`
