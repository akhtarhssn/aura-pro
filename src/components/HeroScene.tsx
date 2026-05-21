"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PART_LABELS = [
  // Top labels
  { id: "ear-box-left", title: "LEFT EARCUP\nASSEMBLY", pos: "top", bottom: "42%", left: "12%" },
  { id: "motherboard", title: "LEFT CONTROL\nBOARD & BATTERY", pos: "top", bottom: "42%", left: "28%" },
  { id: "hinge", title: "CENTRAL SIGNAL\nMODULE", pos: "top", bottom: "42%", left: "50%" },
  { id: "battery", title: "RIGHT PCB\n& SENSORS", pos: "top", bottom: "42%", left: "72%" },
  { id: "ear-box-right", title: "RIGHT EARCUP\nASSEMBLY", pos: "top", bottom: "42%", left: "88%" },
  // Bottom labels
  { id: "inner-ear-box", title: "ACOUSTIC\nMESH", pos: "bottom", bottom: "8%", left: "22%" },
  { id: "speaker-left", title: "PRIMARY\nDRIVER", pos: "bottom", bottom: "8%", left: "40%" },
  { id: "left-cusion", title: "MEMORY\nCUSHION", pos: "bottom", bottom: "8%", left: "47%" },
  { id: "right-cusion", title: "MEMORY\nCUSHION", pos: "bottom", bottom: "8%", left: "53%" },
  { id: "speaker-right", title: "PRIMARY\nDRIVER", pos: "bottom", bottom: "8%", left: "60%" },
  { id: "inner-ear-box-right", title: "ACOUSTIC\nMESH", pos: "bottom", bottom: "8%", left: "78%" },
];

