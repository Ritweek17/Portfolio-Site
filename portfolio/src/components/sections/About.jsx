import { motion } from "framer-motion";
import {
  FileDown,
  Eye,
  GraduationCap,
  MapPin,
  ArrowUpRight,
  Compass,
} from "lucide-react";
import { portfolioService } from "../../services/portfolioService";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";

function About() {
  const profile = portfolioService.getProfile();
  const education = portfolioService.getEducation();

  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <motion.div
        initial={{ opacity: 1, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.02 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="theme-surface-transition divide-y divide-hairline rounded-2xl border border-hairline backdrop-blur-md"
        style={{ backgroundColor: "var(--surface-panel)" }}
      >
        {/* Top Editorial Introduction Spread (No Nested Inner Card Boxes) */}
        <div className="grid gap-10 p-6 sm:p-9 lg:grid-cols-12 lg:gap-14 lg:p-12">
          <div className="lg:col-span-7">
            <SectionHeader eyebrow="About Me" title={profile.aboutHeadline} />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                as="a"
                href={profile.resumeUrl}
                download="Ritweek_Dubey_Resume.pdf"
                variant="primary"
                size="lg"
              >
                <FileDown size={16} />
                <span>Download Resume</span>
              </Button>

              <Button
                as="a"
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                <Eye size={16} />
                <span>View Resume</span>
              </Button>

              <Button as="a" href="#experience" variant="ghost" size="lg">
                <Compass size={16} />
                <span>Explore Experience</span>
              </Button>
            </div>
          </div>

          {/* Typographic Ledger Right Column */}
          <div className="flex flex-col justify-between gap-8 border-t border-hairline pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Profile Snapshot
              </p>
              <dl className="mt-4 divide-y divide-hairline text-sm">
                <div className="py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Name
                  </dt>
                  <dd className="mt-0.5 font-display text-lg font-semibold text-ink">
                    {profile.fullName}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Current Program
                  </dt>
                  <dd className="mt-0.5 font-semibold text-ink">
                    {profile.educationSummary.branch}
                  </dd>
                  <dd className="text-xs text-ink-muted">
                    {profile.educationSummary.institution} · {education[0]?.grade}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Location
                  </dt>
                  <dd className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-ink">
                    <MapPin size={14} aria-hidden="true" className="text-accent" />
                    <span>{profile.location}</span>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Key Figures Strip with Vertical Hairline Separators */}
            <div className="grid grid-cols-3 divide-x divide-hairline border-t border-hairline pt-5">
              {profile.stats.map((stat) => (
                <div key={stat.id} className="px-3 first:pl-0 last:pr-0">
                  <p className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-ink-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dedicated Education Ledger Strip */}
        <div id="about-education" className="scroll-mt-24 p-6 sm:p-9 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
            <div className="flex items-center gap-2.5">
              <GraduationCap size={18} aria-hidden="true" className="text-accent" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  Academic Background
                </p>
                <h3 className="font-display text-2xl font-semibold text-ink">Education</h3>
              </div>
            </div>
            <a
              href="#experience-journey"
              className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:text-ink transition-colors"
            >
              <span>Full Journey Timeline</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="grid divide-y divide-hairline border-t border-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between py-5 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-accent">{edu.period}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {edu.status}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-semibold text-ink">
                    {edu.institution}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {edu.degree}
                  </p>
                </div>
                {edu.grade && (
                  <p className="mt-3 font-mono text-xs font-semibold text-ink">{edu.grade}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;
