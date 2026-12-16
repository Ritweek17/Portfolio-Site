import { useState, useRef, useMemo, useCallback, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  User,
  GraduationCap,
  Cpu,
  FileText,
  Compass,
  Layers,
  Award,
  FolderOpen,
  ExternalLink,
  Mail,
  Phone,
  MessageSquare,
  ArrowDown,
  ArrowUpRight,
} from "lucide-react";
import { portfolioService } from "../../services/portfolioService";
import { getBrandIcon } from "../../utils/iconMap";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";
import AvatarStagePlaceholder from "../three/AvatarStagePlaceholder";
import { DEFAULT_TARGET_VECTORS } from "../../utils/avatarVectors";
import RadialMenu from "../ui/RadialMenu";
import { ClearFilingMark } from "../ui/ProjectIdentityIcons";
import { getProjectIdentityMark } from "../../utils/projectIconMap";
import HeroContextualPanel from "../ui/HeroContextualPanel";
import ProjectDrawer from "../ui/ProjectDrawer";

const MAX_HERO_PROJECTS = 6;

const SECTION_TARGETS = {
  about: "#about",
  experience: "#experience",
  projects: "#projects",
  socials: "#coding",
  contact: "#contact",
};

/**
 * Hand-drawn curved SVG connector arrows in unified 1440x820 desktop stage space.
 */
const DESKTOP_ARROW_SPECS = [
  {
    id: "about",
    swayClass: "arrow-sway-0",
    path: "M 594 374 C 556 280, 496 220, 416 186",
    accent: "M 552 292 C 516 240, 474 208, 430 192",
    head: "M 435 180 Q 425 186 414 186 Q 421 195 426 206",
  },
  {
    id: "experience",
    swayClass: "arrow-sway-1",
    path: "M 584 434 C 526 484, 462 514, 386 524",
    accent: "M 540 472 C 494 498, 444 514, 402 522",
    head: "M 404 512 Q 393 519 383 524 Q 394 529 403 536",
  },
  {
    id: "projects",
    swayClass: "arrow-sway-2",
    path: "M 846 374 C 884 280, 944 220, 1024 186",
    accent: "M 888 292 C 924 240, 966 208, 1010 192",
    head: "M 1005 180 Q 1015 186 1026 186 Q 1019 195 1014 206",
  },
  {
    id: "socials",
    swayClass: "arrow-sway-3",
    path: "M 856 434 C 914 484, 978 514, 1054 524",
    accent: "M 900 472 C 946 498, 996 514, 1038 522",
    head: "M 1036 512 Q 1047 519 1057 524 Q 1046 529 1037 536",
  },
  {
    id: "contact",
    swayClass: "arrow-sway-4",
    path: "M 922 614 C 988 634, 1054 648, 1126 654",
    accent: "M 966 628 C 1016 640, 1068 649, 1110 653",
    head: "M 1106 640 Q 1119 648 1130 654 Q 1117 660 1105 668",
  },
];

/**
 * Compact curved SVG connector arrows tailored for Tablet 900x740 stage proportions.
 */
const TABLET_ARROW_SPECS = [
  {
    id: "about",
    swayClass: "arrow-sway-0",
    path: "M 366 322 C 330 230, 274 174, 202 142",
    accent: "M 332 246 C 296 198, 256 164, 216 148",
    head: "M 220 136 Q 210 142 199 142 Q 207 151 212 162",
  },
  {
    id: "experience",
    swayClass: "arrow-sway-1",
    path: "M 342 396 C 280 436, 224 460, 152 466",
    accent: "M 304 424 C 258 448, 212 460, 168 465",
    head: "M 169 455 Q 158 462 149 466 Q 160 472 169 478",
  },
  {
    id: "projects",
    swayClass: "arrow-sway-2",
    path: "M 534 322 C 570 230, 626 174, 698 142",
    accent: "M 568 246 C 604 198, 644 164, 684 148",
    head: "M 680 136 Q 690 142 701 142 Q 693 151 688 162",
  },
  {
    id: "socials",
    swayClass: "arrow-sway-3",
    path: "M 558 396 C 620 436, 676 460, 748 466",
    accent: "M 596 424 C 642 448, 688 460, 732 465",
    head: "M 731 455 Q 742 462 751 466 Q 740 472 731 478",
  },
  {
    id: "contact",
    swayClass: "arrow-sway-4",
    path: "M 586 558 C 628 580, 674 594, 722 602",
    accent: "M 618 572 C 650 586, 682 594, 708 599",
    head: "M 704 588 Q 716 596 725 602 Q 713 608 703 615",
  },
];

