import Image from "next/image";
import type {
  Locale,
  PortfolioContent,
  SocialLink,
  StatItem,
} from "../../data/types.ts";
import { ArrowRightIcon } from "../ui/Icons.tsx";
import { SocialLinkItem } from "../ui/SocialLinkItem.tsx";
import { getUiChrome } from "../ui/uiLabels.ts";

interface HeroProps {
  readonly locale: Locale;
  readonly hero: PortfolioContent["hero"];
  readonly stats: readonly [StatItem, StatItem, StatItem, StatItem];
  readonly socials: readonly [SocialLink, SocialLink, SocialLink];
}

function splitDisplayName(fullName: string): {
  readonly givenName: string;
  readonly familyName: string;
} {
  const trimmed = fullName.trim();
  const lastSpaceIndex = trimmed.lastIndexOf(" ");
  if (lastSpaceIndex <= 0) {
    return { givenName: trimmed, familyName: "" };
  }
  return {
    givenName: trimmed.slice(0, lastSpaceIndex),
    familyName: trimmed.slice(lastSpaceIndex + 1),
  };
}

export function Hero({ locale, hero, stats, socials }: HeroProps) {
  const { givenName, familyName } = splitDisplayName(hero.name);
  const chrome = getUiChrome(locale);
  const [yearsStat, projectsStat] = stats;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-4 pt-10 pb-10 sm:px-6 lg:pt-16 lg:pb-14"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 text-start lg:col-span-7">
          <p className="inline-flex max-w-full items-center gap-2 rounded-pill bg-surface/85 px-3.5 py-1.5 text-xs font-medium text-text-muted">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-pill bg-accent-primary"
            />
            <span className="truncate">{hero.eyebrow}</span>
          </p>

          <h1
            id="hero-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-text-primary sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]"
          >
            <span>{givenName}</span>
            {familyName ? (
              <>
                {" "}
                <span className="text-accent-primary">{familyName}</span>
              </>
            ) : null}
          </h1>

          <p className="mt-3 text-lg font-semibold text-text-muted sm:text-xl">
            {hero.title}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
            {hero.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={hero.primaryCta.href}
              className="inline-flex h-11 items-center justify-center rounded-md border border-accent-primary bg-surface-active px-6 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              {hero.primaryCta.label}
            </a>

            <a
              href={hero.secondaryCta.href}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border-subtle/75 bg-surface px-5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span>{hero.secondaryCta.label}</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0 rtl:-scale-x-100" />
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {socials.map((social) => (
              <SocialLinkItem
                key={social.id}
                social={social}
                soonLabel={chrome.soonBadge}
                variant="icon-row"
              />
            ))}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-md">
            <div className="relative overflow-hidden rounded-lg bg-canvas">
              <Image
                src={hero.portrait.src}
                alt={hero.portrait.alt}
                width={1728}
                height={2304}
                priority
                className="hero-portrait-mask h-auto w-full object-cover select-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-canvas via-canvas/45 to-transparent"
              />
            </div>

            <div className="absolute end-1.5 top-3 max-w-[46%] rounded-md border border-border-subtle/60 bg-canvas-deep/85 px-3 py-2 text-start backdrop-blur-md sm:end-2 sm:top-6 sm:px-3.5 sm:py-2.5">
              <p
                dir="ltr"
                className="text-sm font-bold text-text-primary sm:text-base"
              >
                {yearsStat.value}
              </p>
              <p className="truncate text-[0.6875rem] font-medium text-text-muted sm:text-xs">
                {yearsStat.label}
              </p>
            </div>

            <div className="absolute start-1.5 bottom-3 max-w-[48%] rounded-md border border-border-subtle/60 bg-canvas-deep/85 px-3 py-2 text-start backdrop-blur-md sm:start-2 sm:bottom-6 sm:px-3.5 sm:py-2.5">
              <p
                dir="ltr"
                className="text-sm font-bold text-text-primary sm:text-base"
              >
                {projectsStat.value}
              </p>
              <p className="truncate text-[0.6875rem] font-medium text-text-muted sm:text-xs">
                {projectsStat.label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
