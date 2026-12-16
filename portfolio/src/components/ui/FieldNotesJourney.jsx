import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BookOpen, MapPin, Sparkles } from "lucide-react";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";
import { cn } from "../../utils/cn";

/**
 * FieldNotesJourney
 *
 * Editorial visual storytelling route for "My Journey — Developer's Field Notes".
 * Replaces repetitive card boxes with alternating staggered narrative chapters
 * woven along a continuous scroll-progress SVG spine on desktop and a clean
 * vertical trail on mobile/tablet viewports.
 */
function FieldNotesJourney({ journey }) {
  const routeRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: routeRef,
    offset: ["start 78%", "end 68%"],
  });

  const pathProgress = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  return (
    <div
      id="experience-journey"
      className="theme-surface-transition relative scroll-mt-24 overflow-hidden rounded-2xl border border-hairline p-6 backdrop-blur-md sm:p-9 lg:p-12"
      style={{ backgroundColor: "var(--surface-panel)" }}
    >
      {/* Editorial Spread Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-7">
        <div className="flex items-start gap-3.5">
          <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-elevated text-accent">
            <BookOpen size={17} aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
              Developer&apos;s Field Notes
            </p>
            <h3 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              My Journey
            </h3>
          </div>
        </div>
        <div className="max-w-md text-xs leading-relaxed text-ink-muted sm:text-sm">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            06 → 01 · Latest Craft Back to Origins
          </p>
          <p>
            Tracing back from current leadership, game systems, and client production work at ClearFiling to B.Tech Computer Science and foundational studies in Deoria, Uttar Pradesh.
          </p>
        </div>
      </div>

      {/* DESKTOP (lg+): Alternating Storytelling Route & Scroll-Revealed Winding SVG Spine */}
      <div ref={routeRef} className="relative mt-12 hidden lg:block">
        {/* Central Continuous Winding SVG Route */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 1200"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-y-4 left-1/2 h-[calc(100%-2rem)] w-28 -translate-x-1/2 overflow-visible"
        >
          {/* Quiet guide spline */}
          <path
            d="M 60 0 C 16 110, 104 190, 60 280 C 16 370, 104 450, 60 540 C 16 630, 104 710, 60 800 C 16 890, 104 970, 60 1060 C 28 1130, 88 1170, 60 1200"
            fill="none"
            stroke="var(--text-accent)"
            strokeOpacity="0.2"
            strokeWidth="1.5"
            strokeDasharray="5 7"
          />

          {/* Scroll-driven illuminated trail */}
          <motion.path
            d="M 60 0 C 16 110, 104 190, 60 280 C 16 370, 104 450, 60 540 C 16 630, 104 710, 60 800 C 16 890, 104 970, 60 1060 C 28 1130, 88 1170, 60 1200"
            fill="none"
            stroke="var(--text-accent)"
            strokeOpacity="0.72"
            strokeWidth="2"
            strokeLinecap="round"
            style={prefersReducedMotion ? { pathLength: 1 } : { pathLength: pathProgress }}
          />
        </svg>

        <ol className="relative space-y-14 py-2">
          {journey.map((step, idx) => {
            const isLeftStory = idx % 2 === 0;
            const isSage = step.tone === "sage";

            return (
              <motion.li
                key={step.id}
                initial={prefersReducedMotion ? false : { opacity: 1, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-12 items-center gap-6"
              >
                {/* Story Wing */}
                <div
                  className={cn(
                    "col-span-5",
                    isLeftStory
                      ? "order-1 pr-6 text-right"
                      : "order-3 pl-6 text-left"
                  )}
                >
                  <div
                    className={cn(
                      "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]",
                      isSage ? "text-sage" : "text-accent"
                    )}
                  >
                    {step.featured && <Sparkles size={12} aria-hidden="true" />}
                    <span>{step.chapter}</span>
                    <span className="text-ink-muted/60">·</span>
                    <span className="text-ink-muted">{step.period}</span>
                  </div>

                  <h4 className="mt-2 font-display text-2xl font-semibold leading-snug tracking-tight text-ink">
                    {step.title}
                  </h4>

                  <p className="mt-1 font-sans text-xs font-medium text-ink/85">
                    {step.institution}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {step.reflection}
                  </p>

                  <div
                    className={cn(
                      "mt-4 flex flex-wrap gap-2",
                      isLeftStory ? "justify-end" : "justify-start"
                    )}
                  >
                    {step.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-hairline bg-elevated/55 px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Center Chapter Waypoint Marker */}
                <div className="order-2 col-span-2 flex justify-center">
                  <div
                    className={cn(
                      "relative z-10 flex items-center justify-center rounded-full border bg-elevated transition-transform duration-300",
                      step.featured
                        ? "h-12 w-12 border-accent shadow-[0_0_0_5px_rgba(125,154,182,0.14)]"
                        : isSage
                          ? "h-10 w-10 border-sage/60 shadow-[0_0_0_4px_rgba(137,151,139,0.1)]"
                          : "h-10 w-10 border-accent/60 shadow-[0_0_0_4px_rgba(125,154,182,0.1)]"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold",
                        step.featured || !isSage ? "text-accent" : "text-sage"
                      )}
                    >
                      {step.indexLabel}
                    </span>
                  </div>
                </div>

                {/* Opposite Marginalia Wing */}
                <div
                  className={cn(
                    "col-span-5",
                    isLeftStory
                      ? "order-3 pl-6 text-left"
                      : "order-1 pr-6 text-right"
                  )}
                >
                  <div
                    className={cn(
                      "inline-flex flex-col border-t border-hairline pt-3",
                      isLeftStory ? "items-start" : "items-end"
                    )}
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                      <MapPin size={12} aria-hidden="true" className="text-accent" />
                      <span>{step.location}</span>
                    </span>
                    <p className="mt-1 font-hand text-base text-ink/80">
                      {step.period}
                    </p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>

      {/* MOBILE & TABLET (< lg): Vertical Storytelling Route */}
      <ol className="relative mt-8 space-y-8 border-l border-dashed border-accent/45 pl-7 lg:hidden sm:pl-9">
        {journey.map((step) => {
          const isSage = step.tone === "sage";

          return (
            <li key={step.id} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[41px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full border bg-elevated font-mono text-[10px] font-semibold sm:-left-[49px]",
                  isSage ? "border-sage text-sage" : "border-accent text-accent"
                )}
              >
                {step.indexLabel}
              </span>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className={isSage ? "text-sage" : "text-accent"}>{step.chapter}</span>
                <span className="text-ink-muted/60">·</span>
                <span className="text-ink-muted">{step.period}</span>
              </div>

              <h4 className="mt-1.5 font-display text-xl font-semibold leading-snug text-ink">
                {step.title}
              </h4>

              <p className="mt-0.5 text-xs font-medium text-ink/85">
                {step.institution}
                {step.location ? ` · ${step.location}` : ""}
              </p>

              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {step.reflection}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {step.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-hairline bg-elevated/55 px-2.5 py-0.5 font-mono text-[10px] text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default FieldNotesJourney;
