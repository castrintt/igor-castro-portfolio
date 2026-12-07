# Especificações do Projeto (Spec-Driven Development)

Este diretório centraliza as especificações vivas, decisões arquiteturais (ADRs) e contratos técnicos do projeto **`portifolio`**, seguindo a abordagem **Spec-First**: nenhuma feature ou alteração estrutural deve ser implementada sem antes estar refletida nas especificações correspondentes.

---

## Índice da Documentação

| Documento | Descrição | Status |
| --- | --- | --- |
| [01 — Propósito e Escopo](./01-purpose-and-scope.md) | Propósito, problema, público-alvo, objetivos, não-objetivos e critérios de sucesso | `[PENDENTE]` |
| [02 — Arquitetura](./02-architecture.md) | Visão geral, workspaces do monorepo, fluxo de dados, integrações, segurança e deploy | Parcial (Workspaces base) |
| [03 — Stack Tecnológica](./03-tech-stack.md) | Ferramentas e versões inicializadas + definições pendentes de infraestrutura | Parcial (Base inicializada) |
| [ADR 000 — Template de ADR](./adrs/000-template.md) | Modelo padrão para registro de Architecture Decision Records | Ativo |
| [ADR 001 — Monorepo Bun + Next.js](./adrs/001-monorepo-bun-nextjs.md) | Decisão inicial de estrutura em monorepo com Turborepo, Bun, Next.js e Tailwind v4 | Aceito |

---

## Fluxo de Trabalho Spec-First

Toda evolução do projeto deve seguir a ordem abaixo:

```text
1. Propósito & Escopo (01-purpose-and-scope.md)
        │
        ▼
2. Arquitetura (02-architecture.md)
        │
        ▼
3. Stack Tecnológica (03-tech-stack.md)
        │
        ▼
4. ADRs (adrs/*.md) — Decisões técnicas relevantes e trade-offs
        │
        ▼
5. Specs de Features (features/*.md) — Contratos, fluxos e critérios de aceite antes do código
```

### Regras de Manutenção

1. **Fonte única de verdade:** Alterações em arquitetura, dependências principais ou contratos devem atualizar o documento correspondente no mesmo ciclo de mudança.
2. **Sem suposições:** Campos marcados com `[PENDENTE]` indicam decisões que dependem de definição explícita do responsável pelo projeto e não devem ser preenchidos arbitrariamente.
3. **Rastreabilidade:** Toda decisão arquitetural relevante (nova biblioteca, mudança de banco, estratégia de autenticação, etc.) deve gerar um novo ADR numerado sequencialmente em [`./adrs/`](./adrs/000-template.md).
