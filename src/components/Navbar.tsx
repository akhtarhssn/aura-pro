"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.5 }
    );
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-700 nav-blur ${
        scrolled
          ? "bg-[#08080a]/80 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-8 md:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 border border-[#c8a96e] rotate-45 flex items-center justify-center group-hover:bg-[#c8a96e] transition-all duration-500">
               <div className="w-1.5 h-1.5 bg-[#c8a96e] group-hover:bg-[#08080a]" />
            </div>
            <span className="font-body italic text-2xl tracking-widest text-white group-hover:text-[#c8a96e] transition-colors">
              AURA
            </span>
          </div>

        {/* Center nav links */}
        <ul className="hidden md:flex items-center gap-10">
          {["Technology", "Sound", "Design", "Order"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-[10px] font-semibold tracking-[0.3em] uppercase text-white/40 hover:text-white/80 transition-colors duration-300"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#order"
          className="hidden md:flex items-center gap-2 px-6 py-2.5 border border-[#c8a96e]/40 text-[#c8a96e] text-[9px] uppercase tracking-[0.35em] font-bold hover:bg-[#c8a96e] hover:text-[#08080a] transition-all duration-400"
        >
          Pre-Order
        </a>
      </div>
    </nav>
  );
}
