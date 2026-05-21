export function ColorSwatch({
  color,
  label,
}: {
  color: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 bg-white/2 border border-white/5 rounded-xl px-3 py-2">
      <div
        className="w-6 h-6 rounded-md shadow-inner border border-white/10"
        style={{ backgroundColor: color }}
      />
      <div>
        <p className="text-[10px] font-bold">{label}</p>
        <p className="text-[8px] text-white/20 uppercase font-mono tracking-widest">
          {color}
        </p>
      </div>
    </div>
  );
}
