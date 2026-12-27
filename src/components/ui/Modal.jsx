"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
const BODY_FIELD_SELECTOR =
  'input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled])';

export default function Modal({
  open,
  onClose,
  title,
  description,
  actions,
  maxWidth = "max-w-2xl",
  closeDisabled = false,
  className,
  children,
}) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const previousFocusRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const closeDisabledRef = useRef(closeDisabled);

  useEffect(() => {
    onCloseRef.current = onClose;
    closeDisabledRef.current = closeDisabled;
  }, [onClose, closeDisabled]);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement;

    const dialogEl = dialogRef.current;
    const firstField = bodyRef.current?.querySelector(BODY_FIELD_SELECTOR);
    if (firstField) {
      firstField.focus();
    } else if (dialogEl) {
      const firstFocusable = dialogEl.querySelector(FOCUSABLE_SELECTOR);
      if (firstFocusable) {
        firstFocusable.focus();
      } else {
        dialogEl.focus();
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (!closeDisabledRef.current) {
          e.preventDefault();
          onCloseRef.current?.();
        }
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === "function"
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--wd-black)]/70 md:p-4 transition-opacity duration-150"
      onClick={() => {
        if (!closeDisabled) onClose?.();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "flex flex-col w-full h-full md:h-auto md:max-h-[90vh] bg-[var(--wd-charcoal)] border border-[var(--wd-gray)] rounded-none md:rounded-[12px] overflow-hidden transition-transform duration-200",
          maxWidth,
          className
        )}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--wd-gray)] bg-[var(--wd-charcoal)] px-6 py-4">
          <div className="min-w-0">
            {title && (
              <h2
                id={titleId}
                className="wd-type-heading text-[var(--wd-white)] truncate"
              >
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-1 wd-type-body-sm text-[var(--wd-muted)]">
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            disabled={closeDisabled}
            onClick={() => {
              if (!closeDisabled) onClose?.();
            }}
            aria-label="Close modal"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--wd-muted)] hover:bg-[var(--wd-hover)] hover:text-[var(--wd-white)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] disabled:opacity-50 cursor-pointer"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div ref={bodyRef} className="flex-1 overflow-y-auto p-6 wd-scroll">
          {children}
        </div>

        {actions && (
          <div className="sticky bottom-0 z-10 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--wd-gray)] bg-[var(--wd-charcoal)] px-6 py-4">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
