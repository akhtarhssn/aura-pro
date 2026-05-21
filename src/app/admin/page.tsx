"use client";

import Firmware from "@/components/Dashboard/Firmware";
import Intelligence from "@/components/Dashboard/Intelligence";
import LandingPages from "@/components/Dashboard/LandingPages";
import Media from "@/components/Dashboard/Media";
import Overview from "@/components/Dashboard/Overview";
import SeoAndBrand from "@/components/Dashboard/SeoAndBrand";
import DashboardSidebar from "@/components/Dashboard/Sidebar";
import TechShowcase from "@/components/Dashboard/TechShowcase";
import WaitList from "@/components/Dashboard/WaitList";
import DashboardHeader from "@/components/Shared/DashboardHeader";
import { useState } from "react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-[#050507] text-white/90 font-sans flex overflow-hidden">
      {/* ── Sidebar ────────────────────────────────────── */}
      <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* ── Main Content ────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto p-12 bg-[radial-linear(circle_at_top_right,rgba(200,169,110,0.02),transparent)]">
        {/* Header */}
        <DashboardHeader activeTab={activeTab} />

        {/* ── VIEWS ────────────────────────────────────────── */}

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && <Overview setActiveTab={setActiveTab} />}

        {/* INTELLIGENCE TAB */}
        {activeTab === "analytics" && <Intelligence />}

        {/* WAIT LIST CRM TAB */}
        {activeTab === "crm" && <WaitList />}

        {/* LANDING PAGES TAB */}
        {activeTab === "hero" && <LandingPages />}

        {/* TECH SHOWCASE TAB */}
        {activeTab === "features" && <TechShowcase />}

        {/* MEDIA LIBRARY TAB */}
        {activeTab === "assets" && <Media />}

        {/* FIRMWARE TAB */}
        {activeTab === "firmware" && <Firmware />}

        {/* SEO & BRAND TAB */}
        {activeTab === "settings" && <SeoAndBrand />}
      </main>
    </div>
  );
}
