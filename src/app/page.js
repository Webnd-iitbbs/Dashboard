"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import SplashCursor from "@/components/animations/SplashCursor";
import Badge from "@/components/ui/Badge";
import "./global.css";

const LogoMark = ({ size = 40, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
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

function useCountUp(target, duration = 1500, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      const id = requestAnimationFrame(() => setCount(target));
      return () => cancelAnimationFrame(id);
    }
    let startTime = null;
    let rafId = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, duration, start]);
  return count;
}

const STATS = [
  { label: "Active Members", value: 120, suffix: "+" },
  { label: "Projects Shipped", value: 47, suffix: "" },
  { label: "Competitions Run", value: 18, suffix: "" },
  { label: "Years Building", value: 6, suffix: "" },
];

const ROLES = [
  {
    title: "Admin",
    tag: "MANAGE",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-6 h-6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
    features: [
      "Manage Users",
      "Approve Mentors",
      "Assign Students",
      "Create Competitions",
      "View Analytics",
    ],
  },
  {
    title: "Mentor",
    tag: "GUIDE",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-6 h-6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
        />
      </svg>
    ),
    features: [
      "Manage Students",
      "Create Tasks",
      "Review Submissions",
      "Answer Doubts",
      "Track Progress",
    ],
  },
  {
    title: "Member",
    tag: "BUILD",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-6 h-6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
        />
      </svg>
    ),
    features: [
      "Complete Tasks",
      "Submit Work",
      "View Leaderboards",
      "Access Study Materials",
      "Ask Doubts",
      "Join Competitions",
    ],
  },
];

const LB_DATA = [
  { rank: "01", initials: "AK", name: "Arjun Kumar", pts: "5,820", pct: 100 },
  { rank: "02", initials: "PS", name: "Priya S.", pts: "4,990", pct: 85 },
  { rank: "03", initials: "DM", name: "Dev Mishra", pts: "4,210", pct: 72 },
  { rank: "04", initials: "SR", name: "Sneha R.", pts: "3,870", pct: 66 },
];

const ACTIVITY_CARDS = [
  { icon: "🏆", text: "UI Sprint competition live now", time: "Just now" },
  { icon: "✅", text: "Arjun submitted CSS Battle task", time: "2 min ago" },
  { icon: "🎯", text: "New task assigned: API Design", time: "15 min ago" },
  { icon: "🚀", text: "Dev ranked up to #3", time: "1 hr ago" },
];

