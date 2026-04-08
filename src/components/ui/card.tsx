import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glow?: "teal" | "blue" | "purple" | "none";
  padding?: "sm" | "md" | "lg" | "none";
}

const glowStyles = {
  teal: "hover:border-brand-teal/40 hover:shadow-glow-teal",
  blue: "hover:border-accent-primary/40 hover:shadow-glow-blue",
  purple: "hover:border-brand-purple/40 hover:shadow-glow-purple",
  none: "",
};

const paddingStyles = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
  none: "",
};

export function Card({
  hover = true,
  glow = "teal",
  padding = "md",
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`
        bg-bg-surface rounded-card border border-border-default
        shadow-card transition-all duration-300
        ${hover ? glowStyles[glow] : ""}
        ${paddingStyles[padding]}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
