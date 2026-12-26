"use client";

import { cn } from "@/lib/utils";

export default function Tabs({
  tabs = [],
  activeTab,
  onChange,
  className,
}) {
  return (
    <div
      role="tablist"
      className={cn(
        "flex items-center gap-6 border-b border-[var(--wd-gray)] overflow-x-auto wd-scroll",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = tab.value === activeTab;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled={tab.disabled}
            onClick={() => onChange?.(tab.value)}
            className={cn(
              "min-h-[40px] shrink-0 border-b-2 -mb-px px-1 py-2.5 wd-type-label whitespace-nowrap transition-colors duration-150 cursor-pointer",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)]",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              isActive
                ? "border-[var(--wd-yellow)] text-[var(--wd-white)]"
                : "border-transparent text-[var(--wd-muted)] hover:text-[var(--wd-white)]"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
