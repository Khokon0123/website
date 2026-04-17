import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "muted" | "error";
  className?: string;
}

export default function Badge({
  children,
  variant = "gold",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase rounded-[999px]",
        {
          "bg-[var(--color-gold)] text-[var(--color-bg)]": variant === "gold",
          "bg-[var(--color-border)] text-[var(--color-muted)]":
            variant === "muted",
          "bg-[var(--color-error)] text-white": variant === "error",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
