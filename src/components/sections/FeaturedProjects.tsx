import type { Locale, PortfolioContent } from "../../data/types.ts";
import { ArrowUpRightIcon, GitHubIcon } from "../ui/Icons.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";
import { getUiChrome } from "../ui/uiLabels.ts";

interface FeaturedProjectsProps {
  readonly locale: Locale;
  readonly projects: PortfolioContent["projects"];
}

export function FeaturedProjects({ locale, projects }: FeaturedProjectsProps) {
  const chrome = getUiChrome(locale);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 lg:py-20"
    >
      <SectionHeading
        id="projects-heading"
        title={projects.heading}
        subtitle={projects.subtitle}
      />

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.items.map((project, index) => (
          <article
            key={project.id}
            className="flex min-w-0 flex-col justify-between rounded-lg border border-border-subtle/50 bg-surface p-6 text-start transition-colors hover:border-border-strong/75"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="min-w-0 truncate text-xs font-semibold text-accent-primary">
                  {project.category}
                </p>
                <span
                  dir="ltr"
                  aria-hidden="true"
                  className="shrink-0 font-mono text-xs text-text-secondary"
                >
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-2 text-xl font-bold tracking-tight text-text-primary">
                {project.title}
              </h3>

              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-text-secondary">
                {project.summary}
              </p>

              <ul
                aria-label={chrome.keyHighlightsAria}
                className="mt-4 space-y-1.5 text-xs leading-relaxed text-text-muted"
              >
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-pill bg-accent-primary"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <ul className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <li key={tech}>
                    <span
                      dir="ltr"
                      className="inline-block rounded-md bg-canvas-deep/85 px-2.5 py-1 text-xs font-medium text-text-muted"
                    >
                      {tech}
                    </span>
                  </li>
                ))}
              </ul>

              {project.repoUrl ? (
                <div className="mt-5 border-t border-border-subtle/35 pt-4">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent-primary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    <GitHubIcon className="h-4 w-4 shrink-0" />
                    <span>{projects.viewSourceLabel}</span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0 rtl:-scale-x-100" />
                  </a>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
