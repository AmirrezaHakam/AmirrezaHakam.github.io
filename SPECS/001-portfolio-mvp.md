# Spec 001: Bilingual Portfolio MVP (Static Export)

- **Status:** Active (Phase 4 — Metadata, Audit & Release Readiness)
- **Owner:** Amirreza Hakam
- **Date:** 2026-12-27

## Goal

Deliver a fast, accessible, dark-first bilingual (EN LTR / FA RTL) personal portfolio for Amirreza Hakam built with Next.js App Router, TypeScript (strict), and Tailwind CSS, statically exported (`output: 'export'`) for zero-backend hosting on Cloudflare Pages or GitHub Pages.

## In-Scope / Non-Goals

### In scope (Full MVP across Phases P1–P4)

- **Phase 1 (Current):**
  - Lock MVP specification (`SPECS/001-portfolio-mvp.md`) and phased roadmap (`SPECS/portfolio-roadmap.md`).
  - Scaffold Next.js App Router project with TypeScript strict mode, Tailwind CSS, and ESLint in repo root without modifying `AGENTS.md`, `SPECS/`, `.githooks/`, or `.github/`.
  - Configure `next.config.ts` for static export (`output: 'export'`, `images: { unoptimized: true }`).
  - Create placeholder directories `public/images/` and `src/data/` and a minimal `src/app/page.tsx`.
- **Phase 2 (Design System, i18n & Data Contracts):**
  - Single-source-of-truth dark-first color tokens, `Inter` + `Vazirmatn` typography, and Tailwind logical-property utilities.
  - Typed EN/FA dictionaries and domain models under `src/data/`, plus client-side locale toggle flipping `document.documentElement.dir` (`ltr` / `rtl`) and `lang` (`en` / `fa`).
- **Phase 3 (Sections & Content):**
  - Navbar (brand, section links, EN/FA toggle, top-right "Download CV" CTA to `/cv.pdf`).
  - Hero section: name, title, primary CTA ("Get in Touch"), secondary CTA ("View Projects"), portrait (`public/images/hero-portrait.jpg`) blended into `#0d1b2a` with floating stat chips.
  - Stats Bar (4 counters), About & Skills, Featured Projects (4 ordered projects), Research & Publications, and Contact & Footer.
- **Phase 4 (Verification, A11y, E2E & Release Readiness):**
  - Responsive LTR/RTL visual checks, keyboard/accessibility audit, unit & Playwright smoke tests, and static export verification.

### Non-Goals

- **Phase 1 explicit exclusions:** No UI sections, no i18n dictionaries, no custom theme styling, and no real assets (`hero-portrait.jpg`, `cv.pdf`) in Phase 1; `src/app/page.tsx` remains a minimal placeholder.
- **Phase 2 explicit exclusions:** Do not build the full portfolio UI sections (Navbar, Hero, Stats, About, Projects, Research, Contact) yet—keep `src/app/page.tsx` minimal (locale toggle smoke-test only).
- **MVP explicit exclusions:**
  - No server-side rendering (SSR), API routes, database, CMS, or backend contact-form submission handler (static export only).
  - No public phone number anywhere in the UI, metadata, or dictionaries.
  - No light-mode theme switcher in MVP (dark-first palette only).
  - No blog engine or multi-page routing beyond the single-page portfolio and static `/cv.pdf`.
  - Banned UI patterns: nested card-in-card borders, uniform gray-bordered boxes around every section, unrequested gradient blobs/glows, decorative badges without semantic meaning, and more than one primary button per viewport.

## Locked Product & Content Requirements

### 1. Brand & Hero

- **Name:** `Amirreza Hakam` (EN) / `امیررضا حکم` (FA)
- **Title:** `Full-Stack Developer & Deep Learning Researcher` (EN) / `توسعه‌دهنده فول‌استک و پژوهشگر یادگیری عمیق` (FA)
- **CTAs:**
  - Primary CTA: `Get in Touch` (scrolls to `#contact`)
  - Secondary CTA: `View Projects` (scrolls to `#projects`)
  - Top-right Navbar CTA: `Download CV` (links to `/cv.pdf`)
- **Visual:** Portrait at `public/images/hero-portrait.jpg` blended seamlessly into `#0d1b2a` canvas with floating stat chips.

### 2. Bilingual EN (LTR) & FA (RTL) Contract

