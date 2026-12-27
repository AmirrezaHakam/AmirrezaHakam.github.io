import type { Locale, PortfolioContent } from "../../data/types.ts";
import { SectionHeading } from "../ui/SectionHeading.tsx";
import { getUiChrome } from "../ui/uiLabels.ts";

interface AboutAndSkillsProps {
  readonly locale: Locale;
  readonly about: PortfolioContent["about"];
  readonly skills: PortfolioContent["skills"];
}

export function AboutAndSkills({ locale, about, skills }: AboutAndSkillsProps) {
  const chrome = getUiChrome(locale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        <section
          id="about"
          aria-labelledby="about-heading"
          className="min-w-0 scroll-mt-24 text-start lg:col-span-5"
        >
          <SectionHeading id="about-heading" title={about.heading} />

          <p className="mt-4 text-base leading-relaxed text-text-muted">
            {about.intro}
          </p>
          <p className="mt-3.5 text-sm leading-relaxed text-text-secondary sm:text-base">
            {about.body}
          </p>

          <div className="mt-8">
            <h3 className="text-sm font-bold tracking-wide text-text-primary">
              {about.educationHeading}
            </h3>

            <ol className="mt-4 space-y-5 border-s-2 border-border-subtle/70 ps-5">
              {about.education.map((item) => (
                <li key={item.id} className="min-w-0">
                  <p className="text-xs font-semibold text-accent-primary">
                    {item.period}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-text-primary sm:text-base">
                    {item.degree}
                  </p>
                  <p className="text-xs text-text-muted sm:text-sm">
                    {item.field} · {item.institution}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="min-w-0 scroll-mt-24 text-start lg:col-span-7"
        >
          <SectionHeading
            id="skills-heading"
            title={skills.heading}
            subtitle={skills.subtitle}
          />

          <div className="mt-6 space-y-4">
            {skills.groups.map((group) => {
              const proficiency = chrome.skillGroupProficiency[group.id];
              return (
                <div
                  key={group.id}
                  className="rounded-lg border border-border-subtle/45 bg-surface p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-text-primary">
                      {group.title}
                    </h3>
                    <span className="text-xs font-medium text-text-secondary">
                      {proficiency.tier} ·{" "}
                      <span dir="ltr">{proficiency.percent}%</span>
                    </span>
                  </div>

                  <div
                    role="progressbar"
                    aria-label={`${chrome.proficiencyAriaLabel}: ${group.title}`}
                    aria-valuenow={proficiency.percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-2.5 h-1.5 w-full overflow-hidden rounded-pill bg-canvas-deep"
                  >
                    <div
                      className="h-full rounded-pill bg-accent-primary"
                      style={{ width: `${proficiency.percent}%` }}
                    />
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li key={skill}>
                        <span
                          dir="ltr"
                          className="inline-block rounded-md bg-canvas-deep/85 px-2.5 py-1 text-xs font-medium text-text-muted"
                        >
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
