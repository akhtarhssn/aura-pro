import React from "react";
import UserRow from "./UserRow";
import { ArrowUpRight } from "lucide-react";
import { RecentSignup } from "../../../types/dashboard";

type Props = {
  setActiveTab: (tab: string) => void;
  signups: RecentSignup[];
};

const RecentActivity = ({ setActiveTab, signups }: Props) => {
  return (
    <div className="space-y-8">
      <div className="p-8 rounded-3xl bg-white/2 border border-white/5">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c8a96e]">
            Latest Signup&apos;s
          </h3>
          <button
            onClick={() => setActiveTab("crm")}
            className="text-[10px] text-white/30 hover:text-white uppercase tracking-widest transition-colors"
          >
            See All
          </button>
        </div>
        <div className="space-y-6">
          {signups.map((signup, index) => (
            <UserRow
              key={index}
              name={signup.name}
              email={signup.email}
              tag={signup.tag}
            />
          ))}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-linear-to-br from-[#c8a96e] to-[#8a744a] text-black group cursor-pointer overflow-hidden relative">
        <div className="relative z-10">
          <h3 className="text-xl font-display uppercase tracking-wider mb-2">
            Publish Changes
          </h3>
          <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">
            Push to Production Environment
          </p>
        </div>
        <ArrowUpRight
          className="absolute bottom-6 right-6 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform"
          size={40}
        />
      </div>
    </div>
  );
};

export default RecentActivity;
