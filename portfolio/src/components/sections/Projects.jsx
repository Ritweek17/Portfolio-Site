import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { portfolioService } from "../../services/portfolioService";
import { getProjectIdentityMark } from "../../utils/projectIconMap";
import { getTechIconEntry } from "../../utils/techIconMap";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";
import ProjectDrawer from "../ui/ProjectDrawer";

function IconTechPill({ iconKey, label }) {
  const { icon: Icon, color } = getTechIconEntry(iconKey);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-elevated/70 px-2.5 py-1 font-mono text-[11px] text-ink">
      <Icon className="h-3.5 w-3.5 shrink-0" style={{ color }} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

function Projects() {
  const projects = portfolioService.getProjects();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="flex flex-col gap-4 border-b border-hairline pb-8 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          eyebrow="Selected Work"
          title="Things I've Built"
          subtitle="Production client delivery, interactive logic systems, and modern web architecture — open any case study for engineering challenges and learnings."
        />
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
          {String(projects.length).padStart(2, "0")} Selected Builds
        </span>
      </div>

      {/* Unified Editorial Alternating Showcase Spreads */}
      <motion.div
        initial={{ opacity: 1, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.02 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="theme-surface-transition mt-10 divide-y divide-hairline rounded-2xl border border-hairline backdrop-blur-md"
        style={{ backgroundColor: "var(--surface-panel)" }}
      >
        {projects.map((project, idx) => {
          const ProjectMark = getProjectIdentityMark(project.id);
          const isReversed = idx % 2 === 1;
          const techPills = project.workshop?.techStack;

          return (
            <article
              key={project.id}
              id={`proj-${project.id}`}
              className="group scroll-mt-24 grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10"
            >
              {/* Preview Media (Click opens Case Study Drawer) */}
              <div className={isReversed ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                  className="relative block aspect-[2/1] w-full overflow-hidden rounded-xl border border-hairline bg-muted text-left transition-colors hover:border-accent cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    width={project.imageWidth}
                    height={project.imageHeight}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </button>
              </div>

              {/* Editorial Metadata & Narrative */}
              <div className={isReversed ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"}>
                <div className="flex flex-wrap items-center gap-3">
                  <ProjectMark variant="brand" className="h-9 w-9 shrink-0" />
                  <div>
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                      {String(idx + 1).padStart(2, "0")} · {project.category}
                      {project.isClientWork ? " · Client Delivery" : ""}
                    </p>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {project.description}
                </p>

                {techPills && techPills.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {techPills.map((t) => (
                      <IconTechPill key={t.label} iconKey={t.iconKey} label={t.label} />
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 font-mono text-xs leading-relaxed text-accent">
                    {project.tech.join(" · ")}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-hairline pt-5">
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Layers size={14} />
                    <span>Case Study</span>
                  </Button>

                  {project.demo && (
                    <Button
                      as="a"
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="sm"
                      aria-label={`Live demo of ${project.title}`}
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={14} />
                    </Button>
                  )}

                  {project.github && (
                    <Button
                      as="a"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="ghost"
                      size="sm"
                      aria-label={`GitHub repository for ${project.title}`}
                    >
                      <FaGithub className="text-sm" />
                      <span>Code</span>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </motion.div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
