#!/usr/bin/env python3
"""Antigravity PreToolUse hook enforcing branch flow, atomic commits, and quality gates."""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
from pathlib import Path

TASK_BRANCH_RE = re.compile(r"^(feature|fix|melhoria)/[a-z0-9._-]+$")
CONVENTIONAL_MSG_RE = re.compile(
    r"^(feat|fix|refactor|docs|style|test|chore|perf|ci|build)(\([a-z0-9._-]+\))?: .{5,}"
)
ALLOWED_META_PREFIXES = (".agents/", ".agent/", ".specify/", ".githooks/", ".impeccable/")
ALLOWED_META_FILES = {"PRODUCT.md", "DESIGN.md", "AGENTS.md", "GEMINI.md"}


def reply(decision: str, reason: str | None = None) -> None:
    payload: dict[str, str] = {"decision": decision}
    if reason:
        payload["reason"] = reason
    print(json.dumps(payload))
    sys.exit(0)


def run_git(cwd: str, *args: str) -> tuple[int, str]:
    proc = subprocess.run(
        ["git", *args],
        cwd=cwd,
        capture_output=True,
        text=True,
        check=False,
    )
    return proc.returncode, proc.stdout.strip()


def current_branch(cwd: str) -> str | None:
    code, root = run_git(cwd, "rev-parse", "--show-toplevel")
    if code != 0 or not root:
        return None
    code, branch = run_git(root, "rev-parse", "--abbrev-ref", "HEAD")
    return branch if code == 0 else None


def is_meta_path(path_str: str, cwd: str) -> bool:
    if not path_str:
        return False
    try:
        rel = os.path.relpath(path_str, cwd).replace("\\", "/")
    except ValueError:
        return False
    if rel in ALLOWED_META_FILES:
        return True
    return rel.startswith(ALLOWED_META_PREFIXES)


def check_branch_for_edit(cwd: str, args: dict) -> None:
    branch = current_branch(cwd)
    if branch is None:
        return  # Repositório Git ainda não inicializado.
    target_path = str(args.get("Path") or "")
    if is_meta_path(target_path, cwd):
        return
    if branch in {"main", "development"} or not TASK_BRANCH_RE.match(branch):
        reply(
            "deny",
            f"Branch atual '{branch}' não é uma branch de task. "
            "Crie/use uma branch local feature/<nome>, fix/<nome> ou melhoria/<nome> "
            "a partir de development (tasks similares ficam na mesma branch em commits atômicos).",
        )


def check_commit_command(cwd: str, cmd: str) -> None:
    branch = current_branch(cwd)
    if branch in {"main", "development"}:
        reply(
            "deny",
            f"Commit direto na branch '{branch}' bloqueado. "
            "Use uma branch feature/*, fix/* ou melhoria/*.",
        )

    msg_match = re.search(r"""-m\s+(?:"([^"]+)"|'([^']+)')""", cmd)
    if msg_match:
        msg = msg_match.group(1) or msg_match.group(2) or ""
        if not CONVENTIONAL_MSG_RE.match(msg.strip()):
            reply(
                "deny",
                "Commit rejeitado: use Conventional Commits para garantir commits atômicos "
                "(ex.: 'feat(roadmap): add interactive timeline').",
            )


def check_push_or_pr(cwd: str, cmd: str) -> None:
    branch = current_branch(cwd)
    if "gh pr create" in cmd and branch and TASK_BRANCH_RE.match(branch):
        if re.search(r"--base\s+main\b", cmd) or "--base" not in cmd:
            reply(
                "deny",
                "PRs de branches de tasks (feature/*, fix/*, melhoria/*) devem apontar "
                "obrigatoriamente para '--base development'.",
            )

    gates_script = Path(__file__).resolve().parent / "quality-gates.sh"
    if gates_script.exists():
        proc = subprocess.run(
            ["bash", str(gates_script)],
            cwd=cwd,
            capture_output=True,
            text=True,
            check=False,
        )
        if proc.returncode != 0:
            details = (proc.stderr or proc.stdout).strip()[-600:]
            reply(
                "deny",
                f"Quality gates locais falharam antes de subir/abrir PR:\n{details}",
            )


def main() -> None:
    try:
        data = json.load(sys.stdin)
    except json.JSONDecodeError:
        reply("allow")
        return

    tool_call = data.get("toolCall") or {}
    tool_name = tool_call.get("name", "")
    args = tool_call.get("args") or {}
    cwd = data.get("cwd") or os.getcwd()

    if tool_name in {"write_file", "edit_file"}:
        check_branch_for_edit(cwd, args)
        reply("allow")

    if tool_name == "run_command":
        cmd = str(args.get("CommandLine") or "")
        if re.search(r"\bgit\s+commit\b", cmd):
            check_commit_command(cwd, cmd)
        if re.search(r"\b(git\s+push|gh\s+pr\s+create)\b", cmd):
            check_push_or_pr(cwd, cmd)

    reply("allow")


if __name__ == "__main__":
    main()
