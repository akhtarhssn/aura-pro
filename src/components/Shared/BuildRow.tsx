import { CheckCircle2, RefreshCw } from "lucide-react";

export function BuildRow({
  version,
  status,
  date,
  size,
  active,
}: {
  version: string;
  status: string;
  date: string;
  size: string;
  active?: boolean;
}) {
  return (
    <div
      className={`p-6 rounded-2xl border flex items-center justify-between group cursor-pointer transition-all ${active ? "bg-[#c8a96e]/5 border-[#c8a96e]/20" : "bg-white/1 border-white/5 hover:border-white/10"}`}
    >
      <div className="flex items-center gap-8">
        <div>
          <p className="text-sm font-bold">{version}</p>
          <p className="text-[9px] text-white/20 uppercase tracking-widest mt-0.5">
            Build Node 4821
          </p>
        </div>
        <div
          className={`px-2 py-1 rounded text-[8px] font-bold uppercase tracking-widest ${status === "Stable" ? "bg-green-500/10 text-green-500" : "bg-white/10 text-white/30"}`}
        >
          {status}
        </div>
      </div>
      <div className="flex items-center gap-12 text-[10px] text-white/30 uppercase tracking-widest font-bold">
        <span>{date}</span>
        <span>{size}</span>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-white hover:bg-[#c8a96e] hover:text-black transition-all">
          {active ? (
            <>
              <CheckCircle2 size={12} /> Active
            </>
          ) : (
            <>
              <RefreshCw size={12} /> Revert
            </>
          )}
        </button>
      </div>
    </div>
  );
}
