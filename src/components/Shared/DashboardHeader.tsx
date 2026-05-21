import React from "react";
import { Button } from "../ui/button";
import { Bell, Search } from "lucide-react";
import Image from "next/image";

type Props = {
  activeTab: string;
};

const DashboardHeader = ({ activeTab }: Props) => {
  return (
    <header className="flex items-center justify-between mb-16">
      <div>
        <h1 className="text-4xl font-display uppercase tracking-tight mb-2">
          {activeTab === "overview" && "Command Center"}
          {activeTab === "analytics" && "Market Intelligence"}
          {activeTab === "crm" && "Waitlist Registry"}
          {activeTab === "hero" && "Landing Experience"}
          {activeTab === "features" && "Technical Showcase"}
          {activeTab === "assets" && "Digital Assets"}
          {activeTab === "firmware" && "Device Telemetry"}
          {activeTab === "settings" && "Brand Identity"}
        </h1>
        <div className="flex items-center gap-3 text-white/30 text-[10px] uppercase tracking-[0.3em]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c8a96e]" />
          Session Active: Admin_01 // Region: North_Station
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/10 group-focus-within:text-[#c8a96e] transition-colors"
            size={14}
          />
          <input
            type="text"
            placeholder="Search telemetry..."
            className="bg-white/3 border border-white/5 rounded-full py-3 pl-11 pr-8 text-[11px] w-72 focus:outline-none focus:border-[#c8a96e]/30 focus:bg-white/5 transition-all"
          />
        </div>
        <Button className="relative w-12 h-12 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/5 transition-colors">
          <Bell size={20} />
          <span className="absolute top-3.5 right-3.5 w-2 h-2 bg-[#c8a96e] rounded-full border-2 border-[#050507]" />
        </Button>
        <div className="flex items-center gap-3 pl-4 border-l border-white/5">
          <div className="text-right">
            <p className="text-[11px] font-bold">Jason Ranti</p>
            <p className="text-[9px] text-white/20 uppercase tracking-widest">
              Chief Architect
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-linear-to-br from-[#c8a96e] to-[#8a744a] p-px">
            <div className="w-full h-full rounded-full bg-[#050507] flex items-center justify-center overflow-hidden">
              <Image
                src="https://i.pravatar.cc/150?u=jason"
                alt="Admin"
                width={48}
                height={48}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
