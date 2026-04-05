import { apiFetch } from "./client";
import type { Notification } from "@/lib/types";

export async function listNotifications(): Promise<Notification[]> {
  return apiFetch<Notification[]>("/api/notifications");
}

export async function markRead(id: string): Promise<void> {
  return apiFetch<void>(`/api/notifications/${id}/read`, { method: "PUT" });
}

export async function markAllRead(): Promise<void> {
  return apiFetch<void>("/api/notifications/read-all", { method: "PUT" });
}
