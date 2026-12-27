# Preset: Next.js / Web MVP

Copy this block into `AGENTS.md` when initializing a Next.js repo.

## Commands

- **Lint/Typecheck:** `npm run lint && npx tsc --noEmit`
- **Test:** `npm test`
- **Build:** `npm run build`
- **E2E:** `npx playwright test`

## Boundaries

- Never expose server secrets or payment keys in client components; inspect `git diff --stat` and pass the Playwright smoke check before deploying.

## Review Focus

Auth/payment flows, DB writes, and mobile-first layout regressions.
