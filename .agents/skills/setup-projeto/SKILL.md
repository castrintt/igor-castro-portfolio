---
name: setup-projeto
description: Conduz entrevista estruturada em blocos sequenciais para configurar o projeto e popular as especificações SDD em docs/specs/. Use quando o usuário pedir para "configurar setup do projeto", "configurar o setup", "iniciar setup SDD", "popular docs/specs", "definir escopo e arquitetura inicial" ou executar "/setup-projeto".
user-invocable: true
---

# Setup Interativo do Projeto (SDD)

Esta skill conduz uma entrevista estruturada para definir propósito, escopo, arquitetura, stack complementar, segurança e deploy do projeto, populando os documentos em `docs/specs/` **somente após confirmação explícita do usuário**.

## Regras Invioláveis

1. **Nunca assuma, sempre pergunte:** Não invente requisitos, tecnologias, personas, métricas ou decisões técnicas que o usuário não tenha informado.
2. **Ordem sequencial obrigatória:** Conduza a entrevista **um bloco por vez**, aguardando a resposta do usuário antes de avançar para o próximo bloco. Nunca pule perguntas.
3. **Adiamento explícito:** Se o usuário optar por não definir algum item agora (ex.: "ainda não sei", "decidir depois", "pular"), registre esse item como adiado e **mantenha `[PENDENTE]`** na seção correspondente.
4. **Escrita somente após confirmação:** Não crie nem edite nenhum arquivo em `docs/specs/` antes de concluir o **Bloco 4** e receber confirmação explícita do usuário.
5. **Preservação de marcadores:** Remova marcadores `[PENDENTE...]` **apenas** das seções efetivamente respondidas e confirmadas pelo usuário. Mantenha `[PENDENTE]` em tudo o que permanecer em aberto.

---

## Fluxo da Entrevista

Antes de iniciar o Bloco 1, leia o estado atual dos arquivos em `docs/specs/` (para saber o que já está preenchido ou marcado como `[PENDENTE...]`) e informe brevemente ao usuário que o setup será feito em **4 blocos sequenciais**.

### Bloco 1 — Propósito e Escopo

Faça as perguntas abaixo em uma única mensagem clara e aguarde a resposta do usuário:

1. **Nome do projeto:** Qual o nome oficial do projeto (e se deve atualizar o título/referências caso difira de `portifolio`)?
2. **Propósito e problema que resolve:** O que é o projeto em 1–2 frases, qual dor específica ele resolve e por que as alternativas atuais não atendem?
3. **Público-alvo:** Quem é o usuário primário e quais são os usuários secundários/personas (se houver)?
4. **Objetivos principais (In Scope):** Quais são os objetivos concretos desta entrega/versão inicial?
5. **Não-objetivos (Out of Scope):** O que **não** faz parte do escopo neste momento?
6. **Critérios de sucesso:** Quais métricas ou sinais mensuráveis indicam sucesso e quais os critérios mínimos para lançamento?

> **Gate:** Se alguma pergunta ficar sem resposta e o usuário não tiver indicado que deseja adiá-la, peça esclarecimento antes de ir para o Bloco 2.

---

### Bloco 2 — Arquitetura e Módulos

Após concluir o Bloco 1, pergunte ao usuário:

1. **Workspaces ativos e planejados:**
   - Qual será o papel e as rotas principais de `apps/web`?
   - `apps/docs` será mantido como portal de documentação ou removido/desativado?
   - Há previsão de novos apps ou pacotes compartilhados (ex.: `packages/db`, `packages/core`, `packages/api`)?
2. **Módulos de domínio:** Quais são os principais módulos ou domínios funcionais da aplicação (ex.: catálogo de projetos, blog/artigos, contato, painel admin)?
3. **Fluxo de dados principal:** De onde vêm os dados (conteúdo estático/MDX, CMS headless, banco de dados, APIs externas) e qual a estratégia de renderização/cache esperada (SSG, SSR, ISR, RSC)?
4. **Integrações externas:** Haverá serviços de terceiros (APIs, CMS, envio de e-mail, analytics, webhooks, storage)? Se sim, qual a finalidade e protocolo/SDK previsto?

> **Gate:** Valide se todos os itens foram respondidos ou explicitamente adiados antes de ir para o Bloco 3.

---

### Bloco 3 — Stack Complementar, Segurança e Deploy

Após concluir o Bloco 2, pergunte ao usuário:

1. **Banco de dados e persistência:** O projeto usará banco de dados? Se sim, qual banco, ORM/query builder e estratégia de migrations/seed? (Ou se usará apenas arquivos estáticos/MDX/CMS.)
2. **Autenticação e autorização:** Haverá área autenticada ou controle de acesso? Se sim, qual estratégia/provedor (ex.: Auth.js, Clerk, Supabase Auth, JWT próprio) e papéis de usuário?
3. **Segurança e compliance:** Existem requisitos específicos de LGPD/privacidade, política de headers HTTP (CSP, HSTS, X-Frame-Options), proteção contra abuso (rate limiting, CAPTCHA em formulários) ou gestão de segredos?
4. **Hospedagem e CI/CD:** Qual o provedor de deploy previsto (ex.: Vercel, Cloudflare, VPS/Docker), estratégia de preview/produção e pipeline de CI/CD (ex.: GitHub Actions)?
5. **Observabilidade e testes:** Quais ferramentas de monitoramento, logs, analytics e testes automatizados (unit/integration/E2E) serão adotadas?

