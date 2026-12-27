import type { Locale, PortfolioContent } from "../../data/types.ts";
import { ArrowUpRightIcon } from "../ui/Icons.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";
import { getUiChrome } from "../ui/uiLabels.ts";

interface ResearchSectionProps {
  readonly locale: Locale;
  readonly research: PortfolioContent["research"];
  readonly contactEmail: PortfolioContent["contact"]["email"];
}

export function ResearchSection({
  locale,
  research,
  contactEmail,
}: ResearchSectionProps) {
  const chrome = getUiChrome(locale);

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="scroll-mt-20 border-y border-border-subtle/30 bg-canvas-deep/45"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <SectionHeading
          id="research-heading"
          title={research.heading}
          subtitle={research.subtitle}
        />

        <div className="mt-8 divide-y divide-border-subtle/40">
          {research.items.map((item) => {
            const isCompleted = item.id === "msc-thesis";
            const mailtoSubject = encodeURIComponent(`Research Inquiry: ${item.title}`);

            return (
              <article
                key={item.id}
                className="py-6 text-start first:pt-2 last:pb-0"
              >
                <div className="border-s-2 border-accent-primary ps-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-semibold text-accent-primary">
                      {item.kind}
                    </span>
                    <span
                      className={
                        isCompleted
                          ? "rounded-pill bg-surface px-2.5 py-0.5 text-xs font-medium text-text-primary"
                          : "rounded-pill bg-surface-active/85 px-2.5 py-0.5 text-xs font-medium text-text-primary"
                      }
                    >
                      {item.status}
                    </span>
                    <span className="text-xs text-text-secondary">
                      {item.institution}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold leading-snug text-text-primary sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-text-secondary">
                    {item.summary}
                  </p>

                  <div className="mt-3.5">
                    <a
                      href={`mailto:${contactEmail}?subject=${mailtoSubject}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-muted transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:text-sm"
                    >
                      <span>{chrome.researchInquiryLabel}</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
