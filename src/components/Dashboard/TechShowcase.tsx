import React from "react";
import { MacroEditCard } from "../Shared/MacroEditCard";
import { Plus } from "lucide-react";

const TechShowcase = () => {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-display uppercase tracking-widest">
          Macro Showcase Registry
        </h2>
        <button className="flex items-center gap-3 px-6 py-3 rounded-full bg-white text-black text-xs font-bold uppercase tracking-widest hover:scale-[1.05] transition-all">
          <Plus size={16} /> Add New Row
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <MacroEditCard
          index={1}
          title="Acoustic Integrity"
          stat="40kHz"
          img="/assets/macro-driver.png"
        />
        <MacroEditCard
          index={2}
          title="Infinite Comfort"
          stat="250g"
          img="/assets/macro-leather.png"
        />
        <MacroEditCard
          index={3}
          title="Aerospace Grade"
          stat="AL-7075"
          img="/assets/macro-shell.png"
        />
      </div>
    </div>
  );
};

export default TechShowcase;
