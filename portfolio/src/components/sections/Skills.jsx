import { motion } from "framer-motion";
import { portfolioService } from "../../services/portfolioService";
import { getTechIconEntry } from "../../utils/techIconMap";
import SectionHeader from "../ui/SectionHeader";

function Skills() {
  const { categories, levelMeta } = portfolioService.getSkills();

  return (
    <section id="skills" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="flex flex-col gap-5 border-b border-hairline pb-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          eyebrow="Capabilities"
          title="Technical Stack"
          subtitle="Core languages, frameworks, backend foundations, and developer workflow tools across frontend and full-stack delivery."
        />

        {levelMeta && (
          <div
            aria-label="Skill familiarity legend"
            className="flex flex-wrap items-center gap-4 self-start font-mono text-xs text-ink-muted lg:self-auto"
          >
            {Object.entries(levelMeta).map(([key, meta]) => (
              <span key={key} className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${meta.dotClass}`}
                />
                <span>{meta.label}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Icon-First Capability Matrix */}
      <motion.div
        initial={{ opacity: 1, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.02 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="theme-surface-transition mt-8 divide-y divide-hairline rounded-2xl border border-hairline px-6 backdrop-blur-md sm:px-9"
        style={{ backgroundColor: "var(--surface-panel)" }}
      >
        {categories.map((category) => (
          <div
            key={category.id}
            className="grid gap-6 py-7 lg:grid-cols-12 lg:items-start lg:gap-10"
          >
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                {category.eyebrow}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-ink">
                {category.title}
              </h3>
            </div>

            <ul className="grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-4 md:grid-cols-5 lg:col-span-8">
              {category.skills.map((skill) => {
                const { icon: Icon, color } = getTechIconEntry(skill.iconKey);
                const levelInfo = levelMeta?.[skill.level];
                return (
                  <li
                    key={`${category.id}-${skill.name}`}
                    title={levelInfo ? `${skill.name} — ${levelInfo.label}` : skill.name}
                    className="group flex flex-col items-center text-center"
                  >
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-hairline bg-elevated/80 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-accent/60 group-hover:shadow-md">
                      <Icon
                        className="h-6 w-6 transition-transform duration-200 group-hover:scale-110"
                        style={{ color }}
                        aria-hidden="true"
                      />
                      {levelInfo && (
                        <span
                          aria-label={levelInfo.label}
                          className={`absolute -right-1 -top-1 h-2 w-2 rounded-full ring-2 ring-[var(--surface-panel)] ${levelInfo.dotClass}`}
                        />
                      )}
                    </div>
                    <span className="mt-2 font-sans text-xs font-medium leading-tight text-ink sm:text-[13px]">
                      {skill.name}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export default Skills;
