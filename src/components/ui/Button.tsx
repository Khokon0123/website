import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold tracking-widest uppercase transition-all duration-200 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
          {
            "bg-[var(--color-gold)] text-[var(--color-bg)] hover:bg-[var(--color-gold-dim)]":
              variant === "primary",
            "bg-[var(--color-surface)] text-[var(--color-white)] border border-[var(--color-border)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]":
              variant === "secondary",
            "text-[var(--color-white)] hover:text-[var(--color-gold)]":
              variant === "ghost",
            "border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-bg)]":
              variant === "outline",
            "px-3 py-1.5 text-xs": size === "sm",
            "px-6 py-3 text-xs": size === "md",
            "px-8 py-4 text-sm": size === "lg",
            "w-full": fullWidth,
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
