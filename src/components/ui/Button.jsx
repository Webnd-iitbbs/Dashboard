import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANT_CLASSES = {
  primary:
    "bg-[var(--wd-yellow)] text-[var(--wd-black)] hover:bg-[var(--wd-yellow-dark)] border border-transparent",
  secondary:
    "bg-transparent border border-[var(--wd-gray)] text-[var(--wd-white)] hover:bg-[var(--wd-hover)]",
  ghost:
    "bg-transparent border border-transparent text-[var(--wd-muted)] hover:text-[var(--wd-white)] hover:bg-[var(--wd-hover)] px-3",
  danger:
    "bg-transparent border border-[var(--wd-danger)] text-[var(--wd-danger)] hover:bg-[var(--wd-danger)]/10",
};

export default function Button({
  variant = "primary",
  loading = false,
  disabled = false,
  type = "button",
  className,
  children,
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex min-h-[40px] h-10 items-center justify-center gap-2 rounded-full px-5 wd-type-label whitespace-nowrap transition-colors duration-150 cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--wd-black)]",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        className
      )}
      {...props}
    >
      {loading && (
        <Loader2 size={16} className="animate-spin shrink-0" aria-hidden="true" />
      )}
      {children}
    </button>
  );
}
