import type { Locale, PortfolioContent } from "../../data/types.ts";
import { ArrowUpIcon, MailIcon, MapPinIcon } from "../ui/Icons.tsx";
import { SocialLinkItem } from "../ui/SocialLinkItem.tsx";
import { getUiChrome } from "../ui/uiLabels.ts";

interface ContactSectionProps {
  readonly locale: Locale;
  readonly contact: PortfolioContent["contact"];
  readonly primaryCtaLabel: string;
}

interface SiteFooterProps {
  readonly locale: Locale;
  readonly footer: PortfolioContent["footer"];
  readonly navItems: PortfolioContent["nav"]["items"];
}

export function ContactSection({
  locale,
  contact,
  primaryCtaLabel,
}: ContactSectionProps) {
  const chrome = getUiChrome(locale);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="rounded-lg border border-border-subtle/55 bg-surface p-6 text-start sm:p-10">
        <p className="text-xs font-semibold tracking-wide text-text-muted">
          {contact.heading}
        </p>

        <h2
          id="contact-heading"
          className="mt-1.5 text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl"
        >
          {chrome.contactBannerTitle}
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
          {contact.subtitle}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
          <a
            href={contact.emailHref}
            className="inline-flex min-w-0 items-center gap-2.5 text-sm font-medium text-text-primary transition-colors hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:text-base"
          >
            <MailIcon className="h-4 w-4 shrink-0 text-accent-primary" />
            <span dir="ltr" className="break-all sm:break-normal">
              {contact.email}
            </span>
          </a>

          <div className="inline-flex items-center gap-2.5 text-sm text-text-muted sm:text-base">
            <MapPinIcon className="h-4 w-4 shrink-0 text-accent-primary" />
            <span>{contact.location}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-border-subtle/35 pt-6 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={contact.emailHref}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-accent-primary bg-surface-active px-6 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <MailIcon className="h-4 w-4 shrink-0" />
            <span>{primaryCtaLabel}</span>
          </a>

          <div className="flex flex-wrap items-center gap-2">
            {contact.socials.map((social) => (
              <SocialLinkItem
                key={social.id}
                social={social}
                soonLabel={chrome.soonBadge}
                variant="pill"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ locale, footer, navItems }: SiteFooterProps) {
  const chrome = getUiChrome(locale);

  return (
    <footer className="border-t border-border-subtle/40 bg-canvas-deep">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8 text-start sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-medium text-text-muted">
            {footer.copyright}
          </p>
          <p className="mt-1 text-xs text-text-secondary">{footer.builtWith}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6">
          <nav
            aria-label={chrome.footerNavAria}
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            <a
              href="#top"
              className="text-xs font-medium text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              {chrome.homeNav}
            </a>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-xs font-medium text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#top"
            aria-label={chrome.backToTopLabel}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-surface px-3 text-xs font-medium text-text-muted transition-colors hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <ArrowUpIcon className="h-3.5 w-3.5 shrink-0" />
            <span>{chrome.backToTopLabel}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
