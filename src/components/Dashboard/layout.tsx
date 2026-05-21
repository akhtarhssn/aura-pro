"use client";

import React, { useState } from "react";
import DashboardSidebar from "./Sidebar";
import DashboardHeader from "../Shared/DashboardHeader";

type Props = {
  children: React.ReactNode;
};

const DashboardLayout = ({ children }: Props) => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-[#050507] text-white/90 font-sans flex overflow-hidden">
      {/* ── Sidebar ────────────────────────────────────── */}
      <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* ── Main Content ────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto p-12 bg-[radial-linear(circle_at_top_right,rgba(200,169,110,0.02),transparent)]">
        {/* Header */}
        <DashboardHeader activeTab={activeTab} />

        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
