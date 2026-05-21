export function FunnelStep({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
        <span>{label}</span>
        <span className="text-[#c8a96e]">{value}</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full bg-linear-to-r from-[#c8a96e]/40 to-[#c8a96e]"
          style={{ width: value }}
        />
      </div>
    </div>
  );
}
