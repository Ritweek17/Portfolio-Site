import { cn } from "../../utils/cn";

function PanelCard({ className, variant = "default", children, style, ...props }) {
  return (
    <div
      className={cn(
        "theme-surface-transition rounded-2xl border backdrop-blur-md",
        variant === "contrast"
          ? "bg-contrast/95 text-on-contrast border-contrast shadow-[var(--shadow-stage)]"
          : "text-ink border-hairline shadow-[var(--shadow-card)]",
        className
      )}
      style={
        variant === "contrast"
          ? style
          : { backgroundColor: "var(--surface-panel)", ...style }
      }
      {...props}
    >
      {children}
    </div>
  );
}

export default PanelCard;
