export function StatCard({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <div className="p-8 rounded-3xl bg-white/2 border border-white/5 flex flex-col gap-3 hover:border-white/10 transition-all group">
      <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20 group-hover:text-[#c8a96e]/40 transition-colors">
        {label}
      </span>
      <div className="flex items-baseline justify-between gap-4 mt-2">
        <span className="text-3xl font-display uppercase tracking-tight text-white">
          {value}
        </span>
        <span
          className={`text-[9px] font-bold px-3 py-1.5 rounded-lg ${trend.startsWith("+") ? "bg-green-500/10 text-green-500" : "bg-[#c8a96e]/10 text-[#c8a96e]"}`}
        >
          {trend}
        </span>
      </div>
    </div>
  );
}
