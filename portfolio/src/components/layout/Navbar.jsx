import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowUpRight, Mail, FileText, User, FolderKanban, Briefcase, Code2, Send } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioService } from "../../services/portfolioService";
import { useActiveSection } from "../../hooks/useActiveSection";
import { getBrandIcon } from "../../utils/iconMap";
import { getToneStyle } from "../../utils/radialTones";
import AmbientAudioController from "../ui/AmbientAudioController";
import ThemeCapsuleToggle from "../ui/ThemeCapsuleToggle";
import { cn } from "../../utils/cn";

const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "leadership",
  "coding",
  "certifications",
  "contact",
];

const MOBILE_NAV_ICONS = {
  about: User,
  projects: FolderKanban,
  experience: Briefcase,
  coding: Code2,
  contact: Send,
};

function Navbar({ theme, onToggleTheme, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);

  const profile = portfolioService.getProfile();
  const mailtoHref = portfolioService.getMailtoHref();
  const socialLinks = portfolioService.getSocialLinks();
  const { primary: navItems } = portfolioService.getNavigation();
  const activeSection = useActiveSection(SECTION_IDS);

  const isDark = theme === "dark";

  // Transition header from transparent over Hero to slim frosted bar beyond ~40px scroll
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const handleScroll = () => {
      setIsScrolled((window.scrollY || window.pageYOffset || 0) > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background page scrolling & bind Escape / outside click while mobile drawer is open
  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [isOpen]);

  const handleNavClick = (event, href) => {
    if (onNavigate && href.startsWith("#")) {
      event.preventDefault();
      onNavigate(href);
    }
    setIsOpen(false);
  };

  const quickCircularActions = [
    ...socialLinks
      .filter((item) => item.url && (item.id === "github" || item.id === "linkedin"))
      .map((item) => ({
        id: `mobile-quick-${item.id}`,
        label: item.name,
        href: item.url,
        icon: getBrandIcon(item.iconKey),
        tone: item.id === "github" ? "github" : "linkedin",
        external: true,
      })),
    {
      id: "mobile-quick-email",
      label: "Email",
      href: mailtoHref,
      icon: Mail,
      tone: "dustyBlue",
      external: false,
    },
    {
      id: "mobile-quick-resume",
      label: "Resume",
      href: profile.resumeUrl,
      icon: FileText,
      tone: "emerald",
      external: true,
    },
  ];

  const heroShadowClass = !isScrolled && !isOpen
    ? isDark
      ? "[text-shadow:0_1px_10px_rgba(4,8,18,0.68)]"
      : "[text-shadow:0_1px_10px_rgba(255,255,255,0.75)]"
    : "";

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300",
        isScrolled || isOpen
          ? "border-hairline shadow-sm backdrop-blur-md"
          : "border-transparent bg-transparent"
      )}
      style={
        isScrolled || isOpen
          ? { backgroundColor: "var(--surface-nav)" }
          : undefined
      }
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        {/* Left: Minimal Architectural Brand Anchor */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          aria-label="RITWEEK — return to top"
          className={cn(
            "inline-flex shrink-0 items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:text-accent sm:text-[13px]",
            heroShadowClass
          )}
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>{profile.brandWordmark}</span>
        </a>

        {/* Center: Desktop & Tablet Navigation Links (>= 768px) */}
        <ul className="hidden items-center gap-6 md:flex lg:gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative inline-flex items-center py-1.5 text-[13px] font-medium tracking-wide transition-colors duration-200",
                    heroShadowClass,
                    isActive
                      ? "text-ink"
                      : isScrolled
                        ? "text-ink-muted hover:text-ink"
                        : isDark
                          ? "text-ink/80 hover:text-ink"
                          : "text-ink/85 hover:text-ink"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full bg-accent"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Monochrome Theme Toggle + Sound Control + Mobile Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <ThemeCapsuleToggle isDark={isDark} onToggle={onToggleTheme} />

          <AmbientAudioController />

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-elevated/75 text-ink transition-colors hover:border-hairline-strong hover:text-accent md:hidden cursor-pointer"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Full-Width Accessible Mobile Navigation Drawer (< 768px) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-hairline px-5 pb-6 pt-4 shadow-2xl backdrop-blur-xl md:hidden"
            style={{ backgroundColor: "var(--surface-panel)" }}
          >
            <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Navigation
            </p>
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                const NavIcon = MOBILE_NAV_ICONS[item.id] || ArrowUpRight;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "border border-hairline bg-elevated text-ink"
                          : "text-ink-muted hover:bg-elevated/60 hover:text-ink"
                      )}
                    >
                      <span className="inline-flex items-center gap-3">
                        <NavIcon
                          size={16}
                          className={isActive ? "text-accent" : "text-ink-muted"}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight
                        size={14}
                        className={isActive ? "text-accent" : "opacity-45"}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-hairline px-2 pt-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                Quick Links
              </span>
              <div className="flex items-center gap-2">
                {quickCircularActions.map((action) => {
                  const Icon = action.icon;
                  const tone = getToneStyle(action.tone);
                  return (
                    <a
                      key={action.id}
                      href={action.href}
                      target={action.external ? "_blank" : undefined}
                      rel={action.external ? "noopener noreferrer" : undefined}
                      aria-label={action.label}
                      title={action.label}
                      onClick={() => setIsOpen(false)}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-transform hover:scale-105"
                      style={{
                        background: tone.surface,
                        borderColor: tone.border,
                        color: tone.ink,
                      }}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
