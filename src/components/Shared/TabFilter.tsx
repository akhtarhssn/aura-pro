export function TabFilter({
  label,
  active,
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <button
      className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${active ? "bg-white/5 text-white" : "text-white/20 hover:text-white"}`}
    >
      {label}
    </button>
  );
}
