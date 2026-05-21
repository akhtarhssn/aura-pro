"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const materials = [
  {
    title: "Anodized Aluminum",
    desc: "Aerospace-grade shells, precision-milled for acoustic neutrality.",
    icon: "Al",
  },
  {
    title: "Protein Leather",
    desc: "Ethically sourced, breathable membrane for infinite comfort.",
    icon: "Pl",
  },
  {
    title: "Titanium Hinges",
    desc: "Multi-axis movement tested for over 100,000 cycles.",
    icon: "Ti",
  },
];

export default function DesignSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax for the main image
      gsap.to(".design-main-img", {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Staggered text reveal
      gsap.fromTo(
        ".design-content > *",
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".design-content",
            start: "top 75%",
          },
        }
      );

      // Material cards reveal
      gsap.fromTo(
        ".material-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".material-grid",
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="design"
      className="relative bg-[#08080a] py-32 md:py-56 overflow-hidden border-t border-white/[0.04]"
    >
      {/* Large background text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 select-none pointer-events-none opacity-[0.02] whitespace-nowrap">
        <span className="font-display text-[30vw] uppercase text-white leading-none">
          AESTHETIC
        </span>
      </div>

      <div className="max-w-screen-xl mx-auto px-8 md:px-16 grid md:grid-cols-2 gap-20 items-center">
        {/* Left — Visual */}
        <div className="relative group">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,169,110,0.1)_0%,transparent_70%)]" />
          <div className="design-main-img relative z-10 aspect-[4/5] overflow-hidden border border-white/10">
             <div className="absolute inset-0 bg-[#0d0d0f]" />
             <Image 
                src="/assets/complete-headphone-close.png" 
                alt="Aura Pro Design" 
                fill 
                className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
             />
             {/* Technical overlay */}
             <div className="absolute top-6 left-6 z-20">
                <span className="text-[10px] font-mono text-[#c8a96e]/60 tracking-widest uppercase">Surface Analysis // 092</span>
             </div>
          </div>
        </div>

        {/* Right — Content */}
        <div className="design-content flex flex-col gap-10">
          <div>
            <span className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-[#c8a96e]/50" />
              <span className="text-[9px] font-bold tracking-[0.55em] uppercase text-[#c8a96e]">
                Masterful Craftsmanship
              </span>
            </span>
            <h2 className="font-display text-[4rem] md:text-[6rem] text-white uppercase leading-[0.88] mb-6">
              Form follows<br />
              <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.15)]">Function</span>
            </h2>
            <p className="text-sm text-white/30 leading-relaxed max-w-sm">
              We stripped away the unnecessary to reveal the essential. Every curve is calculated for acoustics; every material chosen for longevity.
            </p>
          </div>

          <div className="material-grid grid gap-4">
            {materials.map((m, i) => (
              <div
                key={i}
                className="material-card group flex items-start gap-6 p-6 border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-sm border border-[#c8a96e]/30 flex items-center justify-center text-[#c8a96e] font-display text-lg group-hover:bg-[#c8a96e] group-hover:text-[#08080a] transition-all duration-500">
                  {m.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1">
                    {m.title}
                  </h4>
                  <p className="text-xs text-white/20 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
