# Portfolio Roadmap (Phases P1–P4)

Active Spec: [`SPECS/001-portfolio-mvp.md`](./001-portfolio-mvp.md)

---

## Phase P1 — Portfolio Spec & Next.js Static-Export Scaffold

- [x] Write `SPECS/001-portfolio-mvp.md` with locked content, design tokens, module boundaries, and acceptance tests
- [x] Write `SPECS/portfolio-roadmap.md` tracking Phases P1–P4
- [x] Scaffold Next.js App Router + TypeScript (`strict: true`) + Tailwind CSS + ESLint in repo root without overwriting `AGENTS.md`, `SPECS/`, `.githooks/`, or `.github/`
- [x] Configure `next.config.ts` with `output: 'export'` and `images: { unoptimized: true }`
- [x] Create placeholder directories `public/images/` and `src/data/` and minimal `src/app/page.tsx`

**Exit Gate (P1):**
- `npx tsc --noEmit` exits `0`
- `npm run lint` exits `0`
- `npm run build` exits `0` and produces static `out/index.html`
- User approves Phase 1 diff before Phase 2 starts

---

## Phase P2 — Design System Tokens, Typography & Bilingual i18n Foundation

- [x] Define canonical dark-first color tokens (`ink_black`, `prussian_blue`, `dusk_blue`, `dusty_denim`, `alabaster_grey`) in `src/app/globals.css`
- [x] Configure `Inter` (EN) and `Vazirmatn` (FA) via `next/font/google` in `src/app/layout.tsx`
- [x] Create typed domain contracts and complete EN + FA dictionaries under `src/data/` (strict structural parity enforced by TypeScript)
- [x] Implement locale provider and safe `localStorage` persistence (`src/lib/locale.ts` + `src/components/LocaleProvider.tsx`) flipping `document.documentElement.dir` and `document.documentElement.lang`
- [x] Add unit tests for dictionary parity, locale validation, and corrupted/unavailable storage fallback (`npm test`)

**Exit Gate (P2):**
- `npm run lint`, `npx tsc --noEmit`, `npm test`, and `npm run build` all exit `0`
- Zero physical directional spacing classes (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `border-l-*`, `border-r-*`)

---

## Phase P3 — Portfolio Sections & Content Implementation

- [x] Build Navbar with section anchors, EN/FA locale toggle, and top-right "Download CV" (`/cv.pdf`) CTA
- [x] Build Hero section with portrait (`public/images/hero-portrait.jpg`) blended into `#0d1b2a`, floating stat chips, primary CTA ("Get in Touch"), and secondary CTA ("View Projects")
- [x] Build Stats Bar (`4+`, `15+`, `10+`, `15+` counters)
- [x] Build About & Skills section (K. N. Toosi M.Sc., Sahand B.Sc., 3 skill groups)
- [x] Build Featured Projects section in locked order (Skaj, RasadStock, Tabriz Shoes Store, SwinUNet-GAN PET Denoising)
- [x] Build Research & Publications section (M.Sc. Thesis + journal manuscript in preparation)
- [x] Build Contact & Footer (`amirrezahakam@gmail.com`, `Tehran, Iran / Remote`, GitHub/LinkedIn/Telegram links, no phone number)

**Exit Gate (P3):**
- `npm run lint`, `npx tsc --noEmit`, `npm test`, and `npm run build` all exit `0`
- All locked copy, project order, and privacy invariants verified in both EN (LTR) and FA (RTL)

---

## Phase P4 — Metadata, Adversarial Pre-Release Audit & Deployment Readiness

- [x] Add production static metadata (`metadataBase`, `authors`, `openGraph`, `twitter`, `robots`) in `src/app/layout.tsx` and minimal SVG favicon (`src/app/icon.svg`)
- [x] Verify real assets (`out/images/hero-portrait.jpg`, `out/cv.pdf`, `out/icon.svg`, `out/index.html`) in static export (placeholder LinkedIn/Telegram URLs remain safely non-interactive until final URLs are supplied)
- [x] Audit desktop and 375px mobile layouts in both EN (LTR) and FA (RTL) for horizontal overflow, clipping, CLS, and logical alignment
- [x] Run keyboard focus-state and WCAG 2.1 AA color-contrast audit and apply token-scoped fixes
- [x] Add and pass Phase 4 static-export, metadata, favicon, and offline font self-hosting contract tests (`npm test`)
- [x] Verify CI workflow (`.github/workflows/ci.yml`) and pre-commit hook (`.githooks/pre-commit`) commands (`npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build`) all exit `0`

**Exit Gate (P4):**
- `npm run lint`, `npx tsc --noEmit`, `npm test`, and `npm run build` all exit `0` *(Playwright browser suite not installed in `package.json`; static export & DOM invariants verified via `npm test`)*
- Static `out/` artifact verified ready for Cloudflare Pages / GitHub Pages deployment
