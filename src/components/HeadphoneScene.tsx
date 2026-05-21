"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PART_LABELS = [
  // Top labels
  { id: "ear-box-left", title: "LEFT EARCUP\nASSEMBLY", pos: "top", bottom: "42%", left: "12%" },
  { id: "motherboard", title: "LEFT CONTROL\nBOARD & BATTERY", pos: "top", bottom: "42%", left: "28%" },
  { id: "hinge", title: "CENTRAL SIGNAL\nPROCESSING MODULE", pos: "top", bottom: "42%", left: "50%" },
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

export default function HeadphoneScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>("");

  useEffect(() => {
    fetch("/assets/headphone.svg")
      .then((res) => res.text())
      .then((text) => {
        const updatedText = text.replace(/clip-path="[^"]*"/g, "");
        setSvgContent(updatedText);
      });
  }, []);

  useEffect(() => {
    if (!svgContent || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const parts = [
        { id: "#ear-box-left", x: -650, y: 0 },
        { id: "#inner-ear-box", x: -450, y: 0 },
        { id: "#motherboard", x: -320, y: 0 },
        { id: "#rubber-left", x: -200, y: 0 },
        { id: "#speaker-left", x: -120, y: 0 },
        { id: "#left-cusion", x: 60, y: 0 },
        { id: "#right-cusion", x: -60, y: 0 },
        { id: "#battery", x: 210, y: 0 },
        { id: "#speaker-right", x: 335, y: 0 },
        { id: "#inner-ear-box-right", x: 500, y: 0 },
        { id: "#ear-box-right", x: 650, y: 0 },
      ];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=2500",
          scrub: 1,
          pin: true,
        },
      });

      gsap.set(".part-label", { opacity: 0, y: 30 });
      gsap.set(".label-line", { scaleY: 0 });

      tl.to(parts.map((p) => p.id), {
        x: (index) => parts[index].x,
        duration: 2,
        ease: "power3.inOut",
      }, "start")
        .to(".part-label", {
          opacity: 1,
          y: 0,
          stagger: 0.05,
          duration: 1,
          ease: "expo.out"
        }, "start+=0.5")
        .to(".label-line", {
          scaleY: 1,
          transformOrigin: (i, el) => el.parentElement?.style.bottom === "8%" ? "bottom" : "top",
          stagger: 0.05,
          duration: 0.8,
          ease: "power2.out"
        }, "start+=0.8");

    }, containerRef);

    return () => ctx.revert();
  }, [svgContent]);

  return (
    <div ref={containerRef} className="w-full h-screen flex items-center justify-center bg-[#0a0a0c] relative overflow-hidden font-sans">
      {/* Premium Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(40,40,50,0.3)_0%,_transparent_70%)]" />

      <div className="w-full max-w-7xl mx-auto px-4 relative z-10">
        {svgContent ? (
          <div
            className="w-full h-auto drop-shadow-[0_40px_100px_rgba(0,0,0,0.9)] flex justify-center headphone-svg overflow-visible"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        ) : (
          <div className="w-full h-[600px] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white/20"></div>
          </div>
        )}
      </div>

      {/* Part Labels */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {PART_LABELS.map((label, i) => (
          <div
            key={i}
            className="absolute part-label flex flex-col items-center"
            style={{
              bottom: label.bottom,
              left: label.left,
              transform: "translateX(-50%)"
            }}
          >
            {label.pos === "bottom" && (
              <div className="relative flex flex-col items-center">
                <div className="w-px h-28 bg-gradient-to-t from-white/60 to-transparent label-line mb-3" />
                <div className="absolute -top-1 w-1.5 h-1.5 rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
              </div>
            )}

            <div className="text-center px-4 py-2 border border-white/10 bg-white/5 backdrop-blur-xl rounded-sm">
              <span className="block text-[9px] font-bold tracking-[0.25em] text-white/90 uppercase whitespace-pre-line leading-relaxed">
                {label.title}
              </span>
            </div>

            {label.pos === "top" && (
              <div className="relative flex flex-col items-center">
                <div className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
                <div className="w-px h-28 bg-gradient-to-b from-white/60 to-transparent label-line mt-3" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}