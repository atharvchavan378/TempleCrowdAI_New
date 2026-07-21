/**
 * Types for dashboard summary statistics.
 */

export interface DashboardPredictions {
  estimated_daily_visitors_network_wide: number;
  trend: string;
}

export interface DashboardSummary {
  total_temples: number;
  verified_temples: number;
  pending_temples: number;
  rejected_temples: number;
  total_visitors: number;
  total_users: number;
  predictions: DashboardPredictions;
}
