---
name: pr
description: >-
  Cria um Pull Request no GitHub da branch atual da task (feature/*, fix/*, melhoria/*)
  para a branch development, garantindo gates locais de qualidade e fluxo de branches.
  Use quando o usuário pedir /pr ou solicitar abrir PR para development.
---

# Skill `/pr` — Pull Request para `development`

## Fluxo de Branches Obrigatório

`main` ← `development` ← `feature/*` | `fix/*` | `melhoria/*`

- Branches de tasks **sempre** abrem PR para `development` (nunca direto para `main`).
- Tasks similares ou do mesmo conjunto compartilham a mesma branch, separadas em commits atômicos.

## Passos de Execução

1. **Validar repositório e branch atual:**
   - Confirme que está na raiz do repositório Git e que a branch atual **não** é `main` nem `development`.
   - A branch deve seguir o padrão `^(feature|fix|melhoria)/[a-z0-9._-]+$`.
   - Verifique se a working tree está limpa (`git status --porcelain` vazio). Se houver alterações pendentes, pare e oriente a criar commits atômicos antes de abrir a PR.

2. **Validar commits atômicos:**
   - Inspecione `git log development..HEAD --oneline` (ou `origin/development..HEAD`) e confirme que os commits seguem Conventional Commits e estão divididos por unidade lógica.

3. **Rodar gates locais de qualidade:**
   - Execute `.agents/scripts/quality-gates.sh` na raiz do projeto.
   - Se qualquer gate (`lint`, `typecheck`, `test`, `build`) falhar, **pare** e corrija antes de subir a branch ou abrir a PR.

4. **Publicar branch e criar PR:**
   - Faça push da branch atual: `git push -u origin <branch-atual>`
   - Crie a PR apontando obrigatoriamente para `development`:
     ```bash
     gh pr create --base development --head "<branch-atual>" --title "<título>" --body "<resumo dos commits atômicos e validação>"
     ```
   - Retorne a URL da PR criada ao usuário.
