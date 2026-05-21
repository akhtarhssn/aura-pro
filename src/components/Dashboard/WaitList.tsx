import Image from "next/image";
import { CRMRow } from "../Shared/CRMRow";

const WaitList = () => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex -space-x-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full border-2 border-[#050507] bg-white/10 overflow-hidden"
              >
                <Image
                  src={`https://i.pravatar.cc/150?u=${i}`}
                  alt="user"
                  width={40}
                  height={40}
                />
              </div>
            ))}
            <div className="w-10 h-10 rounded-full border-2 border-[#050507] bg-[#c8a96e] flex items-center justify-center text-[10px] font-bold text-black">
              +24k
            </div>
          </div>
          <div className="h-10 w-px bg-white/5" />
          <p className="text-[11px] text-white/40 uppercase tracking-[0.2em]">
            <span className="text-white font-bold">128</span> new signup&apos;s
            today
          </p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 rounded-xl border border-white/5 bg-white/5 text-[10px] font-bold uppercase tracking-widest hover:bg-white/10">
            Filter
          </button>
          <button className="px-6 py-3 rounded-xl bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:brightness-110">
            Export CSV
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-white/1 border border-white/5 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 bg-white/2">
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
                Customer
              </th>
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
                Entry Date
              </th>
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
                Tier
              </th>
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
                Status
              </th>
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/3">
            <CRMRow
              name="Jonathan Wick"
              email="baba.yaga@continental.com"
              date="May 12, 2024"
              tier="Platinum"
              status="Verified"
            />
            <CRMRow
              name="Ada Lovelace"
              email="ada@engine.compute"
              date="May 11, 2024"
              tier="Early Access"
              status="Verified"
            />
            <CRMRow
              name="Tony Stark"
              email="tony@starkintl.com"
              date="May 10, 2024"
              tier="Beta"
              status="Pending"
            />
            <CRMRow
              name="Bruce Wayne"
              email="b.wayne@enterprises.com"
              date="May 10, 2024"
              tier="Platinum"
              status="Verified"
            />
            <CRMRow
              name="Natasha Romanoff"
              email="widow@shield.gov"
              date="May 09, 2024"
              tier="VIP"
              status="Verified"
            />
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WaitList;