export default function WebnDLanding() {
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);
  const [cardIndex, setCardIndex] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStatsVisible(true);
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const t = setInterval(
      () => setCardIndex((i) => (i + 1) % ACTIVITY_CARDS.length),
      2800
    );
    return () => clearInterval(t);
  }, []);

  const c0 = useCountUp(STATS[0].value, 1600, statsVisible);
  const c1 = useCountUp(STATS[1].value, 1400, statsVisible);
  const c2 = useCountUp(STATS[2].value, 1200, statsVisible);
  const c3 = useCountUp(STATS[3].value, 1000, statsVisible);
  const counts = [c0, c1, c2, c3];

  return (
    <div className="min-h-screen bg-[var(--wd-black)] text-[var(--wd-white)] overflow-x-hidden">
      <SplashCursor />

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-40 h-16 border-b border-[var(--wd-gray)] bg-[var(--wd-black)]/70 backdrop-blur-md px-4 sm:px-6 lg:px-10">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <Image src="/logo.png" alt="WebnD logo" width={30} height={30} />
            <span className="wd-type-heading text-[var(--wd-yellow)]">
              WebnD
            </span>
            <span className="hidden sm:inline wd-type-caption text-[var(--wd-muted)]">
              / IIT BBS
            </span>
          </div>

          <div className="hidden md:flex items-center gap-7">
            {[
              { href: "#features", label: "Platform" },
              { href: "#roles", label: "Roles" },
              { href: "#leaderboard", label: "Leaderboard" },
              { href: "#about", label: "About" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="wd-type-eyebrow text-[var(--wd-muted)] hover:text-[var(--wd-yellow)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] rounded-[4px] py-1"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/login"
              className="inline-flex min-h-[40px] items-center justify-center rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] px-4 py-2 wd-type-label text-[var(--wd-white)] hover:bg-[var(--wd-hover)] hover:border-[var(--wd-white)]/30 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--wd-black)]"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="inline-flex min-h-[40px] items-center justify-center rounded-[6px] border border-transparent bg-[var(--wd-yellow)] px-4 py-2 wd-type-label text-[var(--wd-black)] hover:bg-[var(--wd-yellow-dark)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--wd-black)]"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-10 flex items-center overflow-hidden">
        {/* Marketing hero radial glows (8-18% yellow / yellow-dark per design.md) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-[var(--wd-yellow)]/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 h-[360px] w-[360px] rounded-full bg-[var(--wd-yellow-dark)]/15 blur-[120px]"
        />

        {/* Subtle vertical grid lines */}
        {[15, 35, 55, 75, 95].map((p) => (
          <div
            key={p}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 w-px bg-[var(--wd-yellow)]/5"
            style={{ left: `${p}%` }}
          />
        ))}

        {/* Background watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-4 -right-4 text-[clamp(72px,16vw,220px)] font-extrabold leading-none tracking-tight text-[var(--wd-yellow)]/5"
        >
          WebnD
        </div>

        <div className="relative mx-auto w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Hero Copy */}
          <div>
            <div className="mb-6">
              <Badge variant="yellow">IIT Bhubaneswar · S&amp;T Council</Badge>
            </div>

            <div className="overflow-hidden">
              <h1 className="wd-word-reveal wd-type-display text-[var(--wd-white)]">
                Where
              </h1>
            </div>
            <div className="overflow-hidden">
              <h1
                className="wd-word-reveal wd-type-display text-[var(--wd-yellow)]"
                style={{ animationDelay: "0.1s" }}
              >
                Builders
              </h1>
            </div>
            <div className="overflow-hidden">
              <h1
                className="wd-word-reveal wd-type-display text-[var(--wd-white)]"
                style={{ animationDelay: "0.2s" }}
              >
                Connect.
              </h1>
            </div>

            <p className="wd-fade-slide-up mt-6 mb-8 max-w-md wd-type-body text-[var(--wd-muted)]">
              Web &amp; Design Society of IIT Bhubaneswar — one platform for
              members to learn, mentors to guide, and admins to orchestrate.
            </p>

            <div className="wd-fade-slide-up flex flex-wrap gap-3">
              <Link
                href="/register"
                className="inline-flex min-h-[40px] items-center justify-center rounded-[6px] border border-transparent bg-[var(--wd-yellow)] px-4 py-2 wd-type-label text-[var(--wd-black)] hover:bg-[var(--wd-yellow-dark)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--wd-black)]"
              >
                Join the Society
              </Link>
              <a
                href="#features"
                className="inline-flex min-h-[40px] items-center justify-center rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] px-4 py-2 wd-type-label text-[var(--wd-white)] hover:bg-[var(--wd-hover)] hover:border-[var(--wd-white)]/30 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--wd-black)]"
              >
                Explore Platform
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-[var(--wd-gray)] flex flex-wrap gap-8">
              {[
                { n: "120+", l: "Members" },
                { n: "47", l: "Projects" },
                { n: "#1", l: "Web Society" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="wd-type-heading text-[var(--wd-yellow)]">
                    {s.n}
                  </div>
                  <div className="wd-type-caption text-[var(--wd-muted)]">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dashboard Preview Card */}
          <div className="relative">
            <div className="rounded-[12px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-5">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--wd-gray)]">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--wd-danger)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--wd-yellow)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--wd-success)]" />
                </div>
                <span className="font-mono text-xs text-[var(--wd-muted)]">
                  member_dashboard.jsx
                </span>
                <span className="w-6" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
                {[
                  { label: "Total XP", value: "4,820", sub: "+340 this week" },
                  { label: "Tasks Done", value: "12", sub: "3 pending review" },
                  { label: "Rank", value: "#4", sub: "↑2 from last week" },
                ].map((s, i) => (
                  <div
                    key={s.label}
                    className="wd-pulse-glow relative overflow-hidden rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-black)] p-3"
                    style={{ animationDelay: `${i * 0.7}s` }}
                  >
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-[var(--wd-yellow)]" />
                    <div className="wd-type-caption text-[var(--wd-muted)]">
                      {s.label}
                    </div>
                    <div className="mt-1 wd-type-heading text-[var(--wd-yellow)] tabular-nums">
                      {s.value}
                    </div>
                    <div className="mt-0.5 wd-type-caption text-[var(--wd-muted)]">
                      {s.sub}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mb-2.5 wd-type-eyebrow text-[var(--wd-yellow)]">
                Live Leaderboard
              </div>

              <div className="space-y-1.5">
                {LB_DATA.map((r, i) => (
                  <div
                    key={r.rank}
                    className="wd-lb-item flex items-center gap-3 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-black)] px-3 py-2.5"
                    style={{ animationDelay: `${0.3 + i * 0.08}s` }}
                  >
                    <span
                      className={`w-6 wd-type-label tabular-nums ${
                        i === 0
                          ? "text-[var(--wd-yellow)]"
                          : "text-[var(--wd-muted)]"
                      }`}
                    >
                      {r.rank}
                    </span>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--wd-charcoal)] wd-type-caption text-[var(--wd-yellow)]">
                      {r.initials}
                    </div>
                    <span className="flex-1 truncate wd-type-body-sm text-[var(--wd-white)]">
                      {r.name}
                    </span>
                    <div className="hidden sm:block h-1 w-14 overflow-hidden rounded-full bg-[var(--wd-gray)]">
                      <div
                        className="wd-lb-bar relative h-full rounded-full bg-[var(--wd-yellow)] overflow-hidden"
                        style={{ width: `${r.pct}%` }}
                      />
                    </div>
                    <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums">
                      {r.pts}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity callout */}
            <div
              key={cardIndex}
              className="wd-fade-slide-up mt-3 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-4 flex items-center gap-3 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] px-4 py-3"
            >
              <span className="text-lg">{ACTIVITY_CARDS[cardIndex].icon}</span>
              <div>
                <div className="wd-type-caption text-[var(--wd-white)]">
                  {ACTIVITY_CARDS[cardIndex].text}
                </div>
                <div className="wd-type-caption text-[var(--wd-muted)]">
                  {ACTIVITY_CARDS[cardIndex].time}
                </div>
              </div>
            </div>

            {/* Top-right floating badge */}
            <div className="hidden sm:flex absolute -top-3 -right-3 items-center gap-1.5 rounded-[6px] bg-[var(--wd-yellow)] px-3 py-1.5 text-[var(--wd-black)] wd-type-caption font-bold">
              <span>🔥</span>
              <span>UI Sprint LIVE</span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <div className="border-y border-[var(--wd-gray)] bg-[var(--wd-black)] py-3 overflow-hidden">
        <div className="wd-marquee-track">
          {[
            "WEB DEVELOPMENT",
            "UI/UX DESIGN",
            "DEVOPS",
            "COMPETITIONS",
            "OPEN SOURCE",
            "FULL STACK",
            "MENTORSHIP",
            "IIT BHUBANESWAR",
            "TYPESCRIPT",
            "WEB DEVELOPMENT",
            "UI/UX DESIGN",
            "DEVOPS",
            "COMPETITIONS",
            "OPEN SOURCE",
            "FULL STACK",
            "MENTORSHIP",
            "IIT BHUBANESWAR",
            "TYPESCRIPT",
          ].map((item, i) => (
            <span
              key={i}
              className={`wd-type-eyebrow ${
                i % 3 === 0
                  ? "text-[var(--wd-yellow)]"
                  : "text-[var(--wd-muted)]"
              }`}
            >
              {item}
              <span className="mx-6 text-[var(--wd-yellow)]">▶</span>
            </span>
          ))}
        </div>
      </div>

      {/* STATS SECTION */}
      <section
        ref={statsRef}
        id="features"
        className="border-b border-[var(--wd-gray)] px-4 py-16 sm:px-6 lg:px-10"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-gray)]">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="bg-[var(--wd-black)] px-6 py-8 text-center transition-colors duration-150 hover:bg-[var(--wd-surface)]"
              >
                <div className="wd-type-section text-[var(--wd-yellow)] tabular-nums">
                  {counts[i]}
                  {s.suffix}
                </div>
                <div className="mt-2 wd-type-eyebrow text-[var(--wd-muted)]">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROLES SECTION */}
      <section id="roles" className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10">
            <div className="mb-3 wd-type-eyebrow text-[var(--wd-yellow)]">
              Platform Roles
            </div>
            <h2 className="wd-type-section text-[var(--wd-white)]">
              One Platform,{" "}
              <span className="text-[var(--wd-yellow)]">Three Dimensions</span>
            </h2>
            <p className="mt-3 max-w-lg wd-type-body-sm text-[var(--wd-muted)]">
              Whether you&apos;re learning the ropes, shaping the future, or
              running the show — the dashboard adapts to your role.
            </p>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {ROLES.map((r, i) => {
              const active = activeTab === i;
              return (
                <button
                  key={r.title}
                  type="button"
                  onClick={() => setActiveTab(i)}
                  className={`min-h-[40px] rounded-full border px-5 py-2 wd-type-label transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] ${
                    active
                      ? "border-[var(--wd-yellow)] bg-[var(--wd-yellow)]/10 text-[var(--wd-yellow)]"
                      : "border-[var(--wd-gray)] bg-[var(--wd-surface)] text-[var(--wd-muted)] hover:bg-[var(--wd-hover)] hover:text-[var(--wd-white)]"
                  }`}
                >
                  {r.tag} — {r.title}
                </button>
              );
            })}
          </div>

          <div
            key={activeTab}
            className="wd-fade-slide-up grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            <div className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-[6px] bg-[var(--wd-yellow)]/10 text-[var(--wd-yellow)]">
                  {ROLES[activeTab].icon}
                </div>
                <div>
                  <div className="wd-type-heading text-[var(--wd-white)]">
                    {ROLES[activeTab].title}
                  </div>
                  <div className="wd-type-eyebrow text-[var(--wd-muted)]">
                    {ROLES[activeTab].tag} MODE
                  </div>
                </div>
              </div>

              <div className="divide-y divide-[var(--wd-gray)]">
                {ROLES[activeTab].features.map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-3 py-3 wd-type-body-sm text-[var(--wd-white)]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--wd-yellow)]" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {[
                activeTab === 0
                  ? {
                      icon: "👥",
                      text: "3 new user registrations pending approval",
                      time: "now",
                    }
                  : activeTab === 1
                    ? {
                        icon: "📝",
                        text: "Priya submitted the API Design task",
                        time: "just now",
                      }
                    : {
                        icon: "🎯",
                        text: "New task assigned: CSS Battle Round 2",
                        time: "just now",
                      },
                activeTab === 0
                  ? {
                      icon: "📊",
                      text: "Society analytics updated — 12% XP growth this week",
                      time: "2 hr ago",
                    }
                  : activeTab === 1
                    ? {
                        icon: "❓",
                        text: "Arjun asked: 'How to handle CORS in Express?'",
                        time: "5 min ago",
                      }
                    : {
                        icon: "🏆",
                        text: "You moved up to rank #4 on the leaderboard!",
                        time: "1 hr ago",
                      },
              ].map((n, i) => (
                <div
                  key={n.text}
                  className="flex items-start gap-3 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4"
                >
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      i === 0
                        ? "bg-[var(--wd-yellow)]"
                        : "bg-[var(--wd-gray)]"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="wd-type-body-sm text-[var(--wd-white)]">
                      {n.text}
                    </div>
                    <div className="mt-1 wd-type-caption text-[var(--wd-muted)]">
                      {n.time}
                    </div>
                  </div>
                  <span className="text-base">{n.icon}</span>
                </div>
              ))}

              <div className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-5 space-y-3">
                <div className="wd-type-eyebrow text-[var(--wd-muted)]">
                  {activeTab === 0
                    ? "SOCIETY PROGRESS"
                    : activeTab === 1
                      ? "MENTEE PROGRESS"
                      : "YOUR PROGRESS"}
                </div>
                {[
                  { label: "Web Dev", pct: 72 },
                  { label: "Design", pct: 58 },
                  { label: "DevOps", pct: 34 },
                ].map((p) => (
                  <div key={p.label} className="space-y-1">
                    <div className="flex justify-between wd-type-caption">
                      <span className="text-[var(--wd-muted)]">{p.label}</span>
                      <span className="text-[var(--wd-yellow)] tabular-nums">
                        {p.pct}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--wd-gray)]">
                      <div
                        className="wd-lb-bar relative h-full rounded-full bg-[var(--wd-yellow)] overflow-hidden"
                        style={{ width: `${p.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERBOARD SECTION */}
      <section
        id="leaderboard"
        className="border-y border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-20 sm:px-6 lg:px-10"
      >
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="mb-3 wd-type-eyebrow text-[var(--wd-yellow)]">
              Gamified Learning
            </div>
            <h2 className="wd-type-section text-[var(--wd-white)] mb-5">
              Compete.
              <br />
              <span className="text-[var(--wd-yellow)]">Level Up.</span>
              <br />
              Ship.
            </h2>
            <p className="mb-8 max-w-md wd-type-body-sm text-[var(--wd-muted)]">
              Earn XP for every task you complete, submission you make, and
              competition you enter. Climb the leaderboard. Prove yourself.
            </p>
            <div className="space-y-3">
              {[
                { icon: "⚡", text: "XP for every completed task" },
                { icon: "🏆", text: "Weekly & seasonal competitions" },
                { icon: "📈", text: "Real-time rank tracking" },
                { icon: "🎖️", text: "Skill badges & certifications" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <span>{item.icon}</span>
                  <span className="wd-type-body-sm text-[var(--wd-white)]">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-black)] p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="wd-type-eyebrow text-[var(--wd-yellow)]">
                Top Members · This Month
              </span>
              <Badge variant="yellow">Live</Badge>
            </div>

            <div className="space-y-2">
              {LB_DATA.map((r, i) => (
                <div
                  key={r.rank}
                  className={`wd-lb-item flex items-center gap-3 rounded-[6px] border px-3 py-2.5 ${
                    i === 0
                      ? "border-[var(--wd-yellow)] bg-[var(--wd-yellow)]/10"
                      : "border-[var(--wd-gray)] bg-[var(--wd-surface)]"
                  }`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <span
                    className={`w-6 wd-type-label tabular-nums ${
                      i === 0
                        ? "text-[var(--wd-yellow)]"
                        : "text-[var(--wd-muted)]"
                    }`}
                  >
                    {r.rank}
                  </span>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] wd-type-caption text-[var(--wd-yellow)]">
                    {r.initials}
                  </div>
                  <span className="flex-1 truncate wd-type-body-sm text-[var(--wd-white)]">
                    {r.name}
                  </span>
                  <div className="hidden sm:block h-1 w-14 overflow-hidden rounded-full bg-[var(--wd-gray)]">
                    <div
                      className="wd-lb-bar relative h-full rounded-full bg-[var(--wd-yellow)] overflow-hidden"
                      style={{ width: `${r.pct}%` }}
                    />
                  </div>
                  <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums">
                    {r.pts}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--wd-gray)] text-center wd-type-caption text-[var(--wd-muted)]">
              156 members ranked · updates every 5 min
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            <div>
              <div className="mb-3 wd-type-eyebrow text-[var(--wd-yellow)]">
                About WebnD
              </div>
              <h2 className="wd-type-section text-[var(--wd-white)]">
                The Society Behind IIT BBS&apos;s Digital Face
              </h2>
            </div>

            <div className="lg:col-span-2 space-y-5">
              <p className="wd-type-body text-[var(--wd-muted)]">
                Web &amp; Design Society is one of the largest technical
                societies at IIT Bhubaneswar, operating under the Science and
                Technology Council. We manage and design all institute websites,
                train students in web development and design, and build the
                visual identity of every major event.
              </p>
              <p className="wd-type-body text-[var(--wd-muted)]">
                From building Wissenaire&apos;s web presence to running internal
                hackathons, WebnD is where passionate developers connect,
                ideate, and ship. The member dashboard is our next step — giving
                every member a structured, gamified path from learning to
                mastery.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  "Next.js",
                  "TypeScript",
                  "Tailwind CSS",
                  "PostgreSQL",
                  "Redis",
                  "Docker",
                ].map((t) => (
                  <Badge key={t} variant="muted">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: "📚",
                title: "Structured Learning",
                desc: "Curated study materials, task-based learning paths, and mentor guidance built into the platform.",
              },
              {
                icon: "⚔️",
                title: "Design Competitions",
                desc: "Regular sprints and hackathons with real judging, public leaderboards, and recognized winners.",
              },
              {
                icon: "🤝",
                title: "Mentorship System",
                desc: "Every member is assigned a mentor. Ask doubts, get tasks reviewed, and track your growth.",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[8px] bg-[var(--wd-yellow)]/10 text-2xl">
                  {c.icon}
                </div>
                <h3 className="wd-type-heading text-[var(--wd-white)] mb-2">
                  {c.title}
                </h3>
                <p className="wd-type-body-sm text-[var(--wd-muted)]">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="border-t border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-block">
            <Badge variant="yellow">OPEN ENROLLMENT · SEM I 2025–26</Badge>
          </div>

          <h2 className="wd-type-display text-[var(--wd-white)] mb-5">
            Ready to <span className="text-[var(--wd-yellow)]">Ship</span>{" "}
            Something Real?
          </h2>

          <p className="mx-auto mb-8 max-w-md wd-type-body text-[var(--wd-muted)]">
            Register for the WebnD member dashboard and join the next cohort.
            Build projects, earn XP, compete with peers.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/register"
              className="inline-flex min-h-[40px] items-center justify-center rounded-[6px] border border-transparent bg-[var(--wd-yellow)] px-4 py-2 wd-type-label text-[var(--wd-black)] hover:bg-[var(--wd-yellow-dark)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--wd-black)]"
            >
              Create Account
            </Link>
            <Link
              href="/login"
              className="inline-flex min-h-[40px] items-center justify-center rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-charcoal)] px-4 py-2 wd-type-label text-[var(--wd-white)] hover:bg-[var(--wd-hover)] hover:border-[var(--wd-white)]/30 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--wd-black)]"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[var(--wd-gray)] bg-[var(--wd-black)] px-4 py-12 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-10 border-b border-[var(--wd-gray)]">
            <div>
              <div className="mb-4 flex items-center gap-2.5">
                <LogoMark size={28} />
                <span className="wd-type-heading text-[var(--wd-yellow)]">
                  WebnD
                </span>
              </div>
              <p className="max-w-xs wd-type-body-sm text-[var(--wd-muted)]">
                Web &amp; Design Society, IIT Bhubaneswar. Part of the Science
                &amp; Technology Council.
              </p>
            </div>

            <div>
              <div className="mb-4 wd-type-eyebrow text-[var(--wd-yellow)]">
                Platform
              </div>
              <div className="flex flex-col gap-2.5">
                {[
                  { label: "Login", href: "/login" },
                  { label: "Register", href: "/register" },
                  { label: "Dashboard", href: "/dashboard" },
                  { label: "Leaderboard", href: "#leaderboard" },
                ].map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    className="wd-type-body-sm text-[var(--wd-muted)] hover:text-[var(--wd-yellow)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] rounded-[4px] w-fit"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-4 wd-type-eyebrow text-[var(--wd-yellow)]">
                Society
              </div>
              <div className="flex flex-col gap-2.5">
                {[
                  { label: "Platform Overview", href: "#features" },
                  { label: "Roles", href: "#roles" },
                  { label: "About WebnD", href: "#about" },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="wd-type-body-sm text-[var(--wd-muted)] hover:text-[var(--wd-yellow)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wd-yellow)] rounded-[4px] w-fit"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="wd-type-caption text-[var(--wd-muted)]">
              © 2025 Web &amp; Design Society, IIT Bhubaneswar. All rights
              reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
