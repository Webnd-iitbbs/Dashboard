"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { loginUser } from "@/features/auth/actions/login";
import SplashCursor from "@/components/animations/SplashCursor";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import "../global.css";

function LogoMark({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon
        points="8,8 8,92 60,92 92,50 60,8"
        fill="var(--wd-black)"
        stroke="var(--wd-yellow)"
        strokeWidth="8"
      />
      <polygon points="28,28 28,72 55,72 75,50 55,28" fill="var(--wd-yellow)" />
      <polygon points="38,38 38,62 52,62 64,50 52,38" fill="var(--wd-black)" />
    </svg>
  );
}

const PREVIEW_CARDS = [
  {
    icon: "📋",
    label: "Structured Tasks",
    sub: "Clear deadlines and XP rewards",
    accent: true,
  },
  {
    icon: "🧭",
    label: "1-on-1 Mentorship",
    sub: "Submission reviews and feedback",
  },
  {
    icon: "🏆",
    label: "Society Leaderboard",
    sub: "Track progress as you ship",
  },
];

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const formData = new FormData(e.currentTarget);
      const result = await loginUser(formData);
      if (!result?.ok) {
        setError(result?.error || "Failed to sign in. Please try again.");
        return;
      }
      router.replace("/dashboard");
    } catch {
      setError("Failed to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[var(--wd-black)] text-[var(--wd-white)] flex overflow-x-hidden">
      <SplashCursor />

      {/* LEFT PANEL */}
      <aside className="hidden lg:flex w-[420px] shrink-0 flex-col justify-between border-r border-[var(--wd-gray)] bg-[var(--wd-surface)] px-10 py-12 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(var(--wd-gray) 1px, transparent 1px), linear-gradient(90deg, var(--wd-gray) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-4 -left-2 text-[112px] font-extrabold leading-none tracking-tight text-[var(--wd-yellow)]/5"
        >
          WebnD
        </div>

        <div className="relative z-10 flex items-center gap-2.5">
          <LogoMark size={32} />
          <span className="wd-type-heading text-[var(--wd-yellow)]">WebnD</span>
          <span className="wd-type-caption text-[var(--wd-muted)]">
            / IIT BBS
          </span>
        </div>

        <div className="relative z-10">
          <h2 className="wd-type-section text-[var(--wd-white)] mb-3">
            Build.
            <br />
            Compete.
            <br />
            <span className="text-[var(--wd-yellow)]">Level up.</span>
          </h2>
          <p className="max-w-xs wd-type-body-sm text-[var(--wd-muted)]">
            Your society dashboard — tasks, mentorship, competitions, and
            leaderboards in one place.
          </p>
        </div>

        <div className="relative z-10 flex flex-col gap-2.5">
          {PREVIEW_CARDS.map((c) => (
            <div
              key={c.label}
              className={`flex items-center gap-3 rounded-[8px] border px-3.5 py-3 transition-colors duration-150 ${
                c.accent
                  ? "border-[var(--wd-yellow)]/40 bg-[var(--wd-yellow)]/10"
                  : "border-[var(--wd-gray)] bg-[var(--wd-black)] hover:border-[var(--wd-yellow)]/40"
              }`}
            >
              <span className="text-lg shrink-0">{c.icon}</span>
              <div>
                <div className="wd-type-label text-[var(--wd-white)]">
                  {c.label}
                </div>
                <div className="wd-type-caption text-[var(--wd-muted)]">
                  {c.sub}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center gap-2 wd-type-caption text-[var(--wd-muted)] uppercase tracking-wider">
          <span className="h-px w-5 bg-[var(--wd-gray)]" />
          Science &amp; Technology Council, IIT Bhubaneswar
        </div>
      </aside>

      {/* RIGHT FORM */}
      <main className="flex-1 flex items-center justify-center px-4 py-10 sm:px-6">
        <div className="wd-fade-slide-up w-full max-w-[400px]">
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <LogoMark size={28} />
            <span className="wd-type-heading text-[var(--wd-yellow)]">
              WebnD
            </span>
          </div>

          <div className="mb-2 wd-type-eyebrow text-[var(--wd-yellow)]">
            Member Portal
          </div>
          <h1 className="wd-type-page-title text-[var(--wd-white)]">
            Welcome back
          </h1>
          <p className="mt-1 mb-8 wd-type-body-sm text-[var(--wd-muted)]">
            Sign in to your WebnD dashboard
          </p>

          {error && (
            <div className="mb-5 flex items-center gap-2.5 rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 px-3.5 py-2.5 wd-type-body-sm text-[var(--wd-danger)]">
              <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              id="email"
              name="email"
              type="email"
              label="Email"
              placeholder="you@iitbbs.ac.in"
              required
              disabled={loading}
              autoComplete="email"
            />

            <div>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  label="Password"
                  placeholder="••••••••"
                  required
                  disabled={loading}
                  autoComplete="current-password"
                  className="pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1 bottom-0.5 flex h-10 w-10 items-center justify-center rounded-full text-[var(--wd-muted)] hover:text-[var(--wd-yellow)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff size={16} aria-hidden="true" />
                  ) : (
                    <Eye size={16} aria-hidden="true" />
                  )}
                </button>
              </div>
              <div className="mt-2 flex justify-end">
                <button
                  type="button"
                  disabled
                  title="Password reset is not available yet"
                  className="wd-type-caption text-[var(--wd-muted)] opacity-60 cursor-not-allowed"
                >
                  Forgot password? (contact admin)
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              loading={loading}
              className="w-full mt-2"
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <p className="mt-6 text-center wd-type-body-sm text-[var(--wd-muted)]">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-bold text-[var(--wd-yellow)] hover:text-[var(--wd-yellow-dark)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] rounded-[4px]"
            >
              Create one
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
