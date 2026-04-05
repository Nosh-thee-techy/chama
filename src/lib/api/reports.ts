import { apiFetch, getStoredToken } from "./client";
import type { Report } from "@/lib/types";

export async function listReports(): Promise<Report[]> {
  return apiFetch<Report[]>("/api/reports");
}

export async function generateReport(
  body: Record<string, unknown>
): Promise<Report> {
  return apiFetch<Report>("/api/reports/generate", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function downloadReport(id: string): Promise<Blob> {
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";
  const token = getStoredToken();
  const res = await fetch(`${base}/api/reports/${id}/download`, {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
  if (res.status === 401) {
    if (typeof window !== "undefined") window.location.href = "/login";
    throw new Error("Unauthorized");
  }
  if (!res.ok) throw new Error(res.statusText);
  return res.blob();
}
