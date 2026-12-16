import { createElement, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { getProjectIdentityMark } from "../../utils/projectIconMap";
import { getTechIconEntry } from "../../utils/techIconMap";
import Badge from "./Badge";
import Button from "./Button";

function DrawerTechPill({ iconKey, label }) {
  const { icon: Icon, color } = getTechIconEntry(iconKey);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-elevated px-3 py-1 font-mono text-xs text-ink">
      <Icon className="h-3.5 w-3.5 shrink-0" style={{ color }} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

function ProjectDrawer({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  const workshop = project?.workshop;

  const drawerTree = (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0"
            style={{ backgroundColor: "var(--surface-backdrop)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.aside
            data-lenis-prevent
            className="theme-surface-transition relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-hairline bg-canvas p-6 sm:p-8 shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
              <div className="flex items-start gap-3">
                {createElement(getProjectIdentityMark(project.id), {
                  variant: "brand",
                  className: "mt-1 h-9 w-9 shrink-0",
                })}
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    {workshop?.categoryLabel || project.category}
                  </p>
                  <h3
                    id="project-drawer-title"
                    className="mt-1.5 font-display text-2xl font-semibold text-ink sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                  {workshop?.subtitle && (
                    <p className="mt-1 text-xs font-medium text-ink-muted">
                      {workshop.subtitle}
                    </p>
                  )}
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-elevated text-ink hover:border-hairline-strong hover:bg-muted transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-hairline bg-muted">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={project.imageWidth}
                height={project.imageHeight}
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                  Overview
                </h4>
                <p className="mt-2 text-base leading-relaxed text-ink">
                  {project.description}
                </p>
              </div>

              {/* Preserved Detailed Engineering Case Study Breakdown */}
              {workshop && (
                <dl className="grid gap-4 rounded-xl border border-hairline bg-elevated/60 p-4 sm:grid-cols-2">
                  {workshop.whatBuilt && (
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                        What I Built
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {workshop.whatBuilt}
                      </dd>
                    </div>
                  )}
                  {workshop.whyBuilt && (
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                        Why I Built It
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {workshop.whyBuilt}
                      </dd>
                    </div>
                  )}
                  {workshop.challenge && (
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                        Engineering Challenge
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {workshop.challenge}
                      </dd>
                    </div>
                  )}
                  {workshop.learned && (
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                        Key Learning
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {workshop.learned}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                  Key Features
                </h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-ink-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {workshop?.techStack?.length > 0
                    ? workshop.techStack.map((t) => (
                        <DrawerTechPill key={t.label} iconKey={t.iconKey} label={t.label} />
                      ))
                    : project.tech.map((techItem) => (
                        <Badge key={techItem} tone="neutral" mono>
                          {techItem}
                        </Badge>
                      ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-hairline pt-6">
              {project.demo && (
                <Button
                  as="a"
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                  className="flex-1"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={16} />
                </Button>
              )}
              {project.github && (
                <Button
                  as="a"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
                  className="flex-1"
                >
                  <FaGithub className="text-base" />
                  <span>Source Code</span>
                </Button>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );

  if (typeof document === "undefined") return drawerTree;
  return createPortal(drawerTree, document.body);
}

export default ProjectDrawer;
