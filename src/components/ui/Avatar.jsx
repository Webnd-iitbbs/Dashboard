import { resolveAvatarUrl } from "@/lib/avatar";
import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-sm",
  xl: "h-16 w-16 text-lg",
  "2xl": "h-24 w-24 text-2xl",
};

export default function Avatar({
  id,
  name,
  image,
  size = "md",
  alt,
  className,
}) {
  const src = resolveAvatarUrl({ image, id, name });
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const initial = name?.trim()?.charAt(0)?.toUpperCase() || "?";

  if (src) {
    return (
      <img
        src={src}
        alt={alt || (name ? `${name}'s avatar` : "User avatar")}
        className={cn(
          "rounded-full object-cover shrink-0 border border-[var(--wd-gray)] bg-[var(--wd-surface)]",
          sizeClass,
          className
        )}
      />
    );
  }

  return (
    <div
      aria-label={alt || name || "User avatar"}
      className={cn(
        "flex items-center justify-center rounded-full shrink-0 border border-[var(--wd-gray)] bg-[var(--wd-surface)] font-bold text-[var(--wd-yellow)]",
        sizeClass,
        className
      )}
    >
      {initial}
    </div>
  );
}
