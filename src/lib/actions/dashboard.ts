"use server";

import { createServerSupabase } from "@/lib/supabase/server";

export async function getDashboardOverview() {
  const supabase = await createServerSupabase();
  // DASHBOARD STATS
  const { data: statsData, error: statsError } = await supabase
    .from("dashboard_stats")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (statsError) {
    console.error("SUPABASE ERROR:", statsError);
    throw new Error(`Failed to fetch dashboard stats: ${statsError.message}`);
  }

  if (!statsData) {
    throw new Error("No dashboard stats found");
  }

  // TRAFFIC METRICS
  const { data: trafficData, error: trafficError } = await supabase
    .from("traffic_metrics")
    .select("*")
    .order("created_at", { ascending: true });

  if (trafficError) {
    console.error(trafficError);
    throw new Error("Failed to fetch traffic metrics");
  }

  // RECENT SIGNUPS
  const { data: signupsData, error: signupsError } = await supabase
    .from("waitlist_signups")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5);

  if (signupsError) {
    console.error(signupsError);
    throw new Error("Failed to fetch recent signups");
  }

  return {
    stats: {
      globalTraffic: statsData.global_traffic,
      conversionRate: statsData.conversion_rate,
      waitlistValue: statsData.waitlist_value,
      serverLoad: statsData.server_load,

      visitors: statsData.visitors,
      conversions: statsData.conversions,
      revenue: statsData.revenue,
      conversion_rate: statsData.conversion_rate,
    },

    traffic:
      trafficData?.map((item) => ({
        day: item.day,
        value: item.value,
      })) || [],

    recentSignups: signupsData || [],
  };
}
