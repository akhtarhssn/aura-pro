"use client";

import { ArrowUpRight, Pencil } from "lucide-react";
import { Button } from "../ui/button";

interface Props {
  title: string;
  status: string;
  lastEdit: string;
  type: string;
  onEdit?: () => void;
}

export function NodeCard({ title, status, lastEdit, type, onEdit }: Props) {
  return (
    <div className="p-8 rounded-3xl bg-white/3 border border-white/5 hover:border-white/10 transition-all duration-300 group relative overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0 bg-linear-to-br from-[#C8A96E]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Header */}
      <div className="flex items-center justify-between mb-5 relative z-10">
        <div
          className={`text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-[0.25em]
          ${
            status === "Live"
              ? "bg-green-500/10 text-green-400 border border-green-500/10"
              : "bg-[#C8A96E]/10 text-[#C8A96E] border border-[#C8A96E]/10"
          }`}
        >
          {status}
        </div>

        <Button
          onClick={onEdit}
          className="opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105"
        >
          <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#C8A96E]/10 hover:border-[#C8A96E]/20">
            <Pencil size={13} className="text-white/50 hover:text-[#C8A96E]" />
          </div>
        </Button>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white mb-2">
          {title}
        </h3>

        <p className="text-[10px] text-white/30 uppercase tracking-[0.25em] mb-8">
          {type}
        </p>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between pt-5 border-t border-white/5">
        <span className="text-[9px] text-white/20 uppercase tracking-[0.25em]">
          Edited {lastEdit}
        </span>

        <div className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#C8A96E]/30 transition-colors">
          <ArrowUpRight
            size={12}
            className="text-white/30 group-hover:text-[#C8A96E] transition-colors"
          />
        </div>
      </div>

      {/* Background Noise */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(circle_at_20%_20%,white,transparent_40%)]" />
    </div>
  );
}
