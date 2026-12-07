# Igor Castro — Middle-Earth Senior Full-Stack Portfolio

Portfólio profissional bilíngue (**PT-BR / EN**) de **Igor de Castro Abrahão**, Desenvolvedor Full-Stack Sênior, combinando rigor de engenharia, acessibilidade plena (**WCAG 2.1 AA**) e o sistema visual **Middle Earth Cartography** (*O Senhor dos Anéis*).

---

## Sobre Mim

Sou **Desenvolvedor Full-Stack Sênior** formado em Análise e Desenvolvimento de Sistemas (UNINTER), especializado em plataformas SaaS Web e Mobile seguras e de alta escala com **TypeScript, React, Next.js, Node.js e React Native** — da modelagem **PostgreSQL / Row-Level Security (RLS)** até pipelines de CI/CD em produção.

- **Domínios de atuação:** HealthTech (*ePHI/HIPAA*), FinTech, AgTech, indústria crítica e plataformas corporativas.
- **Engenharia & Segurança:** Clean Architecture, DDD, SOLID, OWASP Top 10 & MASVS, pirâmide completa de testes (Vitest, Playwright, Jest, Cypress) e fluxos assistidos por IA com gates mecânicos rigorosos.
- **Links:** [GitHub](https://github.com/castrintt) · [LinkedIn](https://www.linkedin.com/in/igor-castro-abr/) · `igordc38@gmail.com`

---

## Sobre o Projeto

- **Identidade Visual (*Middle Earth Cartography*):** paleta *Deep Obsidian* (`#0B0C10`), *Faded Parchment* (`#EAE0C8`) e *Metallic Pale Gold* (`#D4AF37`), tipografia `Cinzel`, `Imprima` e `Source Code Pro`, camadas topográficas animadas e Bento Grid de projetos.
- **Navegação & Conteúdo Real:**
  - **Projetos (`#quests`):** entregas reais verificadas (MBMW Hub, Whitecoat, Skadi Tech AgTech, Enaex, Schattdecor, Grupo Boticário, Extractify, C.Vale e plataforma em Portugal).
  - **Peso Técnico (`#arsenal`):** competências, arquitetura, segurança, QA e fluxo com IA em abas interativas acessíveis (WAI-ARIA Tabs).
  - **Roadmap (`#journey`):** trajetória profissional cronológica com animações vinculadas ao scroll.
  - **Contato (`#riddle`):** enigma interativo `"Mellon"`, cópia acessível de e-mail e download direto dos currículos em PDF (PT/EN).
- **Acessibilidade & Experiência:**
  - Navegação completa por teclado, foco visível e landmarks semânticos.
  - Animações ligadas ao scroll sem *scroll-jacking* e com supressão automática em `prefers-reduced-motion: reduce`.
  - Trilha ambiente inspirada no Condado em volume baixo com controle explícito de play/pause/mudo (**WCAG 1.4.2**).

---

## Stack & Arquitetura

- **Runtime & Package Manager:** Bun
- **Framework:** Next.js (App Router, `output: 'export'`) + React + TypeScript em repositório único
- **Estilização:** Tailwind CSS v4
- **Qualidade & Testes:** ESLint, TypeScript (`tsc --noEmit`), Vitest, React Testing Library e `vitest-axe`
- **Governança & Fluxo:** Spec-Driven Development (`GitHub Spec Kit`), design context (`Impeccable`), commits atômicos e fluxo de branches `main` ← `development` ← `feature/* | fix/* | melhoria/*` (skill `/pr` + hooks em `.agents/hooks.json` e `.githooks/`).

---

## Comandos

```bash
bun install        # Instalar dependências
bun run dev        # Servidor de desenvolvimento
bun run lint       # Verificação de lint
bun run typecheck  # Verificação de tipos
bun run test       # Testes unitários e de acessibilidade
bun run build      # Exportação estática em out/
```
