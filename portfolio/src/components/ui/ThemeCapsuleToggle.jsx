import { Sun, Moon } from "lucide-react";
import { cn } from "../../utils/cn";

/**
 * Clean Monochrome Capsule Theme Toggle
 *
 * - Light mode: off-white surface with crisp dark obsidian thumb & Sun glyph.
 * - Dark mode: deep charcoal surface with warm off-white thumb & Moon glyph.
 */
function ThemeCapsuleToggle({ isDark, onToggle, className }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to Daylight theme" : "Switch to Nighttime theme"}
      aria-pressed={isDark}
      title={isDark ? "Switch to Light mode" : "Switch to Dark mode"}
      className={cn(
        "group relative inline-flex h-8 w-[58px] shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-[background-color,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        isDark
          ? "border-[#F0EAE0]/22 bg-[#151D29] hover:border-[#F0EAE0]/40"
          : "border-[#151D29]/20 bg-[#F7F6F3] hover:border-[#151D29]/40",
        className
      )}
    >
      {/* Track background glyphs */}
      <span className="pointer-events-none flex w-full items-center justify-between px-1.5">
        <Moon
          size={11}
          aria-hidden="true"
          className={cn(
            "transition-opacity duration-200",
            isDark ? "opacity-0" : "text-[#151D29]/45 opacity-100"
          )}
        />
        <Sun
          size={11}
          aria-hidden="true"
          className={cn(
            "transition-opacity duration-200",
            isDark ? "text-[#F0EAE0]/45 opacity-100" : "opacity-0"
          )}
        />
      </span>

      {/* Sliding Monochrome Thumb */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-1 flex h-6 w-6 items-center justify-center rounded-full shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isDark
            ? "translate-x-0 bg-[#F0EAE0] text-[#151D29]"
            : "translate-x-[26px] bg-[#151D29] text-[#F7F6F3]"
        )}
      >
        {isDark ? <Moon size={12} strokeWidth={2.2} /> : <Sun size={12} strokeWidth={2.2} />}
      </span>
    </button>
  );
}

export default ThemeCapsuleToggle;
