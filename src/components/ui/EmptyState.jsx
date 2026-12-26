import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "./Button";

export default function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] p-8 text-center",
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)] text-[var(--wd-muted)]">
        <Icon size={22} aria-hidden="true" />
      </div>

      {title && (
        <h3 className="wd-type-heading text-[var(--wd-white)]">{title}</h3>
      )}

      {description && (
        <p className="max-w-md wd-type-body-sm text-[var(--wd-muted)]">
          {description}
        </p>
      )}

      {action && (
        <div className="mt-2">
          {typeof action === "object" && "label" in action ? (
            <Button
              variant={action.variant || "primary"}
              onClick={action.onClick}
            >
              {action.label}
            </Button>
          ) : (
            action
          )}
        </div>
      )}
    </div>
  );
}
