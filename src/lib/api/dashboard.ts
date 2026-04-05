import { apiFetch } from "./client";
import type {
  ActivityItem,
  ChartDataPoint,
  DashboardSummary,
  Goal,
} from "@/lib/types";

export async function dashboardSummary(): Promise<DashboardSummary> {
  return apiFetch<DashboardSummary>("/api/dashboard/summary");
}

export async function dashboardChart(
  period: "week" | "month" | "year"
): Promise<ChartDataPoint[]> {
  const q = new URLSearchParams({ period });
  return apiFetch<ChartDataPoint[]>(`/api/dashboard/chart?${q.toString()}`);
}

export async function dashboardGoals(): Promise<Goal[]> {
  return apiFetch<Goal[]>("/api/dashboard/goals");
}

export async function dashboardActivity(): Promise<ActivityItem[]> {
  return apiFetch<ActivityItem[]>("/api/dashboard/activity");
}
