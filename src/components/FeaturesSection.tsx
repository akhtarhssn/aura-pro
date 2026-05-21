"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const macros = [
  {
    id: "driver",
    title: "Acoustic Integrity",
    subtitle: "The Heart of Aura",
    desc: "A hand-tuned 40mm neodymium driver paired with a dedicated low-resonance chamber. Every note, every breath, reproduced with clinical precision.",
    image: "/assets/macro-driver.png",
    stat: "40kHz",
    statLabel: "Frequency Range",
  },
  {
    id: "leather",
    title: "Infinite Comfort",
    subtitle: "Soft as a Second Skin",
    desc: "Memory foam encased in protein leather. Designed for 12+ hour sessions with zero fatigue, conforming instantly to your ear geometry.",
    image: "/assets/macro-leather.png",
    stat: "250g",
    statLabel: "Ultralight Weight",
  },
  {
    id: "shell",
    title: "Aerospace Grade",
    subtitle: "Built to Outlast",
    desc: "Precision-milled anodized aluminum shells. Lightweight yet incredibly rigid, providing the perfect acoustic chamber for pure sound.",
    image: "/assets/macro-shell.png",
    stat: "AL-7075",
    statLabel: "Alloy Grade",
  },
  {
    id: "hinge",
    title: "Silent Mechanics",
    subtitle: "Precision Engineering",
    desc: "Multi-axis titanium hinges that glide with zero friction. Tested for over 100,000 movements to ensure a lifetime of perfect fit.",
    image: "/assets/macro-hinge.png",
    stat: "Ti-06",
    statLabel: "Pure Titanium",
  },
];

export default function FeaturesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(".macro-row");

      rows.forEach((row, i) => {
        const isEven = i % 2 === 0;
        const img = row.querySelector(".macro-img-wrap");
        const content = row.querySelector(".macro-content");

        // Image reveal & parallax
        gsap.fromTo(
          img,
          { opacity: 0, x: isEven ? -100 : 100, scale: 1.1 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 70%",
              end: "bottom 30%",
              scrub: 0.8,
              toggleActions: "play reverse play reverse",
            },
          },
        );

        // Content reveal
        gsap.fromTo(
          content,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
              start: "top 60%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="technology"
      className="bg-[#070709] py-32 md:py-56 overflow-hidden relative"
    >
      {/* Background large text */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.05] flex flex-col items-center justify-between py-20 select-none">
        <span className="text-[25vw] font-display uppercase text-white leading-none">
          DETAILS
        </span>
        <span className="text-[25vw] font-display uppercase text-white leading-none">
          CRAFTED
        </span>
      </div>

      <div className="max-w-screen-xl mx-auto px-8 md:px-16">
        {/* Intro */}
        <div className="mb-32 md:mb-56 text-center">
          <span className="inline-flex items-center gap-3 mb-8">
            <span className="h-px w-8 bg-[#c8a96e]/50" />
            <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-[#c8a96e]">
              Technical Excellence
            </span>
            <span className="h-px w-8 bg-[#c8a96e]/50" />
          </span>
          <h2 className="font-body italic text-[3.5rem] md:text-[5.5rem] text-white leading-[1.1] mb-8">
            Where every detail <br className="hidden md:block" /> matters.
          </h2>
          <p className="max-w-2xl mx-auto text-sm text-white/30 leading-relaxed font-sans uppercase tracking-[0.2em]">
            A fusion of aerospace engineering and acoustic research.
          </p>
        </div>

        {/* Macro Rows */}
        <div className="flex flex-col gap-32 md:gap-64">
          {macros.map((m, i) => (
            <div
              key={m.id}
              className={`macro-row flex flex-col md:flex-row items-center gap-16 md:gap-32 ${i % 2 === 0 ? "" : "md:flex-row-reverse"}`}
            >
              {/* Image side */}
              <div className="macro-img-wrap relative w-full md:w-3/5 aspect-[4/3] overflow-hidden border border-white/[0.04] bg-white/[0.01]">
                {/* HUD Elements */}
                <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
                  <div className="h-px w-10 bg-[#c8a96e]/40" />
                  <span className="text-[8px] font-mono text-[#c8a96e]/60 tracking-[0.3em] uppercase">
                    Macro // 0{i + 1}
                  </span>
                </div>
                <div className="absolute bottom-6 right-6 z-20">
                  <span className="text-[9px] font-mono text-white/10 tracking-[0.2em] uppercase">
                    Target Lock: Active
                  </span>
                </div>

                <Image
                  src={m.image}
                  alt={m.title}
                  fill
                  className="object-cover transition-transform duration-[2s] hover:scale-110 will-change-transform"
                  priority={i === 0}
                />

                {/* Overlay Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Text side */}
              <div className="macro-content w-full md:w-2/5 flex flex-col gap-8">
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-bold tracking-[0.4em] text-[#c8a96e]/50 uppercase">
                    {m.subtitle}
                  </span>
                  <h3 className="font-display text-[3.5rem] md:text-[4.5rem] text-white leading-[0.88] uppercase">
                    {m.title}
                  </h3>
                </div>

                <p className="text-sm text-white/40 leading-relaxed font-sans">
                  {m.desc}
                </p>

                <div className="pt-8 border-t border-white/[0.06] flex items-baseline gap-4">
                  <span className="font-display text-[4rem] text-shimmer leading-none">
                    {m.stat}
                  </span>
                  <span className="text-[9px] font-bold tracking-[0.3em] text-white/20 uppercase mb-2">
                    {m.statLabel}
                  </span>
                </div>

                <div className="mt-4">
                  <button className="text-[9px] font-bold tracking-[0.4em] text-white/40 uppercase hover:text-[#c8a96e] transition-colors flex items-center gap-4 group">
                    Explore Technical Guide
                    <span className="w-10 h-px bg-white/10 group-hover:bg-[#c8a96e] group-hover:w-14 transition-all duration-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
