"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MoreHorizontal } from "lucide-react";
import Button from "./Button";
import { cn } from "@/lib/utils";

export default function ActionMenu({
  items = [],
  disabled = false,
  label = "More actions",
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerWrapRef = useRef(null);
  const menuRef = useRef(null);

  const visibleItems = items.filter(Boolean);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const handlePointerDown = (e) => {
      if (
        triggerWrapRef.current?.contains(e.target) ||
        menuRef.current?.contains(e.target)
      ) {
        return;
      }
      setOpen(false);
    };

    const handleViewportChange = () => {
      setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("scroll", handleViewportChange, true);
    window.addEventListener("resize", handleViewportChange);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("scroll", handleViewportChange, true);
      window.removeEventListener("resize", handleViewportChange);
    };
  }, [open]);

  const handleToggle = () => {
    if (disabled) return;
    if (open) {
      setOpen(false);
      return;
    }

    const rect = triggerWrapRef.current?.getBoundingClientRect();
    if (rect) {
      const menuWidth = 176;
      const estimatedHeight = visibleItems.length * 40 + 8;
      const openUpward =
        rect.bottom + 6 + estimatedHeight > window.innerHeight - 12 &&
        rect.top - 6 - estimatedHeight > 12;

      setCoords({
        top: openUpward ? rect.top - estimatedHeight - 6 : rect.bottom + 6,
        left: Math.min(
          window.innerWidth - menuWidth - 12,
          Math.max(12, rect.right - menuWidth)
        ),
      });
    }
    setOpen(true);
  };

  return (
    <span ref={triggerWrapRef} className="inline-flex">
      <Button
        type="button"
        variant="ghost"
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        onClick={handleToggle}
        className="px-3"
      >
        <MoreHorizontal size={16} aria-hidden="true" />
      </Button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{ top: coords.top, left: coords.left }}
            className="fixed z-50 w-44 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] p-1"
          >
            {visibleItems.map((item) => (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  setOpen(false);
                  item.onClick?.();
                }}
                className={cn(
                  "flex w-full min-h-[36px] items-center rounded-[6px] px-3 py-2 text-left wd-type-body-sm transition-colors duration-150 cursor-pointer",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  item.variant === "danger"
                    ? "text-[var(--wd-danger)] hover:bg-[var(--wd-danger)]/10"
                    : "text-[var(--wd-white)] hover:bg-[var(--wd-hover)]"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>,
          document.body
        )}
    </span>
  );
}
