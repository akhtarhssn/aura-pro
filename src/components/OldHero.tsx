const OldHero = () => {
  return (
    <section className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-[#0a0a0c]">
      {/* Background Gradients & Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(200,169,110,0.05)_0%,_transparent_70%)]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      {/* Corner Brackets */}
      <div className="absolute top-10 left-10 w-20 h-20 border-t border-l border-white/10" />
      <div className="absolute top-10 right-10 w-20 h-20 border-t border-r border-white/10" />
      <div className="absolute bottom-10 left-10 w-20 h-20 border-b border-l border-white/10" />
      <div className="absolute bottom-10 right-10 w-20 h-20 border-b border-r border-white/10" />

      <div className="z-10 flex flex-col items-center text-center px-4">
        <div className="flex items-center gap-4 mb-8 opacity-0 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-[#c8a96e] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8a96e] animate-pulse" />
            Aura Systems v2.0
          </span>
        </div>

        <h1 className="text-8xl md:text-[180px] font-bold tracking-tight text-white leading-[0.75] uppercase font-display animate-in fade-in zoom-in-95 duration-1000 delay-200">
          Aura <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.2)]">Pro</span>
        </h1>

        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 mt-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-500">
          <div className="flex flex-col items-start gap-2 max-w-[200px] text-left">
            <span className="text-[10px] font-bold tracking-widest text-[#c8a96e] uppercase">Soundstage</span>
            <p className="text-xs text-white/40 leading-relaxed">Immersive 360° audio environment powered by dual-core DSP.</p>
          </div>
          <div className="w-px h-12 bg-white/10 hidden md:block" />
          <div className="flex flex-col items-start gap-2 max-w-[200px] text-left">
            <span className="text-[10px] font-bold tracking-widest text-[#c8a96e] uppercase">Endurance</span>
            <p className="text-xs text-white/40 leading-relaxed">Up to 60 hours of continuous playback on a single charge.</p>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center gap-6 animate-in fade-in duration-1000 delay-700">
          <button className="px-12 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[10px] uppercase tracking-[0.4em] font-bold transition-all duration-500 backdrop-blur-md">
            Discover Technology
          </button>
          <div className="flex flex-col items-center gap-4">
            <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-white/20">Scroll to explore</span>
            <div className="w-px h-20 bg-gradient-to-b from-white/20 via-white/5 to-transparent relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1/2 bg-white/40 animate-scroll-line" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Technical Bar */}
      <div className="absolute bottom-0 left-0 w-full px-10 py-6 flex justify-between items-center border-t border-white/5 bg-black/20 backdrop-blur-sm z-20">
        <div className="flex gap-10">
          <div className="flex flex-col">
            <span className="text-[8px] text-white/30 uppercase tracking-widest">Driver</span>
            <span className="text-[10px] text-white/70 uppercase font-bold tracking-wider">40mm Neodymium</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] text-white/30 uppercase tracking-widest">Battery</span>
            <span className="text-[10px] text-white/70 uppercase font-bold tracking-wider">5000 mAh</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] text-white/30 uppercase tracking-widest">ANC</span>
            <span className="text-[10px] text-white/70 uppercase font-bold tracking-wider">-45dB Isolation</span>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-4 text-[8px] text-white/20 tracking-[0.4em] uppercase">
          <span>Lat: 40.7128° N</span>
          <div className="w-1 h-1 rounded-full bg-white/20" />
          <span>Lon: 74.0060° W</span>
        </div>
      </div>
    </section>
  )
}

export default OldHero;
