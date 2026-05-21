import { DashboardOverviewData } from "../../../types/dashboard";

export const dashboardOverviewMock: DashboardOverviewData = {
  stats: {
    globalTraffic: 842500,
    conversionRate: 4.82,
    waitlistValue: 12400000,
    serverLoad: 12,
    visitors: 842500,
    conversions: 40604,
    revenue: 598410,
    conversion_rate: 4.82,
  },

  traffic: [
    { day: "Mon", value: 40 },
    { day: "Tue", value: 60 },
    { day: "Wed", value: 45 },
    { day: "Thu", value: 90 },
    { day: "Fri", value: 65 },
    { day: "Sat", value: 80 },
    { day: "Sun", value: 55 },
  ],

  recentSignups: [
    {
      id: "1",
      name: "Alex Rivera",
      email: "alex@studio.com",
      tag: "VIP",
      created_at: new Date().toISOString(),
    },
    {
      id: "2",
      name: "Sarah Chen",
      email: "schen@tech.io",
      tag: "Dev",
      created_at: new Date().toISOString(),
    },
    {
      id: "3",
      name: "Marcus Thorne",
      email: "m.thorne@lux.net",
      tag: "VIP",
      created_at: new Date().toISOString(),
    },
  ],
};
