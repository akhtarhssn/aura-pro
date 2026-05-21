"use client";

import { useEffect, useState } from "react";

import RecentActivity from "../Shared/RecentActivity";
import { StatCard } from "../Shared/StatCard";
import TrafficVelocity from "../Shared/TrafficVelocity";

import { DashboardOverviewData } from "../../../types/dashboard";
import { getDashboardOverview } from "@/lib/actions/dashboard";

interface Props {
  setActiveTab: (tab: string) => void;
}

const Overview = ({ setActiveTab }: Props) => {
  const [data, setData] = useState<DashboardOverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const res = await getDashboardOverview();
        setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  if (loading) {
    return <div className="text-white/40 text-sm">Loading dashboard...</div>;
  }

  if (!data) {
    return (
      <div className="text-red-400 text-sm">Failed to load dashboard.</div>
    );
  }

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <StatCard
          label="Global Traffic"
          value={`${(data.stats.globalTraffic / 1000).toFixed(1)}K`}
          trend="+24.2%"
        />

        <StatCard
          label="Conversion Rate"
          value={`${data.stats.conversionRate}%`}
          trend="+1.1%"
        />

        <StatCard
          label="Waitlist Value"
          value={`$${(data.stats.waitlistValue / 1000000).toFixed(1)}M`}
          trend="High"
        />

        <StatCard
          label="Server Load"
          value={`${data.stats.serverLoad}ms`}
          trend="Optimal"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <TrafficVelocity setActiveTab={setActiveTab} traffic={data.traffic} />

        <RecentActivity
          setActiveTab={setActiveTab}
          signups={data.recentSignups}
        />
      </div>
    </div>
  );
};

export default Overview;