> **Gate:** Valide se todos os itens foram respondidos ou explicitamente adiados antes de ir para o Bloco 4.

---

### Bloco 4 — Validação e Confirmação Explícita

Antes de escrever qualquer arquivo, apresente ao usuário um **resumo estruturado** consolidando todas as respostas dos Blocos 1, 2 e 3, dividido em:

- **Definições confirmadas** (agrupadas por arquivo de destino em `docs/specs/`).
- **Itens adiados** (que permanecerão marcados como `[PENDENTE]`).
- **Novos ADRs propostos** em `docs/specs/adrs/` (listando título e decisão de cada ADR relevante identificado, como banco de dados, autenticação, CMS ou provedor de deploy).
- **Lista exata de arquivos que serão criados ou atualizados**.

Pergunte explicitamente:
> **"Você confirma estas definições para que eu atualize os arquivos em `docs/specs/`?"**

Aguarde um **"sim" / confirmação explícita**. Se o usuário pedir ajustes, corrija o resumo e peça confirmação novamente antes de editar arquivos.

---

## Execução: Mapeamento dos Arquivos em `docs/specs/`

Somente após a confirmação explícita no Bloco 4, atualize os arquivos abaixo preservando a estrutura, formatação e idioma (Português) existentes:

### 1. `docs/specs/01-purpose-and-scope.md`
Preencha as seções com as respostas do **Bloco 1**:
- Cabeçalho **Status:** atualizar de `[PENDENTE: preencher via setup-projeto]` para `Definido` (se todas as seções foram preenchidas) ou `Parcial` (se algum item foi adiado).
- `## 1. Propósito`
- `## 2. Problema que Resolve`
- `## 3. Público-Alvo` (Usuário Primário e Usuários Secundários / Personas)
- `## 4. Objetivos (In Scope)`
- `## 5. Não-Objetivos (Out of Scope)`
- `## 6. Critérios de Sucesso` (Métricas/Sinais mensuráveis e Critérios mínimos de lançamento)

### 2. `docs/specs/02-architecture.md`
Preencha as seções com as respostas dos **Blocos 2 e 3**:
- Cabeçalho **Status:** atualizar conforme completude (`Definido` ou `Parcial`).
- `## 1. Visão Geral da Arquitetura`: papel de `apps/web`, definição sobre `apps/docs` e diagramação atualizada caso novos workspaces sejam planejados.
- `## 2. Módulos e Workspaces`: atualizar tabelas de `apps/`, `packages/`, módulos de domínio e limites de dependência.
- `## 3. Fluxo de Dados`: origem dos dados, estratégia de rendering e cache.
- `## 4. Integrações Externas`: tabela preenchida (ou indicar explicitamente "Nenhuma integração externa prevista no momento" caso confirmado pelo usuário).
- `## 5. Requisitos de Segurança e Autenticação`: autenticação/autorização, headers/CSP, rate limiting/proteção de endpoints e requisitos de compliance (LGPD).
- `## 6. Estratégia de Deploy`: provedor/ambiente de hospedagem e CI/CD.

### 3. `docs/specs/03-tech-stack.md`
Mantenha intacta a seção `## 1. Stack Inicializada (Task 1)` (não altere versões verificadas) e atualize `## 2. Decisões Pendentes de Stack` com as respostas do **Bloco 3**:
- **Banco de Dados e Persistência** (status, ORM/query builder, migrations/seed).
- **Autenticação e Controle de Acesso** (status, provedor/biblioteca).
- **Hospedagem, Infraestrutura e Observabilidade** (hospedagem/compute, monitoramento/logs/analytics, testes automatizados).
- Se aplicável, renomeie/organize subseções já definidas para refletir escolhas confirmadas (mantendo `[PENDENTE]` apenas no que foi adiado).

### 4. Novos ADRs em `docs/specs/adrs/`
Para cada decisão arquitetural relevante tomada durante os Blocos 2 e 3 (ex.: escolha de banco de dados/ORM, estratégia de autenticação, adoção de CMS, remoção/manutenção de `apps/docs`, estratégia de hospedagem):
1. Verifique o último número de ADR existente em `docs/specs/adrs/` (atualmente `001-monorepo-bun-nextjs.md`) e numere sequencialmente (`002-...`, `003-...`).
2. Siga rigorosamente o modelo de `docs/specs/adrs/000-template.md` (`Status`, `Data`, `Decisores`, `Contexto`, `Decisão`, `Alternativas Consideradas`, `Consequências` — Positivas, Negativas/Trade-offs, Riscos e Mitigações).
3. Use `Status: Aceito` apenas para decisões confirmadas pelo usuário no Bloco 4.

### 5. `docs/specs/README.md`
Atualize a tabela `## Índice da Documentação`:
- Atualize a coluna `Status` de `01-purpose-and-scope.md`, `02-architecture.md` e `03-tech-stack.md` de acordo com o resultado real (`Definido` ou `Parcial`).
- Adicione linhas na tabela para cada novo ADR criado em `docs/specs/adrs/` e para quaisquer specs de features adicionadas em `docs/specs/features/`.

---

## Verificação Pós-Escrita

Após aplicar as edições confirmadas:
1. Revise todos os arquivos modificados para garantir que **nenhum `[PENDENTE...]`** permaneceu em seções já respondidas e que **nenhum dado não informado** foi inserido.
2. Apresente ao usuário um resumo objetivo dos arquivos atualizados/criados e dos itens que eventualmente permaneceram como `[PENDENTE]`.