const DESKTOP_PLACEMENTS = {
  about: "left-[25.5%] top-[20.5%] -translate-x-1/2 -translate-y-1/2",
  experience: "left-[18%] top-[65%] -translate-x-1/2 -translate-y-1/2 xl:left-[18.5%]",
  projects: "left-[74.5%] top-[20.5%] -translate-x-1/2 -translate-y-1/2",
  socials: "left-[82%] top-[65%] -translate-x-1/2 -translate-y-1/2 xl:left-[81.5%]",
  contact: "left-[84.5%] top-[80.5%] -translate-x-1/2 -translate-y-1/2 xl:left-[84%]",
};

const TABLET_PLACEMENTS = {
  about: "left-[18%] top-[14%] -translate-x-1/2 -translate-y-1/2",
  experience: "left-[13%] top-[67%] -translate-x-1/2 -translate-y-1/2",
  projects: "left-[82%] top-[14%] -translate-x-1/2 -translate-y-1/2",
  socials: "left-[87%] top-[67%] -translate-x-1/2 -translate-y-1/2",
  contact: "left-[87.5%] top-[82%] -translate-x-1/2 -translate-y-1/2",
};

const LABEL_TITLES = {
  about: "About",
  experience: "Experience",
  projects: "Projects",
  socials: "Socials",
  contact: "Contact",
};

function resolveStageMode(width, height) {
  if (width >= 1024 && height >= 540) return "desktop";
  if (width >= 720 && height >= 580) return "tablet";
  if (width >= 720) return "compact";
  return "mobile";
}