- Navbar toggle switches `locale: 'en' | 'fa'`, updating `document.documentElement.dir` (`'ltr' | 'rtl'`) and `document.documentElement.lang` (`'en' | 'fa'`).
- Default locale: `'en'` (`dir="ltr"`, `lang="en"`). Invalid or missing stored locale falls back deterministically to `'en'`.
- Typography: `Inter` for Latin (`en`) and `Vazirmatn` for Persian (`fa`), loaded via `next/font/google` with CSS variables.
- Layout: Use Tailwind logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `border-s-*`, `text-start`, `text-end`) exclusively—no physical `ml-*`, `mr-*`, `pl-*`, `pr-*`, `border-l-*`, `border-r-*` overrides.
- Isolate LTR-only strings (email addresses, URLs, repository names, tech identifiers) with `dir="ltr"`. Mirror directional icons in RTL while preserving brand logos.

### 3. Design System Color Tokens (Single Source of Truth)

| Palette Group | Token / Shade | Hex | Semantic Role |
| --- | --- | --- | --- |
| `ink_black` | DEFAULT | `#0d1b2a` | Primary page canvas (`--bg-canvas`) |
| `ink_black` | `400` | `#0b1622` | Deepened canvas / navbar & footer backdrop |
| `ink_black` | `600` | `#234870` | Subtle elevated focus / active surface |
| `ink_black` | `700` | `#3875b6` | Primary action accent / interactive highlight |
| `prussian_blue` | DEFAULT | `#1b263b` | Primary card & panel surface (`--bg-surface`) |
| `prussian_blue` | `600` | `#364c75` | Hover surface / secondary button fill |
| `prussian_blue` | `700` | `#5172af` | Strong interactive border / focus ring |
| `dusk_blue` | DEFAULT | `#415a77` | Default borders & muted surfaces (`--border-subtle`) |
| `dusk_blue` | `600` | `#587aa1` | Emphasized border / muted accent |
| `dusty_denim` | DEFAULT | `#778da9` | Secondary text & metadata (`--text-secondary`) |
| `dusty_denim` | `700` | `#acbacb` | Muted primary / caption text |
| `alabaster_grey` | DEFAULT | `#e0e1dd` | Primary text & headings (`--text-primary`) |

### 4. Stats Bar (4 Counters)

1. `4+` — Years in Software & AI
2. `15+` — Projects Shipped
3. `10+` — Open-Source Repos
4. `15+` — Core Technologies

### 5. About & Skills (Aligned with CV)

- **Education:**
  - M.Sc. Electrical Engineering (Telecommunication Systems), K. N. Toosi University of Technology (2023–2026)
  - B.Sc. Electrical Engineering, Sahand University of Technology (2018–2023)
- **Skill Groups:**
  1. **Deep Learning & AI Agents:** PyTorch, LLM APIs, Tool Calling, RAG, OpenCV
  2. **Full-Stack & Backend:** Next.js, React, TypeScript, Tailwind CSS, Python, Kotlin, C#/ASP.NET Core, Clean Architecture
  3. **Databases & Infra:** PostgreSQL, SQLite, Docker, Linux, Git/CI-CD

### 6. Featured Projects (Strict Display Order)

1. **Skaj** — Kotlin Multiplatform (KMP) / Compose shift scheduler
2. **RasadStock** — Kotlin Multiplatform (KMP) / Compose warehouse inventory system
3. **Tabriz Shoes Store** — Next.js, TypeScript, Tailwind CSS e-commerce platform
4. **SwinUNet-GAN PET Denoising** — PyTorch dual-domain Swin-Unet + PatchGAN for ultra-low-dose PET denoising

### 7. Research & Publications

- **M.Sc. Thesis:** "Enhancement of PET Image Quality Using Deep Learning" — K. N. Toosi University of Technology
- **Journal Manuscript (In Preparation):** "Dual-Domain Frequency-Guided Swin-Unet with Adversarial Refinement for Ultra-Low-Dose PET Image Denoising"

### 8. Contact & Footer

- **Email:** `amirrezahakam@gmail.com` (`mailto:amirrezahakam@gmail.com`, rendered with `dir="ltr"`)
- **Location:** `Tehran, Iran / Remote`
- **Social Links:**
  - GitHub: `https://github.com/AmirrezaHakam`
  - LinkedIn: `placeholder` (marked clearly until final URL is supplied)
  - Telegram: `placeholder` (marked clearly until final URL is supplied)
