import { HardDrive, ShieldCheck, Smartphone } from "lucide-react";
import { BuildRow } from "../Shared/BuildRow";
import { TelemetryCard } from "../Shared/TelemetryCard";

const Firmware = () => {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <TelemetryCard
          icon={<Smartphone size={24} />}
          label="Active Connections"
          value="12,402"
          sub="Across 42 countries"
        />
        <TelemetryCard
          icon={<ShieldCheck size={24} />}
          label="Security Protocol"
          value="TLS 1.3"
          sub="AES-256 Encrypted"
        />
        <TelemetryCard
          icon={<HardDrive size={24} />}
          label="Cloud Storage"
          value="4.2 TB"
          sub="92% Utilized"
        />
      </div>

      <div className="p-10 rounded-3xl bg-white/1 border border-white/5">
        <h3 className="text-lg font-display uppercase tracking-widest mb-10">
          Firmware Build Nodes
        </h3>
        <div className="space-y-4">
          <BuildRow
            version="v2.4.1"
            status="Stable"
            date="12 May 2024"
            size="42MB"
            active
          />
          <BuildRow
            version="v2.4.0"
            status="Legacy"
            date="28 Apr 2024"
            size="41MB"
          />
          <BuildRow
            version="v2.3.8"
            status="Legacy"
            date="14 Apr 2024"
            size="40MB"
          />
        </div>
      </div>
    </div>
  );
};

export default Firmware;
