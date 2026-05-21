export interface WaitlistUser {
  id: string;
  name: string;
  email: string;
  tier: string;
  status: string;
  country?: string;
  created_at: string;
}

export interface DashboardStats {
  globalTraffic: number;
  conversionRate: number;
  waitlistValue: number;
  serverLoad: number;

  visitors: number;
  conversions: number;
  revenue: number;
  conversion_rate: number;
}

export interface TrafficPoint {
  day: string;
  value: number;
}

export interface RecentSignup {
  id: string;
  name: string;
  email: string;
  tag: string;
  created_at: string;
}

export interface DashboardOverviewData {
  stats: DashboardStats;
  traffic: TrafficPoint[];
  recentSignups: RecentSignup[];
}
