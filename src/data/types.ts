export type Locale = "en" | "fa";

export type TextDirection = "ltr" | "rtl";

export type SectionId = "about" | "skills" | "projects" | "research" | "contact";

export type ProjectId =
  | "skaj"
  | "rasadstock"
  | "tabriz-shoes-store"
  | "swinunet-gan-pet-denoising";

export type SkillGroupId =
  | "deep-learning-ai"
  | "fullstack-backend"
  | "databases-infra";

export type SocialPlatformId = "github" | "linkedin" | "telegram";

export interface NavItem {
  readonly id: SectionId;
  readonly label: string;
  readonly href: `#${SectionId}`;
}

export interface ActionLink {
  readonly label: string;
  readonly href: string;
}

export interface HeroFloatingChip {
  readonly id: string;
  readonly value: string;
  readonly label: string;
}

export interface StatItem {
  readonly id: string;
  readonly value: string;
  readonly label: string;
}

export interface EducationItem {
  readonly id: string;
  readonly degree: string;
  readonly field: string;
  readonly institution: string;
  readonly period: string;
}

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly title: string;
  readonly skills: readonly string[];
}

export interface FeaturedProject {
  readonly id: ProjectId;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly techStack: readonly string[];
  readonly repoUrl: string | null;
}

export interface ResearchItem {
  readonly id: "msc-thesis" | "pet-journal-manuscript";
  readonly kind: string;
  readonly title: string;
  readonly institution: string;
  readonly status: string;
  readonly summary: string;
}

export type SocialLink =
  | {
      readonly id: SocialPlatformId;
      readonly label: string;
      readonly isPlaceholder: false;
      readonly href: string;
      readonly note: string;
    }
  | {
      readonly id: SocialPlatformId;
      readonly label: string;
      readonly isPlaceholder: true;
      readonly href: null;
      readonly note: string;
    };

export interface PortfolioContent {
  readonly locale: Locale;
  readonly direction: TextDirection;
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly nav: {
    readonly brandMark: string;
    readonly brandName: string;
    readonly items: readonly NavItem[];
    readonly localeSwitchLabel: string;
    readonly localeSwitchAriaLabel: string;
    readonly downloadCv: ActionLink;
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly name: string;
    readonly title: string;
    readonly summary: string;
    readonly primaryCta: ActionLink;
    readonly secondaryCta: ActionLink;
    readonly portrait: {
      readonly src: "/images/hero-portrait.jpg";
      readonly alt: string;
    };
    readonly floatingChips: readonly [HeroFloatingChip, HeroFloatingChip];
  };
  readonly stats: readonly [StatItem, StatItem, StatItem, StatItem];
  readonly about: {
    readonly heading: string;
    readonly intro: string;
    readonly body: string;
    readonly educationHeading: string;
    readonly education: readonly [EducationItem, EducationItem];
  };
  readonly skills: {
    readonly heading: string;
    readonly subtitle: string;
    readonly groups: readonly [SkillGroup, SkillGroup, SkillGroup];
  };
  readonly projects: {
    readonly heading: string;
    readonly subtitle: string;
    readonly viewSourceLabel: string;
    readonly items: readonly [
      FeaturedProject,
      FeaturedProject,
      FeaturedProject,
      FeaturedProject,
    ];
  };
  readonly research: {
    readonly heading: string;
    readonly subtitle: string;
    readonly items: readonly [ResearchItem, ResearchItem];
  };
  readonly contact: {
    readonly heading: string;
    readonly subtitle: string;
    readonly emailLabel: string;
    readonly email: "amirrezahakam@gmail.com";
    readonly emailHref: "mailto:amirrezahakam@gmail.com";
    readonly locationLabel: string;
    readonly location: string;
    readonly socialsHeading: string;
    readonly socials: readonly [SocialLink, SocialLink, SocialLink];
  };
  readonly footer: {
    readonly copyright: string;
    readonly builtWith: string;
  };
}