- **Privacy invariant:** No phone number displayed anywhere publicly.

## Module Boundaries & Architecture

Dependency direction flows strictly downward (no cycles, no barrel-file re-export cycles):

```text
src/app/ (composition root: layout.tsx, page.tsx, globals.css)
   ├──> src/components/ (stateless section & UI components)
   │       └──> src/data/ (typed contracts & EN/FA dictionaries; zero React/DOM imports)
   └──> src/lib/ (locale state/persistence & pure helpers; depends only on src/data/ types)
```

- **Owned invariants:**
  - `src/data/` owns all copy, project ordering, and type contracts so EN and FA dictionaries cannot drift structurally (enforced by TypeScript).
  - `src/lib/` owns locale validation (`'en' | 'fa'`) and safe `localStorage` fallback when storage is unavailable.
  - `src/app/globals.css` owns the canonical color and typography token definitions.

## Files Allowed to Edit (Phases 1–4)

Only the paths listed below are in scope through Phase 4. Protected paths (`.env*`, `package-lock.json`, `.github/`, `.githooks/`) must remain untouched in Phase 4.

- `SPECS/001-portfolio-mvp.md`
- `SPECS/portfolio-roadmap.md`
- `package.json`
- `next.config.ts`
- `next-env.d.ts` (generated by Next.js for TypeScript global/CSS types)
- `tsconfig.json`
- `eslint.config.mjs`
- `postcss.config.mjs`
- `.gitignore`
- `public/cv.pdf`
- `public/images/hero-portrait.jpg`
- `src/app/icon.svg`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/globals.css`
- `src/data/types.ts`
- `src/data/en.ts`
- `src/data/fa.ts`
- `src/data/index.ts`
- `src/lib/locale.ts`
- `src/components/LocaleProvider.tsx`
- `src/components/ui/Icons.tsx`
- `src/components/ui/SectionHeading.tsx`
- `src/components/ui/SocialLinkItem.tsx`
- `src/components/ui/uiLabels.ts`
- `src/components/sections/Navbar.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/sections/StatsBar.tsx`
- `src/components/sections/AboutAndSkills.tsx`
- `src/components/sections/FeaturedProjects.tsx`
- `src/components/sections/ResearchSection.tsx`
- `src/components/sections/ContactAndFooter.tsx`
- `tests/portfolio-contract.test.ts`

*Generated build outputs (gitignored):* `.next/`, `out/`, `node_modules/`.

## Acceptance Tests

### Phase 1 — Scaffold & Static Export

#### Happy path

- [x] Given the scaffolded repository, when `npx tsc --noEmit` is executed, then it exits with code `0` and zero type errors under TypeScript `strict: true`.
- [x] Given the scaffolded repository, when `npm run lint` is executed, then it exits with code `0` with zero lint errors.
- [x] Given `next.config.ts` configured with `output: 'export'` and `images: { unoptimized: true }`, when `npm run build` is executed, then it exits with code `0` and generates a static `out/index.html`.
- [x] Given the scaffolded repository, then `public/images/` and `src/data/` exist, and `AGENTS.md`, `SPECS/000-template.md`, `.githooks/pre-commit`, and `.github/workflows/ci.yml` remain unmodified.

#### Edge case / invalid input

- [x] Given `tsconfig.json`, when checked, then `strict` is `true` and `noEmit` is `true` so invalid types cannot silently pass compilation.
- [x] Given `.githooks/pre-commit` and `.github/workflows/ci.yml`, when line endings are checked, then LF endings are preserved (no CRLF regressions).

#### Offline / error state

- [x] Given a static-only host (no Node.js runtime), when `out/` is served statically, then no server-side route or runtime image optimizer is required (`output: 'export'` and `images.unoptimized = true` enforced at build time).

### Phases 2–4 — MVP Target Checks (Tracked in Roadmap)

- [x] **Happy path (i18n):** Clicking the navbar locale toggle switches `<html lang="fa" dir="rtl">` and renders Persian copy with `Vazirmatn` font and logical spacing.
- [x] **Edge case (i18n storage):** Corrupted or unknown `localStorage` locale value falls back cleanly to `'en'` (`dir="ltr"`) without throwing.
- [x] **Offline / missing asset state:** Missing optional social links (`placeholder`) do not render broken external navigation, and missing `localStorage` access (e.g., private browsing) does not crash locale switching.
