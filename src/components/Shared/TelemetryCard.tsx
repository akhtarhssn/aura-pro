export function TelemetryCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="p-10 rounded-3xl bg-white/1 border border-white/5 group hover:border-[#c8a96e]/20 transition-all">
      <div className="w-12 h-12 rounded-2xl bg-[#c8a96e]/10 flex items-center justify-center text-[#c8a96e] mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-2">
        {label}
      </p>
      <p className="text-3xl font-display uppercase tracking-tighter text-white mb-2">
        {value}
      </p>
      <p className="text-[10px] text-white/30 uppercase tracking-widest">
        {sub}
      </p>
    </div>
  );
}
