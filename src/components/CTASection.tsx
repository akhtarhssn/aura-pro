"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Image parallax ─────────── */
      gsap.to(".cta-img", {
        y: -20, scale: 1.04, ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      /* ── Content slide-in ─────── */
      gsap.fromTo(".cta-line", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, stagger: 0.08, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".cta-text-block", start: "top 75%" },
      });

      /* ── Price pop ────────────── */
      gsap.fromTo(".cta-price", { opacity: 0, scale: 0.92 }, {
        opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.4)",
        scrollTrigger: { trigger: ".cta-price", start: "top 85%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="order"
      className="relative bg-[#08080a] overflow-hidden border-t border-white/[0.04]"
    >
      {/* ── Full-bleed image background at top half ───────── */}
      <div className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08080a]/30 via-transparent to-[#08080a] z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08080a]/60 to-transparent z-10" />

        {/* Gold glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[radial-gradient(ellipse,rgba(200,169,110,0.12)_0%,transparent_65%)] z-10" />

        <div className="cta-img absolute inset-0 flex items-center justify-center">
          <Image
            src="/assets/complete-headphone-wider.png"
            alt="Aura Pro Headphone"
            fill
            className="object-contain object-center scale-90 select-none"
            style={{ filter: "drop-shadow(0 60px 120px rgba(0,0,0,0.95))" }}
          />
        </div>

        {/* Top label */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#c8a96e]/50" />
          <span className="text-[9px] font-bold tracking-[0.55em] uppercase text-[#c8a96e]">
            Limited Edition · 2024
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#c8a96e]/50" />
        </div>
      </div>

      {/* ── Bottom content panel ──────────────────────────── */}
      <div className="max-w-screen-xl mx-auto px-8 md:px-16 pt-12 pb-32">

        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">

          {/* ── Left: Headline ────── */}
          <div className="cta-text-block flex flex-col gap-3">
            <div className="cta-line">
              <h2 className="font-display text-[80px] md:text-[110px] text-white uppercase leading-[0.84]">
                Own the
              </h2>
            </div>
            <div className="cta-line">
              <h2 className="font-display text-[80px] md:text-[110px] uppercase leading-[0.84] text-transparent [-webkit-text-stroke:1px_rgba(200,169,110,0.5)]">
                Silence.
              </h2>
            </div>
            <p className="cta-line text-sm text-white/30 leading-relaxed max-w-sm mt-6">
              Limited first-run edition. Each unit individually tested and certified by our acoustic engineers. Ships with a bespoke aluminium case and calibration guide.
            </p>

            {/* Social proof */}
            <div className="cta-line flex items-center gap-6 mt-4">
              <div className="flex flex-col">
                <span className="font-display text-2xl text-white">4.97</span>
                <span className="text-[8px] uppercase tracking-widest text-white/25">Avg. rating</span>
              </div>
              <div className="w-px h-10 bg-white/8" />
              <div className="flex flex-col">
                <span className="font-display text-2xl text-white">12K+</span>
                <span className="text-[8px] uppercase tracking-widest text-white/25">Pre-orders</span>
              </div>
              <div className="w-px h-10 bg-white/8" />
              <div className="flex flex-col">
                <span className="font-display text-2xl text-white">180</span>
                <span className="text-[8px] uppercase tracking-widest text-white/25">Countries</span>
              </div>
            </div>
          </div>

          {/* ── Right: Order card ─── */}
          <div className="flex flex-col">
            {/* Glass order card */}
            <div className="border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-8 flex flex-col gap-6">
              {/* Price header */}
              <div className="cta-price flex items-end justify-between">
                <div>
                  <span className="text-[9px] text-white/25 uppercase tracking-widest block mb-1">Starting at</span>
                  <span className="font-display text-6xl text-white leading-none">$449</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-[#c8a96e] uppercase tracking-widest block">Free shipping</span>
                  <span className="text-[9px] text-white/20 uppercase tracking-widest">Worldwide</span>
                </div>
              </div>

              <div className="h-px bg-white/[0.06]" />

              {/* Inclusions */}
              <ul className="flex flex-col gap-3">
                {[
                  "Aura Pro Headphones",
                  "Bespoke Aluminium Case",
                  "USB-C Braided Cable",
                  "Acoustic Calibration Guide",
                  "2-Year Warranty",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-xs text-white/50">
                    <span className="w-1 h-1 rounded-full bg-[#c8a96e] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="h-px bg-white/[0.06]" />

              {/* Buttons */}
              <div className="flex flex-col gap-3">
                <button className="w-full py-4 bg-[#c8a96e] hover:bg-[#d4b97e] text-[#08080a] text-[10px] uppercase tracking-[0.45em] font-bold transition-all duration-300">
                  Pre-Order Now
                </button>
                <button className="w-full py-4 border border-white/10 hover:border-white/20 text-white/40 hover:text-white text-[10px] uppercase tracking-[0.35em] font-bold transition-all duration-300">
                  Contact Sales
                </button>
              </div>

              <p className="text-center text-[8px] uppercase tracking-widest text-white/15">
                30-day returns · No questions asked
              </p>
            </div>

            {/* Certifications strip */}
            <div className="mt-4 flex items-center justify-between px-2">
              {["Hi-Res Audio", "Bluetooth 5.4", "USB-C PD", "LDAC"].map((cert) => (
                <span key={cert} className="text-[8px] uppercase tracking-[0.3em] text-white/20">{cert}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
