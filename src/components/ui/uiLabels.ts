import type { Locale, SkillGroupId } from "../../data/types.ts";

export interface UiChromeLabels {
  readonly skipToContent: string;
  readonly homeNav: string;
  readonly primaryNavAria: string;
  readonly mobileNavAria: string;
  readonly openMenuAria: string;
  readonly closeMenuAria: string;
  readonly soonBadge: string;
  readonly statsSectionAria: string;
  readonly proficiencyAriaLabel: string;
  readonly skillGroupProficiency: Readonly<
    Record<SkillGroupId, { readonly percent: number; readonly tier: string }>
  >;
  readonly keyHighlightsAria: string;
  readonly researchInquiryLabel: string;
  readonly contactBannerTitle: string;
  readonly backToTopLabel: string;
  readonly footerNavAria: string;
}

const UI_CHROME: Readonly<Record<Locale, UiChromeLabels>> = {
  en: {
    skipToContent: "Skip to main content",
    homeNav: "Home",
    primaryNavAria: "Primary navigation",
    mobileNavAria: "Mobile navigation",
    openMenuAria: "Open navigation menu",
    closeMenuAria: "Close navigation menu",
    soonBadge: "Soon",
    statsSectionAria: "Key career statistics",
    proficiencyAriaLabel: "Domain proficiency",
    skillGroupProficiency: {
      "deep-learning-ai": { percent: 90, tier: "Research & Production" },
      "fullstack-backend": { percent: 92, tier: "Core Architecture" },
      "databases-infra": { percent: 85, tier: "Production Delivery" },
    },
    keyHighlightsAria: "Project highlights",
    researchInquiryLabel: "Request Preprint / Details",
    contactBannerTitle: "Let's Work Together!",
    backToTopLabel: "Back to top",
    footerNavAria: "Footer navigation",
  },
  fa: {
    skipToContent: "پرش به محتوای اصلی",
    homeNav: "خانه",
    primaryNavAria: "ناوبری اصلی",
    mobileNavAria: "منوی موبایل",
    openMenuAria: "باز کردن منوی ناوبری",
    closeMenuAria: "بستن منوی ناوبری",
    soonBadge: "به‌زودی",
    statsSectionAria: "آمار کلیدی فعالیت حرفه‌ای",
    proficiencyAriaLabel: "سطح تسلط حوزه",
    skillGroupProficiency: {
      "deep-learning-ai": { percent: 90, tier: "پژوهش و پیاده‌سازی" },
      "fullstack-backend": { percent: 92, tier: "معماری هسته" },
      "databases-infra": { percent: 85, tier: "استقرار عملیاتی" },
    },
    keyHighlightsAria: "نکات برجسته پروژه",
    researchInquiryLabel: "درخواست جزئیات / پیش‌نویس مقاله",
    contactBannerTitle: "بیایید با هم همکاری کنیم!",
    backToTopLabel: "بازگشت به بالا",
    footerNavAria: "لینک‌های فوتر",
  },
};

export function getUiChrome(locale: Locale): UiChromeLabels {
  return UI_CHROME[locale];
}
