import type { PortfolioContent } from "./types.ts";

export const fa: PortfolioContent = {
  locale: "fa",
  direction: "rtl",
  meta: {
    title: "امیررضا حکم — توسعه‌دهنده فول‌استک و پژوهشگر یادگیری عمیق",
    description:
      "پورتفولیوی امیررضا حکم؛ مهندس نرم‌افزار فول‌استک و Kotlin Multiplatform، طراح سیستم‌های ایجنتیک هوش مصنوعی و پژوهشگر یادگیری عمیق در تصویربرداری پزشکی.",
  },
  nav: {
    brandMark: "AH",
    brandName: "امیررضا حکم",
    items: [
      { id: "about", label: "درباره من", href: "#about" },
      { id: "skills", label: "مهارت‌ها", href: "#skills" },
      { id: "projects", label: "پروژه‌ها", href: "#projects" },
      { id: "research", label: "پژوهش‌ها", href: "#research" },
      { id: "contact", label: "تماس", href: "#contact" },
    ],
    localeSwitchLabel: "English",
    localeSwitchAriaLabel: "تغییر زبان به انگلیسی",
    downloadCv: {
      label: "دریافت رزومه",
      href: "/cv.pdf",
    },
  },
  hero: {
    eyebrow: "تهران، ایران · آماده همکاری حضوری و دورکاری",
    name: "امیررضا حکم",
    title: "توسعه‌دهنده فول‌استک و پژوهشگر یادگیری عمیق",
    summary:
      "طراحی و توسعه نرم‌افزارهای ماژولار وب و Kotlin Multiplatform، پیاده‌سازی پایپ‌لاین‌های ایجنتیک مبتنی بر مدل‌های زبانی، و پژوهش در بازسازی تصاویر پزشکی با یادگیری عمیق.",
    primaryCta: {
      label: "ارتباط با من",
      href: "#contact",
    },
    secondaryCta: {
      label: "مشاهده پروژه‌ها",
      href: "#projects",
    },
    portrait: {
      src: "/images/hero-portrait.jpg",
      alt: "تصویر پرتره امیررضا حکم",
    },
    floatingChips: [
      {
        id: "focus-ai",
        value: "PyTorch & LLMs",
        label: "یادگیری عمیق و ایجنت‌های هوشمند",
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
      label: "سال تجربه در نرم‌افزار و هوش مصنوعی",
    },
    {
      id: "projects-shipped",
      value: "15+",
      label: "پروژه پیاده‌سازی‌شده",
    },
    {
      id: "open-source-repos",
      value: "10+",
      label: "مخزن متن‌باز",
    },
    {
      id: "core-technologies",
      value: "15+",
      label: "فناوری کلیدی",
    },
  ],
  about: {
    heading: "درباره من",
    intro:
      "مهندس نرم‌افزار و دانش‌آموخته کارشناسی ارشد مهندسی برق از دانشگاه صنعتی خواجه نصیرالدین طوسی هستم و تمرکز حرفه‌ای من بر تلاقی مهندسی نرم‌افزار فول‌استک، سیستم‌های ایجنتیک هوش مصنوعی و یادگیری عمیق است.",
    body: "در توسعه سرویس‌های بک‌اند، اپلیکیشن‌های چندسکویی Kotlin و رابط‌های کاربری مدرن Next.js، بر معماری تمیز (Clean Architecture)، اصول SOLID و تست‌پذیری دقیق تکیه می‌کنم و هم‌زمان در حوزه پژوهش، معمارهای عصبی آگاه از فرکانس را با PyTorch برای ارتقای کیفیت تصاویر پزشکی توسعه می‌دهم.",
    educationHeading: "سوابق تحصیلی",
    education: [
      {
        id: "msc-kntu",
        degree: "کارشناسی ارشد مهندسی برق",
        field: "سیستم‌های مخابراتی",
        institution: "دانشگاه صنعتی خواجه نصیرالدین طوسی",
        period: "۱۴۰۲–۱۴۰۵ (2023–2026)",
      },
      {
        id: "bsc-sut",
        degree: "کارشناسی مهندسی برق",
        field: "مهندسی برق",
        institution: "دانشگاه صنعتی سهند تبریز",
        period: "۱۳۹۷–۱۴۰۲ (2018–2023)",
      },
    ],
  },
  skills: {
    heading: "مهارت‌های فنی",
    subtitle:
      "مجموعه فناوری‌های اصلی در بازسازی عصبی تصویر، ایجنت‌های مبتنی بر LLM و توسعه سامانه‌های فول‌استک.",
    groups: [
      {
        id: "deep-learning-ai",
        title: "یادگیری عمیق و ایجنت‌های هوش مصنوعی",
        skills: ["PyTorch", "LLM APIs", "Tool Calling", "RAG", "OpenCV"],
      },
      {
        id: "fullstack-backend",
        title: "توسعه فول‌استک و بک‌اند",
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
        title: "پایگاه‌داده و زیرساخت",
        skills: ["PostgreSQL", "SQLite", "Docker", "Linux", "Git/CI-CD"],
      },
    ],
  },
  projects: {
    heading: "پروژه‌های منتخب",
    subtitle:
      "گزیده‌ای از محصولات چندسکویی، سامانه‌های وب فول‌استک و پیاده‌سازی‌های پژوهشی یادگیری عمیق.",
    viewSourceLabel: "مشاهده در گیت‌هاب",
    items: [
      {
        id: "skaj",
        title: "اسکاج (Skaj)",
        category: "Kotlin Multiplatform · زمان‌بندی شیفت",
        summary:
          "سامانه چندسکویی برنامه‌ریزی و مدیریت شیفت‌های کاری مبتنی بر Kotlin Multiplatform و Compose Multiplatform برای چیدمان دقیق نوبت‌ها، جلوگیری از تداخل زمانی و یکپارچه‌سازی برنامه تیم‌ها.",
        highlights: [
          "جداسازی کامل منطق زمان‌بندی از لایه نمایش و ذخیره‌سازی محلی با تکیه بر Clean Architecture",
          "تجربه کاربری روان و واکنش‌گرا با Compose Multiplatform برای ویرایش سریع برنامه شیفت‌ها",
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
        title: "رصد استوک (RasadStock)",
        category: "Kotlin Multiplatform · مدیریت موجودی انبار",
        summary:
          "نرم‌افزار چندسکویی مدیریت انبار و کنترل موجودی با Kotlin Multiplatform و Compose برای ثبت گردش کالا، رصد لحظه‌ای موجودی و رهگیری دقیق تراکنش‌های انبار.",
        highlights: [
          "طراحی هسته دامنه مبتنی بر اصول SOLID برای اعتبارسنجی قطعی ورود و خروج کالا و ثبت تاریخچه ممیزی",
          "اشتراک‌گذاری لایه منطق تجاری و دسترسی داده SQL میان نسخه‌های دسکتاپ و موبایل",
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
        title: "فروشگاه کفش تبریز (Tabriz Shoes Store)",
        category: "پلتفرم فروشگاهی فول‌استک",
        summary:
          "فروشگاه اینترنتی مدرن توسعه‌یافته با Next.js، TypeScript و Tailwind CSS برای مرور کاتالوگ محصولات چرمی، فیلتر پیشرفته ویژگی‌ها و فرآیند خرید سریع و موبایل‌محور.",
        highlights: [
          "طراحی واکنش‌گرا و دسترس‌پذیر با فیلتر سریع کاتالوگ و چیدمان بهینه در نمایشگرهای موبایل",
          "مدل‌سازی دقیق تایپ‌ها در TypeScript و ساختار کامپوننتی ماژولار و قابل توسعه",
        ],
        techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
        repoUrl: "https://github.com/AmirrezaHakam",
      },
      {
        id: "swinunet-gan-pet-denoising",
        title: "حذف نویز تصاویر PET با SwinUNet-GAN",
        category: "یادگیری عمیق · تصویربرداری پزشکی",
        summary:
          "چارچوب مبتنی بر PyTorch شامل مولد دوحوزه‌ای Swin-Unet هدایت‌شده با اطلاعات فرکانسی و تفکیک‌کننده PatchGAN برای بازسازی باکیفیت تصاویر PET از اسکن‌های با دوز پرتودهی فوق‌پایین.",
        highlights: [
          "نظارت هم‌زمان در حوزه مکان و فرکانس برای حفظ لبه‌های آناتومیک و کنتراست ضایعات",
          "پالایش خصمانه با PatchGAN جهت جلوگیری از محوشدگی بافت‌ها در برش‌های کم‌شمارش PET",
        ],
        techStack: ["PyTorch", "Python", "Swin-Unet", "PatchGAN", "OpenCV"],
        repoUrl: "https://github.com/AmirrezaHakam",
      },
    ],
  },
  research: {
    heading: "پژوهش‌ها و مقالات",
    subtitle:
      "پژوهش‌های دانشگاهی متمرکز بر بازسازی و ارتقای کیفیت تصاویر پزشکی با شبکه‌های ترنسفورمر و مولد عمیق.",
    items: [
      {
        id: "msc-thesis",
        kind: "پایان‌نامه کارشناسی ارشد",
        title: "بهبود کیفیت تصاویر پزشکی PET با استفاده از یادگیری عمیق",
        institution: "دانشگاه صنعتی خواجه نصیرالدین طوسی",
        status: "دفاع‌شده · ۱۴۰۵",
        summary:
          "طراحی، آموزش و ارزیابی معماری‌های یادگیری عمیق برای کاهش نویز و بازیابی دقت کمّی در تصویربرداری توموگرافی گسیل پوزیترون (PET) با دوز پایین.",
      },
      {
        id: "pet-journal-manuscript",
        kind: "مقاله ژورنالی",
        title:
          "شبکه دوحوزه‌ای Swin-Unet هدایت‌شده با فرکانس همراه با پالایش خصمانه برای حذف نویز تصاویر PET با دوز فوق‌پایین",
        institution: "دانشگاه صنعتی خواجه نصیرالدین طوسی",
        status: "در حال آماده‌سازی",
        summary:
          "ترکیب اتصالات پرشی Swin-Transformer هدایت‌شده با ویژگی‌های فرکانسی و آموزش خصمانه PatchGAN برای حفظ جزئیات فرکانس‌بالای بافت در کاهش شدید دوز پرتودهی.",
      },
    ],
  },
  contact: {
    heading: "ارتباط با من",
    subtitle:
      "آماده گفتگو و همکاری در پروژه‌های مهندسی نرم‌افزار فول‌استک، سیستم‌های ایجنتیک هوش مصنوعی و پژوهش‌های یادگیری عمیق هستم.",
    emailLabel: "ایمیل",
    email: "amirrezahakam@gmail.com",
    emailHref: "mailto:amirrezahakam@gmail.com",
    locationLabel: "موقعیت",
    location: "تهران، ایران / دورکاری",
    socialsHeading: "شبکه‌ها و پروفایل‌ها",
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
    copyright: "© ۱۴۰۵ امیررضا حکم. تمامی حقوق محفوظ است.",
    builtWith: "توسعه‌یافته با Next.js، TypeScript و Tailwind CSS.",
  },
};
