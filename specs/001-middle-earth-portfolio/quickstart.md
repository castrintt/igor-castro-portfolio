# Quickstart: Middle-Earth Senior Full-Stack Portfolio

## Pré-requisitos
- **Bun** `>= 1.3.11`
- **Git** com hooks ativos (`git config core.hooksPath .githooks`)

## Comandos Locais
```bash
# Instalar dependências
bun install

# Desenvolvimento local
bun run dev

# Gates locais de qualidade (executados também antes de push/PR)
bun run lint
bun run typecheck
bun run test
bun run build
```

## Saída Estática
- O comando `bun run build` executa `next build` com `output: 'export'`, gerando o site estático em `out/`.
- Os currículos em PDF ficam em `public/cv/` e a trilha ambiente *royalty-free* em `public/audio/`.
