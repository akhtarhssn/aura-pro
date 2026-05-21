import React from "react";
import { ColorSwatch } from "../Shared/ColorSwatch";
import { InputField } from "../Shared/InputField";
import { TextAreaField } from "../Shared/TextAreaField";
import { Globe } from "lucide-react";

const SeoAndBrand = () => {
  return (
    <div className="max-w-4xl space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="p-10 rounded-3xl bg-white/1 border border-white/5">
        <h3 className="text-lg font-display uppercase tracking-widest mb-10">
          Identity System
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <InputField
              label="Site Title"
              value="Aura Pro — Next-Generation Headphones"
            />
            <TextAreaField
              label="Meta Description"
              value="Experience the future of sound with Aura Pro. 40mm neodymium drivers, 60-hour battery, and industry-leading ANC."
            />
            <InputField label="Primary Domain" value="aura.audio" />
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <label className="text-[9px] font-bold uppercase tracking-widest text-white/20">
                Brand Palette
              </label>
              <div className="flex gap-4">
                <ColorSwatch color="#c8a96e" label="Aura Gold" />
                <ColorSwatch color="#050507" label="Space Black" />
                <ColorSwatch color="#ffffff" label="Pure White" />
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-white/2 border border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  Search Preview
                </span>
                <Globe size={14} className="text-white/20" />
              </div>
              <div className="space-y-1">
                <p className="text-blue-400 text-sm hover:underline cursor-pointer">
                  Aura Pro — Next-Generation Headphones
                </p>
                <p className="text-green-500/60 text-[10px]">
                  https://aura.audio
                </p>
                <p className="text-white/30 text-[11px] leading-relaxed">
                  Experience the future of sound with Aura Pro. 40mm neodymium
                  drivers, 60-hour battery, and industry-leading ANC.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeoAndBrand;
