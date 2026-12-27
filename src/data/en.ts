import type { PortfolioContent } from "./types.ts";

export const en: PortfolioContent = {
  locale: "en",
  direction: "ltr",
  meta: {
    title: "Amirreza Hakam — Full-Stack Developer & Deep Learning Researcher",
    description:
      "Portfolio of Amirreza Hakam: Full-Stack & Kotlin Multiplatform engineer, AI agentic systems builder, and deep learning researcher in medical imaging.",
  },
  nav: {
    brandMark: "AH",
    brandName: "Amirreza Hakam",
    items: [
      { id: "about", label: "About", href: "#about" },
      { id: "skills", label: "Skills", href: "#skills" },
      { id: "projects", label: "Projects", href: "#projects" },
      { id: "research", label: "Research", href: "#research" },
      { id: "contact", label: "Contact", href: "#contact" },
    ],
    localeSwitchLabel: "فارسی",
    localeSwitchAriaLabel: "Switch language to Persian",
    downloadCv: {
      label: "Download CV",
      href: "/cv.pdf",
    },
  },
  hero: {
    eyebrow: "Tehran, Iran · Open to Remote Roles",
    name: "Amirreza Hakam",
    title: "Full-Stack Developer & Deep Learning Researcher",
    summary:
      "Architecting modular web and Kotlin Multiplatform applications, tool-calling AI agent pipelines, and deep learning models for ultra-low-dose medical image reconstruction.",
    primaryCta: {
      label: "Get in Touch",
      href: "#contact",
    },
    secondaryCta: {
      label: "View Projects",
      href: "#projects",
    },
    portrait: {
      src: "/images/hero-portrait.jpg",
      alt: "Portrait of Amirreza Hakam",
    },
    floatingChips: [
      {
        id: "focus-ai",
        value: "PyTorch & LLMs",
        label: "Deep Learning & Agentic AI",
      },
      {
        id: "focus-arch",
        value: "Clean Architecture",
        label: "Next.js · Kotlin · Python",
      },
    ],
  },
  stats: [
    {
      id: "years-experience",
      value: "4+",
      label: "Years in Software & AI",
    },
    {
      id: "projects-shipped",
      value: "15+",
      label: "Projects Shipped",
    },
    {
      id: "open-source-repos",
      value: "10+",
      label: "Open-Source Repos",
    },
    {
      id: "core-technologies",
      value: "15+",
      label: "Core Technologies",
    },
  ],
  about: {
    heading: "About Me",
    intro:
      "I am a software engineer and M.Sc. Electrical Engineering graduate from K. N. Toosi University of Technology working at the intersection of modular full-stack software, agentic AI workflows, and deep learning.",
    body: "Across backend services, cross-platform Kotlin applications, and modern Next.js interfaces, I emphasize Clean Architecture, SOLID boundaries, and deterministic testing—while applying PyTorch and frequency-aware neural architectures to medical image quality enhancement.",
    educationHeading: "Education",
    education: [
      {
        id: "msc-kntu",
        degree: "M.Sc. in Electrical Engineering",
        field: "Telecommunication Systems",
        institution: "K. N. Toosi University of Technology",
        period: "2023–2026",
      },
      {
        id: "bsc-sut",
        degree: "B.Sc. in Electrical Engineering",
        field: "Electrical Engineering",
        institution: "Sahand University of Technology",
        period: "2018–2023",
      },
    ],
  },
  skills: {
    heading: "Technical Skills",
    subtitle:
      "Core stack spanning neural image reconstruction, tool-using LLM agents, and production full-stack systems.",
    groups: [
      {
        id: "deep-learning-ai",
        title: "Deep Learning & AI Agents",
        skills: ["PyTorch", "LLM APIs", "Tool Calling", "RAG", "OpenCV"],
      },
      {
        id: "fullstack-backend",
        title: "Full-Stack & Backend",
        skills: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Python",
          "Kotlin",
          "C#/ASP.NET Core",
          "Clean Architecture",
        ],
      },
      {
        id: "databases-infra",
        title: "Databases & Infra",
        skills: ["PostgreSQL", "SQLite", "Docker", "Linux", "Git/CI-CD"],
      },
    ],
  },
  projects: {
    heading: "Featured Projects",
    subtitle:
      "Selected cross-platform products, full-stack web platforms, and deep learning research implementations.",
    viewSourceLabel: "View on GitHub",
    items: [
      {
        id: "skaj",
        title: "Skaj",
        category: "Kotlin Multiplatform · Shift Scheduling",
        summary:
          "Cross-platform shift scheduler built with Kotlin Multiplatform and Compose Multiplatform to plan recurring rosters, prevent shift conflicts, and keep workforce schedules synchronized.",
        highlights: [
          "Layered Clean Architecture separating scheduling rules from UI and local persistence",
          "Responsive Compose Multiplatform workflow tailored for fast roster planning and edits",
        ],
        techStack: [
          "Kotlin",
          "Kotlin Multiplatform",
          "Compose Multiplatform",
          "Clean Architecture",
          "SQLite",
        ],
        repoUrl: "https://github.com/AmirrezaHakam",
      },
      {
        id: "rasadstock",
        title: "RasadStock",
        category: "Kotlin Multiplatform · Warehouse Inventory",
        summary:
          "Multiplatform warehouse inventory system engineered with Kotlin Multiplatform and Compose for tracking stock movements, SKU balances, and auditable warehouse transactions.",
        highlights: [
          "Domain-driven inventory ledger enforcing deterministic stock validation and audit trails",
          "Shared Kotlin business logic and SQL data access across desktop and mobile targets",
        ],
        techStack: [
          "Kotlin",
          "Kotlin Multiplatform",
          "Compose Multiplatform",
          "Clean Architecture",
          "SQL",
        ],
        repoUrl: "https://github.com/AmirrezaHakam",
      },
      {
        id: "tabriz-shoes-store",
        title: "Tabriz Shoes Store",
        category: "Full-Stack E-Commerce Platform",
        summary:
          "Modern e-commerce storefront crafted with Next.js, TypeScript, and Tailwind CSS for browsing handcrafted footwear catalogs, filtering variants, and completing streamlined orders.",
        highlights: [
          "Mobile-first responsive catalog with fast client filtering and accessible product cards",
          "Strongly typed TypeScript domain models and modular UI architecture",
        ],
        techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
        repoUrl: "https://github.com/AmirrezaHakam",
      },
      {
        id: "swinunet-gan-pet-denoising",
        title: "SwinUNet-GAN PET Denoising",
        category: "Deep Learning · Medical Imaging",
        summary:
          "PyTorch framework combining a dual-domain frequency-guided Swin-Unet generator with a PatchGAN discriminator to reconstruct diagnostic-grade PET images from ultra-low-dose scans.",
        highlights: [
          "Joint spatial and frequency-domain supervision preserving structural edges and lesion contrast",
          "Adversarial PatchGAN refinement reducing perceptual oversmoothing in low-count PET slices",
        ],
        techStack: ["PyTorch", "Python", "Swin-Unet", "PatchGAN", "OpenCV"],
        repoUrl: "https://github.com/AmirrezaHakam",
      },
    ],
  },
  research: {
    heading: "Research & Publications",
    subtitle:
      "Academic research focused on deep generative and transformer-based medical image reconstruction.",
    items: [
      {
        id: "msc-thesis",
        kind: "M.Sc. Thesis",
        title: "Enhancement of PET Image Quality Using Deep Learning",
        institution: "K. N. Toosi University of Technology",
        status: "Completed · 2026",
        summary:
          "Designed, trained, and evaluated deep neural architectures for suppressing noise and recovering quantitative fidelity in low-dose Positron Emission Tomography (PET) imaging.",
      },
      {
        id: "pet-journal-manuscript",
        kind: "Journal Manuscript",
        title:
          "Dual-Domain Frequency-Guided Swin-Unet with Adversarial Refinement for Ultra-Low-Dose PET Image Denoising",
        institution: "K. N. Toosi University of Technology",
        status: "In Preparation",
        summary:
          "Investigates frequency-guided Swin-Transformer skip connections paired with PatchGAN adversarial training to preserve high-frequency anatomical detail under extreme dose reduction.",
      },
    ],
  },
  contact: {
    heading: "Get in Touch",
    subtitle:
      "Available for full-stack software engineering, AI agent systems, and applied deep learning collaborations.",
    emailLabel: "Email",
    email: "amirrezahakam@gmail.com",
    emailHref: "mailto:amirrezahakam@gmail.com",
    locationLabel: "Location",
    location: "Tehran, Iran / Remote",
    socialsHeading: "Profiles & Channels",
    socials: [
      {
        id: "github",
        label: "GitHub",
        isPlaceholder: false,
        href: "https://github.com/AmirrezaHakam",
        note: "github.com/AmirrezaHakam",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        isPlaceholder: false,
        href: "https://www.linkedin.com/in/amirreza-hakam-950b3a247",
        note: "linkedin.com/in/amirreza-hakam-950b3a247",
      },
      {
        id: "telegram",
        label: "Telegram",
        isPlaceholder: false,
        href: "https://t.me/amirhakam",
        note: "t.me/amirhakam",
      },
    ],
  },
  footer: {
    copyright: "© 2026 Amirreza Hakam. All rights reserved.",
    builtWith: "Engineered with Next.js, TypeScript & Tailwind CSS.",
  },
};
