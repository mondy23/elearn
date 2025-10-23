import React from "react";
import { ButtonProps } from "./Button.types";
import { cn } from "@/app/utils/cn";


export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled,
  children,
  className,
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center font-medium rounded-md transition-all focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary:
      "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] focus:ring-[var(--color-primary)]",
    secondary:
      "bg-[var(--color-secondary)] text-white hover:bg-[var(--color-secondary-dark)] focus:ring-[var(--color-secondary)]",
    outline:
      "border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-muted)]",
    ghost:
      "text-[var(--color-text-muted)] hover:bg-[var(--color-muted)]",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-5 py-3 text-lg",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="animate-spin mr-2 border-2 border-t-transparent rounded-full w-4 h-4" />
      ) : null}
      {children}
    </button>
  );
};
