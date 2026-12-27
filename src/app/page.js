"use client";

import { useState } from "react";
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

const PILLARS = [
  { label: "Mentorship", title: "Assigned Guides" },
  { label: "Task Loop", title: "Submit & Review" },
  { label: "Progress", title: "XP & Deadlines" },
  { label: "Community", title: "IIT Bhubaneswar" },
];

const ROLES = [
  {
    title: "Admin",
    tag: "MANAGE",
    summary:
      "Oversee society membership, promote mentors, and keep every member paired with an active guide.",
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
      "Manage Member Access",
      "Promote or Demote Mentors",
      "Assign Members to Mentors",
      "Track Completion & Unassigned Counts",
    ],
    steps: [
      {
        title: "Assign mentors",
        desc: "Pair active members with mentors and update assignments cleanly as cohorts change.",
      },
      {
        title: "Manage roles & status",
        desc: "Promote members to mentors, suspend inactive accounts, and monitor society health.",
      },
    ],
  },
  {
    title: "Mentor",
    tag: "GUIDE",
    summary:
      "Create structured tasks for your mentees, inspect their repositories, and award XP on approval.",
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
      "Manage Active Mentees",
      "Create Tasks with Deadlines & XP",
      "Review GitHub & Live Submissions",
      "Provide Actionable Feedback",
    ],
    steps: [
      {
        title: "Assign targeted tasks",
        desc: "Set problem statements, tech stacks, IST deadlines, and XP rewards for active mentees.",
      },
      {
        title: "Review & score work",
        desc: "Approve submissions to award XP or request revisions with clear feedback.",
      },
    ],
  },
  {
    title: "Member",
    tag: "BUILD",
    summary:
      "Work through assigned tasks, submit repositories and deployments, and track your rank on the leaderboard.",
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
      "Complete Assigned Tasks",
      "Submit GitHub & Live Links",
      "View Mentor Feedback",
      "Track XP & Leaderboard Rank",
    ],
    steps: [
      {
        title: "Submit your build",
        desc: "Share your GitHub repository, deployed preview, and notes directly with your mentor.",
      },
      {
        title: "Grow your XP",
        desc: "Earn XP for every approved task and monitor your progress and deadlines.",
      },
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Join & Get Paired",
    desc: "Create your account and get assigned an active mentor.",
  },
  {
    step: "02",
    title: "Build Assigned Tasks",
    desc: "Review problem statements, tech stacks, and upcoming deadlines.",
  },
  {
    step: "03",
    title: "Submit for Review",
    desc: "Send your GitHub repo and deployment link for mentor evaluation.",
  },
  {
    step: "04",
    title: "Earn XP & Rank Up",
    desc: "Approved tasks award XP and update your position on the leaderboard.",
  },
];

