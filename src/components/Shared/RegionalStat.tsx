export function RegionalStat({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <div>
      <p className="text-[9px] uppercase tracking-widest text-white/20 mb-1">
        {label}
      </p>
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold">{value}</span>
        <span
          className={`text-[8px] ${trend.startsWith("+") ? "text-green-500" : "text-[#c8a96e]"}`}
        >
          {trend}
        </span>
      </div>
    </div>
  );
}
