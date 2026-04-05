import { apiFetch, setStoredToken } from "./client";
import type { User } from "@/lib/types";

export interface AuthResponse {
  token: string;
  user: User;
}

export async function login(
  body: { email: string; password: string }
): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(body),
  });
  setStoredToken(data.token);
  return data;
}

export async function register(
  body: Record<string, unknown>
): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(body),
  });
  setStoredToken(data.token);
  return data;
}

export async function logout(): Promise<void> {
  try {
    await apiFetch<void>("/api/auth/logout", { method: "POST" });
  } catch {
    /* still clear session */
  } finally {
    setStoredToken(null);
  }
}

export async function me(): Promise<User> {
  return apiFetch<User>("/api/auth/me");
}

export async function refresh(): Promise<{ token: string }> {
  const data = await apiFetch<{ token: string }>("/api/auth/refresh", {
    method: "POST",
  });
  setStoredToken(data.token);
  return data;
}
