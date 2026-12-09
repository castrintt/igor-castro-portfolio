#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
cd "$ROOT_DIR"

if [ ! -f "package.json" ]; then
  echo "[quality-gates] package.json ainda não existe — gates de aplicação ignorados nesta etapa."
  exit 0
fi

if ! command -v bun >/dev/null 2>&1; then
  echo "[quality-gates] ERRO: bun não encontrado no PATH." >&2
  exit 1
fi

run_if_script_exists() {
  local script_name="$1"
  if python3 -c "import json,sys; d=json.load(open('package.json')); sys.exit(0 if sys.argv[1] in d.get('scripts',{}) else 1)" "$script_name"; then
    echo "[quality-gates] Executando bun run $script_name..."
    bun run "$script_name"
  else
    echo "[quality-gates] Script '$script_name' não definido em package.json (pulado)."
  fi
}

run_if_script_exists "lint"
run_if_script_exists "typecheck"
run_if_script_exists "test:coverage"
run_if_script_exists "build"
run_if_script_exists "test:e2e"

echo "[quality-gates] Todos os gates locais passaram."
