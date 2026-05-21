export default function Footer() {
  return (
    <footer className="relative bg-[#08080a] border-t border-white/[0.05] overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#c8a96e]/25 to-transparent" />

      <div className="max-w-screen-xl mx-auto px-8 md:px-16">

        {/* ── Top band: logo + tagline ─────────────────── */}
        <div className="py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8 border-b border-white/[0.05]">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 border border-[#c8a96e]/50 rotate-45 flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-[#c8a96e]" />
            </div>
            <div>
              <span className="block text-white font-display text-2xl tracking-[0.15em] uppercase leading-none">Aura</span>
              <span className="block text-[8px] uppercase tracking-[0.4em] text-white/20 mt-0.5">Pro Audio Systems</span>
            </div>
          </div>
          <p className="text-xs text-white/20 max-w-xs leading-relaxed">
            Precision-engineered audio for those who hear the difference.
            Every detail matters.
          </p>
          <a
            href="#order"
            className="inline-flex items-center gap-4 px-8 py-3 border border-[#c8a96e]/30 text-[#c8a96e] text-[9px] uppercase tracking-[0.4em] font-bold hover:bg-[#c8a96e]/10 transition-all duration-400 self-start md:self-auto"
          >
            Pre-Order
            <span className="w-4 h-px bg-[#c8a96e]" />
          </a>
        </div>

        {/* ── Middle: link columns ─────────────────────── */}
        <div className="py-14 grid grid-cols-2 md:grid-cols-4 gap-10 border-b border-white/[0.05]">
          {[
            {
              heading: "Product",
              links: ["Overview", "Technology", "Specifications", "Compare Models"],
            },
            {
              heading: "Company",
              links: ["About Aura", "Careers", "Press Room", "Investor Relations"],
            },
            {
              heading: "Support",
              links: ["Help Center", "Warranty Claims", "Returns", "Authorized Dealers"],
            },
            {
              heading: "Connect",
              links: ["Instagram", "Twitter / X", "YouTube", "Newsletter"],
            },
          ].map((col) => (
            <div key={col.heading} className="flex flex-col gap-5">
              <span className="text-[9px] font-bold uppercase tracking-[0.45em] text-[#c8a96e]/60">
                {col.heading}
              </span>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-[11px] text-white/20 hover:text-white/60 transition-colors duration-300 tracking-wide"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom: legal + certifications ──────────── */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[8px] uppercase tracking-[0.4em] text-white/12">
            © 2024 Aura Acoustics Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a key={item} href="#" className="text-[8px] uppercase tracking-[0.35em] text-white/15 hover:text-white/30 transition-colors duration-300">
                {item}
              </a>
            ))}
          </div>
          <p className="text-[8px] uppercase tracking-[0.35em] text-white/10">
            Model WH–2024 · Hi-Res Audio
          </p>
        </div>
      </div>
    </footer>
  );
}
