"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance stagger timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(badgeRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, delay: 0.3 })
        .fromTo(titleRef.current, { opacity: 0, y: 40, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 1.2 }, "-=0.6")
        .fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9 }, "-=0.7")
        .fromTo(imageRef.current, { opacity: 0, y: 60, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 1.4 }, "-=0.8")
        .fromTo(statsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
        .fromTo(scrollCueRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.2");

      // Parallax on scroll
      gsap.to(imageRef.current, {
        y: -80,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(titleRef.current, {
        y: -50,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "60% top",
          scrub: 1,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { label: "Driver", value: "40mm", sub: "Neodymium" },
    { label: "Battery", value: "60h", sub: "Playtime" },
    { label: "ANC", value: "45dB", sub: "Isolation" },
    { label: "Weight", value: "250g", sub: "Ultra-light" },
  ];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full min-h-screen bg-[#08080a] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-[radial-gradient(circle,rgba(200,169,110,0.07)_0%,transparent_65%)]" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      </div>

      {/* Corner Brackets */}
      <div className="absolute top-20 left-10 w-16 h-16 border-t-2 border-l-2 border-[#c8a96e]/20" />
      <div className="absolute top-20 right-10 w-16 h-16 border-t-2 border-r-2 border-[#c8a96e]/20" />
      <div className="absolute bottom-20 left-10 w-16 h-16 border-b-2 border-l-2 border-[#c8a96e]/20" />
      <div className="absolute bottom-20 right-10 w-16 h-16 border-b-2 border-r-2 border-[#c8a96e]/20" />

      {/* Side tech labels */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-1 items-start">
        <span className="text-[8px] text-white/15 uppercase tracking-[0.4em] rotate-180 [writing-mode:vertical-lr]">
          Model WH–2024
        </span>
      </div>
      <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-1 items-end">
        <span className="text-[8px] text-white/15 uppercase tracking-[0.4em] [writing-mode:vertical-lr]">
          Aura Pro Audio System
        </span>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 md:px-12 w-full max-w-screen-xl mx-auto">

        {/* Badge */}
        <div ref={badgeRef} className="flex items-center gap-3 mb-10">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#c8a96e]" />
          <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-[#c8a96e] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8a96e] animate-pulse inline-block" />
            Next-Generation Audio · 2024
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#c8a96e]" />
        </div>

        {/* Headline */}
        <h1
          ref={titleRef}
          className="font-display text-[80px] md:text-[140px] lg:text-[180px] leading-[0.82] tracking-tight text-white uppercase mb-8"
        >
          Sound
          <br />
          <span className="relative inline-block">
            <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.15)]">Redefined</span>
          </span>
        </h1>

        {/* Subtitle */}
        <div ref={subtitleRef} className="max-w-xl mb-12">
          <p className="text-sm md:text-base text-white/35 leading-relaxed tracking-wide">
            Engineered for audiophiles. Every component precision-tuned.
            Experience sound the way artists intended it.
          </p>
        </div>

        {/* Headphone image */}
        <div ref={imageRef} className="relative w-full max-w-3xl mb-16">
          {/* Glow under image */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[radial-gradient(ellipse,rgba(200,169,110,0.15)_0%,transparent_70%)] blur-xl" />
          <Image
            src="/assets/complete-headphone-wider.png"
            alt="Aura Pro Headphone"
            width={1200}
            height={800}
            priority
            className="w-full h-auto object-contain drop-shadow-[0_40px_120px_rgba(0,0,0,0.9)] select-none"
          />
        </div>

        {/* Stats bar */}
        <div ref={statsRef} className="w-full max-w-2xl flex items-center justify-between gap-4 mb-16">
          {stats.map((s, i) => (
            <div key={s.label} className="flex items-center gap-4">
              <div className="flex flex-col items-center">
                <span className="text-[9px] text-white/30 uppercase tracking-[0.3em] mb-1">{s.label}</span>
                <span className="text-xl md:text-2xl font-display text-white leading-none">{s.value}</span>
                <span className="text-[8px] text-[#c8a96e] tracking-wider uppercase mt-0.5">{s.sub}</span>
              </div>
              {i < stats.length - 1 && (
                <div className="w-px h-10 bg-white/8 mx-2" />
              )}
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-12 py-4 bg-[#c8a96e] text-[#08080a] text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#d4b97e] transition-all duration-300">
            Pre-Order Now
          </button>
          <button className="px-12 py-4 border border-white/10 text-white/60 text-[10px] uppercase tracking-[0.4em] font-bold hover:border-white/30 hover:text-white transition-all duration-300 backdrop-blur-md">
            Explore Technology
          </button>
        </div>
      </div>

      {/* Scroll cue */}
      <div ref={scrollCueRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span className="text-[8px] uppercase tracking-[0.5em] text-white/20">Scroll to dissect</span>
        <div className="w-px h-16 bg-gradient-to-b from-white/15 to-transparent relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-full bg-[#c8a96e]/60 scroll-line-indicator" />
        </div>
      </div>
    </section>
  );
}