export default function WebnDLanding() {
  const [activeTab, setActiveTab] = useState(0);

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
              { href: "#leaderboard", label: "Workflow" },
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
                { n: "Members", l: "Tasks & Leaderboard" },
                { n: "Mentors", l: "Reviews & Feedback" },
                { n: "Admins", l: "Roles & Assignments" },
              ].map((s) => (
                <div key={s.n}>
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

          {/* Right: Platform Workspace Preview Card */}
          <div className="relative">
            <div className="rounded-[12px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-5">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--wd-gray)]">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--wd-danger)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--wd-yellow)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--wd-success)]" />
                </div>
                <span className="font-mono text-xs text-[var(--wd-muted)]">
                  webnd_dashboard
                </span>
                <span className="w-6" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
                {[
                  {
                    label: "Tasks",
                    value: "Track",
                    sub: "Deadlines & tech stack",
                  },
                  {
                    label: "Mentorship",
                    value: "Review",
                    sub: "Feedback & scoring",
                  },
                  {
                    label: "Leaderboard",
                    value: "XP",
                    sub: "Earned from approvals",
                  },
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
                    <div className="mt-1 wd-type-heading text-[var(--wd-yellow)]">
                      {s.value}
                    </div>
                    <div className="mt-0.5 wd-type-caption text-[var(--wd-muted)]">
                      {s.sub}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mb-2.5 wd-type-eyebrow text-[var(--wd-yellow)]">
                Inside the Portal
              </div>

              <div className="space-y-1.5">
                {WORKFLOW_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center gap-3 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-black)] px-3 py-2.5"
                  >
                    <span className="w-6 wd-type-label text-[var(--wd-yellow)] tabular-nums">
                      {item.step}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="wd-type-body-sm font-bold text-[var(--wd-white)] truncate">
                        {item.title}
                      </p>
                      <p className="wd-type-caption text-[var(--wd-muted)] truncate">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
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
            "OPEN SOURCE",
            "FULL STACK",
            "MENTORSHIP",
            "IIT BHUBANESWAR",
            "TYPESCRIPT",
            "WEB DEVELOPMENT",
            "UI/UX DESIGN",
            "DEVOPS",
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

      {/* PLATFORM PILLARS SECTION */}
      <section
        id="features"
        className="border-b border-[var(--wd-gray)] px-4 py-16 sm:px-6 lg:px-10"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-gray)]">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="bg-[var(--wd-black)] px-6 py-8 text-center transition-colors duration-150 hover:bg-[var(--wd-surface)]"
              >
                <div className="wd-type-heading text-[var(--wd-yellow)]">
                  {pillar.title}
                </div>
                <div className="mt-2 wd-type-eyebrow text-[var(--wd-muted)]">
                  {pillar.label}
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

            <div className="flex flex-col justify-between gap-4">
              <div className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-6">
                <div className="mb-2 wd-type-eyebrow text-[var(--wd-yellow)]">
                  Role Overview
                </div>
                <p className="wd-type-body-sm text-[var(--wd-white)]">
                  {ROLES[activeTab].summary}
                </p>
              </div>

              <div className="space-y-4">
                {ROLES[activeTab].steps.map((step, i) => (
                  <div
                    key={step.title}
                    className="flex items-start gap-3 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-5"
                  >
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                        i === 0
                          ? "bg-[var(--wd-yellow)]"
                          : "bg-[var(--wd-muted)]"
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="wd-type-label text-[var(--wd-white)]">
                        {step.title}
                      </div>
                      <p className="mt-1 wd-type-body-sm text-[var(--wd-muted)]">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOW & LEADERBOARD SECTION */}
      <section
        id="leaderboard"
        className="border-y border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-20 sm:px-6 lg:px-10"
      >
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="mb-3 wd-type-eyebrow text-[var(--wd-yellow)]">
              Structured Learning
            </div>
            <h2 className="wd-type-section text-[var(--wd-white)] mb-5">
              Build.
              <br />
              <span className="text-[var(--wd-yellow)]">Get Reviewed.</span>
              <br />
              Ship.
            </h2>
            <p className="mb-8 max-w-md wd-type-body-sm text-[var(--wd-muted)]">
              Earn XP for every task your mentor approves, keep track of
              upcoming deadlines, and climb the member leaderboard as you learn.
            </p>
            <div className="space-y-3">
              {[
                { icon: "⚡", text: "XP awarded when submissions are approved" },
                { icon: "🧭", text: "Direct mentor feedback on every task" },
                { icon: "📈", text: "Rankings based on earned member XP" },
                { icon: "📅", text: "Clear deadlines and submission status" },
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
                How XP Works
              </span>
              <Badge variant="muted">Member Flow</Badge>
            </div>

            <div className="space-y-2.5">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-3 rounded-[6px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] px-4 py-3"
                >
                  <span className="wd-type-label text-[var(--wd-yellow)] tabular-nums pt-0.5">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <div className="wd-type-label text-[var(--wd-white)]">
                      {item.title}
                    </div>
                    <p className="mt-0.5 wd-type-caption text-[var(--wd-muted)]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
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
                Web &amp; Design Society is one of the technical societies at
                IIT Bhubaneswar, operating under the Science and Technology
                Council. We build and design institute web projects, train
                students in web development and UI/UX design, and support major
                campus events.
              </p>
              <p className="wd-type-body text-[var(--wd-muted)]">
                The member dashboard brings tasks, mentorship, submission
                reviews, and XP rankings into one place so every member has a
                clear path from learning to shipping.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  "Next.js",
                  "React",
                  "Tailwind CSS",
                  "PostgreSQL",
                  "Prisma",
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
                title: "Task-Based Learning",
                desc: "Structured assignments with clear problem statements, tech stacks, and deadlines.",
              },
              {
                icon: "🔍",
                title: "Code & Design Reviews",
                desc: "Submit GitHub repositories and live deployments for mentor evaluation and scoring.",
              },
              {
                icon: "🤝",
                title: "Mentorship System",
                desc: "Every member can be paired with an active mentor to guide progress and review work.",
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
            <Badge variant="yellow">WEBND MEMBER PORTAL</Badge>
          </div>

          <h2 className="wd-type-display text-[var(--wd-white)] mb-5">
            Ready to <span className="text-[var(--wd-yellow)]">Ship</span>{" "}
            Something Real?
          </h2>

          <p className="mx-auto mb-8 max-w-md wd-type-body text-[var(--wd-muted)]">
            Register for the WebnD member dashboard to get started with tasks,
            mentorship, and XP tracking.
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
                  { label: "Workflow", href: "#leaderboard" },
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
              Web &amp; Design Society, IIT Bhubaneswar.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
