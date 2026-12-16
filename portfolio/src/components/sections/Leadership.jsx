import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { portfolioService } from "../../services/portfolioService";
import SectionHeader from "../ui/SectionHeader";

function Leadership() {
  const leadership = portfolioService.getLeadership();

  return (
    <section id="leadership" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <div id="experience-leadership" className="sr-only" aria-hidden="true" />

      <div className="flex flex-col gap-4 border-b border-hairline pb-8 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          eyebrow="Campus & Community"
          title="Leadership & Activities"
          subtitle="Organizational responsibilities, community outreach, and inclusive advocacy across campus clubs and initiatives."
        />
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
          <Award size={14} aria-hidden="true" />
          <span>ACES · Stambh</span>
        </span>
      </div>

      {/* Editorial 3-column hairline-divided layout (no nested card-inside-card boxes) */}
      <motion.div
        initial={{ opacity: 1, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.02 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="theme-surface-transition mt-8 grid divide-y divide-hairline rounded-2xl border border-hairline backdrop-blur-md md:grid-cols-3 md:divide-x md:divide-y-0"
        style={{ backgroundColor: "var(--surface-panel)" }}
      >
        {leadership.map((item, idx) => (
          <article key={item.id} className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                  {String(idx + 1).padStart(2, "0")} · {item.category}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">
                {item.role}
              </h3>

              <p className="mt-1 font-mono text-xs text-ink-muted">{item.organization}</p>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </motion.div>
    </section>
  );
}

export default Leadership;
