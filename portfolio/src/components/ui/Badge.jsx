import { cn } from "../../utils/cn";

const toneClasses = {
  neutral: "bg-muted text-ink border-hairline",
  accent: "bg-accent/15 text-accent border-accent/30",
  sage: "bg-sage/15 text-sage border-sage/30",
  contrast: "bg-contrast text-on-contrast border-contrast",
};

function Badge({ tone = "neutral", mono = false, className, children }) {
  return (
    <span
      className={cn(
        "theme-surface-transition inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        mono && "font-mono tracking-tight",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
