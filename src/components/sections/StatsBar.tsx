import type { Locale, StatItem } from "../../data/types.ts";
import { getUiChrome } from "../ui/uiLabels.ts";

interface StatsBarProps {
  readonly locale: Locale;
  readonly stats: readonly [StatItem, StatItem, StatItem, StatItem];
}

export function StatsBar({ locale, stats }: StatsBarProps) {
  const chrome = getUiChrome(locale);

  return (
    <section
      aria-label={chrome.statsSectionAria}
      className="mx-auto max-w-6xl px-4 py-6 sm:px-6"
    >
      <dl className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="min-w-0 rounded-lg border border-border-subtle/45 bg-surface/85 px-4 py-4 text-start sm:px-6 sm:py-5"
          >
            <dd
              dir="ltr"
              className="inline-block text-2xl font-extrabold tracking-tight text-accent-primary sm:text-3xl"
            >
              {stat.value}
            </dd>
            <dt className="mt-1.5 text-xs font-medium text-text-muted sm:text-sm">
              {stat.label}
            </dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
