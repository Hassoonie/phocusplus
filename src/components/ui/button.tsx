import { forwardRef, type ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "gradient";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-accent-primary text-text-primary hover:bg-accent-hover active:bg-accent-active shadow-glow-blue hover:shadow-[0_0_24px_6px_rgba(48,119,188,0.25)] transition-shadow",
  secondary:
    "bg-transparent border border-border-default text-text-primary hover:border-brand-teal hover:text-brand-teal hover:shadow-glow-teal transition-all",
  ghost:
    "bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-surface transition-colors",
  danger:
    "bg-error/10 text-error border border-error/20 hover:bg-error/20 transition-colors",
  gradient:
    "brand-gradient-bg text-white hover:opacity-90 shadow-glow-purple hover:shadow-[0_0_28px_8px_rgba(156,60,150,0.2)] transition-all",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-1.5 text-xs",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      className = "",
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`
          inline-flex items-center justify-center gap-2 font-semibold
          rounded-pill cursor-pointer select-none
          disabled:opacity-40 disabled:cursor-not-allowed
          focus-visible:outline-2 focus-visible:outline-brand-teal focus-visible:outline-offset-2
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${className}
        `}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
export { Button, type ButtonProps };
