import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight, Copy, Check, Mail, Phone, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { portfolioService } from "../../services/portfolioService";
import { getBrandIcon } from "../../utils/iconMap";
import { getProjectIdentityMark } from "../../utils/projectIconMap";
import Badge from "./Badge";
import Button from "./Button";
import { cn } from "../../utils/cn";

const PANEL_META = {
  about: { eyebrow: "Profile", title: "About Ritweek" },
  projects: { eyebrow: "Selected Work", title: "Projects" },
  socials: { eyebrow: "Profiles", title: "Socials & Coding" },
  contact: { eyebrow: "Direct Reach", title: "Contact" },
  experience: { eyebrow: "Background", title: "Experience & Leadership" },
};

const DESKTOP_PANEL_PLACEMENT = {
  about: "lg:left-8 lg:top-20",
  contact: "lg:left-8 lg:top-44",
  projects: "lg:right-8 lg:top-20",
  socials: "lg:right-8 lg:top-44",
  experience: "lg:right-8 lg:bottom-8",
};

function HeroContextualPanel({
  activePanel,
  onClose,
  onOpenCaseStudy,
  onNavigate,
  returnFocusRef,
}) {
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [copiedField, setCopiedField] = useState(null);

  const profile = portfolioService.getProfile();
  const mailtoHref = portfolioService.getMailtoHref();
  const projects = portfolioService.getProjects();
  const experience = portfolioService.getExperience();
  const leadership = portfolioService.getLeadership();
  const education = portfolioService.getEducation();
  const { categories: skillCategories } = portfolioService.getSkills();
  const codingProfiles = portfolioService.getCodingProfiles();
  const socialLinks = portfolioService.getSocialLinks();

  useEffect(() => {
    if (!activePanel) return undefined;

    const returnTarget = returnFocusRef?.current;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (returnTarget && typeof returnTarget.focus === "function") {
        returnTarget.focus();
      }
    };
  }, [activePanel, onClose, returnFocusRef]);

  const handleCopy = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback noop if clipboard unavailable
    }
  };

  const handleJump = (selector) => {
    onClose();
    if (onNavigate) {
      window.setTimeout(() => onNavigate(selector), 80);
    }
  };

  const meta = activePanel ? PANEL_META[activePanel] : null;
  const placementClass = activePanel ? DESKTOP_PANEL_PLACEMENT[activePanel] : "";

  return (
    <AnimatePresence>
      {activePanel && meta && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center lg:block"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hero-contextual-panel-title"
        >
          <motion.div
            className="fixed inset-0"
            style={{ backgroundColor: "var(--surface-backdrop)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            data-lenis-prevent
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "theme-surface-transition relative z-10 flex max-h-[82dvh] w-full flex-col overflow-y-auto rounded-t-3xl border border-hairline p-5 shadow-2xl backdrop-blur-xl sm:p-6 lg:fixed lg:max-h-[74vh] lg:w-[400px] lg:rounded-2xl",
              placementClass
            )}
            style={{ backgroundColor: "var(--surface-panel)" }}
          >
            <div
              aria-hidden="true"
              className="mx-auto mb-3 h-1 w-10 rounded-full bg-hairline-strong lg:hidden"
            />

            <div className="flex items-start justify-between gap-3 border-b border-hairline pb-3.5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {meta.eyebrow}
                </p>
                <h2
                  id="hero-contextual-panel-title"
                  className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl"
                >
                  {meta.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={`Close ${meta.title} panel`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-elevated text-ink hover:border-hairline-strong hover:text-accent transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm">
              {/* PROJECTS */}
              {activePanel === "projects" && (
                <>
                  <div className="space-y-3">
                    {projects.map((project) => {
                      const ProjectMark = getProjectIdentityMark(project.id);
                      return (
                      <div
                        key={project.id}
                        className="rounded-xl border border-hairline bg-elevated/85 p-3.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-hairline bg-canvas text-accent">
                              <ProjectMark className="h-3.5 w-3.5" />
                            </span>
                            <h3 className="font-semibold text-ink">{project.title}</h3>
                          </div>
                          {project.isClientWork && (
                            <Badge tone="sage" mono className="shrink-0">
                              Client
                            </Badge>
                          )}
                        </div>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                          {project.description}
                        </p>
                        <p className="mt-2 font-mono text-[11px] text-accent">
                          {project.tech.slice(0, 4).join(" · ")}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-hairline pt-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenCaseStudy?.(project);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-contrast px-2.5 py-1.5 text-xs font-medium text-on-contrast hover:opacity-90 cursor-pointer"
                          >
                            <Layers size={12} />
                            <span>Case Study</span>
                          </button>
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-hairline px-2.5 py-1.5 text-xs font-medium text-ink hover:border-accent hover:text-accent"
                          >
                            <span>Demo</span>
                            <ArrowUpRight size={12} />
                          </a>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-hairline px-2.5 py-1.5 text-xs font-medium text-ink hover:border-accent hover:text-accent"
                          >
                            <FaGithub className="text-xs" />
                            <span>Code</span>
                          </a>
                        </div>
                      </div>
                      );
                    })}
                  </div>
                  <div className="border-t border-hairline pt-3">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      className="w-full"
                      onClick={() => handleJump("#projects")}
                    >
                      <span>View All Projects</span>
                      <ArrowUpRight size={14} />
                    </Button>
                  </div>
                </>
              )}

              {/* ABOUT */}
              {activePanel === "about" && (
                <>
                  <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {profile.heroIntro}
                  </p>
                  <div className="rounded-xl border border-hairline bg-elevated/85 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                      Education
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      {education[0]?.institution}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {education[0]?.degree} · {education[0]?.period}
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {profile.stats.map((stat) => (
                      <div
                        key={stat.id}
                        className="rounded-xl border border-hairline bg-elevated/85 p-2.5 text-center"
                      >
                        <p className="font-display text-lg font-bold text-ink">
                          {stat.value}
                        </p>
                        <p className="text-[10px] text-ink-muted">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                      Skills
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {skillCategories
                        .flatMap((cat) => cat.skills)
                        .slice(0, 10)
                        .map((skill) => {
                          const label = typeof skill === "string" ? skill : skill.name;
                          return (
                            <Badge key={label} tone="neutral">
                              {label}
                            </Badge>
                          );
                        })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-hairline pt-3">
                    <a
                      href={profile.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-ink"
                    >
                      <span>View Resume PDF</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => handleJump("#about")}
                    >
                      <span>View Full About</span>
                      <ArrowUpRight size={14} />
                    </Button>
                  </div>
                </>
              )}

              {/* SOCIALS */}
              {activePanel === "socials" && (
                <>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {socialLinks
                      .filter((item) => item.showInSocialRadial)
                      .map((social) => {
                        const Icon = getBrandIcon(social.iconKey);
                        if (!social.url) {
                          return (
                            <div
                              key={social.id}
                              className="flex items-center justify-between rounded-xl border border-dashed border-hairline bg-elevated/50 px-3 py-2.5 text-xs text-ink-muted"
                            >
                              <span className="inline-flex items-center gap-2">
                                <Icon className="text-sm" />
                                <span>{social.name}</span>
                              </span>
                              <span className="font-mono text-[10px]">Pending</span>
                            </div>
                          );
                        }
                        return (
                          <a
                            key={social.id}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between rounded-xl border border-hairline bg-elevated/85 px-3 py-2.5 text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors"
                          >
                            <span className="inline-flex items-center gap-2">
                              <Icon className="text-sm" />
                              <span>{social.name}</span>
                            </span>
                            <ArrowUpRight size={13} />
                          </a>
                        );
                      })}
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                      Coding Profiles ({profile.codingAchievements.total} Solved)
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      {codingProfiles.map((cp) => {
                        const Icon = getBrandIcon(cp.iconKey);
                        return (
                          <a
                            key={cp.id}
                            href={cp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 rounded-lg border border-hairline bg-elevated/70 px-2.5 py-2 text-xs text-ink hover:border-accent hover:text-accent transition-colors"
                          >
                            <Icon className="shrink-0 text-sm" />
                            <span className="truncate">{cp.name}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {/* CONTACT */}
              {activePanel === "contact" && (
                <>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {profile.contact.description}
                  </p>
                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-hairline bg-elevated/85 p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                        Email
                      </p>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <a
                          href={mailtoHref}
                          className="truncate text-sm font-semibold text-ink hover:text-accent"
                        >
                          {profile.contact.email}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy("email", profile.contact.email)}
                          aria-label={copiedField === "email" ? "Email copied" : "Copy email"}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-hairline bg-canvas text-ink hover:border-accent hover:text-accent cursor-pointer"
                        >
                          {copiedField === "email" ? <Check size={14} /> : <Copy size={14} />}
                        </button>
                      </div>
                    </div>

                    <div className="rounded-xl border border-hairline bg-elevated/85 p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                        Phone
                      </p>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <a
                          href={`tel:${profile.contact.phone}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent"
                        >
                          <Phone size={14} aria-hidden="true" />
                          <span>{profile.contact.phone}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy("phone", profile.contact.phone)}
                          aria-label={copiedField === "phone" ? "Phone copied" : "Copy phone number"}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-hairline bg-canvas text-ink hover:border-accent hover:text-accent cursor-pointer"
                        >
                          {copiedField === "phone" ? <Check size={14} /> : <Copy size={14} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {socialLinks
                      .filter((s) => s.url && s.id !== "email")
                      .map((social) => {
                        const Icon = getBrandIcon(social.iconKey);
                        return (
                          <a
                            key={social.id}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-elevated/85 px-3 py-1.5 text-xs font-medium text-ink hover:border-accent hover:text-accent"
                          >
                            <Icon className="text-xs" />
                            <span>{social.name}</span>
                          </a>
                        );
                      })}
                  </div>

                  <div className="flex gap-2 border-t border-hairline pt-3">
                    <Button
                      as="a"
                      href={mailtoHref}
                      variant="primary"
                      size="sm"
                      className="flex-1"
                    >
                      <Mail size={14} />
                      <span>Email Now</span>
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleJump("#contact")}
                    >
                      <span>View Contact</span>
                      <ArrowUpRight size={14} />
                    </Button>
                  </div>
                </>
              )}

              {/* EXPERIENCE & LEADERSHIP */}
              {activePanel === "experience" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: "My Journey", target: "#experience-journey" },
                      { label: "ClearFiling", target: "#experience-clearfiling" },
                      { label: "Things Built", target: "#projects" },
                      { label: "Leadership", target: "#leadership" },
                    ].map((jump) => (
                      <button
                        key={jump.target}
                        type="button"
                        onClick={() => handleJump(jump.target)}
                        className="flex items-center justify-between rounded-xl border border-hairline bg-elevated/85 px-3 py-2 text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
                      >
                        <span>{jump.label}</span>
                        <ArrowUpRight size={12} />
                      </button>
                    ))}
                  </div>
                  {experience.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-hairline bg-elevated/85 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                          {item.type}
                        </span>
                        <span className="text-[11px] text-ink-muted">{item.period}</span>
                      </div>
                      <h3 className="mt-1 font-semibold text-ink">
                        {item.role} — {item.organization}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {item.summary}
                      </p>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-ink"
                        >
                          <span>Verified Link</span>
                          <ArrowUpRight size={12} />
                        </a>
                      )}
                    </div>
                  ))}

                  <div className="border-t border-hairline pt-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                      Leadership &amp; Extracurricular
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {leadership.map((item) => (
                        <li
                          key={item.id}
                          className="rounded-lg border border-hairline bg-elevated/70 px-3 py-2 text-xs text-ink"
                        >
                          <span className="font-semibold">{item.role}</span>{" "}
                          <span className="text-ink-muted">— {item.organization}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default HeroContextualPanel;
