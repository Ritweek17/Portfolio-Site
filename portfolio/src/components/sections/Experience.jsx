import { ArrowUpRight, MapPin, Calendar, GitPullRequest } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { portfolioService } from "../../services/portfolioService";
import SectionHeader from "../ui/SectionHeader";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import FieldNotesJourney from "../ui/FieldNotesJourney";
import { ClearFilingMark } from "../ui/ProjectIdentityIcons";

function Experience() {
  const experience = portfolioService.getExperience();
  const openSource = portfolioService.getOpenSourceContributions();
  const journey = portfolioService.getJourney();

  const internship = experience.find((item) => item.isInternship);

  return (
    <section id="experience" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="flex flex-col gap-6 border-b border-hairline pb-8 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          eyebrow="Experience & Story"
          title="Work Chapter & Open Source"
          subtitle="Production client internship at ClearFiling, curated upstream open-source pull requests, and chronological field notes."
        />

        <nav aria-label="Experience subsections" className="flex flex-wrap gap-2">
          {[
            { href: "#experience-clearfiling", label: "ClearFiling Internship" },
            { href: "#experience-opensource", label: "Open-Source PRs" },
            { href: "#experience-journey", label: "Field Notes" },
            { href: "#projects", label: "Things I've Built" },
          ].map((anchor) => (
            <a
              key={anchor.href}
              href={anchor.href}
              className="rounded-full border border-hairline px-3.5 py-1.5 font-mono text-[11px] text-ink-muted backdrop-blur-md transition-colors hover:border-accent hover:text-ink"
              style={{ backgroundColor: "var(--surface-callout)" }}
            >
              {anchor.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mt-10 space-y-14">
        {/* A. FEATURED WORK CHAPTER — CLEARFILING INTERNSHIP */}
        {internship && (
          <article
            id="experience-clearfiling"
            className="theme-surface-transition scroll-mt-24 overflow-hidden rounded-2xl border border-hairline backdrop-blur-md"
            style={{ backgroundColor: "var(--surface-panel)" }}
          >
            {/* Chapter Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline px-6 py-5 sm:px-9">
              <div className="flex items-center gap-3.5">
                <ClearFilingMark variant="brand" className="h-9 w-9 shrink-0" />
                <div>
                  <div className="flex items-baseline gap-1 font-sans text-lg font-bold tracking-tight">
                    <span className="text-ink">Clear</span>
                    <span className="text-blue-500">Filing</span>
                    <span className="ml-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted">
                      · Compliance &amp; Legal Advisory Platform
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-ink-muted">
                    {internship.organization} · Verified Client Internship
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} aria-hidden="true" className="text-accent" />
                  <span>{internship.period}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} aria-hidden="true" className="text-accent" />
                  <span>{internship.location}</span>
                </span>
              </div>
            </div>

            {/* Concise Internship Responsibilities Layout (Links to Primary Showcase in Projects) */}
            <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:gap-10">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
                    {internship.type} · {internship.role}
                  </p>

                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
                    Production Engineering Internship
                  </h3>

                  <p className="mt-4 border-l-2 border-accent/70 pl-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {internship.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4">
                  <Button as="a" href="#proj-clearfiling" variant="secondary" size="sm">
                    <span>View Project Case Study</span>
                    <ArrowUpRight size={14} />
                  </Button>
                </div>
              </div>

              <div className="border-t border-hairline pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Key Internship Contributions
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                  {internship.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        )}

        {/* B. CURATED OPEN-SOURCE CONTRIBUTIONS (Verified Open PRs Only) */}
        {openSource.length > 0 && (
          <div
            id="experience-opensource"
            className="theme-surface-transition scroll-mt-24 overflow-hidden rounded-2xl border border-hairline backdrop-blur-md"
            style={{ backgroundColor: "var(--surface-panel)" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-6 py-5 sm:px-9">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-hairline bg-elevated text-accent">
                  <GitPullRequest size={16} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                    Open-Source Contributions
                  </h3>
                  <p className="font-mono text-[11px] text-ink-muted">
                    Curated upstream pull requests (status clearly marked; no unmerged PRs presented as accepted)
                  </p>
                </div>
              </div>

              <a
                href="https://github.com/Ritweek17"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-colors hover:text-ink"
              >
                <FaGithub className="text-sm" aria-hidden="true" />
                <span>@Ritweek17</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            <ul className="divide-y divide-hairline">
              {openSource.map((pr) => (
                <li
                  key={pr.id}
                  className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-9"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-ink">
                        {pr.project}
                      </span>
                      <span className="font-mono text-xs text-accent">#{pr.prNumber}</span>
                      <Badge tone="accent" mono>
                        {pr.status}
                      </Badge>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {pr.commit} · {pr.scope}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm font-medium text-ink">{pr.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {pr.summary}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <Button
                      as="a"
                      href={pr.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="sm"
                      aria-label={`View PR #${pr.prNumber} in ${pr.project} on GitHub`}
                    >
                      <span>View PR</span>
                      <ArrowUpRight size={13} />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* C. MY JOURNEY — DEVELOPER'S FIELD NOTES (Curved Illustrated Route) */}
        <FieldNotesJourney journey={journey} />
      </div>
    </section>
  );
}

export default Experience;
