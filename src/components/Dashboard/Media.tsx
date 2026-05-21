import { Plus } from "lucide-react";
import { AssetCard } from "../Shared/AssetCard";
import { TabFilter } from "../Shared/TabFilter";

const Media = () => {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div className="flex gap-6">
          <TabFilter label="All Assets" active />
          <TabFilter label="Lifestyle" />
          <TabFilter label="Macro" />
          <TabFilter label="SVG / Vector" />
        </div>
        <button className="flex items-center gap-3 px-6 py-3 rounded-full bg-[#c8a96e] text-black text-xs font-bold uppercase tracking-widest">
          <Plus size={16} /> Upload Asset
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        <AssetCard
          img="/assets/macro-driver.png"
          name="macro-driver.png"
          size="2.4MB"
          res="8K"
        />
        <AssetCard
          img="/assets/macro-leather.png"
          name="macro-leather.png"
          size="1.8MB"
          res="8K"
        />
        <AssetCard
          img="/assets/macro-shell.png"
          name="macro-shell.png"
          size="3.1MB"
          res="8K"
        />
        <AssetCard
          img="/assets/macro-hinge.png"
          name="macro-hinge.png"
          size="1.2MB"
          res="8K"
        />
        <AssetCard
          img="/assets/lifestyle-hero.png"
          name="lifestyle-hero.png"
          size="4.5MB"
          res="4K"
        />
        <AssetCard
          img="/assets/complete-headphone-close.png"
          name="aura-close.png"
          size="2.1MB"
          res="4K"
        />
        <AssetCard
          img="/assets/exploaded-version.png"
          name="explosion-src.png"
          size="12MB"
          res="Source"
        />
      </div>
    </div>
  );
};

export default Media;
