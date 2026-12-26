"use client";

import { cn } from "@/lib/utils";
import Card from "./Card";
import EmptyState from "./EmptyState";
import { SkeletonTable } from "./Skeleton";

export default function Table({
  columns = [],
  data = [],
  rowKey = "id",
  renderMobileCard,
  emptyState,
  loading = false,
  className,
}) {
  if (loading) {
    return <SkeletonTable rows={5} columns={columns.length || 4} />;
  }

  if (!data || data.length === 0) {
    if (emptyState) {
      return emptyState;
    }
    return (
      <EmptyState
        title="No records found"
        description="There are no items to display here yet."
      />
    );
  }

  const getKey = (row, index) =>
    typeof rowKey === "function" ? rowKey(row, index) : row[rowKey] ?? index;

  return (
    <div className={cn("w-full", className)}>
      {/* Desktop table (>= 768px) */}
      <div className="hidden md:block w-full overflow-x-auto rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] wd-scroll">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[var(--wd-gray)] bg-[var(--wd-surface)]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-4 py-3 wd-type-eyebrow text-[var(--wd-muted)] whitespace-nowrap",
                    col.align === "right" ? "text-right" : "text-left",
                    col.headerClassName
                  )}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr
                key={getKey(row, index)}
                className="h-[52px] border-t border-[var(--wd-gray)] transition-colors duration-150 hover:bg-[var(--wd-hover)]"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn(
                      "px-4 py-3 wd-type-body-sm text-[var(--wd-white)] align-middle",
                      col.align === "right" && "text-right tabular-nums",
                      col.cellClassName
                    )}
                  >
                    {col.render ? col.render(row, index) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list (< 768px) */}
      <div className="md:hidden space-y-3">
        {data.map((row, index) =>
          renderMobileCard ? (
            <div key={getKey(row, index)}>{renderMobileCard(row, index)}</div>
          ) : (
            <Card key={getKey(row, index)} className="p-4 space-y-2.5">
              {columns.map((col) => (
                <div
                  key={col.key}
                  className="flex items-start justify-between gap-3"
                >
                  <span className="wd-type-caption text-[var(--wd-muted)] shrink-0">
                    {col.label}
                  </span>
                  <div
                    className={cn(
                      "wd-type-body-sm text-[var(--wd-white)] text-right min-w-0",
                      col.align === "right" && "tabular-nums"
                    )}
                  >
                    {col.render ? col.render(row, index) : row[col.key]}
                  </div>
                </div>
              ))}
            </Card>
          )
        )}
      </div>
    </div>
  );
}
