"use client";

import { useEffect, useState } from "react";
import { BellRing } from "lucide-react";

export default function NewsRail({
  items = [
    "You got a new task: Dashboard Redesign",
    "Rajesh secured #3 on the leaderboard",
    "Kushal earned the React Slayer medal",
    "Competition UI Sprint starts tomorrow",
  ],
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length <= 1) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [paused, items.length]);

  if (!items || items.length === 0) return null;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-3"
    >
      <div className="flex items-center gap-3">
        <BellRing
          size={16}
          className="shrink-0 text-[var(--wd-yellow)]"
          aria-hidden="true"
        />

        <span className="wd-type-eyebrow text-[var(--wd-muted)] shrink-0">
          Live
        </span>

        <div className="relative h-5 flex-1 overflow-hidden">
          {items.map((item, i) => {
            const active = i === index;
            return (
              <div
                key={i}
                className={`absolute inset-0 flex items-center truncate wd-type-body-sm text-[var(--wd-white)] transition-opacity duration-200 ${
                  active ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                {item}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
