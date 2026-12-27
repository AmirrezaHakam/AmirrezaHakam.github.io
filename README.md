# AI Coding Agent Starter

A small, cross-tool starter for spec-driven work with AI coding agents. `AGENTS.md` is the shared instruction file for coding agents (Codex, Cursor, Copilot, OpenCode, and recent Claude Code versions read it), while `.claude/` adds Claude Code-specific guardrails. It works on Windows (PowerShell + Git for Windows), macOS, and Linux.

## Quick start (5 steps)

1. **Copy the template.** Click **Use this template** on GitHub, or copy this folder without `.git` and run `git init -b main` in the copy. Keep `.githooks/pre-commit` and `.claude/hooks/protect-files.py` as LF files when editing them.
2. **Enable the Git hook.** From the repo root, run:
   ```sh
   git config core.hooksPath .githooks
   ```
   Git for Windows runs hooks with Git Bash. Mention this one-time command in your onboarding docs so every clone enables it.
3. **Replace the command placeholders.**
   - `AGENTS.md` — fill in Lint, Typecheck, Test, and Build under **Commands (Ground Truth)**.
   - `.githooks/pre-commit` — replace the no-op with your lint + fast test command (Next.js, Python/PyTorch, and Kotlin Multiplatform/Android examples are inline).
   - `.github/workflows/ci.yml` — replace the placeholder verification step with your full CI commands.
   - `.claude/settings.json` — replace the placeholder `Stop` hook. It prints a reminder and exits `0` so fresh copies keep working.
4. **Verify the hooks in Claude Code.** Start `claude` in the repo, run `/hooks`, and confirm the `PreToolUse` (`Edit|Write`) and `Stop` entries are active. The guard runs `python "$CLAUDE_PROJECT_DIR/.claude/hooks/protect-files.py"`, so `python` must be on `PATH` (Python 3, standard library only; no third-party packages, bash, or jq needed). On Windows, install Git for Windows so Claude Code runs shell-form hooks in Git Bash.
5. **Start every feature with a spec.** Copy `SPECS/000-template.md` to `SPECS/001-your-feature.md`, fill in **Goal**, **In-Scope / Non-Goals**, **Files Allowed to Edit**, and **Acceptance Tests**, then hand the copy to your agent as the active spec.

## GitHub Template Activation (Per New Repo)

1. Push `agent-starter` to GitHub, enable **Settings -> Template repository**, and click **Use this template** for each new project.
2. Run `git config core.hooksPath .githooks` once in the cloned repo.
3. Replace command placeholders in `AGENTS.md`, `.githooks/pre-commit`, and `.github/workflows/ci.yml`.
4. Add your API secret (e.g., `OPENAI_KEY`) in **Settings -> Secrets and variables -> Actions** if enabling `ai-review.yml`.
5. In **Settings -> Rules -> Rulesets**, protect `main`: require a pull request, dismiss stale approvals, and require the `verify` job from `ci.yml`.

## Stack Presets

Pick the preset that matches the new repo:

- `presets/nextjs.md` — Next.js / Web MVP.
- `presets/kmp-android.md` — Kotlin Multiplatform / Android.
- `presets/pytorch-research.md` — PyTorch / Medical Imaging Research.

To activate one in a new repo:

1. Append the preset's commands and boundaries into `AGENTS.md` (replacing the placeholder command table).
2. Uncomment the matching line in `.githooks/pre-commit` (Next.js, Python / PyTorch, or Kotlin Multiplatform / Android).
3. For PyTorch repos, optionally add critical filenames like `losses.py`, `eval.py`, or `splits/` to `BLOCKED_PARTS` in `.claude/hooks/protect-files.py` (this starter currently names those protected sets `PROTECTED_FILES` and `PROTECTED_DIRS`).

## Guardrails and notes

- **Protected paths.** `protect-files.py` blocks Claude's `Edit`/`Write` calls to `.env` and `.env.*`, `.github/**`, `.githooks/**`, `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, and `gradle.lockfile`. It handles Windows `\` and POSIX `/` paths case-insensitively, fails closed on malformed input, prints the blocked path to stderr, and exits `2`. `permissions.deny` mirrors these paths so recognized shell writes are also denied. This is a guardrail, not a sandbox: review diffs and use branch protection, CI, and OS permissions for hard enforcement.
- **Before enabling a blocking `Stop` hook.** Read the hook JSON from stdin and exit `0` immediately when `stop_hook_active` is `true`; otherwise a failing check can trap Claude in a loop. Use exit `2` with a clear stderr message only when a real failure should keep Claude working:
  ```python
  import json, sys
  if json.load(sys.stdin).get("stop_hook_active"):
      sys.exit(0)
  ```
- **Windows line endings.** `.githooks/pre-commit` is a POSIX `sh` script and must stay LF-only; CRLF breaks shebangs in Git Bash. Python tolerates either, but LF is preferred for both scripts.
