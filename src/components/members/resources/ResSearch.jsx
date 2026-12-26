"use client";

import Input from "@/components/ui/Input";

export default function ResSearch({
  value = "",
  onChange,
  placeholder = "Search resources...",
}) {
  return (
    <Input
      variant="search"
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      aria-label="Search resources"
    />
  );
}
