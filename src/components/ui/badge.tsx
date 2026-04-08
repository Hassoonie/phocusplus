import type { HTMLAttributes } from "react";

type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "teal"
  | "purple"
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
  default: "bg-bg-elevated text-text-secondary border-border-default",
  success: "bg-success/10 text-success border-success/20",
  warning: "bg-warning/10 text-warning border-warning/20",
  error: "bg-error/10 text-error border-error/20",
  teal: "bg-brand-teal/10 text-brand-teal border-brand-teal/20",
  purple: "bg-brand-purple/10 text-brand-purple border-brand-purple/20",
  blue: "bg-accent-primary/10 text-accent-primary border-accent-primary/20",
  bronze: "bg-tier-bronze/10 text-tier-bronze border-tier-bronze/20",
  silver: "bg-tier-silver/10 text-tier-silver border-tier-silver/20",
  gold: "bg-tier-gold/10 text-tier-gold border-tier-gold/20",
  platinum: "bg-tier-platinum/10 text-tier-platinum border-tier-platinum/20",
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
