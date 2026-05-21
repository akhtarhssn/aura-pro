import {
  BarChart3,
  Cpu,
  FileText,
  Globe,
  ImageIcon,
  LayoutDashboard,
  RefreshCcw,
  Users,
  Zap,
} from "lucide-react";
import NavItem from "../Shared/NavItem";

type Props = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const DashboardSidebar = ({ activeTab, setActiveTab }: Props) => {
  return (
    <aside className="w-72 border-r border-white/5 bg-black/40 backdrop-blur-3xl flex flex-col p-8 h-screen z-50">
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="w-8 h-8 border border-[#c8a96e] rotate-45 flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-[#c8a96e]" />
        </div>
        <span className="font-body italic text-2xl tracking-widest text-white">
          AURA
        </span>
      </div>

      <nav className="flex-1 space-y-1">
        <p className="text-[9px] uppercase tracking-[0.3em] text-white/20 mb-4 px-4 font-bold">
          Main Console
        </p>
        <NavItem
          icon={<LayoutDashboard size={18} />}
          label="Overview"
          active={activeTab === "overview"}
          onClick={() => setActiveTab("overview")}
        />
        <NavItem
          icon={<BarChart3 size={18} />}
          label="Intelligence"
          active={activeTab === "analytics"}
          onClick={() => setActiveTab("analytics")}
        />
        <NavItem
          icon={<Users size={18} />}
          label="Waitlist CRM"
          active={activeTab === "crm"}
          onClick={() => setActiveTab("crm")}
        />

        <p className="text-[9px] uppercase tracking-[0.3em] text-white/20 mb-4 mt-8 px-4 font-bold">
          Content Engine
        </p>
        <NavItem
          icon={<FileText size={18} />}
          label="Landing Pages"
          active={activeTab === "hero"}
          onClick={() => setActiveTab("hero")}
        />
        <NavItem
          icon={<Zap size={18} />}
          label="Tech Showcase"
          active={activeTab === "features"}
          onClick={() => setActiveTab("features")}
        />
        <NavItem
          icon={<ImageIcon size={18} />}
          label="Media Library"
          active={activeTab === "assets"}
          onClick={() => setActiveTab("assets")}
        />

        <p className="text-[9px] uppercase tracking-[0.3em] text-white/20 mb-4 mt-8 px-4 font-bold">
          System
        </p>
        <NavItem
          icon={<Cpu size={18} />}
          label="Firmware"
          active={activeTab === "firmware"}
          onClick={() => setActiveTab("firmware")}
        />
        <NavItem
          icon={<Globe size={18} />}
          label="SEO & Brand"
          active={activeTab === "settings"}
          onClick={() => setActiveTab("settings")}
        />
      </nav>

      <div className="pt-6 mt-6 border-t border-white/5">
        <div className="p-4 rounded-2xl bg-linear-to-br from-[#c8a96e]/10 to-transparent border border-[#c8a96e]/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[9px] font-bold text-[#c8a96e] uppercase tracking-[0.2em]">
              Live Sync
            </span>
            <RefreshCcw
              size={10}
              className="text-[#c8a96e] animate-spin-slow"
            />
          </div>
          <p className="text-[10px] text-white/40 leading-relaxed">
            System healthy. All nodes synchronized across 12 regions.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
