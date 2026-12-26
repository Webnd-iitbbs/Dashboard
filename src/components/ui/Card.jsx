"use client";

import { cn } from "@/lib/utils";

export default function Card({
  clickable = false,
  selected = false,
  className,
  children,
  onClick,
  onKeyDown,
  ...props
}) {
  const isInteractive = clickable || typeof onClick === "function";

  const handleKeyDown = (e) => {
    if (isInteractive && typeof onClick === "function" && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick(e);
    }
    onKeyDown?.(e);
  };

  return (
    <div
      onClick={onClick}
      onKeyDown={isInteractive ? handleKeyDown : onKeyDown}
      role={isInteractive && !props.role ? "button" : props.role}
      tabIndex={isInteractive && props.tabIndex === undefined ? 0 : props.tabIndex}
      className={cn(
        "rounded-[8px] border bg-[var(--wd-charcoal)] p-6 transition-colors duration-150",
        selected ? "border-[var(--wd-yellow)]" : "border-[var(--wd-gray)]",
        isInteractive &&
          "cursor-pointer hover:border-[var(--wd-yellow)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
