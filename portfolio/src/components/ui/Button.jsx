import { cn } from "../../utils/cn";

const variantClasses = {
  primary:
    "bg-contrast text-on-contrast border border-contrast hover:opacity-90",
  secondary:
    "bg-elevated text-ink border border-hairline-strong hover:border-accent hover:bg-muted",
  accent:
    "bg-accent text-on-contrast border border-accent hover:opacity-90",
  ghost:
    "bg-transparent text-ink border border-transparent hover:bg-muted",
  contrastOutline:
    "bg-transparent text-on-contrast border border-on-contrast/30 hover:border-on-contrast hover:bg-on-contrast/10",
};

const sizeClasses = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-sm",
};

function Button({
  as = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) {
  const Component = as;

  return (
    <Component
      className={cn(
        "theme-surface-transition inline-flex items-center justify-center gap-2 rounded-xl font-medium tracking-wide cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export default Button;
