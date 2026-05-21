import { FunnelStep } from "../Shared/FunnelStep";
import { MapPoint } from "../Shared/MapPoint";
import { RegionalStat } from "../Shared/RegionalStat";

const Intelligence = () => {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 p-10 rounded-3xl bg-white/1 border border-white/5">
          <h3 className="text-lg font-display uppercase tracking-widest mb-8">
            Regional Heatmap
          </h3>
          <div className="h-80 rounded-2xl bg-white/2 border border-white/5 flex items-center justify-center relative">
            <div className="text-[100px] opacity-3 font-display uppercase">
              WORLD_VIEW
            </div>
            <MapPoint x="30%" y="40%" size="large" />
            <MapPoint x="70%" y="30%" size="medium" />
            <MapPoint x="50%" y="60%" size="small" />
            <MapPoint x="80%" y="70%" size="large" />
          </div>
          <div className="grid grid-cols-4 gap-6 mt-10">
            <RegionalStat label="North America" value="42%" trend="+5%" />
            <RegionalStat label="Europe" value="28%" trend="+2%" />
            <RegionalStat label="Asia Pacific" value="18%" trend="+12%" />
            <RegionalStat label="Rest of World" value="12%" trend="-1%" />
          </div>
        </div>

        <div className="p-10 rounded-3xl bg-white/1 border border-white/5 space-y-10">
          <h3 className="text-lg font-display uppercase tracking-widest">
            Conversion Funnel
          </h3>
          <div className="space-y-6">
            <FunnelStep label="Hero Dissected" value="84%" />
            <FunnelStep label="Features Scrolled" value="62%" />
            <FunnelStep label="Specs Expanded" value="38%" />
            <FunnelStep label="CTA Clicked" value="12%" />
            <FunnelStep label="Checkout Started" value="4.8%" />
          </div>
          <div className="pt-8 border-t border-white/5">
            <p className="text-[10px] text-white/30 leading-relaxed font-sans uppercase tracking-[0.2em]">
              Optimization Score:{" "}
              <span className="text-[#c8a96e] font-bold">92/100</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intelligence;
