# Catálogo de Skills (`.agents/skills/`)

Este diretório centraliza as skills instaladas para o projeto **`portifolio`**, cobrindo setup SDD, stack inicial e segurança (AppSec / OWASP).

## Skills Catalogadas

| Skill | Categoria | Descrição | Fonte Oficial / Origem |
| --- | --- | --- | --- |
| [`setup-projeto`](./setup-projeto/SKILL.md) | Setup | Conduz entrevista estruturada em 4 blocos sequenciais para definir propósito, escopo, arquitetura, stack e deploy e popular `docs/specs/` após confirmação explícita. | Local (SDD do projeto) |
| [`turborepo`](./turborepo/SKILL.md) | Stack | Configuração e troubleshooting de monorepos Turborepo (`turbo.json`, pipelines de tarefas, caching, Remote Cache, filtros, variáveis de ambiente e workflows de CI). | [`vercel/turborepo`](https://github.com/vercel/turborepo) |
| [`vercel-react-best-practices`](./vercel-react-best-practices/SKILL.md) | Stack | Diretrizes de performance e boas práticas para React e Next.js (App Router, data fetching, otimização de bundle e renderização) da Vercel Engineering. | [`vercel-labs/agent-skills`](https://github.com/vercel-labs/agent-skills) |
| [`vercel-composition-patterns`](./vercel-composition-patterns/SKILL.md) | Stack | Padrões escaláveis de composição em React (compound components, render props, context providers e APIs do React 19). | [`vercel-labs/agent-skills`](https://github.com/vercel-labs/agent-skills) |
| [`web-design-guidelines`](./web-design-guidelines/SKILL.md) | Stack | Revisão de código de interface contra Web Interface Guidelines (acessibilidade, UX e boas práticas web). | [`vercel-labs/agent-skills`](https://github.com/vercel-labs/agent-skills) |
| [`frontend-design`](./frontend-design/SKILL.md) | Stack | Diretrizes para design visual intencional, tipografia e direção estética ao construir ou refinar interfaces web. | [`anthropics/skills`](https://github.com/anthropics/skills) |
| [`web-security-review`](./web-security-review/SKILL.md) | Segurança | Auditoria de aplicações web e código server-side contra o OWASP Top 10 for Web Applications. | [`owasp/secure-agent-playbook`](https://github.com/owasp/secure-agent-playbook) |
| [`code-review-security`](./code-review-security/SKILL.md) | Segurança | Code review focado em segurança mapeado para OWASP Top 10 e ASVS (injeção, autenticação, autorização, criptografia e exposição de dados). | [`owasp/secure-agent-playbook`](https://github.com/owasp/secure-agent-playbook) |
| [`security-guidance`](./security-guidance/SKILL.md) | Segurança | Orientação de desenvolvimento *security-first* baseada no OWASP ASVS para entrada de usuário, autenticação, persistência, rede e controle de acesso. | [`owasp/secure-agent-playbook`](https://github.com/owasp/secure-agent-playbook) |
| [`secrets-scan`](./secrets-scan/SKILL.md) | Segurança | Detecção de credenciais, chaves de API, tokens e segredos hardcoded no código-fonte e arquivos de configuração. | [`owasp/secure-agent-playbook`](https://github.com/owasp/secure-agent-playbook) |
| [`sca-audit`](./sca-audit/SKILL.md) | Segurança | Análise de dependências do projeto contra vulnerabilidades conhecidas (CVEs) e triagem de alertas de segurança. | [`owasp/secure-agent-playbook`](https://github.com/owasp/secure-agent-playbook) |

---

## Notas de Cobertura e Transparência

- **Tailwind CSS (`tailwindlabs`):** Não há skill oficial publicada pelo owner `tailwindlabs` no registro `skills.sh` (`bunx skills find tailwind --owner tailwindlabs` retornou sem resultados). A camada de UI/design é coberta pelas skills oficiais `web-design-guidelines` (`vercel-labs/agent-skills`) e `frontend-design` (`anthropics/skills`).
- **`vercel-labs/next-skills`:** O repositório não possui arquivos `SKILL.md` válidos no registro (`SKILLS_NO_VALID_SKILLS`). As boas práticas de Next.js App Router são cobertas por `vercel-react-best-practices` (`vercel-labs/agent-skills`).
- **Armazenamento:** Todas as skills foram instaladas com `--copy` diretamente em `.agents/skills/<skill-name>/SKILL.md`, sem symlinks.
