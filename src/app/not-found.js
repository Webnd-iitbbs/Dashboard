import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--wd-black)] text-[var(--wd-white)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] p-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[var(--wd-gray)] bg-[var(--wd-surface)] text-[var(--wd-yellow)]">
          <Compass size={22} aria-hidden="true" />
        </div>
        <p className="wd-type-eyebrow text-[var(--wd-yellow)]">404</p>
        <h1 className="wd-type-page-title text-[var(--wd-white)]">
          Page not found
        </h1>
        <p className="wd-type-body-sm text-[var(--wd-muted)]">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="pt-2">
          <Link
            href="/dashboard"
            className="inline-flex min-h-[40px] h-10 items-center justify-center rounded-full bg-[var(--wd-yellow)] px-5 wd-type-label text-[var(--wd-black)] hover:bg-[var(--wd-yellow-dark)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--wd-black)]"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