const PARTS = [
  { id: "#ear-box-left", x: -650 },
  { id: "#inner-ear-box", x: -450 },
  { id: "#motherboard", x: -320 },
  { id: "#rubber-left", x: -200 },
  { id: "#speaker-left", x: -120 },
  { id: "#left-cusion", x: 60 },
  { id: "#right-cusion", x: -60 },
  { id: "#battery", x: 210 },
  { id: "#speaker-right", x: 335 },
  { id: "#inner-ear-box-right", x: 500 },
  { id: "#ear-box-right", x: 650 },
];

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState("");

  // ── Load SVG ────────────────────────────────────────────
  useEffect(() => {
    fetch("/assets/headphone.svg")
      .then((r) => r.text())
      .then((t) => setSvgContent(t.replace(/clip-path="[^"]*"/g, "")));
  }, []);

  // ── Master GSAP timeline ─────────────────────────────────
  useEffect(() => {
    if (!svgContent || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // ── Initial state of labels / lines ─────────────────
      gsap.set(".part-label", { opacity: 0, y: 20 });
      gsap.set(".label-line", { scaleY: 0 });

      // ── One giant pinned timeline ────────────────────────
      //    total scroll = 5 × viewport  (pinned for 5 screens)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=5000",
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
        },
      });

      // ──────────────────────────────────────────────────────
      //  PHASE 1  (progress 0 → 0.25)
      //  Hero copy fades + rises, SVG slides up into center
      // ──────────────────────────────────────────────────────
      tl.to(heroTextRef.current, {
        opacity: 0,
        y: -80,
        duration: 1,
        ease: "power2.in",
      }, "phase1")
        .to(svgWrapRef.current, {
          // move from its starting y-offset up to center
          y: 0,
          scale: 1,
          duration: 1.5,
          ease: "power3.out",
        }, "phase1+=0.2");

      // ──────────────────────────────────────────────────────
      //  PHASE 2  (progress 0.25 → 1)
      //  Parts explode outward
      // ──────────────────────────────────────────────────────
      tl.to(
        PARTS.map((p) => p.id),
        {
          x: (i) => PARTS[i].x,
          duration: 2.5,
          ease: "power3.inOut",
        },
        "phase2"
      );

      // ──────────────────────────────────────────────────────
      //  PHASE 3  (starts during explosion, finishes after)
      //  Labels & lines appear
      // ──────────────────────────────────────────────────────
      tl.to(".part-label", {
        opacity: 1,
        y: 0,
        stagger: 0.06,
        duration: 1,
        ease: "expo.out",
      }, "phase2+=1.2")
        .to(".label-line", {
          scaleY: 1,
          transformOrigin: (_, el) =>
            (el as HTMLElement).parentElement?.style.bottom === "8%"
              ? "bottom"
              : "top",
          stagger: 0.06,
          duration: 0.8,
          ease: "power2.out",
        }, "phase2+=1.5");

    }, containerRef);

    return () => ctx.revert();
  }, [svgContent]);

  // ── Render ───────────────────────────────────────────────
  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-[#08080a] overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-[radial-gradient(circle,rgba(200,169,110,0.06)_0%,transparent_65%)]" />
      </div>

      {/* Corner brackets */}
      <div className="absolute top-20 left-10 w-16 h-16 border-t-2 border-l-2 border-[#c8a96e]/15 pointer-events-none" />
      <div className="absolute top-20 right-10 w-16 h-16 border-t-2 border-r-2 border-[#c8a96e]/15 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-16 h-16 border-b-2 border-l-2 border-[#c8a96e]/15 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-16 h-16 border-b-2 border-r-2 border-[#c8a96e]/15 pointer-events-none" />

      {/* ── HERO COPY ────────────────────────────────────── */}
      <div
        ref={heroTextRef}
        className="absolute inset-x-0 top-0 z-30 flex flex-col items-center text-center pt-28 px-6 pointer-events-none"
      >
        {/* Badge */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#c8a96e]" />
          <span className="text-[10px] font-bold tracking-[0.55em] uppercase text-[#c8a96e] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8a96e] animate-pulse inline-block" />
            Next-Generation Audio · 2024
          </span>
          <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#c8a96e]" />
        </div>

        {/* Headline */}
        <h1 className="font-display text-[80px] md:text-[130px] lg:text-[160px] leading-[0.84] tracking-tight text-white uppercase">
          Sound
          <br />
          <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.15)]">
            Redefined
          </span>
        </h1>

        {/* Sub-copy */}
        <p className="mt-6 text-sm text-white/30 leading-relaxed max-w-sm">
          Engineered for audiophiles. Scroll to dissect every component.
        </p>

        {/* Scroll cue */}
        <div className="mt-10 flex flex-col items-center gap-3">
          <span className="text-[8px] uppercase tracking-[0.5em] text-white/20">
            Scroll to dissect
          </span>
          <div className="w-px h-14 bg-gradient-to-b from-white/15 to-transparent relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-full bg-[#c8a96e]/60 scroll-line-indicator" />
          </div>
        </div>
      </div>

      {/* ── SVG HEADPHONE ────────────────────────────────── */}
      {/*
          Starts shifted down so it feels "below the fold" during hero phase.
          Phase 1 animation moves it y: 0 (centered).
          scale starts 0.85 to feel smaller/product-shot-ish, grows to 1.
      */}
      <div
        ref={svgWrapRef}
        className="absolute inset-0 z-10 flex items-center justify-center will-change-transform"
        style={{ transform: "translateY(26%) scale(0.82)" }}
      >
        <div className="w-full max-w-5xl mx-auto px-4 relative">
          {svgContent ? (
            <div
              className="headphone-svg w-full h-auto flex justify-center overflow-visible drop-shadow-[0_40px_100px_rgba(0,0,0,0.95)]"
              dangerouslySetInnerHTML={{ __html: svgContent }}
            />
          ) : (
            <div className="w-full h-[500px] flex items-center justify-center">
              <div className="w-10 h-10 rounded-full border border-[#c8a96e]/30 border-t-[#c8a96e] animate-spin" />
            </div>
          )}
        </div>
      </div>

      {/* ── PART LABELS ──────────────────────────────────── */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {PART_LABELS.map((label, i) => (
          <div
            key={i}
            className="absolute part-label flex flex-col items-center"
            style={{
              bottom: label.bottom,
              left: label.left,
              transform: "translateX(-50%)",
            }}
          >
            {label.pos === "bottom" && (
              <div className="relative flex flex-col items-center">
                <div className="w-px h-28 bg-gradient-to-t from-white/50 to-transparent label-line mb-3" />
                <div className="absolute -top-1 w-1.5 h-1.5 rounded-full bg-[#c8a96e]/80 shadow-[0_0_6px_#c8a96e]" />
              </div>
            )}

            <div className="text-center px-3 py-2 border border-white/8 bg-black/50 backdrop-blur-md rounded-sm">
              <span className="block text-[9px] font-bold tracking-[0.25em] text-white/80 uppercase whitespace-pre-line leading-relaxed">
                {label.title}
              </span>
            </div>

            {label.pos === "top" && (
              <div className="relative flex flex-col items-center">
                <div className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-[#c8a96e]/80 shadow-[0_0_6px_#c8a96e]" />
                <div className="w-px h-28 bg-gradient-to-b from-white/50 to-transparent label-line mt-3" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
