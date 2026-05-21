"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function AppSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Mobile phone frame rising
      gsap.fromTo(
        ".phone-frame",
        { y: 200, opacity: 0, rotateY: -20 },
        {
          y: 0,
          opacity: 1,
          rotateY: 0,
          duration: 1.5,
          ease: "expo.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        },
      );

      // App features staggered list
      gsap.fromTo(
        ".app-feature",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".app-features-list",
            start: "top 80%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#08080a] py-32 md:py-48 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(100,120,255,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-screen-xl mx-auto px-8 md:px-16 flex flex-col md:flex-row items-center gap-16 md:gap-32">
        {/* Left — App Features */}
        <div className="w-full md:w-1/2 order-2 md:order-1">
          <span className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[#c8a96e]/50" />
            <span className="text-[9px] font-bold tracking-[0.55em] uppercase text-[#c8a96e]">
              Aura Command
            </span>
          </span>
          <h2 className="font-display text-[4rem] md:text-[6rem] text-white uppercase leading-[0.88] mb-12">
            Total Control.
            <br />
            <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.15)]">
              In Your Hands.
            </span>
          </h2>

          <div className="app-features-list flex flex-col gap-8">
            {[
              {
                t: "Dynamic EQ",
                d: "Fine-tune every frequency or choose from artist-grade presets.",
              },
              {
                t: "Spatial Mapping",
                d: "Scan your ear geometry for a personalized 360-degree soundstage.",
              },
              {
                t: "Find My Aura",
                d: "GPS-precision tracking and proximity alerts for your hardware.",
              },
            ].map((f, i) => (
              <div key={i} className="app-feature flex gap-6 group">
                <div className="mt-1 w-1 h-1 rounded-full bg-[#c8a96e] group-hover:scale-[3] transition-transform duration-300" />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
                    {f.t}
                  </h4>
                  <p className="text-xs text-white/20 leading-relaxed max-w-xs">
                    {f.d}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex gap-4">
            <div className="px-6 py-3 border border-white/10 rounded-sm hover:bg-white/[0.05] cursor-pointer transition-colors">
              <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">
                App Store
              </span>
            </div>
            <div className="px-6 py-3 border border-white/10 rounded-sm hover:bg-white/[0.05] cursor-pointer transition-colors">
              <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">
                Google Play
              </span>
            </div>
          </div>
        </div>

        {/* Right — Phone Mockup */}
        <div className="w-full md:w-1/2 flex justify-center order-1 md:order-2">
          <div className="phone-frame relative w-[280px] md:w-[320px] aspect-[1/2] rounded-[3rem] border-[8px] border-[#1a1a1e] bg-[#000] shadow-[0_50px_100px_rgba(0,0,0,0.8)] overflow-hidden perspective-1000">
            {/* Screen Content Mockup */}
            <div className="absolute inset-0 p-6 flex flex-col gap-6">
              {/* App Logo */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 border border-[#c8a96e] rotate-45 flex items-center justify-center">
                  <div className="w-1 h-1 bg-[#c8a96e]" />
                </div>
                <span className="text-[10px] font-display text-white uppercase tracking-widest">
                  Aura
                </span>
              </div>

              {/* EQ Visualizer Mock */}
              <div className="flex-1 bg-white/[0.03] rounded-2xl border border-white/[0.05] p-4 flex flex-col justify-between">
                <div className="text-[8px] text-white/20 uppercase tracking-widest">
                  Custom Preset 01
                </div>
                <div className="flex items-end gap-1 h-24 mb-4">
                  {[0.4, 0.6, 0.9, 0.5, 0.7, 1, 0.6, 0.4].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-[#c8a96e]/20 to-[#c8a96e]"
                      style={{ height: `${h * 100}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Battery Info */}
              <div className="bg-white/[0.03] rounded-2xl border border-white/[0.05] p-4 flex justify-between items-center">
                <div className="text-[8px] text-white/20 uppercase tracking-widest">
                  Battery Status
                </div>
                <div className="text-xs text-[#c8a96e] font-bold">88%</div>
              </div>

              {/* ANC Toggle */}
              <div className="mt-auto h-20 bg-[#c8a96e] rounded-2xl flex items-center justify-center">
                <span className="text-[10px] text-[#08080a] font-bold uppercase tracking-[0.3em]">
                  ANC: ACTIVE
                </span>
              </div>
            </div>

            {/* Reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
