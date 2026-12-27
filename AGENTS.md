# AGENTS.md — AI Coding Agent Instructions

You are working in a spec-driven repository. These instructions are the shared source of truth for every coding agent and tool. Follow them for all work.

## Commands (Ground Truth)

These commands are the ground truth for verification. Run them; do not guess results.

| Check | Command |
| --- | --- |
| Lint | `npm run lint` |
| Typecheck | `npx tsc --noEmit` |
| Lint/Typecheck | `npm run lint && npx tsc --noEmit` |
| Test | `npm test` |
| Build | `npm run build` |
| E2E | `npx playwright test` |

- Run the narrowest relevant check while iterating, then all applicable checks before declaring done.
- If a command is not configured yet, say so explicitly; never invent a passing result.

## Workflow

1. Before non-trivial work, copy `SPECS/000-template.md` to the next `SPECS/NNN-<slug>.md` and fill it in. That file is the active spec for the task.
2. If the task touches more than 3 files, present a short plan (files, changes, verification) and wait for approval before editing.
3. Read the relevant code first. Keep changes minimal and limited to the active spec's **Files Allowed to Edit**.
4. Implement in small vertical slices. Add happy-path, edge/invalid-input, and offline/error-state tests.
5. Review your diff adversarially for bugs, security issues, and portability, especially Windows paths and line endings.

## Boundaries

- **Never weaken, skip, or delete existing tests.** Do not disable, loosen, or mark expected-fail any existing test, snapshot, assertion, or coverage threshold to make a change pass. Fix the code or add tests.
- **Ask before protected edits.** Never modify `.env*`, lockfiles (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `gradle.lockfile`), `.github/`, or `.githooks/` without explicit human approval. If blocked, stop and ask; never bypass hooks or deny rules.
- **Plan large changes first.** Never edit more than 3 files without first presenting a short plan and receiving approval.
- **Respect spec scope.** Do not edit files outside **Files Allowed to Edit** in the active spec. If scope must grow, update the spec and get approval first.
- **No silent failures.** Do not add bare `except`, `except: pass`, swallowed errors, or empty `catch {}` blocks. Handle, log with context, or re-raise. Never hide failures with fake fallback data.
- **No drive-by changes.** Do not refactor unrelated code, reformat untouched files, or add dependencies without approval.
- **No secrets or bypasses.** Never commit credentials, disable checks, or use `--no-verify` to get past a failure.
- **No client secret leaks & pre-deploy checks.** Never expose server secrets or payment keys in client components; inspect `git diff --stat` and pass the Playwright smoke check before deploying.

## Review Focus

Auth/payment flows, DB writes, and mobile-first layout regressions.

## Done-When Checklist

- [ ] The active file in `SPECS/` is complete and its acceptance tests are satisfied.
- [ ] The diff is scoped strictly to the active file in `SPECS/`: only its **Files Allowed to Edit** changed, with no unrelated edits.
- [ ] Lint, typecheck, and tests were run and all exited with code `0`; build also exits `0` when the repo defines one.
- [ ] New and changed behavior is covered for happy path, edge/invalid input, and offline/error state.
- [ ] No existing test was weakened, skipped, or deleted.
- [ ] No silent `except: pass`, empty `catch {}`, or swallowed error was introduced.
- [ ] Protected paths were untouched unless explicit approval is recorded in the task or spec.
- [ ] Final diff was self-reviewed; risks and anything not verified are stated plainly.

## Living Rules (Append When a Mistake Repeats)

When the same mistake repeats, prevent it at the most durable layer:

1. Prefer a deterministic fix first: add a linter rule, a type constraint, or a regression test.
2. Otherwise, add one imperative bullet below with the exact reason the mistake happened.

<!-- Example: Always normalize Windows backslashes before matching file paths. -->
