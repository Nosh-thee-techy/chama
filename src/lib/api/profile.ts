import { apiFetch } from "./client";
import type { UserProfile } from "@/lib/types";

export async function getProfile(): Promise<UserProfile> {
  return apiFetch<UserProfile>("/api/profile");
}

export async function updateProfile(body: Partial<UserProfile>): Promise<UserProfile> {
  return apiFetch<UserProfile>("/api/profile", {
    method: "PUT",
    body: JSON.stringify(body),
  });
}

export async function changePassword(body: {
  currentPassword: string;
  newPassword: string;
}): Promise<void> {
  return apiFetch<void>("/api/profile/password", {
    method: "PUT",
    body: JSON.stringify(body),
  });
}

export async function uploadAvatar(file: File): Promise<{ avatarUrl: string }> {
  const form = new FormData();
  form.append("file", file);
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";
  const token =
    typeof window !== "undefined" ? localStorage.getItem("chamaconnect_token") : null;
  const res = await fetch(`${base}/api/profile/avatar`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: form,
  });
  if (res.status === 401 && typeof window !== "undefined") {
    window.location.href = "/login";
    throw new Error("Unauthorized");
  }
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<{ avatarUrl: string }>;
}

export async function deleteAccount(): Promise<void> {
  return apiFetch<void>("/api/profile", { method: "DELETE" });
}
