import { apiFetch } from "./client";
import type {
  ActivityItem,
  Chama,
  ChamaStats,
  Member,
} from "@/lib/types";

export async function listChamas(): Promise<Chama[]> {
  return apiFetch<Chama[]>("/api/chamas");
}

export async function createChama(body: Partial<Chama> & Record<string, unknown>): Promise<Chama> {
  return apiFetch<Chama>("/api/chamas", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function getChama(id: string): Promise<Chama> {
  return apiFetch<Chama>(`/api/chamas/${id}`);
}

export async function updateChama(
  id: string,
  body: Partial<Chama>
): Promise<Chama> {
  return apiFetch<Chama>(`/api/chamas/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });
}

export async function deleteChama(id: string): Promise<void> {
  return apiFetch<void>(`/api/chamas/${id}`, { method: "DELETE" });
}

export async function getMembers(chamaId: string): Promise<Member[]> {
  return apiFetch<Member[]>(`/api/chamas/${chamaId}/members`);
}

export async function inviteMember(
  chamaId: string,
  body: { email?: string; phone?: string }
): Promise<void> {
  return apiFetch<void>(`/api/chamas/${chamaId}/members/invite`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function getChamaStats(chamaId: string): Promise<ChamaStats> {
  return apiFetch<ChamaStats>(`/api/chamas/${chamaId}/stats`);
}

export async function getChamaActivity(chamaId: string): Promise<ActivityItem[]> {
  return apiFetch<ActivityItem[]>(`/api/chamas/${chamaId}/activity`);
}
