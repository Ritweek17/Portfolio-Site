import { motion, useScroll, useTransform } from "framer-motion";
import envDayImg from "../../assets/optimized/env-day.jpg";
import envNightImg from "../../assets/optimized/env-night.jpg";

/**
 * Persistent Continuous Illustrated World (Fixed Background Foundation)
 *
 * Remains fixed behind the entire portfolio so Hero, About, Skills, Projects,
 * Coding Profiles, Certifications, and Contact all share one continuous landscape
 * without seams, repeated images, or scroll-jacking.
 */
export function CinematicEnvironment({ theme }) {
  const isDark = theme === "dark";
  const { scrollY } = useScroll();

  // Gently increase atmospheric scrim opacity once user scrolls past Hero into reading sections
  const readingScrimOpacity = useTransform(scrollY, [200, 720], [0, 1]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Daylight Illustrated Scene */}
      <img
        src={envDayImg}
        alt=""
        width={1376}
        height={768}
        decoding="async"
        fetchPriority={isDark ? "low" : "high"}
        className="absolute inset-0 h-full w-full object-cover object-bottom transition-opacity duration-500 ease-out"
        style={{ opacity: isDark ? 0 : 1 }}
      />

      {/* Nighttime Illustrated Scene (exact matched location) */}
      <img
        src={envNightImg}
        alt=""
        width={1376}
        height={768}
        decoding="async"
        fetchPriority={isDark ? "high" : "low"}
        className="absolute inset-0 h-full w-full object-cover object-bottom transition-opacity duration-500 ease-out"
        style={{ opacity: isDark ? 1 : 0 }}
      />

      {/* Subtle top scrim for architectural header contrast over leaves & sky */}
      <div
        className="absolute inset-x-0 top-0 h-28"
        style={{
          background: isDark
            ? "linear-gradient(180deg, rgba(6, 12, 24, 0.52) 0%, transparent 100%)"
            : "linear-gradient(180deg, rgba(244, 248, 252, 0.62) 0%, transparent 100%)",
        }}
      />

      {/* Scroll-driven soft atmospheric overlay for high text legibility over the continuous world */}
      <motion.div
        className="theme-surface-transition absolute inset-0"
        style={{
          opacity: readingScrimOpacity,
          background: isDark
            ? "linear-gradient(180deg, rgba(9, 15, 27, 0.62) 0%, rgba(9, 15, 27, 0.72) 100%)"
            : "linear-gradient(180deg, rgba(240, 244, 241, 0.58) 0%, rgba(240, 244, 241, 0.68) 100%)",
        }}
      />
    </div>
  );
}

export default CinematicEnvironment;
