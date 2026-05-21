import { TrafficPoint } from "../../../types/dashboard";
import QuickCard from "./QuickCard";

type Props = {
  setActiveTab: (tab: string) => void;
  traffic: TrafficPoint[];
};

const TrafficVelocity = ({ setActiveTab, traffic }: Props) => {
  return (
    <div className="lg:col-span-2 space-y-10">
      <div className="p-10 rounded-3xl bg-white/2 border border-white/5 relative overflow-hidden group">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-display uppercase tracking-widest">
            Traffic Velocity
          </h2>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded-md bg-white/5 text-[9px] uppercase tracking-widest">
              Day
            </button>
            <button className="px-3 py-1 rounded-md bg-[#c8a96e] text-black text-[9px] uppercase tracking-widest font-bold">
              Week
            </button>
          </div>
        </div>

        <div className="h-64 flex items-end gap-2 px-4">
          {traffic.map((h, i) => {
            const raw = h as unknown;
            let value = 0;

            if (typeof raw === "number") {
              value = raw;
            } else if (typeof raw === "string") {
              value = Number(raw) || 0;
            } else if (raw && typeof raw === "object") {
              const obj = raw as Record<string, unknown>;
              const v =
                typeof obj.value === "number"
                  ? (obj.value as number)
                  : typeof obj.percent === "number"
                    ? (obj.percent as number)
                    : typeof obj.count === "number"
                      ? (obj.count as number)
                      : undefined;

              value = v ?? 0;
            }

            return (
              <div
                key={i}
                className="flex-1 bg-linear-to-t from-[#c8a96e]/20 to-[#c8a96e]/60 rounded-t-sm hover:to-[#c8a96e] transition-all cursor-pointer group/bar relative"
                style={{ height: `${value}%` }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 group-hover/bar:opacity-100 transition-opacity bg-[#c8a96e] text-gray-700 text-xs px-2 py-1 rounded font-bold">
                  {value}K
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <QuickCard
          title="Landing Experience"
          desc="Update Hero, Specs, and App sections."
          onClick={() => setActiveTab("hero")}
        />
        <QuickCard
          title="Media Library"
          desc="Manage high-res macro and lifestyle assets."
          onClick={() => setActiveTab("assets")}
        />
      </div>
    </div>
  );
};

export default TrafficVelocity;
