"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const specs = [
  { label: "Driver Size",        value: "40mm",         unit: "Neodymium" },
  { label: "Frequency Response", value: "6Hz – 40kHz",  unit: "Flat Response" },
  { label: "Impedance",          value: "32Ω",          unit: "Calibrated" },
  { label: "Battery Life",       value: "60h",          unit: "Continuous" },
  { label: "Fast Charge",        value: "22min",        unit: "→ 8 hours" },
  { label: "ANC Depth",          value: "−45dB",        unit: "Noise Floor" },
  { label: "Weight",             value: "250g",         unit: "Ultra-light" },
  { label: "Bluetooth",          value: "5.4",          unit: "AAC · LDAC" },
  { label: "Microphones",        value: "6×",           unit: "Hybrid Beam" },
  { label: "Certification",      value: "Hi-Res",       unit: "Certified Audio" },
];

// Simulated EQ band values for visual waveform
const EQ_BARS = [0.2, 0.4, 0.7, 0.9, 1.0, 0.85, 0.95, 0.75, 0.88, 0.6, 0.5, 0.65, 0.4, 0.55, 0.3, 0.45, 0.25, 0.35, 0.2, 0.3];

export default function SpecsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Heading ─────────────────── */
      gsap.fromTo(".specs-head > *", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, stagger: 0.1, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".specs-head", start: "top 80%" },
      });

      /* ── Big number count-up ─────── */
      const numEl = document.querySelector<HTMLElement>(".specs-big-num");
      if (numEl) {
        gsap.fromTo({ val: 0 }, { val: 60 }, {
          duration: 1.6, ease: "power2.out",
          onUpdate() { numEl.textContent = String(Math.round((this as { targets: () => Array<{val: number}> }).targets()[0].val)); },
          scrollTrigger: { trigger: numEl, start: "top 80%" },
        });
      }

      /* ── Spec rows ───────────────── */
      gsap.fromTo(".spec-row", { opacity: 0, x: 40 }, {
        opacity: 1, x: 0, stagger: 0.055, duration: 0.7, ease: "power2.out",
        scrollTrigger: { trigger: ".specs-table", start: "top 75%" },
      });

      /* ── EQ bars ─────────────────── */
      if (barsRef.current) {
        const bars = barsRef.current.querySelectorAll<HTMLElement>(".eq-bar");
        gsap.fromTo(bars, { scaleY: 0 }, {
          scaleY: 1, stagger: 0.03, duration: 0.6, ease: "back.out(1.5)",
          scrollTrigger: { trigger: barsRef.current, start: "top 80%" },
        });

        // Continuous subtle animation
        bars.forEach((bar, i) => {
          gsap.to(bar, {
            scaleY: `+=${Math.random() * 0.15 + 0.05}`,
            yoyo: true,
            repeat: -1,
            duration: 0.8 + Math.random() * 0.8,
            ease: "sine.inOut",
            delay: i * 0.05,
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sound"
      className="relative bg-[#08080a] py-32 md:py-48 overflow-hidden border-t border-white/[0.04]"
    >
      {/* Subtle grid bg */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.018]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-screen-xl mx-auto px-8 md:px-16">

        {/* ── Section heading ──────────────────────────────────── */}
        <div className="specs-head mb-20">
          <span className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-[#c8a96e]/40" />
            <span className="text-[9px] font-bold tracking-[0.55em] uppercase text-[#c8a96e]">Technical Specifications</span>
          </span>
          <h2 className="font-display text-6xl md:text-[7rem] text-white uppercase leading-[0.85]">
            Built to<br />
            <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.12)]">Spec</span>
          </h2>
        </div>

        {/* ── Main two-col grid ─────────────────────────────── */}
        <div className="grid md:grid-cols-[1fr_1.1fr] gap-16 md:gap-24 items-start">

          {/* ── Left column ─────────── */}
          <div className="flex flex-col gap-16">
            {/* Big count-up number */}
            <div>
              <div className="relative inline-flex flex-col leading-none">
                <span className="specs-big-num font-display text-[130px] md:text-[180px] leading-none text-shimmer select-none">
                  60
                </span>
                <span className="text-[10px] uppercase tracking-[0.5em] text-white/20 -mt-3 ml-1">
                  Hours of battery life
                </span>
              </div>
            </div>

            {/* EQ Visualizer */}
            <div>
              <span className="text-[9px] uppercase tracking-[0.4em] text-white/20 mb-4 block">Frequency Visualization</span>
              <div ref={barsRef} className="flex items-end gap-[3px] h-24">
                {EQ_BARS.map((h, i) => (
                  <div
                    key={i}
                    className="eq-bar flex-1 rounded-sm origin-bottom"
                    style={{
                      height: `${h * 100}%`,
                      background: `linear-gradient(to top, #c8a96e, rgba(200,169,110,${h * 0.3}))`,
                      opacity: 0.7 + h * 0.3,
                    }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-[8px] text-white/15">6 Hz</span>
                <span className="text-[8px] text-white/15">1 kHz</span>
                <span className="text-[8px] text-white/15">40 kHz</span>
              </div>
            </div>

            {/* Caption */}
            <p className="text-sm text-white/25 leading-relaxed max-w-xs">
              Every figure is a deliberate engineering choice. No rounding, no marketing math.
            </p>
          </div>

          {/* ── Right column — spec table ─ */}
          <div className="specs-table">
            {specs.map((s, i) => (
              <div
                key={s.label}
                className="spec-row group flex items-center justify-between gap-4 py-5 border-b border-white/[0.05] cursor-default"
              >
                <span className="text-[9px] uppercase tracking-[0.35em] text-white/25 group-hover:text-[#c8a96e] transition-colors duration-400 flex-shrink-0">
                  {s.label}
                </span>
                <div className="flex-1 h-px bg-white/[0.04] group-hover:bg-[#c8a96e]/15 transition-colors duration-400" />
                <div className="flex flex-col items-end">
                  <span className="text-sm font-semibold text-white/80 group-hover:text-white transition-colors duration-300 leading-tight">
                    {s.value}
                  </span>
                  <span className="text-[8px] text-white/20 uppercase tracking-widest">
                    {s.unit}
                  </span>
                </div>
              </div>
            ))}

            {/* Bottom badge */}
            <div className="mt-10 inline-flex items-center gap-3 px-5 py-3 border border-[#c8a96e]/20 bg-[#c8a96e]/[0.04]">
              <div className="w-2 h-2 rounded-full bg-[#c8a96e] animate-pulse" />
              <span className="text-[9px] uppercase tracking-[0.4em] text-[#c8a96e]/80 font-bold">
                Hi-Res Audio Certified
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
