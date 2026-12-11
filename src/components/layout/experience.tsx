import { MapPin } from "lucide-react";

import { experienceData } from "@/src/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[var(--border)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-12 max-w-2xl sm:mb-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent-light)]">
            Experience
          </p>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            Experience that shaped how I build.
          </h2>

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-base">
            From client-facing PHP applications to production React and Next.js
            work on a real-estate platform.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-0 hidden h-full w-px bg-[var(--border)] sm:block"
          />

          <div className="space-y-6">
            {experienceData.map((experience, index) => {
              const isCurrent = index === 0;

              return (
                <article
                  key={`${experience.company}-${experience.role}`}
                  className="relative pl-0 sm:pl-12"
                >
                  {/* Timeline Dot */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-2 top-8 hidden h-[15px] w-[15px] -translate-x-1/2 rounded-full border-2 sm:block ${
                      isCurrent
                        ? "border-[var(--accent)] bg-[var(--accent)]"
                        : "border-[var(--border-hover)] bg-[var(--surface)]"
                    }`}
                  />

                  <div
                    className={`group rounded-2xl border bg-[var(--card)] p-6 transition-all duration-300 sm:p-8 ${
                      isCurrent
                        ? "border-[var(--accent)]/25"
                        : "border-[var(--border)] hover:border-[var(--border-hover)]"
                    }`}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
                            {experience.role}
                          </h3>

                          {isCurrent && (
                            <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--accent-light)]">
                              Current
                            </span>
                          )}
                        </div>

                        <p className="mt-2 text-sm font-medium text-[var(--accent-light)]">
                          {experience.company}
                        </p>
                      </div>

                      <div className="shrink-0 sm:text-right">
                        <p className="font-mono text-xs text-[var(--foreground)]">
                          {experience.period}
                        </p>

                        <div className="mt-2 flex items-center gap-1.5 text-xs text-[var(--subtle)] sm:justify-end">
                          <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                          {experience.location}
                        </div>
                      </div>
                    </div>

                    <div className="my-6 h-px bg-[var(--border)]" />

                    <p className="max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">
                      {experience.description}
                    </p>

                    <ul className="mt-5 max-w-3xl space-y-3">
                      {experience.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 text-sm leading-6 text-[var(--muted)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/70"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {experience.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors duration-200 group-hover:border-[var(--border-hover)]"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
