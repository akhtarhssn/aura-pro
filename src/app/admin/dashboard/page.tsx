"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Activity,
  ArrowUpRight,
  Eye,
  Globe,
  Layers3,
  MousePointerClick,
  Sparkles,
  TimerReset,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function DashboardPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    async function fetchDashboard() {
      const res = await fetch("/api/dashboard");

      const data = await res.json();

      setDashboardData(data);
    }

    fetchDashboard();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reveal", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.from(".chart-bar", {
        scaleY: 0,
        transformOrigin: "bottom",
        stagger: 0.05,
        duration: 1.2,
        ease: "expo.out",
        delay: 0.4,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen overflow-hidden bg-[#050816] text-white"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-125 w-125 rounded-full bg-violet-600/20 blur-[140px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-125 w-125 rounded-full bg-cyan-500/10 blur-[140px]" />
      </div>

      {/* Main Layout */}
      <div className="relative flex">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-23 flex-col border-r border-white/10 bg-white/3 backdrop-blur-xl lg:flex">
          <div className="flex h-24 items-center justify-center border-b border-white/10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-violet-500 to-cyan-500 shadow-[0_0_40px_rgba(124,58,237,.45)]">
              <Sparkles size={22} />
            </div>
          </div>

          <div className="flex flex-1 flex-col items-center gap-6 py-8">
            {["Overview", "Analytics", "Projects", "Motion", "SEO"].map(
              (item, i) => (
                <Button
                  key={i}
                  className={`group relative flex h-14 w-14 items-center justify-center rounded-2xl border transition-all duration-300 ${
                    item === "Analytics"
                      ? "border-violet-500/50 bg-violet-500/20"
                      : "border-white/5 bg-white/3 hover:border-white/20 hover:bg-white/8"
                  }`}
                >
                  <div className="absolute inset-y-2 left-0 w-0.75 rounded-full bg-violet-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <Activity
                    size={20}
                    className={`transition-all duration-300 ${
                      item === "Analytics"
                        ? "text-violet-300"
                        : "text-white/50 group-hover:text-white"
                    }`}
                  />
                </Button>
              ),
            )}
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 p-6 lg:p-10">
          {/* Top Header */}
          <div className="reveal mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-violet-300/70">
                Aura Control Center
              </p>

              <h1 className="text-4xl font-semibold tracking-tight lg:text-6xl">
                Website Analytics
              </h1>

              <p className="mt-4 max-w-2xl text-base text-white/50 lg:text-lg">
                Real-time insights into audience behavior, cinematic engagement,
                motion performance, and immersive interactions across the Aura
                experience.
              </p>
            </div>

            <Link
              href="/"
              className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/4 px-5 py-4 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/30 hover:bg-violet-500/10"
              target="_blank"
            >
              <span className="text-sm text-white/70">View Live Site</span>

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Stat Cards */}
          <section className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "Monthly Visitors",
                value: "128.4K",
                growth: "+18.2%",
                icon: Users,
              },
              {
                title: "Average Session",
                value: "4m 28s",
                growth: "+12.4%",
                icon: TimerReset,
              },
              {
                title: "Interaction Rate",
                value: "82%",
                growth: "+9.8%",
                icon: MousePointerClick,
              },
              {
                title: "Scroll Completion",
                value: "71%",
                growth: "+14.6%",
                icon: Eye,
              },
            ].map((item, i) => (
              <div
                key={i}
                className="reveal group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/3 p-6 backdrop-blur-2xl transition-all duration-500 hover:border-violet-500/20 hover:bg-white/5"
              >
                <div className="absolute right-5 top-5 h-32 w-32 rounded-full bg-violet-500/10 blur-3xl transition-all duration-500 group-hover:scale-125" />

                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-sm text-white/50">{item.title}</p>

                    <h2 className="mt-4 text-4xl font-semibold tracking-tight">
                      {item.value}
                    </h2>

                    <div className="mt-4 flex items-center gap-2 text-sm text-emerald-400">
                      <TrendingUp size={15} />
                      {item.growth}
                    </div>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/4">
                    <item.icon size={22} className="text-violet-300" />
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Charts */}
          <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Traffic */}
            <div className="reveal col-span-2 rounded-4xl border border-white/10 bg-white/3 p-8 backdrop-blur-2xl">
              <div className="mb-10 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    Audience Growth
                  </h3>

                  <p className="mt-2 text-sm text-white/40">
                    Website traffic over the last 7 months.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/4 px-4 py-2 text-sm text-white/60">
                  2026
                </div>
              </div>

              <div className="flex h-70 items-end gap-4">
                {[40, 65, 55, 90, 120, 140, 180].map((height, i) => (
                  <div
                    key={i}
                    className="flex flex-1 flex-col items-center gap-4"
                  >
                    <div
                      className="chart-bar relative w-full rounded-t-[20px] bg-linear-to-t from-violet-600 to-cyan-400 shadow-[0_0_40px_rgba(124,58,237,.35)]"
                      style={{
                        height: `${height}px`,
                      }}
                    >
                      <div className="absolute inset-0 rounded-t-[20px] bg-white/10 backdrop-blur-sm" />
                    </div>

                    <span className="text-xs text-white/30">
                      {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Engagement */}
            <div className="reveal rounded-4xl border border-white/10 bg-white/3 p-8 backdrop-blur-2xl">
              <div className="mb-8">
                <h3 className="text-2xl font-semibold tracking-tight">
                  Engagement
                </h3>

                <p className="mt-2 text-sm text-white/40">
                  Immersive interaction metrics.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    label: "Scroll Depth",
                    value: "86%",
                  },
                  {
                    label: "Hero Interaction",
                    value: "73%",
                  },
                  {
                    label: "Animation Completion",
                    value: "91%",
                  },
                  {
                    label: "Project Exploration",
                    value: "67%",
                  },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm text-white/60">
                        {item.label}
                      </span>

                      <span className="text-sm text-violet-300">
                        {item.value}
                      </span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-linear-to-r from-violet-500 to-cyan-400"
                        style={{
                          width: item.value,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-3xl border border-violet-500/20 bg-violet-500/10 p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/20">
                    <Globe className="text-violet-300" size={20} />
                  </div>

                  <div>
                    <p className="text-sm text-white/40">
                      Best Performing Page
                    </p>

                    <h4 className="mt-1 text-lg font-medium">
                      /projects/immersive-experience
                    </h4>

                    <p className="mt-2 text-sm text-emerald-400">
                      +32% engagement this month
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Grid */}
          <section className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
            {/* Motion Metrics */}
            <div className="reveal rounded-4xl border border-white/10 bg-white/3 p-8 backdrop-blur-2xl">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/4">
                  <Layers3 className="text-cyan-300" size={22} />
                </div>

                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    Motion System
                  </h3>

                  <p className="text-sm text-white/40">
                    GSAP + Lenis performance insights.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                {[
                  ["Smooth Scroll FPS", "119"],
                  ["GSAP Timelines", "48"],
                  ["Scroll Triggers", "26"],
                  ["Parallax Layers", "14"],
                ].map(([title, value], i) => (
                  <div
                    key={i}
                    className="rounded-3xl border border-white/10 bg-white/3 p-5"
                  >
                    <p className="text-sm text-white/40">{title}</p>

                    <h4 className="mt-3 text-3xl font-semibold">{value}</h4>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Feed */}
            <div className="reveal rounded-4xl border border-white/10 bg-white/3 p-8 backdrop-blur-2xl">
              <div className="mb-8">
                <h3 className="text-2xl font-semibold tracking-tight">
                  Recent Activity
                </h3>

                <p className="mt-2 text-sm text-white/40">
                  Latest content & motion updates.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  "Homepage hero animation updated",
                  "New immersive project published",
                  "Scroll smoothing optimized",
                  "SEO metadata refreshed",
                  "Gallery transitions improved",
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="relative mt-1 flex flex-col items-center">
                      <div className="h-3 w-3 rounded-full bg-violet-400 shadow-[0_0_20px_rgba(124,58,237,.8)]" />

                      {i !== 4 && (
                        <div className="mt-2 h-14 w-px bg-white/10" />
                      )}
                    </div>

                    <div>
                      <h4 className="font-medium">{item}</h4>

                      <p className="mt-1 text-sm text-white/40">
                        {i + 1} hour ago
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
