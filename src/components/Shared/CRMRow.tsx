import { ChevronRight } from "lucide-react";
import { Button } from "../ui/button";

export function CRMRow({
  name,
  email,
  date,
  tier,
  status,
}: {
  name: string;
  email: string;
  date: string;
  tier: string;
  status: string;
}) {
  return (
    <tr className="hover:bg-white/1 transition-colors group cursor-default">
      <td className="px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-[10px] font-bold text-white/20 uppercase">
            {name.charAt(0)}
          </div>
          <div>
            <p className="text-xs font-bold group-hover:text-[#c8a96e] transition-all">
              {name}
            </p>
            <p className="text-[10px] text-white/20 uppercase tracking-widest">
              {email}
            </p>
          </div>
        </div>
      </td>
      <td className="px-8 py-6 text-[10px] font-bold text-white/30 uppercase tracking-widest">
        {date}
      </td>
      <td className="px-8 py-6">
        <span
          className={`text-[9px] font-bold px-3 py-1.5 rounded-lg border uppercase tracking-widest ${
            tier === "Platinum"
              ? "border-[#c8a96e] text-[#c8a96e] bg-[#c8a96e]/5"
              : "border-white/5 text-white/40"
          }`}
        >
          {tier}
        </span>
      </td>
      <td className="px-8 py-6">
        <div className="flex items-center gap-2">
          <div
            className={`w-1.5 h-1.5 rounded-full ${status === "Verified" ? "bg-green-500" : "bg-orange-500"}`}
          />
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
            {status}
          </span>
        </div>
      </td>
      <td className="px-8 py-6 text-right">
        <Button className="p-2.5 rounded-lg bg-white/5 hover:bg-[#c8a96e] hover:text-black transition-all">
          <ChevronRight size={14} />
        </Button>
      </td>
    </tr>
  );
}
