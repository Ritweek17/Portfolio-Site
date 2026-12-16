import { useEffect, useState } from "react";

const DEFAULT_SECTION_MAP = {
  home: "home",
  about: "about",
  skills: "about",
  projects: "projects",
  experience: "experience",
  leadership: "experience",
  coding: "coding",
  certifications: "coding",
  contact: "contact",
};

/**
 * Deterministically tracks active page section by scroll offset and maps sub-sections
 * (Skills, Leadership, Certifications) to their corresponding primary navbar link.
 */
export function useActiveSection(sectionIds, sectionGroupMap = DEFAULT_SECTION_MAP) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || "home");

  useEffect(() => {
    if (typeof window === "undefined" || sectionIds.length === 0) return undefined;

    let rafId = 0;

    const resolveActive = () => {
      rafId = 0;
      const scrollTop = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      if (scrollTop + winHeight >= docHeight - 40) {
        const lastId = sectionIds[sectionIds.length - 1];
        setActiveSection(sectionGroupMap[lastId] || lastId);
        return;
      }

      const probeOffset = Math.min(220, winHeight * 0.3);
      let current = sectionIds[0] || "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeOffset) {
          current = sectionGroupMap[id] || id;
        }
      }

      setActiveSection(current);
    };

    const scheduleCheck = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(resolveActive);
      }
    };

    resolveActive();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, [sectionIds, sectionGroupMap]);

  return activeSection;
}
