"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";
import PageWrapper from "@/components/mentor/layout/PageWrapper";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function MainError({ error, unstable_retry, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const handleRetry = () => {
    if (typeof unstable_retry === "function") {
      unstable_retry();
      return;
    }
    reset?.();
  };

  return (
    <PageWrapper
      title="Something went wrong"
      subtitle="We could not load this page right now"
    >
      <Card className="flex flex-col items-center justify-center gap-3 py-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 text-[var(--wd-danger)]">
          <AlertCircle size={22} aria-hidden="true" />
        </div>
        <h2 className="wd-type-heading text-[var(--wd-white)]">
          Unable to load this section
        </h2>
        <p className="max-w-md wd-type-body-sm text-[var(--wd-muted)]">
          An unexpected error occurred. Please try again.
        </p>
        <div className="pt-2">
          <Button variant="primary" onClick={handleRetry}>
            Retry
          </Button>
        </div>
      </Card>
    </PageWrapper>
  );
}
