import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glow?: "teal" | "blue" | "none";
  padding?: "sm" | "md" | "lg" | "none";
}

const glowStyles = {
  teal: "hover:border-accent-primary/30 hover:shadow-card-hover",
  blue: "hover:border-brand-blue/30 hover:shadow-glow-blue",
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
        bg-bg-primary rounded-card border border-border-default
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
