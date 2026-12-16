import { useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";

/**
 * Manages Lenis smooth scrolling cleanly while respecting prefers-reduced-motion
 * and providing an anchor scroll helper so CSS scroll-behavior never conflicts.
 */
export function useLenisScroll(disabled = false) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (disabled || typeof window === "undefined") return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [disabled]);

  const scrollToSection = useCallback(
    (target) => {
      if (typeof document === "undefined") return;

      if (target === "#home") {
        if (lenisRef.current && !disabled) {
          lenisRef.current.scrollTo(0, { duration: 0.72, force: true });
        } else {
          window.scrollTo({ top: 0, behavior: disabled ? "auto" : "smooth" });
        }
        return;
      }

      const element =
        typeof target === "string"
          ? document.querySelector(target)
          : target;
      if (!element) return;

      if (lenisRef.current && !disabled) {
        lenisRef.current.scrollTo(element, {
          offset: -76,
          duration: 0.72,
          force: true,
        });
      } else {
        element.scrollIntoView({ behavior: disabled ? "auto" : "smooth" });
      }
    },
    [disabled]
  );

  return { scrollToSection };
}
