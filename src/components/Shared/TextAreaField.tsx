export function TextAreaField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="space-y-2">
      <label
        className="text-[9px] font-bold uppercase tracking-widest text-white/20 ml-1"
        htmlFor={label.toLowerCase().replace(" ", "-")}
      >
        {label}
      </label>
      <textarea
        id={label.toLowerCase().replace(" ", "-")}
        rows={3}
        defaultValue={value}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:border-[#c8a96e]/40 outline-none transition-all resize-none"
      />
    </div>
  );
}
