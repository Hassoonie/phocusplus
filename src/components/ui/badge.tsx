import type { HTMLAttributes } from "react";

type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "teal"
  | "blue"
  | "bronze"
  | "silver"
  | "gold"
  | "platinum";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: "sm" | "md";
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-bg-surface text-text-secondary border-border-default",
  success: "bg-success/8 text-success border-success/15",
  warning: "bg-warning/8 text-warning border-warning/15",
  error: "bg-error/8 text-error border-error/15",
  teal: "bg-accent-primary/8 text-accent-primary border-accent-primary/15",
  blue: "bg-brand-blue/8 text-brand-blue border-brand-blue/15",
  bronze: "bg-tier-bronze/8 text-tier-bronze border-tier-bronze/15",
  silver: "bg-tier-silver/8 text-tier-silver border-tier-silver/15",
  gold: "bg-tier-gold/8 text-tier-gold border-tier-gold/15",
  platinum: "bg-tier-platinum/8 text-tier-platinum border-tier-platinum/15",
};

const sizeStyles = {
  sm: "px-2 py-0.5 text-[10px]",
  md: "px-3 py-1 text-xs",
};

export function Badge({
  variant = "default",
  size = "md",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1 font-semibold uppercase tracking-wider
        rounded-full border
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
}
