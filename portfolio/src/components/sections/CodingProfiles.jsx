import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioService } from "../../services/portfolioService";
import { getBrandIcon } from "../../utils/iconMap";
import SectionHeader from "../ui/SectionHeader";

function CodingProfiles() {
  const codingProfiles = portfolioService.getCodingProfiles();

  return (
    <section id="coding" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="border-b border-hairline pb-8">
        <SectionHeader
          eyebrow="Problem Solving & Socials"
          title="Coding Profiles"
          subtitle="900+ DSA problems across CodeChef (700+), LeetCode (150+), and competitive programming platforms — direct links to verified developer accounts."
        />
      </div>

      {/* Curated 3x2 Hairline-Ruled Platform Index */}
      <div
        className="theme-surface-transition mt-8 overflow-hidden rounded-2xl border border-hairline backdrop-blur-md"
        style={{ backgroundColor: "var(--surface-panel)" }}
      >
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3"
        >
          {codingProfiles.map((cp, idx) => {
            const Icon = getBrandIcon(cp.iconKey);
            return (
              <a
                key={cp.id}
                href={cp.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${cp.name} profile (${cp.label})`}
                className={`group flex items-center justify-between gap-4 border-hairline p-5 transition-colors hover:bg-elevated/45 sm:p-6 ${
                  idx >= 2 ? "sm:border-t" : ""
                } ${idx === 2 ? "lg:border-t-0" : ""} ${
                  idx % 2 === 0 ? "sm:border-r lg:border-r-0" : ""
                } ${idx % 3 !== 2 ? "lg:border-r" : ""}`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-elevated text-lg text-ink transition-colors group-hover:bg-contrast group-hover:text-on-contrast">
                    <Icon />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-ink transition-colors group-hover:text-accent">
                      {cp.name}
                    </h3>
                    <p className="text-xs text-ink-muted">{cp.label}</p>
                  </div>
                </div>

                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                />
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default CodingProfiles;
