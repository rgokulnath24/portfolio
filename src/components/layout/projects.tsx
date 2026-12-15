import { ArrowUpRight } from "lucide-react";

import { projectsData, type Project } from "@/src/data/projects";

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
      {items.map((technology) => (
        <li
          key={technology}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--muted)]"
        >
          {technology}
        </li>
      ))}
    </ul>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((point) => (
        <li
          key={point}
          className="flex gap-3 text-sm leading-6 text-[var(--muted)]"
        >
          <span
            aria-hidden="true"
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/70"
          />
          <span className="min-w-0 break-words">{point}</span>
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (project.links.length === 0) {
    return (
      <p className="text-xs text-[var(--muted)]">
        Private company project (no public link)
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {project.links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded text-sm font-medium text-[var(--foreground)] transition-colors hover:text-[var(--accent-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-light)]"
        >
          {link.label}
          <span className="sr-only">
            {" "}
            for {project.title} (opens in a new tab)
          </span>
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}

function Meta({ project, index }: { project: Project; index: number }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="font-mono text-sm text-[var(--accent-light)]"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-light)]">
          {project.category}
        </span>
      </div>

      {project.year && (
        <span className="font-mono text-xs text-[var(--muted)]">
          {project.year}
        </span>
      )}
    </div>
  );
}

export function Projects() {
  const [featured, ...others] = projectsData;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-[var(--border)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent-light)]">
              Selected Work
            </p>

            <h2
              id="work-heading"
              className="mt-5 max-w-2xl break-words text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
            >
              Projects built with purpose.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[var(--muted)]">
            A selection of products and applications I&apos;ve designed and
            developed across frontend and full-stack development.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Featured project */}
          {featured && (
            <article className="group relative min-w-0 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 transition-colors duration-300 hover:border-[var(--accent)]/30 sm:p-10 md:col-span-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[var(--accent)]/5 blur-3xl"
              />

              <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
                <div className="flex min-w-0 flex-col">
                  <Meta project={featured} index={0} />

                  <h3 className="mt-6 break-words text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                    {featured.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-base">
                    {featured.description}
                  </p>

                  <div className="mt-6">
                    <Highlights items={featured.highlights} />
                  </div>

                  <div className="mt-8">
                    <Tags items={featured.technologies} />
                  </div>

                  <div className="mt-6 border-t border-[var(--border)] pt-3">
                    <ProjectLinks project={featured} />
                  </div>
                </div>

                {featured.problem && featured.solution && (
                  <div className="min-w-0 space-y-4 self-start">
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                      <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--muted)]">
                        Challenge
                      </p>
                      <p className="mt-2 text-sm leading-6 text-[var(--foreground)]">
                        {featured.problem}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[var(--accent)]/20 bg-[var(--surface)] p-5">
                      <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--accent-light)]">
                        Solution
                      </p>
                      <p className="mt-2 text-sm leading-6 text-[var(--foreground)]">
                        {featured.solution}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </article>
          )}

          {/* Other projects */}
          {others.map((project, i) => (
            <article
              key={project.title}
              className="group flex min-w-0 flex-col rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/30 motion-reduce:hover:translate-y-0 sm:p-8"
            >
              <Meta project={project} index={i + 1} />

              <h3 className="mt-6 break-words text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                {project.description}
              </p>

              <div className="mt-5">
                <Highlights items={project.highlights} />
              </div>

              <div className="mt-6">
                <Tags items={project.technologies} />
              </div>

              <div className="mt-auto border-t border-[var(--border)] pt-3 sm:mt-6">
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}