function Hero({ theme, onNavigate }) {
  const profile = portfolioService.getProfile();
  const mailtoHref = portfolioService.getMailtoHref();
  const projects = portfolioService.getProjects();
  const socialLinks = portfolioService.getSocialLinks();

  const [attentionTarget, setAttentionTarget] = useState(null);
  const [activePanel, setActivePanel] = useState(null);
  const [caseStudyProject, setCaseStudyProject] = useState(null);
  const [feedbackNotice, setFeedbackNotice] = useState(null);
  const [stageMode, setStageMode] = useState(() => {
    if (typeof window === "undefined") return "desktop";
    return resolveStageMode(window.innerWidth, window.innerHeight);
  });
  const [targetVectors, setTargetVectors] = useState(DEFAULT_TARGET_VECTORS);

  const heroSectionRef = useRef(null);
  const stageContainerRef = useRef(null);
  const avatarStageRef = useRef(null);
  const labelRefs = useRef({});
  const lastTriggeredRef = useRef(null);
  const noticeTimerRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDark = theme === "dark";

  // Smooth scroll exit of wordmark and avatar as visitor scrolls into About
  const { scrollY } = useScroll();
  const wordmarkY = useTransform(scrollY, [0, 520], [0, -140]);
  const wordmarkOpacity = useTransform(scrollY, [0, 420], [1, 0.12]);
  const avatarY = useTransform(scrollY, [0, 560], [0, -110]);
  const avatarOpacity = useTransform(scrollY, [120, 560], [1, 0]);

  // Measure actual Hero container width & height to choose Desktop, Tablet, Compact, or Mobile mode
  useEffect(() => {
    const updateLayoutMetrics = () => {
      const heroEl = heroSectionRef.current;
      const width = heroEl ? heroEl.clientWidth : window.innerWidth;
      const height = window.innerHeight;
      setStageMode((prev) => {
        const next = resolveStageMode(width, height);
        return prev === next ? prev : next;
      });
    };

    updateLayoutMetrics();

    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined" && heroSectionRef.current) {
      resizeObserver = new ResizeObserver(updateLayoutMetrics);
      resizeObserver.observe(heroSectionRef.current);
    }
    window.addEventListener("resize", updateLayoutMetrics, { passive: true });

    return () => {
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener("resize", updateLayoutMetrics);
    };
  }, []);

  // Coordinate avatar gaze & lean vectors directly with the rendered Hero label coordinates
  useEffect(() => {
    if (stageMode !== "desktop" && stageMode !== "tablet") {
      return undefined;
    }

    const computeVectorsFromLayout = () => {
      const stageEl = stageContainerRef.current;
      const avatarEl = avatarStageRef.current;
      if (!stageEl || !avatarEl) return;

      const stageRect = stageEl.getBoundingClientRect();
      const avatarRect = avatarEl.getBoundingClientRect();
      if (stageRect.width < 100 || avatarRect.height < 100) return;

      const eyeX = avatarRect.left + avatarRect.width * 0.5;
      const eyeY = avatarRect.top + avatarRect.height * 0.31;
      const halfW = Math.max(stageRect.width * 0.36, 180);
      const halfH = Math.max(stageRect.height * 0.34, 150);

      const nextVectors = { ...DEFAULT_TARGET_VECTORS };
      ["about", "experience", "projects", "socials", "contact"].forEach(
        (key) => {
          const el = labelRefs.current[key];
          if (!el) return;
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) return;
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          nextVectors[key] = {
            x: Number(Math.max(-1, Math.min(1, (cx - eyeX) / halfW)).toFixed(2)),
            y: Number(Math.max(-1, Math.min(1, (cy - eyeY) / halfH)).toFixed(2)),
          };
        }
      );

      setTargetVectors(nextVectors);
    };

    const rafId = window.requestAnimationFrame(computeVectorsFromLayout);
    window.addEventListener("resize", computeVectorsFromLayout, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", computeVectorsFromLayout);
    };
  }, [stageMode]);

  const showNotice = useCallback((message) => {
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    setFeedbackNotice(message);
    noticeTimerRef.current = window.setTimeout(() => setFeedbackNotice(null), 2200);
  }, []);

  const openPanelFromTrigger = useCallback((panelId, triggerKey) => {
    lastTriggeredRef.current = labelRefs.current[triggerKey] || null;
    setActivePanel(panelId);
  }, []);

  const handleAttentionChange = useCallback((target) => {
    setAttentionTarget((prev) => (prev === target ? prev : target));
  }, []);

  const handleCategoryNavigate = useCallback(
    (categoryId) => {
      const targetHref = SECTION_TARGETS[categoryId];
      if (targetHref && onNavigate) {
        handleAttentionChange(categoryId);
        onNavigate(targetHref);
      }
    },
    [handleAttentionChange, onNavigate]
  );

  // Vibrant data-driven circular radial menus (About, Experience, Projects, Socials, Contact)
  const radialMenus = useMemo(() => {
    const githubSocial = socialLinks.find((s) => s.id === "github");
    const linkedinSocial = socialLinks.find((s) => s.id === "linkedin");
    const instagramSocial = socialLinks.find((s) => s.id === "instagram");
    const codolioSocial = socialLinks.find((s) => s.id === "codolio");
    const xSocial = socialLinks.find((s) => s.id === "x");

    const heroProjects = projects.slice(0, MAX_HERO_PROJECTS);

    return {
      about: [
        {
          id: "about-intro",
          icon: User,
          tone: "dustyBlue",
          shortName: "Introduction",
          tooltip: "Introduction",
          onClick: () => onNavigate?.("#about"),
        },
        {
          id: "about-edu",
          icon: GraduationCap,
          tone: "teal",
          shortName: "Education",
          tooltip: "Education",
          onClick: () => onNavigate?.("#about-education"),
        },
        {
          id: "about-skills",
          icon: Cpu,
          tone: "violet",
          shortName: "Tech Skills",
          tooltip: "Technical Skills",
          onClick: () => onNavigate?.("#skills"),
        },
        {
          id: "about-resume",
          icon: FileText,
          tone: "emerald",
          shortName: "Resume",
          tooltip: "View Resume PDF",
          href: profile.resumeUrl,
          external: true,
        },
      ],
      experience: [
        {
          id: "exp-journey",
          icon: Compass,
          tone: "dustyBlue",
          shortName: "My Journey",
          tooltip: "My Journey Timeline",
          onClick: () => onNavigate?.("#experience-journey"),
        },
        {
          id: "exp-projects",
          icon: Layers,
          tone: "indigo",
          shortName: "Things Built",
          tooltip: "Things I've Built",
          onClick: () => onNavigate?.("#projects"),
        },
        {
          id: "exp-clearfiling",
          icon: ClearFilingMark,
          tone: "blue",
          shortName: "ClearFiling",
          tooltip: "ClearFiling Internship",
          onClick: () => onNavigate?.("#experience-clearfiling"),
        },
        {
          id: "exp-leadership",
          icon: Award,
          tone: "violet",
          shortName: "Leadership",
          tooltip: "Leadership & Activities",
          onClick: () => onNavigate?.("#leadership"),
        },
      ],
      projects: [
        ...heroProjects.map((proj) => ({
          id: `radial-proj-${proj.id}`,
          icon: getProjectIdentityMark(proj.id),
          tone: proj.radialTone || "indigo",
          shortName: proj.shortTitle || proj.title,
          tooltip: proj.shortTitle || proj.title,
          onClick: () => setCaseStudyProject(proj),
        })),
        {
          id: "radial-proj-all",
          icon: FolderOpen,
          tone: "emerald",
          shortName: "All Projects",
          tooltip: "View All Projects",
          onClick: () => onNavigate?.("#projects"),
        },
      ],
      socials: [
        ...(githubSocial?.url
          ? [
              {
                id: "social-github",
                icon: getBrandIcon("github"),
                tone: "github",
                shortName: "GitHub",
                tooltip: "GitHub",
                href: githubSocial.url,
                external: true,
              },
            ]
          : []),
        ...(linkedinSocial?.url
          ? [
              {
                id: "social-linkedin",
                icon: getBrandIcon("linkedin"),
                tone: "linkedin",
                shortName: "LinkedIn",
                tooltip: "LinkedIn",
                href: linkedinSocial.url,
                external: true,
              },
            ]
          : []),
        ...(instagramSocial?.url
          ? [
              {
                id: "social-instagram",
                icon: getBrandIcon("instagram"),
                tone: "instagram",
                shortName: "Instagram",
                tooltip: "Instagram",
                href: instagramSocial.url,
                external: true,
              },
            ]
          : []),
        ...(xSocial?.url
          ? [
              {
                id: "social-x",
                icon: getBrandIcon("x"),
                tone: "github",
                shortName: "X",
                tooltip: "X",
                href: xSocial.url,
                external: true,
              },
            ]
          : []),
        ...(codolioSocial?.url
          ? [
              {
                id: "social-codolio",
                icon: getBrandIcon("codolio"),
                tone: "codolio",
                shortName: "Codolio",
                tooltip: "Codolio",
                href: codolioSocial.url,
                external: true,
              },
            ]
          : []),
        {
          id: "social-coding",
          icon: ExternalLink,
          tone: "teal",
          shortName: "Coding Profiles",
          tooltip: "All Coding Profiles",
          onClick: () => onNavigate?.("#coding"),
        },
      ],
      contact: [
        {
          id: "contact-email",
          icon: Mail,
          tone: "dustyBlue",
          shortName: "Email",
          tooltip: profile.contact.email,
          href: mailtoHref,
          onClick: () => {
            navigator.clipboard?.writeText(profile.contact.email).catch(() => {});
            showNotice(`Email copied: ${profile.contact.email}`);
          },
        },
        {
          id: "contact-phone",
          icon: Phone,
          tone: "emerald",
          shortName: "7985444964",
          tooltip: `Call ${profile.contact.phone}`,
          href: `tel:${profile.contact.phone}`,
          onClick: () => {
            navigator.clipboard?.writeText(profile.contact.phone).catch(() => {});
            showNotice(`Phone copied: ${profile.contact.phone}`);
          },
        },
        {
          id: "contact-form",
          icon: MessageSquare,
          tone: "indigo",
          shortName: "Work Together",
          tooltip: "Contact Form",
          onClick: () => onNavigate?.("#contact"),
        },
      ],
    };
  }, [
    mailtoHref,
    onNavigate,
    profile.contact.email,
    profile.contact.phone,
    profile.resumeUrl,
    projects,
    showNotice,
    socialLinks,
  ]);

  const isArrowStage = stageMode === "desktop" || stageMode === "tablet";
  const isTabletStage = stageMode === "tablet";
  const activeSpecs = isTabletStage ? TABLET_ARROW_SPECS : DESKTOP_ARROW_SPECS;
  const activePlacements = isTabletStage ? TABLET_PLACEMENTS : DESKTOP_PLACEMENTS;
  const maskId = isTabletStage ? "ritweekTabletArrowCutout" : "ritweekDesktopArrowCutout";
  const gradId = isTabletStage ? "ritweekTabletSvgGrad" : "ritweekDesktopSvgGrad";
  const shadowId = isTabletStage ? "ritweekTabletWordmarkShadow" : "ritweekDesktopWordmarkShadow";

  return (
    <section ref={heroSectionRef} id="home" className="relative z-10 overflow-hidden">
      {/* Semantic Single Page H1 */}
      <h1 className="sr-only">
        {profile.fullName} — {profile.role}
      </h1>

      {/* Responsive Hero Container */}
      <div
        className={
          isArrowStage
            ? "relative mx-auto flex min-h-[640px] max-w-[1440px] flex-col justify-end px-0 pt-16 pb-0 lg:h-[100svh] lg:max-h-[940px] lg:min-h-[660px]"
            : "relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col items-center justify-center px-4 pt-20 pb-10 sm:px-8 sm:pt-24 sm:pb-12"
        }
      >
        {/* DESKTOP & TABLET: Unified Aspect-Locked Stage with Illustrated Arrow Navigation */}
        {isArrowStage ? (
          <div
            ref={stageContainerRef}
            className={
              isTabletStage
                ? "pointer-events-none relative mx-auto my-auto aspect-[900/740] w-full max-w-[min(900px,calc((100svh-5rem)*900/740))] max-h-full"
                : "pointer-events-none relative mx-auto mt-auto aspect-[1440/820] w-full max-w-[min(1440px,calc((100svh-4.5rem)*1440/820))] max-h-full"
            }
          >
            {/* Wordmark + Interactive Illustrated Arrows SVG */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: wordmarkY, opacity: wordmarkOpacity }}
              className="absolute inset-0 z-[14]"
            >
              <svg
                viewBox={isTabletStage ? "0 0 900 740" : "0 0 1440 820"}
                preserveAspectRatio="xMidYMid meet"
                className="h-full w-full overflow-visible"
              >
                <defs>
                  <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                    {isDark ? (
                      <>
                        <stop offset="0%" stopColor="#EBF3FF" stopOpacity="0.94" />
                        <stop offset="62%" stopColor="#C2D6F4" stopOpacity="0.68" />
                        <stop offset="100%" stopColor="#94B2DC" stopOpacity="0.38" />
                      </>
                    ) : (
                      <>
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                        <stop offset="58%" stopColor="#EFF7FF" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#D3E8FA" stopOpacity="0.64" />
                      </>
                    )}
                  </linearGradient>

                  <filter id={shadowId} x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow
                      dx="0"
                      dy="10"
                      stdDeviation="15"
                      floodColor={isDark ? "#030812" : "#183B5E"}
                      floodOpacity={isDark ? "0.45" : "0.26"}
                    />
                  </filter>

                  <mask id={maskId} maskUnits="userSpaceOnUse">
                    <rect
                      x="0"
                      y="0"
                      width={isTabletStage ? 900 : 1440}
                      height={isTabletStage ? 740 : 820}
                      fill="white"
                    />
                    {activeSpecs.map((spec) => (
                      <g key={`mask-${spec.id}`}>
                        <path
                          d={spec.path}
                          fill="none"
                          stroke="black"
                          strokeWidth={isTabletStage ? "12" : "15"}
                          strokeLinecap="round"
                        />
                        <path
                          d={spec.head}
                          fill="none"
                          stroke="black"
                          strokeWidth={isTabletStage ? "11" : "14"}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                    ))}
                  </mask>
                </defs>

                {/* RITWEEK Display Wordmark */}
                <text
                  x={isTabletStage ? "450" : "720"}
                  y={isTabletStage ? "340" : "492"}
                  textAnchor="middle"
                  textLength={isTabletStage ? "824" : "1290"}
                  lengthAdjust="spacingAndGlyphs"
                  fill={`url(#${gradId})`}
                  mask={`url(#${maskId})`}
                  filter={`url(#${shadowId})`}
                  style={{
                    fontFamily: "var(--font-wordmark-condensed)",
                    fontSize: isTabletStage ? "226px" : "356px",
                    fontWeight: 800,
                    letterSpacing: "0.014em",
                    fontSynthesis: "none",
                  }}
                >
                  {profile.brandWordmark}
                </text>

                {/* Interactive Hand-Drawn Arrows (clickable + hover/focus gaze trigger) */}
                {activeSpecs.map((spec) => {
                  const isHighlighted = attentionTarget === spec.id;
                  const labelText = `Navigate to ${LABEL_TITLES[spec.id] || spec.id}`;

                  return (
                    <g
                      key={spec.id}
                      role="button"
                      tabIndex={0}
                      aria-label={labelText}
                      onMouseEnter={() => handleAttentionChange(spec.id)}
                      onMouseLeave={() => handleAttentionChange(null)}
                      onFocus={() => handleAttentionChange(spec.id)}
                      onBlur={() => handleAttentionChange(null)}
                      onClick={() => handleCategoryNavigate(spec.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          handleCategoryNavigate(spec.id);
                        }
                      }}
                      className={`${spec.swayClass} pointer-events-auto cursor-pointer transition-opacity duration-200 focus:outline-none`}
                      style={{ opacity: isHighlighted ? 1 : 0.92 }}
                    >
                      {/* Wide transparent hit area for comfortable arrow clicking */}
                      <path
                        d={spec.path}
                        fill="none"
                        stroke="transparent"
                        strokeWidth="30"
                        strokeLinecap="round"
                      />
                      <path
                        d={spec.head}
                        fill="none"
                        stroke="transparent"
                        strokeWidth="26"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <path
                        d={spec.path}
                        fill="none"
                        stroke="var(--arrow-stroke)"
                        strokeWidth={isHighlighted ? "3.5" : "2.8"}
                        strokeLinecap="round"
                        className="hero-arrow-draw"
                      />
                      <path
                        d={spec.accent}
                        fill="none"
                        stroke="var(--arrow-stroke)"
                        strokeWidth={isHighlighted ? "1.35" : "1.0"}
                        strokeOpacity="0.4"
                        strokeLinecap="round"
                      />
                      <path
                        d={spec.head}
                        fill="none"
                        stroke="var(--arrow-stroke)"
                        strokeWidth={isHighlighted ? "3.5" : "2.8"}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  );
                })}
              </svg>
            </motion.div>

            {/* Foreground 2D Illustrated Avatar with Full Upper-Body Lean & Eye Tracking */}
            <motion.div
              ref={avatarStageRef}
              style={prefersReducedMotion ? undefined : { y: avatarY, opacity: avatarOpacity }}
              className="absolute inset-x-0 bottom-0 z-20 flex h-full items-end justify-center"
            >
              <AvatarStagePlaceholder
                attentionTarget={attentionTarget || activePanel}
                targetVectors={isArrowStage ? targetVectors : DEFAULT_TARGET_VECTORS}
                heroRef={heroSectionRef}
                stageMode={stageMode}
                className={isTabletStage ? "h-[68%] w-[56%]" : "h-[73%] w-[41.5%]"}
              />
            </motion.div>

            {/* Handwritten Category Labels + Circular Radial Menus */}
            <div className="pointer-events-none absolute inset-0 z-30">
              {["about", "experience", "projects", "socials", "contact"].map((id) => (
                <div key={id} className={`absolute ${activePlacements[id]}`}>
                  <RadialMenu
                    id={id}
                    label={LABEL_TITLES[id]}
                    ariaLabel={`${LABEL_TITLES[id]} — navigate or open menu`}
                    isSecondary={id === "contact"}
                    isCompact={isTabletStage}
                    items={radialMenus[id]}
                    onAttentionChange={handleAttentionChange}
                    onPrimaryNavigate={handleCategoryNavigate}
                    onMobileOpen={(targetId) => openPanelFromTrigger(targetId, targetId)}
                    triggerRefCallback={(el) => {
                      labelRefs.current[id] = el;
                    }}
                  />
                </div>
              ))}

            </div>
          </div>
        ) : (
          /* MOBILE & CRAMPED VIEWPORT (< 720px or < 580px height) */
          <>
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { y: wordmarkY, opacity: wordmarkOpacity }}
              className="pointer-events-none relative z-[14] w-full select-none text-center"
            >
              <span
                className="hero-wordmark-text block font-wordmark text-[clamp(3.6rem,20vw,9.2rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.01em]"
                style={{ fontSynthesis: "none" }}
              >
                {profile.brandWordmark}
              </span>
              <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink/85">
                {profile.role}
              </p>
            </motion.div>

            {/* Foreground 2D Illustrated Avatar anchored closely below Title */}
            <motion.div
              ref={avatarStageRef}
              style={prefersReducedMotion ? undefined : { y: avatarY, opacity: avatarOpacity }}
              className="relative z-20 -mt-3 flex flex-col items-center sm:-mt-4"
            >
              <AvatarStagePlaceholder
                attentionTarget={attentionTarget || activePanel}
                targetVectors={DEFAULT_TARGET_VECTORS}
                heroRef={heroSectionRef}
                stageMode={stageMode}
                className="h-[280px] w-[280px] sm:h-[324px] sm:w-[324px]"
              />

              {/* Mobile & Compact: clean CTAs right below avatar (Title -> Avatar -> CTAs) */}
              <div className="relative z-30 mt-3 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate?.("#projects")}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-hairline-strong px-5 py-2.5 text-xs font-semibold text-ink shadow-[var(--shadow-card)] backdrop-blur-md transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-accent"
                  style={{ backgroundColor: "var(--surface-nav)" }}
                >
                  <span>Explore Work</span>
                  <ArrowDown size={14} />
                </button>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-hairline px-5 py-2.5 text-xs font-medium text-ink backdrop-blur-md transition-colors hover:border-hairline-strong hover:text-accent"
                  style={{ backgroundColor: "var(--surface-panel)" }}
                >
                  <span>Resume</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </div>

      {/* Subtle Copy / Feedback Toast */}
      {feedbackNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-full border border-hairline px-4 py-2 font-mono text-xs text-ink shadow-xl backdrop-blur-md"
          style={{ backgroundColor: "var(--surface-panel)" }}
        >
          {feedbackNotice}
        </div>
      )}

      {/* Contextual Floating Panels (Desktop) / Bottom Sheets (Mobile) */}
      <HeroContextualPanel
        activePanel={activePanel}
        onClose={() => {
          setActivePanel(null);
          handleAttentionChange(null);
        }}
        onOpenCaseStudy={(project) => setCaseStudyProject(project)}
        onNavigate={onNavigate}
        returnFocusRef={lastTriggeredRef}
      />

      {/* Project Case Study Drawer */}
      <ProjectDrawer
        project={caseStudyProject}
        onClose={() => setCaseStudyProject(null)}
      />
    </section>
  );
}

export default Hero;
